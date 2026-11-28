(()=>{var ax=Object.defineProperty;var Hn=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(n){throw e=[n],n}};var lx=(r,t)=>{for(var e in t)ax(r,e,{get:t[e],enumerable:!0})};function cx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ux(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ra(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wm(){let r=ra("canvas");return r.style.display="block",r}function Sf(...r){let t="THREE."+r.shift();lo?lo("log",t,...r):console.log(t,...r)}function Em(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=Em(r);let t="THREE."+r.shift();if(lo)lo("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function $t(...r){r=Em(r);let t="THREE."+r.shift();if(lo)lo("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function jo(...r){let t=r.join(" ");t in vp||(vp[t]=!0,Wt(...r))}function Am(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function wa(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ge(r,t,e){return Math.max(t,Math.min(e,r))}function hx(r,t){return(r%t+t)%t}function vh(r,t,e){return(1-e)*r+e*t}function Rm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fx(r,t){if(t.constructor===Float32Array)return r;let e=Mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function dx(r,t){if(t.constructor===Float32Array)return r;let e=Mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}function px(){let r={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ee&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(i.r=oo(i.r),i.g=oo(i.g),i.b=oo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yr?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),r}function dr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function oo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Mh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?tc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}function wh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function Dh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){gs.fromArray(r,s);let a=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Px(r,t,e,n,i,s,o,a){let l;if(t.side===qn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Yr,a),l===null)return null;Il.copy(a),Il.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Il);return c<e.near||c>e.far?null:{distance:c,point:Il.clone(),object:r}}function Ll(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Al),r.getVertexPosition(l,Cl),r.getVertexPosition(c,Rl);let u=Px(r,t,e,n,Al,Cl,Rl,Dp);if(u){let d=new Q;kr.getBarycoord(Dp,Al,Cl,Rl,d),i&&(u.uv=kr.getInterpolatedAttribute(i,a,l,c,d,new _e)),s&&(u.uv1=kr.getInterpolatedAttribute(s,a,l,c,d,new _e)),o&&(u.normal=kr.getInterpolatedAttribute(o,a,l,c,d,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Q,materialIndex:0};kr.getNormal(Al,Cl,Rl,h.normal),u.face=h,u.barycoord=d}return u}function Fl(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(ac.fromBufferAttribute(a,i),lc.fromBufferAttribute(a,s),e.distanceSqToSegment(ac,lc,kh,Op)>n)return;kh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(kh);if(!(c<t.near||c>t.far))return{distance:c,point:Op.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}function zp(r,t,e,n,i,s,o){let a=Wh.distanceSqToPoint(r);if(a<e){let l=new Q;Wh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function ws(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Vp(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Vp(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ln(r){let t={};for(let e=0;e<r.length;e++){let n=ws(r[e]);for(let i in n)t[i]=n[i]}return t}function Vp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Lx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function bf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}function io(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Bl(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Lm(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Fx(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function Ox(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Lm(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Fx(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Gp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Hp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}function Ef(r,t,e,n){let i=Xx(n);switch(e){case df:return r*t;case mf:return r*t/i.components*i.byteLength;case Lc:return r*t/i.components*i.byteLength;case $r:return r*t*2/i.components*i.byteLength;case Dc:return r*t*2/i.components*i.byteLength;case pf:return r*t*3/i.components*i.byteLength;case Gi:return r*t*4/i.components*i.byteLength;case Nc:return r*t*4/i.components*i.byteLength;case va:case ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Oc:case Bc:return Math.max(r,16)*Math.max(t,8)/4;case Fc:case Uc:return Math.max(r,8)*Math.max(t,8)/2;case kc:case zc:case Gc:case Hc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vc:case ba:case Wc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case su:case ou:case au:return Math.ceil(r/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ta:case uu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(r){switch(r){case mi:case cf:return{byteLength:1,components:1};case xo:case uf:case Vi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case ki:case Rc:case zi:return{byteLength:4,components:1};case hf:case ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var qp,Yh,Yp,_a,$p,mo,Yr,qn,Zi,Ss,go,$h,Kh,Zh,Kp,Ms,Zp,Jp,Qp,jp,tm,em,nm,im,Jh,Qh,rm,sm,om,am,lm,cm,um,hm,fm,Hl,Wl,Xl,ao,ql,Yl,$l,Kl,jh,dm,pm,Ji,tf,ef,nf,rf,sf,of,af,lf,bs,_o,Ec,Ac,Zl,$i,Jl,gn,mm,xa,_n,Cc,xr,mi,cf,uf,xo,Rc,ki,zi,Vi,Pc,Ic,Ts,hf,ff,df,pf,Gi,pr,vr,mf,Lc,$r,Dc,Nc,va,ya,Sa,Ma,Fc,Oc,Uc,Bc,kc,zc,Vc,Gc,Hc,ba,Wc,Xc,qc,Yc,$c,Kc,Zc,Jc,Qc,jc,tu,eu,nu,iu,ru,su,ou,au,lu,cu,Ta,uu,ta,Ql,Vl,zh,Vh,Gh,Hh,gm,gf,_m,yr,hi,ea,na,Ee,Gl,xm,vm,ym,Sm,_f,Mm,bm,xf,vf,Tm,yf,wi,ia,vp,lo,Cm,Ki,Rn,xh,jl,_e,fi,Q,yh,yp,Zt,Sh,Sp,Mp,pe,Ys,tc,mx,co,gx,bh,Xn,Xe,ec,di,sa,nc,Ve,$s,Fi,_x,xx,Nr,_l,ci,bp,Tp,zr,oa,vx,wp,Ks,lr,xl,$o,yx,Sx,Ep,Ap,Cp,Rp,Mx,Zs,Th,In,vs,bx,uo,Pm,Fr,vl,qt,Pn,aa,Oi,cr,Eh,ur,Js,Qs,Pp,Ah,Ch,Rh,Ph,Ih,Lh,kr,Vr,hr,Ui,yl,js,to,eo,Or,Ur,ms,Ko,Sl,Ml,gs,nn,bl,Tx,Se,la,ca,We,wx,Zo,Nh,Gr,Ex,Ti,Fh,no,ui,Jo,mn,rn,Oh,Ax,Cx,Bi,Rx,mr,fr,Uh,Tl,wl,ho,ic,Ip,_s,El,Lp,Al,Cl,Rl,Bh,Pl,Dp,Il,ni,rc,xs,Ix,Dl,ys,Np,sc,oc,ac,lc,Fp,Qo,Nl,kh,Op,cc,Up,Bp,ua,uc,kp,Wh,Ol,Ul,gr,ha,fa,_r,da,pa,fo,Hr,Im,Dx,Nx,sn,hc,fc,dc,Wr,pc,mc,gc,_c,pi,Xr,xc,vc,yc,ma,qr,Sc,Mc,Dm,bc,kl,zl,Yi,ga,Br,Wp,Xp,Wn,Tc,ro,so,po,wc,Tf,Ux,wf,Bx,kx,zx,Vx,Gx,Hx,Wx,Xh,Ue,Iw,qh,Af=Hn(()=>{qp=0,Yh=1,Yp=2,_a=1,$p=2,mo=3,Yr=0,qn=1,Zi=2,Ss=0,go=1,$h=2,Kh=3,Zh=4,Kp=5,Ms=100,Zp=101,Jp=102,Qp=103,jp=104,tm=200,em=201,nm=202,im=203,Jh=204,Qh=205,rm=206,sm=207,om=208,am=209,lm=210,cm=211,um=212,hm=213,fm=214,Hl=0,Wl=1,Xl=2,ao=3,ql=4,Yl=5,$l=6,Kl=7,jh=0,dm=1,pm=2,Ji=0,tf=1,ef=2,nf=3,rf=4,sf=5,of=6,af=7,lf=300,bs=301,_o=302,Ec=303,Ac=304,Zl=1e3,$i=1001,Jl=1002,gn=1003,mm=1004,xa=1005,_n=1006,Cc=1007,xr=1008,mi=1009,cf=1010,uf=1011,xo=1012,Rc=1013,ki=1014,zi=1015,Vi=1016,Pc=1017,Ic=1018,Ts=1020,hf=35902,ff=35899,df=1021,pf=1022,Gi=1023,pr=1026,vr=1027,mf=1028,Lc=1029,$r=1030,Dc=1031,Nc=1033,va=33776,ya=33777,Sa=33778,Ma=33779,Fc=35840,Oc=35841,Uc=35842,Bc=35843,kc=36196,zc=37492,Vc=37496,Gc=37488,Hc=37489,ba=37490,Wc=37491,Xc=37808,qc=37809,Yc=37810,$c=37811,Kc=37812,Zc=37813,Jc=37814,Qc=37815,jc=37816,tu=37817,eu=37818,nu=37819,iu=37820,ru=37821,su=36492,ou=36494,au=36495,lu=36283,cu=36284,Ta=36285,uu=36286,ta=2300,Ql=2301,Vl=2302,zh=2303,Vh=2400,Gh=2401,Hh=2402,gm=3200,gf=0,_m=1,yr="",hi="srgb",ea="srgb-linear",na="linear",Ee="srgb",Gl=7680,xm=519,vm=512,ym=513,Sm=514,_f=515,Mm=516,bm=517,xf=518,vf=519,Tm=35044,yf="300 es",wi=2e3,ia=2001;vp={},lo=null;Cm={[Hl]:Hl,[Xl]:$l,[ql]:ql,[ao]:Yl,[Wl]:Wl,[$l]:Xl,[Kl]:Kl,[Yl]:ao},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=Math.PI/180,jl=180/Math.PI;_e=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(d!==g||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T,l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new Q,yp=new fi,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],g=i[0],m=i[3],_=i[6],v=i[1],T=i[4],y=i[7],M=i[2],E=i[5],x=i[8];return s[0]=o*g+a*v+l*M,s[3]=o*m+a*T+l*E,s[6]=o*_+a*y+l*x,s[1]=c*g+u*v+d*M,s[4]=c*m+u*T+d*E,s[7]=c*_+u*y+d*x,s[2]=h*g+f*v+p*M,s[5]=h*m+f*T+p*E,s[8]=h*_+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=h*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new Zt,Sp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe=px();tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=ra("canvas")),Ys.width=t.width,Ys.height=t.height;let i=Ys.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(dr(e[n]/255)*255):e[n]=dr(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mx=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Mh(i[o].image)):s.push(Mh(i[o]))}else s=Mh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};gx=0,bh=new Q,Xn=class r extends Ki{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=$i,i=$i,s=_n,o=xr,a=Gi,l=mi,c=r.DEFAULT_ANISOTROPY,u=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=wa(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zl:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zl:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=lf;Xn.DEFAULT_ANISOTROPY=1;Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(f+1)/2,M=(_+1)/2,E=(u+h)/4,x=(d+g)/4,S=(p+m)/4;return T>y&&T>M?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=E/n,s=x/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=S/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=S/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new co(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},nc=class extends Xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ve=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,m)}set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),s=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,g=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;e[0]=h+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;e[0]=h-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,g=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+g,e[1]=l*d,e[5]=g*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=g-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-g*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+g,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_x,t,xx)}lookAt(t,e,n){let i=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Nr.crossVectors(n,ci),Nr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Nr.crossVectors(n,ci)),Nr.normalize(),_l.crossVectors(ci,Nr),i[0]=Nr.x,i[4]=_l.x,i[8]=ci.x,i[1]=Nr.y,i[5]=_l.y,i[9]=ci.y,i[2]=Nr.z,i[6]=_l.z,i[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],T=n[7],y=n[11],M=n[15],E=i[0],x=i[4],S=i[8],P=i[12],C=i[1],F=i[5],U=i[9],q=i[13],D=i[2],Y=i[6],$=i[10],G=i[14],lt=i[3],j=i[7],I=i[11],rt=i[15];return s[0]=o*E+a*C+l*D+c*lt,s[4]=o*x+a*F+l*Y+c*j,s[8]=o*S+a*U+l*$+c*I,s[12]=o*P+a*q+l*G+c*rt,s[1]=u*E+d*C+h*D+f*lt,s[5]=u*x+d*F+h*Y+f*j,s[9]=u*S+d*U+h*$+f*I,s[13]=u*P+d*q+h*G+f*rt,s[2]=p*E+g*C+m*D+_*lt,s[6]=p*x+g*F+m*Y+_*j,s[10]=p*S+g*U+m*$+_*I,s[14]=p*P+g*q+m*G+_*rt,s[3]=v*E+T*C+y*D+M*lt,s[7]=v*x+T*F+y*Y+M*j,s[11]=v*S+T*U+y*$+M*I,s[15]=v*P+T*q+y*G+M*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],v=l*f-c*h,T=a*f-c*d,y=a*h-l*d,M=o*f-c*u,E=o*h-l*u,x=o*d-a*u;return e*(g*v-m*T+_*y)-n*(p*v-m*M+_*E)+i*(p*T-g*M+_*x)-s*(p*y-g*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],v=e*a-n*o,T=e*l-i*o,y=e*c-s*o,M=n*l-i*a,E=n*c-s*a,x=i*c-s*l,S=u*g-d*p,P=u*m-h*p,C=u*_-f*p,F=d*m-h*g,U=d*_-f*g,q=h*_-f*m,D=v*q-T*U+y*F+M*C-E*P+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return t[0]=(a*q-l*U+c*F)*Y,t[1]=(i*U-n*q-s*F)*Y,t[2]=(g*x-m*E+_*M)*Y,t[3]=(h*E-d*x-f*M)*Y,t[4]=(l*C-o*q-c*P)*Y,t[5]=(e*q-i*C+s*P)*Y,t[6]=(m*y-p*x-_*T)*Y,t[7]=(u*x-h*y+f*T)*Y,t[8]=(o*U-a*C+c*S)*Y,t[9]=(n*C-e*U-s*S)*Y,t[10]=(p*E-g*y+_*v)*Y,t[11]=(d*y-u*E-f*v)*Y,t[12]=(a*P-o*F-l*S)*Y,t[13]=(e*F-n*P+i*S)*Y,t[14]=(g*T-p*M-m*v)*Y,t[15]=(u*M-d*T+h*v)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,g=o*u,m=o*d,_=a*d,v=l*c,T=l*u,y=l*d,M=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*M,i[1]=(f+y)*M,i[2]=(p-T)*M,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(h+_))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(p+T)*x,i[9]=(m-v)*x,i[10]=(1-(h+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Fi.copy(this);let c=1/o,u=1/a,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=wi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===wi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ia)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=wi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===wi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===ia)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new Q,Fi=new Ve,_x=new Q(0,0,0),xx=new Q(1,1,1),Nr=new Q,_l=new Q,ci=new Q,bp=new Ve,Tp=new fi,zr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zr.DEFAULT_ORDER="XYZ";oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vx=0,wp=new Q,Ks=new fi,lr=new Ve,xl=new Q,$o=new Q,yx=new Q,Sx=new fi,Ep=new Q(1,0,0),Ap=new Q(0,1,0),Cp=new Q(0,0,1),Rp={type:"added"},Mx={type:"removed"},Zs={type:"childadded",child:null},Th={type:"childremoved",child:null},In=class r extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Q,e=new zr,n=new fi,i=new Q(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Zt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Ep,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Cp,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ep,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xl.copy(t):xl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt($o,xl,this.up):lr.lookAt(xl,$o,this.up),this.quaternion.setFromRotationMatrix(lr),i&&(lr.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(lr),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rp),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mx),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rp),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,yx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new Q(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;vs=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},vl={h:0,s:0,l:0};qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=hx(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=wh(o,s,t+1/3),this.g=wh(o,s,t),this.b=wh(o,s,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=hi){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let n=Pm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return pe.workingToColorSpace(Pn.copy(this),t),Math.round(ge(Pn.r*255,0,255))*65536+Math.round(ge(Pn.g*255,0,255))*256+Math.round(ge(Pn.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,s=Pn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=hi){pe.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,i=Pn.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fr),this.setHSL(Fr.h+t,Fr.s+e,Fr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fr),t.getHSL(vl);let n=vh(Fr.h,vl.h,e),i=vh(Fr.s,vl.s,e),s=vh(Fr.l,vl.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new qt;qt.NAMES=Pm;aa=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zr,this.environmentIntensity=1,this.environmentRotation=new zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new Q,cr=new Q,Eh=new Q,ur=new Q,Js=new Q,Qs=new Q,Pp=new Q,Ah=new Q,Ch=new Q,Rh=new Q,Ph=new Xe,Ih=new Xe,Lh=new Xe,kr=class r{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Oi.subVectors(t,e),i.cross(Oi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Oi.subVectors(i,e),cr.subVectors(n,e),Eh.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(cr),l=Oi.dot(Eh),c=cr.dot(cr),u=cr.dot(Eh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ph,s.x),o.addScaledVector(Ih,s.y),o.addScaledVector(Lh,s.z),o}static isFrontFacing(t,e,n,i){return Oi.subVectors(n,e),cr.subVectors(t,e),Oi.cross(cr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Oi.cross(cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Js.subVectors(i,n),Qs.subVectors(s,n),Ah.subVectors(t,n);let l=Js.dot(Ah),c=Qs.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,i);let u=Js.dot(Ch),d=Qs.dot(Ch);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Js,o);Rh.subVectors(t,s);let f=Js.dot(Rh),p=Qs.dot(Rh);if(p>=0&&f<=p)return e.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Qs,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Pp.subVectors(s,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(Pp,a);let _=1/(m+g+h);return o=g*_,a=h*_,e.copy(n).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vr=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ko),Sl.subVectors(this.max,Ko),js.subVectors(t.a,Ko),to.subVectors(t.b,Ko),eo.subVectors(t.c,Ko),Or.subVectors(to,js),Ur.subVectors(eo,to),ms.subVectors(js,eo);let e=[0,-Or.z,Or.y,0,-Ur.z,Ur.y,0,-ms.z,ms.y,Or.z,0,-Or.x,Ur.z,0,-Ur.x,ms.z,0,-ms.x,-Or.y,Or.x,0,-Ur.y,Ur.x,0,-ms.y,ms.x,0];return!Dh(e,js,to,eo,Sl)||(e=[1,0,0,0,1,0,0,0,1],!Dh(e,js,to,eo,Sl))?!1:(Ml.crossVectors(Or,Ur),e=[Ml.x,Ml.y,Ml.z],Dh(e,js,to,eo,Sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ui=new Q,yl=new Vr,js=new Q,to=new Q,eo=new Q,Or=new Q,Ur=new Q,ms=new Q,Ko=new Q,Sl=new Q,Ml=new Q,gs=new Q;nn=new Q,bl=new _e,Tx=0,Se=class extends Ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tm,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=t!==void 0?Mf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dx(t,this.array)}},la=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ca=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}},We=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},wx=new Vr,Zo=new Q,Nh=new Q,Gr=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Nh)),this.expandByPoint(Zo.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ex=0,Ti=new Ve,Fh=new In,no=new Q,ui=new Vr,Jo=new Vr,mn=new Q,rn=class r extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cx(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ui.min,Jo.min),ui.expandByPoint(mn),mn.addVectors(ui.max,Jo.max),ui.expandByPoint(mn)):(ui.expandByPoint(Jo.min),ui.expandByPoint(Jo.max))}ui.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)mn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(no.fromBufferAttribute(t,c),mn.add(no)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Se(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new Q,l[P]=new Q;let u=new Q,d=new Q,h=new Q,f=new _e,p=new _e,g=new _e,m=new Q,_=new Q;function v(P,C,F){c[P]=c[C]=c[F]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,F),d.sub(u),h.sub(u),p.sub(f),g.sub(f);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(U),a[P].add(m),a[C].add(m),a[F].add(m),l[P].add(_),l[C].add(_),l[F].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let F=T[P],U=F.start,q=F.count;for(let D=U,Y=U+q;D<Y;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new Q,M=new Q,E=new Q,x=new Q;function S(P){E.fromBufferAttribute(i,P),x.copy(E);let C=a[P];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),M.crossVectors(x,C);let U=M.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new Q,s=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)h[p++]=c[f++]}return new Se(h,u,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new Q,Ax=new Q,Cx=new Zt,Bi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oh.subVectors(n,e).cross(Ax.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cx.getNormalMatrix(t),i=this.coplanarPoint(Oh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rx=0,mr=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=go,this.side=Yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Qh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fr=new Q,Uh=new Q,Tl=new Q,wl=new Q,ho=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,e),fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uh.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(Uh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Tl),a=wl.dot(this.direction),l=-wl.dot(Tl),c=wl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Uh).addScaledVector(Tl,h),f}intersectSphere(t,e){if(t.radius<0)return null;fr.subVectors(t.center,this.origin);let n=fr.dot(this.direction),i=fr.dot(fr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,_=n.x-o.x,v=n.y-o.y,T=n.z-o.z,y=Math.abs(l),M=Math.abs(c),E=Math.abs(u),x,S,P,C,F,U,q,D,Y,$,G,lt;if(y>=M&&y>=E?(P=l,U=d,Y=p,lt=_,l>=0?(x=c,S=u,C=h,F=f,q=g,D=m,$=v,G=T):(x=u,S=c,C=f,F=h,q=m,D=g,$=T,G=v)):M>=E?(P=c,U=h,Y=g,lt=v,c>=0?(x=u,S=l,C=f,F=d,q=m,D=p,$=T,G=_):(x=l,S=u,C=d,F=f,q=p,D=m,$=_,G=T)):(P=u,U=f,Y=m,lt=T,u>=0?(x=l,S=c,C=d,F=h,q=p,D=g,$=_,G=v):(x=c,S=l,C=h,F=d,q=g,D=p,$=v,G=_)),P===0)return null;let j=x/P,I=S/P,rt=1/P,At=C-j*U,Bt=F-I*U,nt=q-j*Y,ft=D-I*Y,wt=$-j*lt,Et=G-I*lt,vt=wt*ft-Et*nt,Dt=At*Et-Bt*wt,fe=nt*Bt-ft*At;if(i){if(vt<0||Dt<0||fe<0)return null}else if((vt<0||Dt<0||fe<0)&&(vt>0||Dt>0||fe>0))return null;let Ct=vt+Dt+fe;if(Ct===0)return null;let Gt=rt*(vt*U+Dt*Y+fe*lt);return(Ct>0?Gt<0:Gt>0)?null:this.at(Gt/Ct,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ic=class extends mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zr,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ip=new Ve,_s=new ho,El=new Gr,Lp=new Q,Al=new Q,Cl=new Q,Rl=new Q,Bh=new Q,Pl=new Q,Dp=new Q,Il=new Q,ni=class extends In{constructor(t=new rn,e=new ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Pl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Bh.fromBufferAttribute(d,t),o?Pl.addScaledVector(Bh,u):Pl.addScaledVector(Bh.sub(e),u))}e.add(Pl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),_s.copy(t.ray).recast(t.near),!(El.containsPoint(_s.origin)===!1&&(_s.intersectSphere(El,Lp)===null||_s.origin.distanceToSquared(Lp)>(t.far-t.near)**2))&&(Ip.copy(s).invert(),_s.copy(t.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let E=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=Ll(this,_,t,n,c,u,d,E,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);i=Ll(this,o,t,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let E=y,x=y+1,S=y+2;i=Ll(this,_,t,n,c,u,d,E,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=m,T=m+1,y=m+2;i=Ll(this,o,t,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};rc=class extends Xn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=gn,u=gn,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new Gr,Ix=new _e(.5,.5),Dl=new Q,ys=class{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,s=new Bi,o=new Bi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],g=s[9],m=s[10],_=s[11],v=s[12],T=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-o,f-u,_-p,M-v).normalize(),i[1].setComponents(c+o,f+u,_+p,M+v).normalize(),i[2].setComponents(c+a,f+d,_+g,M+T).normalize(),i[3].setComponents(c-a,f-d,_-g,M-T).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,_-m,M-y).normalize();else if(i[4].setComponents(c-l,f-h,_-m,M-y).normalize(),e===wi)i[5].setComponents(c+l,f+h,_+m,M+y).normalize();else if(e===ia)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Ix.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Dl.x=i.normal.x>0?t.max.x:t.min.x,Dl.y=i.normal.y>0?t.max.y:t.min.y,Dl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new Ve,sc=class r{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Np.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ys),n[i].setFromProjectionMatrix(Np,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ys),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}},oc=class extends mr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new Q,lc=new Q,Fp=new Ve,Qo=new ho,Nl=new Gr,kh=new Q,Op=new Q,cc=class extends In{constructor(t=new rn,e=new oc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ac.fromBufferAttribute(e,i-1),lc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new We(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(i),Nl.radius+=s,t.ray.intersectsSphere(Nl)===!1)return;Fp.copy(i).invert(),Qo.copy(t.ray).applyMatrix4(Fp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=u.getX(g),v=u.getX(g+1),T=Fl(this,t,Qo,l,_,v,g);T&&e.push(T)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(f),_=Fl(this,t,Qo,l,g,m,p-1);_&&e.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=Fl(this,t,Qo,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=Fl(this,t,Qo,l,p-1,f,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Up=new Q,Bp=new Q,ua=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Up.fromBufferAttribute(e,i),Bp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Up.distanceTo(Bp);t.setAttribute("lineDistance",new We(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uc=class extends mr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kp=new Ve,Wh=new ho,Ol=new Gr,Ul=new Q,gr=class extends In{constructor(t=new rn,e=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(i),Ol.radius+=s,t.ray.intersectsSphere(Ol)===!1)return;kp.copy(i).invert(),Wh.copy(t.ray).applyMatrix4(kp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,g=f;p<g;p++){let m=c.getX(p);Ul.fromBufferAttribute(d,m),zp(Ul,m,l,i,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,g=f;p<g;p++)Ul.fromBufferAttribute(d,p),zp(Ul,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};ha=class extends Xn{constructor(t=[],e=bs,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fa=class extends Xn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends Xn{constructor(t,e,n=ki,i,s,o,a=gn,l=gn,c,u=pr,d=1){if(u!==pr&&u!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends _r{constructor(t,e=ki,n=bs,i,s,o=gn,a=gn,l,c=pr){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fo=class r extends rn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(d,2));function p(g,m,_,v,T,y,M,E,x,S,P){let C=y/x,F=M/S,U=y/2,q=M/2,D=E/2,Y=x+1,$=S+1,G=0,lt=0,j=new Q;for(let I=0;I<$;I++){let rt=I*F-q;for(let At=0;At<Y;At++){let Bt=At*C-U;j[g]=Bt*v,j[m]=rt*T,j[_]=D,c.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[_]=E>0?1:-1,u.push(j.x,j.y,j.z),d.push(At/x),d.push(1-I/S),G+=1}}for(let I=0;I<S;I++)for(let rt=0;rt<x;rt++){let At=h+rt+Y*I,Bt=h+rt+Y*(I+1),nt=h+(rt+1)+Y*(I+1),ft=h+(rt+1)+Y*I;l.push(At,Bt,ft),l.push(Bt,nt,ft),lt+=6}a.addGroup(f,lt,P),f+=lt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hr=class r extends rn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let v=_*h-o;for(let T=0;T<c;T++){let y=T*d-s;p.push(y,-v,0),g.push(0,0,1),m.push(T/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let T=v+c*_,y=v+c*(_+1),M=v+1+c*(_+1),E=v+1+c*_;f.push(T,y,E),f.push(y,M,E)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};Im={clone:ws,merge:Ln},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fc=class extends mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Wr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Wr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:s=t,a=2*e-n;break;case Hh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=t,l=2*n-e;break;case Hh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,_=-h*m+2*h*g-h*p,v=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*g+.5*p,y=f*m-f*g;for(let M=0;M!==a;++M)s[M]=_*o[u+M]+v*o[c+M]+T*o[l+M]+y*o[d+M];return s}},mc=class extends Wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},gc=class extends Wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_c=class extends Wr{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*h+p*2,v=d[_],T=d[_+1],y=t*h+p*2,M=u[y],E=u[y+1],x=Ox(n,e,v,M,i);s[p]=Lm(x,g,T,E,m)}return s}};pi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Bl(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Bl(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Bl(this.settings)&&(Hp(this.settings.inTangents,t),Hp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ux(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[h+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Bl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ql;Xr=class extends pi{constructor(t,e,n){super(t,e,n)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=ta;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};xc.prototype.ValueTypeName="color";vc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};vc.prototype.ValueTypeName="number";yc=class extends Wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)fi.slerpFlat(s,0,o,c-a,o,c,l);return s}},ma=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;qr=class extends pi{constructor(t,e,n){super(t,e,n)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=ta;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;Sc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};Sc.prototype.ValueTypeName="vector";Mc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dm=new Mc,bc=class{constructor(t){this.manager=t!==void 0?t:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";kl=new Q,zl=new fi,Yi=new Q,ga=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kl,zl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(kl,zl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Br=new Q,Wp=new _e,Xp=new _e,Wn=class extends ga{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jl*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Br.x,Br.y).multiplyScalar(-t/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-t/Br.z)}getViewSize(t,e){return this.getViewBounds(t,Wp,Xp),e.subVectors(Xp,Wp)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tc=class extends ga{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ro=-90,so=1,po=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wn(ro,so,t,e);i.layers=this.layers,this.add(i);let s=new Wn(ro,so,t,e);s.layers=this.layers,this.add(s);let o=new Wn(ro,so,t,e);o.layers=this.layers,this.add(o);let a=new Wn(ro,so,t,e);a.layers=this.layers,this.add(a);let l=new Wn(ro,so,t,e);l.layers=this.layers,this.add(l);let c=new Wn(ro,so,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wc=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Tf="\\[\\]\\.:\\/",Ux=new RegExp("["+Tf+"]","g"),wf="[^"+Tf+"]",Bx="[^"+Tf.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",wf),zx=/(WCOD+)?/.source.replace("WCOD",Bx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),Hx=new RegExp("^"+kx+zx+Vx+Gx+"$"),Wx=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let e=Hx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Xh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Iw=new Float32Array(1),qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function e0(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Yx(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}function CS(r,t,e,n,i,s){let o=new qt(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=t.get(T,y)}return T}function p(v){let T=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),T=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,T){let y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new ni(new fo(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ws(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AS.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=pe.getTransfer(y.colorSpace)!==Ee,(u!==y||d!==y.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ni(new Hr(2,2),new sn({name:"BackgroundMaterial",uniforms:ws(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pe.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(hu,bf(r)),e.buffers.color.setClear(hu.r,hu.g,hu.b,T,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:g,dispose:_}}function RS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(F,U,q,D,Y){let $=!1,G=d(F,D,q,U);s!==G&&(s=G,c(s.object)),$=f(F,D,q,Y),$&&p(F,D,q,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(F,U,q,D),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return r.createVertexArray()}function c(F){return r.bindVertexArray(F)}function u(F){return r.deleteVertexArray(F)}function d(F,U,q,D){let Y=D.wireframe===!0,$=n[U.id];$===void 0&&($={},n[U.id]=$);let G=F.isInstancedMesh===!0?F.id:0,lt=$[G];lt===void 0&&(lt={},$[G]=lt);let j=lt[q.id];j===void 0&&(j={},lt[q.id]=j);let I=j[Y];return I===void 0&&(I=h(l()),j[Y]=I),I}function h(F){let U=[],q=[],D=[];for(let Y=0;Y<e;Y++)U[Y]=0,q[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,U,q,D){let Y=s.attributes,$=U.attributes,G=0,lt=q.getAttributes();for(let j in lt)if(lt[j].location>=0){let rt=Y[j],At=$[j];if(At===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(At=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(At=F.instanceColor)),rt===void 0||rt.attribute!==At||At&&rt.data!==At.data)return!0;G++}return s.attributesNum!==G||s.index!==D}function p(F,U,q,D){let Y={},$=U.attributes,G=0,lt=q.getAttributes();for(let j in lt)if(lt[j].location>=0){let rt=$[j];rt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor));let At={};At.attribute=rt,rt&&rt.data&&(At.data=rt.data),Y[j]=At,G++}s.attributes=Y,s.attributesNum=G,s.index=D}function g(){let F=s.newAttributes;for(let U=0,q=F.length;U<q;U++)F[U]=0}function m(F){_(F,0)}function _(F,U){let q=s.newAttributes,D=s.enabledAttributes,Y=s.attributeDivisors;q[F]=1,D[F]===0&&(r.enableVertexAttribArray(F),D[F]=1),Y[F]!==U&&(r.vertexAttribDivisor(F,U),Y[F]=U)}function v(){let F=s.newAttributes,U=s.enabledAttributes;for(let q=0,D=U.length;q<D;q++)U[q]!==F[q]&&(r.disableVertexAttribArray(q),U[q]=0)}function T(F,U,q,D,Y,$,G){G===!0?r.vertexAttribIPointer(F,U,q,Y,$):r.vertexAttribPointer(F,U,q,D,Y,$)}function y(F,U,q,D){g();let Y=D.attributes,$=q.getAttributes(),G=U.defaultAttributeValues;for(let lt in $){let j=$[lt];if(j.location>=0){let I=Y[lt];if(I===void 0&&(lt==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),lt==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){let rt=I.normalized,At=I.itemSize,Bt=t.get(I);if(Bt===void 0)continue;let nt=Bt.buffer,ft=Bt.type,wt=Bt.bytesPerElement,Et=ft===r.INT||ft===r.UNSIGNED_INT||I.gpuType===Rc;if(I.isInterleavedBufferAttribute){let vt=I.data,Dt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,fe=I.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ct=0;Ct<j.locationSize;Ct++)_(j.location+Ct,vt.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ct=0;Ct<j.locationSize;Ct++)m(j.location+Ct);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let Ct=0;Ct<j.locationSize;Ct++)T(j.location+Ct,At/j.locationSize,ft,rt,Dt*wt,(fe+At/j.locationSize*Ct)*wt,Et)}else{if(I.isInstancedBufferAttribute){for(let vt=0;vt<j.locationSize;vt++)_(j.location+vt,I.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let vt=0;vt<j.locationSize;vt++)m(j.location+vt);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let vt=0;vt<j.locationSize;vt++)T(j.location+vt,At/j.locationSize,ft,rt,At*wt,At/j.locationSize*vt*wt,Et)}}else if(G!==void 0){let rt=G[lt];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(j.location,rt);break;case 3:r.vertexAttrib3fv(j.location,rt);break;case 4:r.vertexAttrib4fv(j.location,rt);break;default:r.vertexAttrib1fv(j.location,rt)}}}}v()}function M(){P();for(let F in n){let U=n[F];for(let q in U){let D=U[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let U=n[F.id];for(let q in U){let D=U[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F.id]}function x(F){for(let U in n){let q=n[U];for(let D in q){let Y=q[D];if(Y[F.id]===void 0)continue;let $=Y[F.id];for(let G in $)u($[G].object),delete $[G];delete Y[F.id]}}}function S(F){for(let U in n){let q=n[U],D=F.isInstancedMesh===!0?F.id:0,Y=q[D];if(Y!==void 0){for(let $ in Y){let G=Y[$];for(let lt in G)u(G[lt].object),delete G[lt];delete Y[$]}delete q[D],Object.keys(q).length===0&&delete n[U]}}}function P(){C(),o=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function PS(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function IS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Gi&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==zi&&!S&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:M,samples:E}}function LS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Bi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,T=v*4,y=_.clippingState||null;l.value=y,y=u(p,h,T,f);for(let M=0;M!==T;++M)y[M]=e[M];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let T=0,y=f;T!==g;++T,y+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Fm(r,t,e){return new Ca(r,{minFilter:xr,generateMipmaps:t,type:Vi,colorSpace:ea,depthBuffer:e})}function Ra(r,t,e){return new sn({name:r,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:qn,blending:Ss,depthTest:!1,depthWrite:!1})}function BS(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function kS(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function zS(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NS}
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
	`)}function Om(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Um(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VS(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ec||f===Ac)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new Ca(p.height);return g.fromEquirectangularTexture(r,h),t.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ec||f===Ac,g=f===bs||f===_o;if(p||g){let m=e.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new du(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new du(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Ec?h.mapping=bs:f===Ac&&(h.mapping=_o),h}function l(h){let f=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function GS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jo("WebGLRenderer: "+n+" extension not supported."),i}}}function HS(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=s.get(p);g&&(t.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)t.update(g[m],r.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,T=m.count>=65535?ca:la,y=new T(Math.ceil(v/3)*6,1),M=y.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,P=0;S<v;S+=3){let C=x[S+0],F=x[S+1],U=x[S+2];M[P++]=C,M[P++]=F,M[P++]=F,M[P++]=U,M[P++]=U,M[P++]=C}}else{_=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,C=x+1,F=x+2;M[S++]=P,M[S++]=C,M[S++]=C,M[S++]=F,M[S++]=F,M[S++]=P}}y.version=_;let E=s.get(p);E&&t.remove(E),s.set(p,y)}function h(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function WS(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function XS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qS(r,t,e){let n=new WeakMap,i=new Xe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*M*4*d),x=new sa(E,y,M,d);x.type=zi,x.needsUpdate=!0;let S=T*4;for(let C=0;C<d;C++){let F=m[C],U=_[C],q=v[C],D=y*M*4*C;for(let Y=0;Y<F.count;Y++){let $=Y*S;f===!0&&(i.fromBufferAttribute(F,Y),E[D+$+0]=i.x,E[D+$+1]=i.y,E[D+$+2]=i.z,E[D+$+3]=0),p===!0&&(i.fromBufferAttribute(U,Y),E[D+$+4]=i.x,E[D+$+5]=i.y,E[D+$+6]=i.z,E[D+$+7]=0),g===!0&&(i.fromBufferAttribute(q,Y),E[D+$+8]=i.x,E[D+$+9]=i.y,E[D+$+10]=i.z,E[D+$+11]=q.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new _e(y,M)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function YS(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function KS(r,t,e,n,i,s){let o=new di(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new rn;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ni(u,d),f=new Tc(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,T=[],y=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(M,E)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;let E=o.width,x=o.height;T.length>0&&a===null&&(a=new di(E,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new di(E,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&T.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new _r(E,x),s===!0&&(c.format=vr,c.type=Ts)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<T.length;P++){let C=T[P];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,E){if(m||M.toneMapping===Ji&&T.length===0)return!1;if(v=E,E!==null){let x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Ji,!0},this.hasRenderPass=function(){return y},this.end=function(M,E){M.toneMapping=_,m=!0;let x=o,S=a;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(M,S,x,E),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,d.defines={},pe.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");let P=$S[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function yo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Bm[i];if(s===void 0&&(s=new Float32Array(i),Bm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function cn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function un(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function mu(r,t){let e=km[t];e===void 0&&(e=new Int32Array(t),km[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ZS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function JS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2fv(this.addr,t),un(e,t)}}function QS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;r.uniform3fv(this.addr,t),un(e,t)}}function jS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4fv(this.addr,t),un(e,t)}}function tM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(cn(e,n))return;Gm.set(n),r.uniformMatrix2fv(this.addr,!1,Gm),un(e,n)}}function eM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(cn(e,n))return;Vm.set(n),r.uniformMatrix3fv(this.addr,!1,Vm),un(e,n)}}function nM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(cn(e,n))return;zm.set(n),r.uniformMatrix4fv(this.addr,!1,zm),un(e,n)}}function iM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function rM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2iv(this.addr,t),un(e,t)}}function sM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3iv(this.addr,t),un(e,t)}}function oM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4iv(this.addr,t),un(e,t)}}function aM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function lM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;r.uniform2uiv(this.addr,t),un(e,t)}}function cM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;r.uniform3uiv(this.addr,t),un(e,t)}}function uM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;r.uniform4uiv(this.addr,t),un(e,t)}}function gu(r){return r.version===0&&(r.compareFunction=vf,r.needsUpdate=!0),r}function hM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=gu(o0):s=s0,e.setTexture2D(t||s,i)}function fM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||c0,i)}function dM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=gu(a0):s=u0,e.setTextureCube(t||s,i)}function pM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||l0,i)}function mM(r){switch(r){case 5126:return ZS;case 35664:return JS;case 35665:return QS;case 35666:return jS;case 35674:return tM;case 35675:return eM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return sM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(r,t){r.uniform1fv(this.addr,t)}function _M(r,t){let e=yo(t,this.size,2);r.uniform2fv(this.addr,e)}function xM(r,t){let e=yo(t,this.size,3);r.uniform3fv(this.addr,e)}function vM(r,t){let e=yo(t,this.size,4);r.uniform4fv(this.addr,e)}function yM(r,t){let e=yo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function SM(r,t){let e=yo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function MM(r,t){let e=yo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function bM(r,t){r.uniform1iv(this.addr,t)}function TM(r,t){r.uniform2iv(this.addr,t)}function wM(r,t){r.uniform3iv(this.addr,t)}function EM(r,t){r.uniform4iv(this.addr,t)}function AM(r,t){r.uniform1uiv(this.addr,t)}function CM(r,t){r.uniform2uiv(this.addr,t)}function RM(r,t){r.uniform3uiv(this.addr,t)}function PM(r,t){r.uniform4uiv(this.addr,t)}function IM(r,t,e){let n=this.cache,i=t.length,s=mu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=gu(o0):o=s0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function LM(r,t,e){let n=this.cache,i=t.length,s=mu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||c0,s[o])}function DM(r,t,e){let n=this.cache,i=t.length,s=mu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=gu(a0):o=u0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function NM(r,t,e){let n=this.cache,i=t.length,s=mu(e,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||l0,s[o])}function FM(r){switch(r){case 5126:return gM;case 35664:return _M;case 35665:return xM;case 35666:return vM;case 35674:return yM;case 35675:return SM;case 35676:return MM;case 5124:case 35670:return bM;case 35667:case 35671:return TM;case 35668:case 35672:return wM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return CM;case 36295:return RM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return NM}}function Hm(r,t){r.seq.push(t),r.map[t.id]=t}function OM(r,t,e){let n=r.name,i=n.length;for(Cf.lastIndex=0;;){let s=Cf.exec(n),o=Cf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hm(e,c===void 0?new Pf(a,r,t):new If(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Lf(a),Hm(e,d)),e=d}}}function Wm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}function kM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function zM(r){pe._getMatrix(Xm,pe.workingColorSpace,r);let t=`mat3( ${Xm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case na:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function qm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+kM(r.getShaderSource(t),a)}else return s}function VM(r,t){let e=zM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function HM(r,t){let e=GM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function WM(){pe.getLuminanceCoefficients(fu);let r=fu.x.toFixed(4),t=fu.y.toFixed(4),e=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function qM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function YM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Aa(r){return r!==""}function Ym(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $m(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Df(r){return r.replace($M,KM)}function KM(r,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Df(e)}function Km(r){return r.replace(ZM,JM)}function JM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zm(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jM(r){return QM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function e1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function i1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":n1[r.combine]||"ENVMAP_BLENDING_NONE"}function r1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e1(e),d=i1(e),h=XM(e),f=qM(s),p=i.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Aa).join(`
`),m.length>0&&(m+=`
`)):(g=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),m=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?se.tonemapping_pars_fragment:"",e.toneMapping!==Ji?HM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,VM("linearToOutputTexel",e.outputColorSpace),WM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Df(o),o=Ym(o,e),o=$m(o,e),a=Df(a),a=Ym(a,e),a=$m(a,e),o=Km(o),a=Km(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,T=_+m+a,y=Wm(i,i.VERTEX_SHADER,v),M=Wm(i,i.FRAGMENT_SHADER,T);i.attachShader(p,y),i.attachShader(p,M),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(y)||"",q=i.getShaderInfoLog(M)||"",D=F.trim(),Y=U.trim(),$=q.trim(),G=!0,lt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,M);else{let j=qm(i,y,"vertex"),I=qm(i,M,"fragment");$t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+j+`
`+I)}else D!==""?Wt("WebGLProgram: Program Info Log:",D):(Y===""||$==="")&&(lt=!1);lt&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:Y,prefix:g},fragmentShader:{log:$,prefix:m}})}i.deleteShader(y),i.deleteShader(M),x=new vo(i,p),S=YM(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,UM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=BM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}function o1(r){return r===$r||r===ba||r===Ta}function a1(r,t,e,n,i,s){let o=new oa,a=new Nf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,C,F,U){let q=C.fog,D=F.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||Y,$),lt=h[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let I=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=I!==void 0?I.length:0,At=0;D.morphAttributes.position!==void 0&&(At=1),D.morphAttributes.normal!==void 0&&(At=2),D.morphAttributes.color!==void 0&&(At=3);let Bt,nt,ft,wt;if(lt){let O=ji[lt];Bt=O.vertexShader,nt=O.fragmentShader}else{Bt=x.vertexShader,nt=x.fragmentShader;let O=a.getVertexShaderStage(x),xt=a.getFragmentShaderStage(x);a.update(x,O,xt),ft=O.id,wt=xt.id}let Et=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,Ct=!!x.map,Gt=!!x.matcap,Nt=!!G,kt=Nt&&G.isPMREMTexture===!0,ce=!!x.aoMap,ee=!!x.lightMap,tt=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,be=!!x.displacementMap,me=!!x.emissiveMap,te=!!x.metalnessMap,Te=!!x.roughnessMap,Ce=x.anisotropy>0,V=x.clearcoat>0,he=x.diffuseRoughness>0,ue=x.dispersion>0,Vt=x.retroreflectivity>0,dt=x.iridescence>0,re=x.sheen>0,Lt=x.transmission>0,zt=Ce&&!!x.anisotropyMap,R=V&&!!x.clearcoatMap,b=V&&!!x.clearcoatNormalMap,X=V&&!!x.clearcoatRoughnessMap,pt=he&&!!x.diffuseRoughnessMap,ct=dt&&!!x.iridescenceMap,gt=dt&&!!x.iridescenceThicknessMap,bt=re&&!!x.sheenColorMap,J=re&&!!x.sheenRoughnessMap,ot=!!x.specularMap,_t=!!x.specularColorMap,N=!!x.specularIntensityMap,st=Lt&&!!x.transmissionMap,it=Lt&&!!x.thicknessMap,yt=!!x.gradientMap,mt=!!x.alphaMap,St=x.alphaTest>0,z=!!x.alphaHash,L=!!x.extensions,Z=Ji;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Z=r.toneMapping);let K=kt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ht={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:nt,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,outputColorSpace:Et===null?r.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Gt,envMap:Nt,envMapMode:Nt&&G.mapping,envMapPMREM:kt,envMapMaxLod:kt?K.length-1:null,envMapSize:kt?K[0].width:null,aoMap:ce,lightMap:ee,bumpMap:tt,normalMap:jt,displacementMap:be,emissiveMap:me,normalMapObjectSpace:jt&&x.normalMapType===_m,normalMapTangentSpace:jt&&x.normalMapType===gf,packedNormalMap:jt&&x.normalMapType===gf&&o1(x.normalMap.format),metalnessMap:te,roughnessMap:Te,anisotropy:Ce,anisotropyMap:zt,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:he,diffuseRoughnessMap:pt,dispersion:ue,retroreflection:Vt,iridescence:dt,iridescenceMap:ct,iridescenceThicknessMap:gt,sheen:re,sheenColorMap:bt,sheenRoughnessMap:J,specularMap:ot,specularColorMap:_t,specularIntensityMap:N,transmission:Lt,transmissionMap:st,thicknessMap:it,gradientMap:yt,opaque:x.transparent===!1&&x.blending===go&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:St,alphaHash:z,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:ce&&f(x.aoMap.channel),lightMapUv:ee&&f(x.lightMap.channel),bumpMapUv:tt&&f(x.bumpMap.channel),normalMapUv:jt&&f(x.normalMap.channel),displacementMapUv:be&&f(x.displacementMap.channel),emissiveMapUv:me&&f(x.emissiveMap.channel),metalnessMapUv:te&&f(x.metalnessMap.channel),roughnessMapUv:Te&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:ot&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:st&&f(x.transmissionMap.channel),thicknessMapUv:it&&f(x.thicknessMap.channel),alphaMapUv:mt&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(jt||Ce),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ct||mt),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(O=>O.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Z,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zi,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:L&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),_(S,x),S.push(r.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],P;if(S){let C=ji[S];P=Im.clone(C.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new r1(r,S,x,i),c.push(P),u.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:E}}function l1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function c1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Jm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Qm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,g,m,_){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},r[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=m,v.group=_),t++,v}function l(h,f,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,g,m,_);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):e.push(T)}function c(h,f,p,g,m,_){let v=a(h,f,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||c1),n.length>1&&n.sort(f||Jm),i.length>1&&i.sort(f||Jm)}function d(){for(let h=t,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function u1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Qm,r.set(n,[o])):i>=s.length?(o=new Qm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function h1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new qt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[t.id]=e,e}}}function f1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}function p1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function m1(r){let t=new h1,e=f1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let i=new Q,s=new Ve,o=new Ve;function a(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,g=0,m=0,_=0,v=0,T=0,y=0,M=0,E=0,x=0,S=0,P=0,C=0;c.sort(p1);for(let U=0,q=c.length;U<q;U++){let D=c[U],Y=D.color,$=D.intensity,G=D.distance,lt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===$r?lt=D.shadow.map.texture:lt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=Y.r*$,d+=Y.g*$,h+=Y.b*$;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],$);C++}else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,rt=e.get(D);rt.shadowIntensity=I.intensity,rt.shadowBias=I.bias,rt.shadowNormalBias=I.normalBias,rt.shadowRadius=I.radius,rt.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=lt;let At=I.getViewportCount();for(let Bt=0;Bt<At;Bt++)n.sunShadowMatrix[g+Bt]=I.getMatrix(Bt),n.sunShadowCascade[g+Bt]=I._cascadeData[Bt];g+=At,p++}n.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,rt=e.get(D);rt.shadowIntensity=I.intensity,rt.shadowBias=I.bias,rt.shadowNormalBias=I.normalBias,rt.shadowRadius=I.radius,rt.shadowMapSize=I.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(Y).multiplyScalar($),j.distance=G,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;let I=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,I.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=I.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=I.intensity,rt.shadowBias=I.bias,rt.shadowNormalBias=I.normalBias,rt.shadowRadius=I.radius,rt.shadowMapSize=I.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=lt,x++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(Y).multiplyScalar($),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=j,T++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let I=D.shadow,rt=e.get(D);rt.shadowIntensity=I.intensity,rt.shadowBias=I.bias,rt.shadowNormalBias=I.normalBias,rt.shadowRadius=I.radius,rt.shadowMapSize=I.mapSize,rt.shadowCameraNear=I.camera.near,rt.shadowCameraFar=I.camera.far,n.pointShadow[_]=rt,n.pointShadowMap[_]=lt,n.pointShadowMatrix[_]=D.shadow.matrix,E++}n.point[_]=j,_++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar($),j.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[y]=j,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==_||F.spotLength!==v||F.rectAreaLength!==T||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==M||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==S||F.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=_,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,F.sunLength=f,F.directionalLength=m,F.pointLength=_,F.spotLength=v,F.rectAreaLength=T,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=M,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=S,F.numLightProbes=C,n.version=d1++)}function l(c,u){let d=0,h=0,f=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),h++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),o.identity(),s.copy(y.matrixWorld),s.premultiply(_),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function jm(r){let t=new m1(r),e=[],n=[],i=[];function s(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new jm(r),t.set(i,[a])):s>=o.length?(a=new jm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function S1(r,t,e){let n=new ys,i=new _e,s=new _e,o=new Xe,a=new fc,l=new dc,c={},u=e.maxTextureSize,d={[Yr]:qn,[qn]:Yr,[Zi]:Zi},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:_1,fragmentShader:x1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new rn;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ni(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let _=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===$p&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ss),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=_!==this.type;q&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=E.length;D<Y;D++){let $=E[D],G=$.shadow;if(G===void 0){Wt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let lt=G.getFrameExtents();i.multiply(lt),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/lt.x),i.x=s.x*lt.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/lt.y),i.y=s.y*lt.y,G.mapSize.y=s.y));let j=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mo){if($.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new di(i.x,i.y,{format:$r,type:Vi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new _r(i.x,i.y,zi),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=pr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else $.isPointLight?(G.map=new Ca(i.x),G.map.depthTexture=new da(i.x,ki)):(G.map=new di(i.x,i.y),G.map.depthTexture=new _r(i.x,i.y,ki)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=pr,this.type===_a?(G.map.depthTexture.compareFunction=j?xf:_f,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let I=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let At=0;At<I;At++){let Bt=G.getCamera(At);if($.isPointLight){let nt=G.camera,ft=G.matrix,wt=$.distance||nt.far;wt!==nt.far&&(nt.far=wt,nt.updateProjectionMatrix()),Ea.setFromMatrixPosition($.matrixWorld),nt.position.copy(Ea),Rf.copy(nt.position),Rf.add(v1[At]),nt.up.copy(y1[At]),nt.lookAt(Rf),nt.updateMatrixWorld(),ft.makeTranslation(-Ea.x,-Ea.y,-Ea.z),t0.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(t0,nt.coordinateSystem,nt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,At),r.clear();else{At===0&&(r.setRenderTarget(G.map),r.clear());let nt=G.getViewport(At);o.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),U.viewport(o)}n=G.getFrustum(At),y(x,S,Bt,$,rt,this.type)}G.isPointLightShadow!==!0&&this.type===mo&&v(G,S),G.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(P,C,F)};function v(E,x){let S=t.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new di(i.x,i.y,{format:$r,type:Vi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,S,h,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,S,f,g,null)}function T(E,x,S,P){let C=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,q=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let Y=D[q];Y===void 0&&(Y=C.clone(),D[q]=Y,x.addEventListener("dispose",M)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,P===mo?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=r.properties.get(C);U.light=S}return C}function y(E,x,S,P,C,F){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===mo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),Y=E.material;if(Array.isArray(Y)){let $=D.groups;for(let G=0,lt=$.length;G<lt;G++){let j=$[G],I=Y[j.materialIndex];if(I&&I.visible){let rt=T(E,I,P,F);E.onBeforeShadow(r,E,x,S,D,rt,j),r.renderBufferDirect(S,null,D,rt,E,j),E.onAfterShadow(r,E,x,S,D,rt,j)}}}else if(Y.visible){let $=T(E,Y,P,F);E.onBeforeShadow(r,E,x,S,D,$,null),r.renderBufferDirect(S,null,D,$,E,null),E.onAfterShadow(r,E,x,S,D,$,null)}}let q=E.children;for(let D=0,Y=q.length;D<Y;D++)y(q[D],x,S,P,C,F)}function M(E){E.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function M1(r,t){function e(){let N=!1,st=new Xe,it=null,yt=new Xe(0,0,0,0);return{setMask:function(mt){it!==mt&&!N&&(r.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){N=mt},setClear:function(mt,St,z,L,Z){Z===!0&&(mt*=L,St*=L,z*=L),st.set(mt,St,z,L),yt.equals(st)===!1&&(r.clearColor(mt,St,z,L),yt.copy(st))},reset:function(){N=!1,it=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,it=null,yt=null,mt=null;return{setReversed:function(St){if(st!==St){let z=t.get("EXT_clip_control");St?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),st=St;let L=mt;mt=null,this.setClear(L)}},getReversed:function(){return st},setTest:function(St){St?vt(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(St){it!==St&&!N&&(r.depthMask(St),it=St)},setFunc:function(St){if(st&&(St=Cm[St]),yt!==St){switch(St){case Hl:r.depthFunc(r.NEVER);break;case Wl:r.depthFunc(r.ALWAYS);break;case Xl:r.depthFunc(r.LESS);break;case ao:r.depthFunc(r.LEQUAL);break;case ql:r.depthFunc(r.EQUAL);break;case Yl:r.depthFunc(r.GEQUAL);break;case $l:r.depthFunc(r.GREATER);break;case Kl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}yt=St}},setLocked:function(St){N=St},setClear:function(St){mt!==St&&(mt=St,st&&(St=1-St),r.clearDepth(St))},reset:function(){N=!1,it=null,yt=null,mt=null,st=!1}}}function i(){let N=!1,st=null,it=null,yt=null,mt=null,St=null,z=null,L=null,Z=null;return{setTest:function(K){N||(K?vt(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(K){st!==K&&!N&&(r.stencilMask(K),st=K)},setFunc:function(K,ht,O){(it!==K||yt!==ht||mt!==O)&&(r.stencilFunc(K,ht,O),it=K,yt=ht,mt=O)},setOp:function(K,ht,O){(St!==K||z!==ht||L!==O)&&(r.stencilOp(K,ht,O),St=K,z=ht,L=O)},setLocked:function(K){N=K},setClear:function(K){Z!==K&&(r.clearStencil(K),Z=K)},reset:function(){N=!1,st=null,it=null,yt=null,mt=null,St=null,z=null,L=null,Z=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,T=null,y=null,M=null,E=null,x=null,S=new qt(0,0,0),P=0,C=!1,F=null,U=null,q=null,D=null,Y=null,$=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,lt=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=lt>=1):j.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=lt>=2);let I=null,rt={},At=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),nt=new Xe().fromArray(At),ft=new Xe().fromArray(Bt);function wt(N,st,it,yt){let mt=new Uint8Array(4),St=r.createTexture();r.bindTexture(N,St),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let z=0;z<it;z++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,yt,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(st+z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return St}let Et={};Et[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(r.DEPTH_TEST),o.setFunc(ao),tt(!1),jt(Yh),vt(r.CULL_FACE),ce(Ss);function vt(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function Dt(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function fe(N,st){return h[N]!==st?(r.bindFramebuffer(N,st),h[N]=st,N===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=st),N===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Ct(N,st){let it=p,yt=!1;if(N){it=f.get(st),it===void 0&&(it=[],f.set(st,it));let mt=N.textures;if(it.length!==mt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let St=0,z=mt.length;St<z;St++)it[St]=r.COLOR_ATTACHMENT0+St;it.length=mt.length,yt=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,yt=!0);yt&&r.drawBuffers(it)}function Gt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let Nt={[Ms]:r.FUNC_ADD,[Zp]:r.FUNC_SUBTRACT,[Jp]:r.FUNC_REVERSE_SUBTRACT};Nt[Qp]=r.MIN,Nt[jp]=r.MAX;let kt={[tm]:r.ZERO,[em]:r.ONE,[nm]:r.SRC_COLOR,[Jh]:r.SRC_ALPHA,[lm]:r.SRC_ALPHA_SATURATE,[om]:r.DST_COLOR,[rm]:r.DST_ALPHA,[im]:r.ONE_MINUS_SRC_COLOR,[Qh]:r.ONE_MINUS_SRC_ALPHA,[am]:r.ONE_MINUS_DST_COLOR,[sm]:r.ONE_MINUS_DST_ALPHA,[cm]:r.CONSTANT_COLOR,[um]:r.ONE_MINUS_CONSTANT_COLOR,[hm]:r.CONSTANT_ALPHA,[fm]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(N,st,it,yt,mt,St,z,L,Z,K){if(N===Ss){m===!0&&(Dt(r.BLEND),m=!1);return}if(m===!1&&(vt(r.BLEND),m=!0),N!==Kp){if(N!==_||K!==C){if((v!==Ms||M!==Ms)&&(r.blendEquation(r.FUNC_ADD),v=Ms,M=Ms),K)switch(N){case go:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $h:r.blendFunc(r.ONE,r.ONE);break;case Kh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case go:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $h:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Kh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}T=null,y=null,E=null,x=null,S.set(0,0,0),P=0,_=N,C=K}return}mt=mt||st,St=St||it,z=z||yt,(st!==v||mt!==M)&&(r.blendEquationSeparate(Nt[st],Nt[mt]),v=st,M=mt),(it!==T||yt!==y||St!==E||z!==x)&&(r.blendFuncSeparate(kt[it],kt[yt],kt[St],kt[z]),T=it,y=yt,E=St,x=z),(L.equals(S)===!1||Z!==P)&&(r.blendColor(L.r,L.g,L.b,Z),S.copy(L),P=Z),_=N,C=!1}function ee(N,st){N.side===Zi?Dt(r.CULL_FACE):vt(r.CULL_FACE);let it=N.side===qn;st&&(it=!it),tt(it),N.blending===go&&N.transparent===!1?ce(Ss):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){F!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),F=N)}function jt(N){N!==qp?(vt(r.CULL_FACE),N!==U&&(N===Yh?r.cullFace(r.BACK):N===Yp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),U=N}function be(N){N!==q&&(G&&r.lineWidth(N),q=N)}function me(N,st,it){N?(vt(r.POLYGON_OFFSET_FILL),(D!==st||Y!==it)&&(D=st,Y=it,o.getReversed()&&(st=-st,it=-it),r.polygonOffset(st,it))):Dt(r.POLYGON_OFFSET_FILL)}function te(N){N?vt(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function Te(N){N===void 0&&(N=r.TEXTURE0+$-1),I!==N&&(r.activeTexture(N),I=N)}function Ce(N,st,it){it===void 0&&(I===null?it=r.TEXTURE0+$-1:it=I);let yt=rt[it];yt===void 0&&(yt={type:void 0,texture:void 0},rt[it]=yt),(yt.type!==N||yt.texture!==st)&&(I!==it&&(r.activeTexture(it),I=it),r.bindTexture(N,st||Et[N]),yt.type=N,yt.texture=st)}function V(){let N=rt[I];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function he(){try{r.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ue(){try{r.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Vt(){try{r.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function dt(){try{r.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function re(){try{r.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Lt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function zt(){try{r.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function R(){try{r.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function b(){try{r.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function X(){try{r.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function pt(N){return d[N]!==void 0?d[N]:r.getParameter(N)}function ct(N,st){d[N]!==st&&(r.pixelStorei(N,st),d[N]=st)}function gt(N){nt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function bt(N){ft.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function J(N,st){let it=c.get(st);it===void 0&&(it=new WeakMap,c.set(st,it));let yt=it.get(N);yt===void 0&&(yt=r.getUniformBlockIndex(st,N.name),r.uniformBlockBinding(st,yt,yt),it.set(N,yt))}function ot(N,st,it){let mt=c.get(st).get(N);l[mt]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,mt,it),l[mt]=it)}function _t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,rt={},h={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,T=null,y=null,M=null,E=null,x=null,S=new qt(0,0,0),P=0,C=!1,F=null,U=null,q=null,D=null,Y=null,nt.set(0,0,r.canvas.width,r.canvas.height),ft.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:vt,disable:Dt,bindFramebuffer:fe,drawBuffers:Ct,useProgram:Gt,setBlending:ce,setMaterial:ee,setFlipSided:tt,setCullFace:jt,setLineWidth:be,setPolygonOffset:me,setScissorTest:te,activeTexture:Te,bindTexture:Ce,unbindTexture:V,compressedTexImage2D:he,compressedTexImage3D:ue,texImage2D:b,texImage3D:X,pixelStorei:ct,getParameter:pt,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:zt,texStorage3D:R,texSubImage2D:Vt,texSubImage3D:dt,compressedTexSubImage2D:re,compressedTexSubImage3D:Lt,scissor:gt,viewport:bt,reset:_t}}function b1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return m?new OffscreenCanvas(R,b):ra("canvas")}function v(R,b,X){let pt=1,ct=zt(R);if((ct.width>X||ct.height>X)&&(pt=X/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor(pt*ct.width),bt=Math.floor(pt*ct.height);h===void 0&&(h=_(gt,bt));let J=b?_(gt,bt):h;return J.width=gt,J.height=bt,J.getContext("2d").drawImage(R,0,0,gt,bt),Wt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+gt+"x"+bt+")."),J}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function T(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(R,b,X,pt,ct,gt=!1){if(R!==null){if(r[R]!==void 0)return r[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;pt&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===r.RED&&(X===r.FLOAT&&(J=r.R32F),X===r.HALF_FLOAT&&(J=r.R16F),X===r.UNSIGNED_BYTE&&(J=r.R8),X===r.UNSIGNED_SHORT&&bt&&(J=bt.R16_EXT),X===r.SHORT&&bt&&(J=bt.R16_SNORM_EXT)),b===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.R8UI),X===r.UNSIGNED_SHORT&&(J=r.R16UI),X===r.UNSIGNED_INT&&(J=r.R32UI),X===r.BYTE&&(J=r.R8I),X===r.SHORT&&(J=r.R16I),X===r.INT&&(J=r.R32I)),b===r.RG&&(X===r.FLOAT&&(J=r.RG32F),X===r.HALF_FLOAT&&(J=r.RG16F),X===r.UNSIGNED_BYTE&&(J=r.RG8),X===r.UNSIGNED_SHORT&&bt&&(J=bt.RG16_EXT),X===r.SHORT&&bt&&(J=bt.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RG8UI),X===r.UNSIGNED_SHORT&&(J=r.RG16UI),X===r.UNSIGNED_INT&&(J=r.RG32UI),X===r.BYTE&&(J=r.RG8I),X===r.SHORT&&(J=r.RG16I),X===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGB8UI),X===r.UNSIGNED_SHORT&&(J=r.RGB16UI),X===r.UNSIGNED_INT&&(J=r.RGB32UI),X===r.BYTE&&(J=r.RGB8I),X===r.SHORT&&(J=r.RGB16I),X===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),X===r.UNSIGNED_INT&&(J=r.RGBA32UI),X===r.BYTE&&(J=r.RGBA8I),X===r.SHORT&&(J=r.RGBA16I),X===r.INT&&(J=r.RGBA32I)),b===r.RGB&&(X===r.UNSIGNED_SHORT&&bt&&(J=bt.RGB16_EXT),X===r.SHORT&&bt&&(J=bt.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),b===r.RGBA){let ot=gt?na:pe.getTransfer(ct);X===r.FLOAT&&(J=r.RGBA32F),X===r.HALF_FLOAT&&(J=r.RGBA16F),X===r.UNSIGNED_BYTE&&(J=ot===Ee?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&bt&&(J=bt.RGBA16_EXT),X===r.SHORT&&bt&&(J=bt.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,b){let X;return R?b===null||b===ki||b===Ts?X=r.DEPTH24_STENCIL8:b===zi?X=r.DEPTH32F_STENCIL8:b===xo&&(X=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===Ts?X=r.DEPTH_COMPONENT24:b===zi?X=r.DEPTH_COMPONENT32F:b===xo&&(X=r.DEPTH_COMPONENT16),X}function S(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),g.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),g.unregister(b))}function F(R){q(R.target)}function U(R){D(R.target)}function q(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",U),C(R),lt(R)}function Y(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):q(b))}p.clear(),d.clear()}function $(R){let b=n.get(R);if(b.__webglInit===void 0)return;let X=R.source,pt=f.get(X);if(pt){let ct=pt[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(R),Object.keys(pt).length===0&&f.delete(X)}n.remove(R)}function G(R){let b=n.get(R);r.deleteTexture(b.__webglTexture);let X=R.source,pt=f.get(X);delete pt[b.__cacheKey],o.memory.textures--}function lt(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&q(X),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let gt=0;gt<b.__webglFramebuffer[ct].length;gt++)r.deleteFramebuffer(b.__webglFramebuffer[ct][gt]);else r.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)r.deleteFramebuffer(b.__webglFramebuffer[ct]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pt=R.textures;for(let ct=0,gt=pt.length;ct<gt;ct++){let bt=n.get(pt[ct]);bt.__webglTexture&&(r.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(pt[ct])}n.remove(R)}let j=0;function I(){j=0}function rt(){return j}function At(R){j=R}function Bt(){let R=j;return R>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,R}function nt(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ft(R,b){let X=n.get(R);if(R.isVideoTexture&&re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let pt=R.image;if(pt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+b)}function wt(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ee(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+b)}function Et(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ee(X,R,b);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+b)}function vt(R,b){let X=n.get(R);if(R.version>0&&X.__version!==R.version){tt(X,R,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+b)}let Dt={[Zl]:r.REPEAT,[$i]:r.CLAMP_TO_EDGE,[Jl]:r.MIRRORED_REPEAT},fe={[gn]:r.NEAREST,[mm]:r.NEAREST_MIPMAP_NEAREST,[xa]:r.NEAREST_MIPMAP_LINEAR,[_n]:r.LINEAR,[Cc]:r.LINEAR_MIPMAP_NEAREST,[xr]:r.LINEAR_MIPMAP_LINEAR},Ct={[vm]:r.NEVER,[vf]:r.ALWAYS,[ym]:r.LESS,[_f]:r.LEQUAL,[Sm]:r.EQUAL,[xf]:r.GEQUAL,[Mm]:r.GREATER,[bm]:r.NOTEQUAL};function Gt(R,b){if(b.type===zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Cc||b.magFilter===xa||b.magFilter===xr||b.minFilter===_n||b.minFilter===Cc||b.minFilter===xa||b.minFilter===xr)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Dt[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Dt[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Dt[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,fe[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==xa&&b.minFilter!==xr||b.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let pt=b.source,ct=f.get(pt);ct===void 0&&(ct={},f.set(pt,ct));let gt=nt(b);if(gt!==R.__cacheKey){ct[gt]===void 0&&(ct[gt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ct[gt].usedTimes++;let bt=ct[R.__cacheKey];bt!==void 0&&(ct[R.__cacheKey].usedTimes--,bt.usedTimes===0&&G(b)),R.__cacheKey=gt,R.__webglTexture=ct[gt].texture}return X}function kt(R,b,X){return Math.floor(Math.floor(R/X)/b)}function ce(R,b,X,pt){let gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,X,pt,b.data);else{gt.sort((N,st)=>N.start-st.start);let bt=0;for(let N=1;N<gt.length;N++){let st=gt[bt],it=gt[N],yt=st.start+st.count,mt=kt(it.start,b.width,4),St=kt(st.start,b.width,4);it.start<=yt+1&&mt===St&&kt(it.start+it.count-1,b.width,4)===mt?st.count=Math.max(st.count,it.start+it.count-st.start):(++bt,gt[bt]=it)}gt.length=bt+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),ot=e.getParameter(r.UNPACK_SKIP_PIXELS),_t=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let N=0,st=gt.length;N<st;N++){let it=gt[N],yt=Math.floor(it.start/4),mt=Math.ceil(it.count/4),St=yt%b.width,z=Math.floor(yt/b.width),L=mt,Z=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,St),e.pixelStorei(r.UNPACK_SKIP_ROWS,z),e.texSubImage2D(r.TEXTURE_2D,0,St,z,L,Z,X,pt,b.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t)}}function ee(R,b,X){let pt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=r.TEXTURE_3D);let ct=Nt(R,b),gt=b.source;e.bindTexture(pt,R.__webglTexture,r.TEXTURE0+X);let bt=n.get(gt);if(gt.version!==bt.__version||ct===!0){if(e.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Z=pe.getPrimaries(pe.workingColorSpace),K=b.colorSpace===yr?null:pe.getPrimaries(b.colorSpace),ht=b.colorSpace===yr||Z===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let ot=v(b.image,!1,i.maxTextureSize);ot=Lt(b,ot);let _t=s.convert(b.format,b.colorSpace),N=s.convert(b.type),st=E(b.internalFormat,_t,N,b.normalized,b.colorSpace,b.isVideoTexture);Gt(pt,b);let it,yt=b.mipmaps,mt=b.isVideoTexture!==!0,St=bt.__version===void 0||ct===!0,z=gt.dataReady,L=S(b,ot);if(b.isDepthTexture)st=x(b.format===vr,b.type),St&&(mt?e.texStorage2D(r.TEXTURE_2D,1,st,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,st,ot.width,ot.height,0,_t,N,null));else if(b.isDataTexture)if(yt.length>0){mt&&St&&e.texStorage2D(r.TEXTURE_2D,L,st,yt[0].width,yt[0].height);for(let Z=0,K=yt.length;Z<K;Z++)it=yt[Z],mt?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,it.width,it.height,_t,N,it.data):e.texImage2D(r.TEXTURE_2D,Z,st,it.width,it.height,0,_t,N,it.data);b.generateMipmaps=!1}else mt?(St&&e.texStorage2D(r.TEXTURE_2D,L,st,ot.width,ot.height),z&&ce(b,ot,_t,N)):e.texImage2D(r.TEXTURE_2D,0,st,ot.width,ot.height,0,_t,N,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){mt&&St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,L,st,yt[0].width,yt[0].height,ot.depth);for(let Z=0,K=yt.length;Z<K;Z++)if(it=yt[Z],b.format!==Gi)if(_t!==null)if(mt){if(z)if(b.layerUpdates.size>0){let ht=Ef(it.width,it.height,b.format,b.type);for(let O of b.layerUpdates){let xt=it.data.subarray(O*ht/it.data.BYTES_PER_ELEMENT,(O+1)*ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,O,it.width,it.height,1,_t,xt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,it.width,it.height,ot.depth,_t,it.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,st,it.width,it.height,ot.depth,0,it.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,it.width,it.height,ot.depth,_t,N,it.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,st,it.width,it.height,ot.depth,0,_t,N,it.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{mt&&St&&e.texStorage2D(r.TEXTURE_2D,L,st,yt[0].width,yt[0].height);for(let Z=0,K=yt.length;Z<K;Z++)it=yt[Z],b.format!==Gi?_t!==null?mt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,it.width,it.height,_t,it.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,st,it.width,it.height,0,it.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,it.width,it.height,_t,N,it.data):e.texImage2D(r.TEXTURE_2D,Z,st,it.width,it.height,0,_t,N,it.data)}else if(b.isDataArrayTexture)if(mt){if(St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,L,st,ot.width,ot.height,ot.depth),z)if(b.layerUpdates.size>0){let Z=Ef(ot.width,ot.height,b.format,b.type);for(let K of b.layerUpdates){let ht=ot.data.subarray(K*Z/ot.data.BYTES_PER_ELEMENT,(K+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,ot.width,ot.height,1,_t,N,ht)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,N,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,st,ot.width,ot.height,ot.depth,0,_t,N,ot.data);else if(b.isData3DTexture)mt?(St&&e.texStorage3D(r.TEXTURE_3D,L,st,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,N,ot.data)):e.texImage3D(r.TEXTURE_3D,0,st,ot.width,ot.height,ot.depth,0,_t,N,ot.data);else if(b.isFramebufferTexture){if(St)if(mt)e.texStorage2D(r.TEXTURE_2D,L,st,ot.width,ot.height);else{let Z=ot.width,K=ot.height;for(let ht=0;ht<L;ht++)e.texImage2D(r.TEXTURE_2D,ht,st,Z,K,0,_t,N,null),Z>>=1,K>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){let Z=r.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),ot.parentNode!==Z){Z.appendChild(ot),d.add(b),Z.onpaint=K=>{let ht=K.changedElements;for(let O of d)ht.includes(O.image)&&(O.needsUpdate=!0)},Z.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ot);else{let ht=r.RGBA,O=r.RGBA,xt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ht,O,xt,ot)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(yt.length>0){if(mt&&St){let Z=zt(yt[0]);e.texStorage2D(r.TEXTURE_2D,L,st,Z.width,Z.height)}for(let Z=0,K=yt.length;Z<K;Z++)it=yt[Z],mt?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,_t,N,it):e.texImage2D(r.TEXTURE_2D,Z,st,_t,N,it);b.generateMipmaps=!1}else if(mt){if(St){let Z=zt(ot);e.texStorage2D(r.TEXTURE_2D,L,st,Z.width,Z.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,N,ot)}else e.texImage2D(r.TEXTURE_2D,0,st,_t,N,ot);T(b)&&b.mipmapsAutoUpdate===!0&&y(pt),bt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function tt(R,b,X){if(b.image.length!==6)return;let pt=Nt(R,b),ct=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let gt=n.get(ct);if(ct.version!==gt.__version||pt===!0){e.activeTexture(r.TEXTURE0+X);let bt=pe.getPrimaries(pe.workingColorSpace),J=b.colorSpace===yr?null:pe.getPrimaries(b.colorSpace),ot=b.colorSpace===yr||bt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let _t=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,st=[];for(let O=0;O<6;O++)!_t&&!N?st[O]=v(b.image[O],!0,i.maxCubemapSize):st[O]=N?b.image[O].image:b.image[O],st[O]=Lt(b,st[O]);let it=st[0],yt=s.convert(b.format,b.colorSpace),mt=s.convert(b.type),St=E(b.internalFormat,yt,mt,b.normalized,b.colorSpace),z=b.isVideoTexture!==!0,L=gt.__version===void 0||pt===!0,Z=ct.dataReady,K=S(b,it);Gt(r.TEXTURE_CUBE_MAP,b);let ht;if(b.isDepthTexture){if(St=x(b.format===vr,b.type),L)if(z)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,St,it.width,it.height);else for(let O=0;O<6;O++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,St,it.width,it.height,0,yt,mt,null)}else if(_t){z&&L&&e.texStorage2D(r.TEXTURE_CUBE_MAP,K,St,it.width,it.height);for(let O=0;O<6;O++){ht=st[O].mipmaps;for(let xt=0;xt<ht.length;xt++){let Rt=ht[xt];b.format!==Gi?yt!==null?z?Z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt,0,0,Rt.width,Rt.height,yt,Rt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt,St,Rt.width,Rt.height,0,Rt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt,0,0,Rt.width,Rt.height,yt,mt,Rt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt,St,Rt.width,Rt.height,0,yt,mt,Rt.data)}}}else{if(ht=b.mipmaps,z&&L){ht.length>0&&K++;let O=zt(st[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,K,St,O.width,O.height)}for(let O=0;O<6;O++)if(N){z?Z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,st[O].width,st[O].height,yt,mt,st[O].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,St,st[O].width,st[O].height,0,yt,mt,st[O].data);for(let xt=0;xt<ht.length;xt++){let It=ht[xt].image[O].image;z?Z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt+1,0,0,It.width,It.height,yt,mt,It.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt+1,St,It.width,It.height,0,yt,mt,It.data)}}else{z?Z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,yt,mt,st[O]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,St,yt,mt,st[O]);for(let xt=0;xt<ht.length;xt++){let Rt=ht[xt];z?Z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt+1,0,0,yt,mt,Rt.image[O]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt+1,St,yt,mt,Rt.image[O])}}}T(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),gt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function jt(R,b,X,pt,ct,gt){let bt=s.convert(X.format,X.colorSpace),J=s.convert(X.type),ot=E(X.internalFormat,bt,J,X.normalized,X.colorSpace),_t=n.get(b),N=n.get(X);if(N.__renderTarget=b,!_t.__hasExternalTextures){let st=Math.max(1,b.width>>gt),it=Math.max(1,b.height>>gt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,gt,ot,st,it,b.depth,0,bt,J,null):e.texImage2D(ct,gt,ot,st,it,0,bt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),dt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,ct,N.__webglTexture,0,Vt(b)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pt,ct,N.__webglTexture,gt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function be(R,b,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){let pt=b.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,gt=x(b.stencilBuffer,ct),bt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;dt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt(b),gt,b.width,b.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt(b),gt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,gt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,R)}else{let pt=b.textures;for(let ct=0;ct<pt.length;ct++){let gt=pt[ct],bt=s.convert(gt.format,gt.colorSpace),J=s.convert(gt.type),ot=E(gt.internalFormat,bt,J,gt.normalized,gt.colorSpace);dt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt(b),ot,b.width,b.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt(b),ot,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ot,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function me(R,b,X){let pt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(b.depthTexture);ct.__renderTarget=b;let gt=pt?b.depthTexture.image[0]:b.depthTexture.image;(!ct.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),pt?vt(b.depthTexture,0):ft(b.depthTexture,0);let bt=ct.__webglTexture,J=Vt(b),ot=pt?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,_t=b.depthTexture.format===vr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===pr)dt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,ot,bt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,_t,ot,bt,0);else if(b.depthTexture.format===vr)dt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_t,ot,bt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,_t,ot,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let b=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=pt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let pt=0;pt<6;pt++)me(b.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?me(b.__webglFramebuffer[0],R,0):me(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=r.createRenderbuffer(),be(b.__webglDepthbuffer[pt],R,!1);else{let ct=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[pt];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),be(b.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,gt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(R,b,X){let pt=n.get(R);b!==void 0&&jt(pt.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&te(R)}function Ce(R){let b=R.texture,X=n.get(R),pt=n.get(b);R.addEventListener("dispose",U),P(R);let ct=R.textures,gt=R.isWebGLCubeRenderTarget===!0,bt=ct.length>1;if(bt||(pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture()),pt.__version=b.version,o.memory.textures++),gt){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let ot=0;ot<b.mipmaps.length;ot++)X.__webglFramebuffer[J][ot]=r.createFramebuffer()}else X.__webglFramebuffer[J]=r.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)X.__webglFramebuffer[J]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(bt)for(let J=0,ot=ct.length;J<ot;J++){let _t=n.get(ct[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&dt(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<ct.length;J++){let ot=ct[J];X.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let _t=s.convert(ot.format,ot.colorSpace),N=s.convert(ot.type),st=E(ot.internalFormat,_t,N,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),it=Vt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,st,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,X.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),be(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){e.bindTexture(r.TEXTURE_CUBE_MAP,pt.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)jt(X.__webglFramebuffer[J][ot],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ot);else jt(X.__webglFramebuffer[J],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let J=0,ot=ct.length;J<ot;J++){let _t=ct[J],N=n.get(_t),st=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,N.__webglTexture),Gt(st,_t),jt(X.__webglFramebuffer,R,_t,r.COLOR_ATTACHMENT0+J,st,0),T(_t)&&y(st)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,pt.__webglTexture),Gt(J,b),b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)jt(X.__webglFramebuffer[ot],R,b,r.COLOR_ATTACHMENT0,J,ot);else jt(X.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,J,0);T(b)?y(J):b.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function V(R){let b=R.textures;for(let X=0,pt=b.length;X<pt;X++){let ct=b[X];if(T(ct)&&ct.mipmapsAutoUpdate===!0){let gt=M(R),bt=n.get(ct).__webglTexture;e.bindTexture(gt,bt),y(gt),e.unbindTexture()}}}let he=[];function ue(R){if(R.samples>0){if(dt(R)===!1){let b=R.textures,X=R.width,pt=R.height,ct=r.COLOR_BUFFER_BIT,gt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(R),J=b.length>1;if(J)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let N=n.get(b[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,X,pt,0,0,X,pt,ct,r.NEAREST),l===!0&&(he.length=0,he.push(r.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&he.push(gt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let N=n.get(b[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,N,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(i.maxSamples,R.samples)}function dt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function re(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Lt(R,b){let X=R.colorSpace,pt=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ea&&X!==yr&&(pe.getTransfer(X)===Ee?(pt!==Gi||ct!==mi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",X)),b}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=I,this.getTextureUnits=rt,this.setTextureUnits=At,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Et,this.setTextureCube=vt,this.rebindTextures=Te,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=dt,this.dispose=Y}function T1(r,t){function e(n,i=yr){let s,o=pe.getTransfer(i);if(n===mi)return r.UNSIGNED_BYTE;if(n===Pc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return r.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return r.BYTE;if(n===uf)return r.SHORT;if(n===xo)return r.UNSIGNED_SHORT;if(n===Rc)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===zi)return r.FLOAT;if(n===Vi)return r.HALF_FLOAT;if(n===df)return r.ALPHA;if(n===pf)return r.RGB;if(n===Gi)return r.RGBA;if(n===pr)return r.DEPTH_COMPONENT;if(n===vr)return r.DEPTH_STENCIL;if(n===mf)return r.RED;if(n===Lc)return r.RED_INTEGER;if(n===$r)return r.RG;if(n===Dc)return r.RG_INTEGER;if(n===Nc)return r.RGBA_INTEGER;if(n===va||n===ya||n===Sa||n===Ma)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Uc||n===Bc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===zc||n===Vc||n===Gc||n===Hc||n===ba||n===Wc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kc||n===zc)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return s.COMPRESSED_R11_EAC;if(n===Hc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return s.COMPRESSED_RG11_EAC;if(n===Wc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===Qc||n===jc||n===tu||n===eu||n===nu||n===iu||n===ru)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ru)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===su||n===ou||n===au)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===su)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ou)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===cu||n===Ta||n===uu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}function C1(r,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,bf(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,T,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,y)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,T):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===qn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===qn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),T=v.envMap,y=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(h0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,T){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=T*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R1(r,t,e,n){let i={},s={};function o(v,T){let y=T.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,T){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let M=T.program;n.updateUBOMapping(v,M);let E=t.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let T=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=i[v.id],y=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,x=y.length;E<x;E++){let S=y[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],E,P,M);else u(S,E,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,T,y,M){if(h(v,T,y,M)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],F=g(C,!0);d(C,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function d(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function h(v,T,y,M){let E=v.value,x=T+"_"+y;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);let S=M[x],P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,M,x)}function f(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let M=T[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let T=v.uniforms,y=0,M=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=P.length;C<F;C++){let U=P[C],q=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(T[x])||Array.isArray(U.value),Y=y;for(let G=0,lt=q.length;G<lt;G++){let j=q[G],I=g(j,D),rt=y%M,At=rt%I.boundary,Bt=rt+At;y+=At,Bt!==0&&M-Bt<I.storage&&(y+=M-Bt),G===0&&(Y=y),y+=I.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((y-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let E=y%M;return E>0&&(y+=M-E),v.__size=y,v.__cache={},this}function g(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let T=v.target;T.removeEventListener("dispose",m),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function _(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:_}}function I1(){return Qi===null&&(Qi=new rc(P1,16,16,$r,Vi),Qi.name="DFG_LUT",Qi.minFilter=_n,Qi.magFilter=_n,Qi.wrapS=$i,Qi.wrapT=$i,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var $x,Kx,Zx,Jx,Qx,jx,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,fv,dv,pv,mv,gv,_v,xv,vv,yv,Sv,Mv,bv,Tv,wv,Ev,Av,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Fv,Ov,Uv,Bv,kv,zv,Vv,Gv,Hv,Wv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,jv,ty,ey,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,_y,xy,vy,yy,Sy,My,by,Ty,wy,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Oy,Uy,By,ky,zy,Vy,Gy,Hy,Wy,Xy,qy,Yy,$y,Ky,Zy,Jy,Qy,jy,tS,eS,nS,iS,rS,sS,oS,aS,lS,cS,uS,hS,fS,dS,pS,mS,gS,_S,xS,vS,yS,SS,MS,bS,TS,wS,ES,se,Pt,ji,hu,AS,n0,Ca,Nm,DS,NS,i0,r0,FS,OS,US,du,$S,s0,o0,a0,l0,c0,u0,Bm,km,zm,Vm,Gm,Pf,If,Lf,Cf,vo,UM,BM,Xm,GM,fu,$M,ZM,QM,t1,n1,s1,Nf,Ff,d1,_1,x1,v1,y1,t0,Ea,Rf,w1,E1,Of,Uf,A1,h0,P1,Qi,pu,Pa=Hn(()=>{Af();Af();$x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,Fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kv=`#ifdef USE_ENVMAP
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform float backgroundBlurriness;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,tS=`#if DEPTH_PACKING == 3200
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
}`,eS=`#define DISTANCE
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
}`,nS=`#define DISTANCE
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`uniform float scale;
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
}`,oS=`uniform vec3 diffuse;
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
}`,aS=`#include <common>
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
}`,lS=`uniform vec3 diffuse;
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
}`,cS=`#define LAMBERT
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
}`,uS=`#define LAMBERT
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
}`,hS=`#define MATCAP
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
}`,fS=`#define MATCAP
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
}`,dS=`#define NORMAL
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
}`,pS=`#define NORMAL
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
}`,mS=`#define PHONG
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
}`,gS=`#define PHONG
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
}`,_S=`#define STANDARD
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
}`,xS=`#define STANDARD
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
}`,vS=`#define TOON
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
}`,yS=`#define TOON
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
}`,SS=`uniform float size;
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
}`,MS=`uniform vec3 diffuse;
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
}`,bS=`#include <common>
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
}`,TS=`uniform vec3 color;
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
}`,wS=`uniform float rotation;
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
}`,ES=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:$x,alphahash_pars_fragment:Kx,alphamap_fragment:Zx,alphamap_pars_fragment:Jx,alphatest_fragment:Qx,alphatest_pars_fragment:jx,aomap_fragment:tv,aomap_pars_fragment:ev,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:rv,beginnormal_vertex:sv,bsdfs:ov,iridescence_fragment:av,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:fv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,defaultnormal_vertex:xv,displacementmap_pars_vertex:vv,displacementmap_vertex:yv,emissivemap_fragment:Sv,emissivemap_pars_fragment:Mv,colorspace_fragment:bv,colorspace_pars_fragment:Tv,envmap_fragment:wv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Av,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:kv,envmap_vertex:Rv,fog_vertex:Pv,fog_pars_vertex:Iv,fog_fragment:Lv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:Fv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:Uv,lights_pars_begin:Bv,lights_toon_fragment:zv,lights_toon_pars_fragment:Vv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:$v,lightprobes_pars_fragment:Kv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:Qv,logdepthbuf_vertex:jv,map_fragment:ty,map_pars_fragment:ey,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:ry,metalnessmap_pars_fragment:sy,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:uy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:dy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:vy,iridescence_pars_fragment:yy,opaque_fragment:Sy,packing:My,premultiplied_alpha_fragment:by,project_vertex:Ty,dithering_fragment:wy,dithering_pars_fragment:Ey,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Ry,shadowmap_pars_vertex:Py,shadowmap_vertex:Iy,shadowmask_pars_fragment:Ly,skinbase_vertex:Dy,skinning_pars_vertex:Ny,skinning_vertex:Fy,skinnormal_vertex:Oy,specularmap_fragment:Uy,specularmap_pars_fragment:By,tonemapping_fragment:ky,tonemapping_pars_fragment:zy,transmission_fragment:Vy,transmission_pars_fragment:Gy,uv_pars_fragment:Hy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:qy,background_vert:Yy,background_frag:$y,backgroundCube_vert:Ky,backgroundCube_frag:Zy,cube_vert:Jy,cube_frag:Qy,depth_vert:jy,depth_frag:tS,distance_vert:eS,distance_frag:nS,equirect_vert:iS,equirect_frag:rS,linedashed_vert:sS,linedashed_frag:oS,meshbasic_vert:aS,meshbasic_frag:lS,meshlambert_vert:cS,meshlambert_frag:uS,meshmatcap_vert:hS,meshmatcap_frag:fS,meshnormal_vert:dS,meshnormal_frag:pS,meshphong_vert:mS,meshphong_frag:gS,meshphysical_vert:_S,meshphysical_frag:xS,meshtoon_vert:vS,meshtoon_frag:yS,points_vert:SS,points_frag:MS,shadow_vert:bS,shadow_frag:TS,sprite_vert:wS,sprite_frag:ES},Pt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ji={basic:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ln([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ln([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ln([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ln([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ln([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ln([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Ln([Pt.common,Pt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Ln([Pt.lights,Pt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ji.physical={uniforms:Ln([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};hu={r:0,b:0,g:0},AS=new Ve,n0=new Zt;n0.set(-1,0,0,0,1,0,0,0,1);Ca=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ha(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fo(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ss});s.uniforms.tEquirect.value=e;let o=new ni(i,s),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=_n),new po(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Nm=256,DS=3,NS=20,i0=256,r0=16,FS=3,OS=new Q,US=new qt,du=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new po(1,10,null),this._boxMesh=new ni(new fo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=OS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(US));let m=new po(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nm,Rm(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===_o?this._setSize(t.image.length===0?Nm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fm(t,!1,!1),n=Math.log2(t)-DS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===bs||t.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=BS(),this._integrationMaterial=kS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/r0);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-FS)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}};$S={[tf]:"LINEAR_TONE_MAPPING",[ef]:"REINHARD_TONE_MAPPING",[nf]:"CINEON_TONE_MAPPING",[rf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[af]:"NEUTRAL_TONE_MAPPING",[sf]:"CUSTOM_TONE_MAPPING"};s0=new Xn,o0=new _r(1,1),a0=new da(1),l0=new sa,c0=new nc,u0=new ha,Bm=[],km=[],zm=new Float32Array(16),Vm=new Float32Array(9),Gm=new Float32Array(4);Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mM(e.type)}},If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FM(e.type)}},Lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);OM(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};UM=37297,BM=0;Xm=new Zt;GM={[tf]:"Linear",[ef]:"Reinhard",[nf]:"Cineon",[rf]:"ACESFilmic",[of]:"AgX",[af]:"Neutral",[sf]:"Custom"};fu=new Q;$M=/^[ \t]*#include +<([\w\d./]+)>/gm;ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;QM={[_a]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};t1={[_o]:"ENVMAP_MODE_REFRACTION"};n1={[jh]:"ENVMAP_BLENDING_MULTIPLY",[dm]:"ENVMAP_BLENDING_MIX",[pm]:"ENVMAP_BLENDING_ADD"};s1=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}};d1=0;_1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,v1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],y1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],t0=new Ve,Ea=new Q,Rf=new Q;w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:w1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ni(new Hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Ki{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Of,_={},v=e.getContextAttributes(),T=null,y=null,M=[],E=[],x=new _e,S=null,P=null,C=new Wn;C.viewport=new Xe;let F=new Wn;F.viewport=new Xe;let U=[C,F],q=new wc,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ft=M[nt];return ft===void 0&&(ft=new uo,M[nt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(nt){let ft=M[nt];return ft===void 0&&(ft=new uo,M[nt]=ft),ft.getGripSpace()},this.getHand=function(nt){let ft=M[nt];return ft===void 0&&(ft=new uo,M[nt]=ft),ft.getHandSpace()};function $(nt){let ft=E.indexOf(nt.inputSource);if(ft===-1)return;let wt=M[ft];wt!==void 0&&(wt.update(nt.inputSource,nt.frame,c||o),wt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",lt);for(let nt=0;nt<M.length;nt++){let ft=E[nt];ft!==null&&(E[nt]=null,M[nt].disconnect(ft))}D=null,Y=null,m.reset();for(let nt in _)delete _[nt];if(t.setRenderTarget(T),f=null,h=null,d=null,i=null,y=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let nt=P.camera;nt.fov=P.fov,nt.zoom=P.zoom,nt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Et=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?vr:pr,Et=v.stencil?Ts:ki);let Dt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Dt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new di(h.textureWidth,h.textureHeight,{format:Gi,type:mi,depthTexture:new _r(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function lt(nt){for(let ft=0;ft<nt.removed.length;ft++){let wt=nt.removed[ft],Et=E.indexOf(wt);Et>=0&&(E[Et]=null,M[Et].disconnect(wt))}for(let ft=0;ft<nt.added.length;ft++){let wt=nt.added[ft],Et=E.indexOf(wt);if(Et===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=E.length){E.push(wt),Et=Dt;break}else if(E[Dt]===null){E[Dt]=wt,Et=Dt;break}if(Et===-1)break}let vt=M[Et];vt&&vt.connect(wt)}}function j(nt,ft){ft===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ft.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let ft=nt.near,wt=nt.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),q.near=F.near=C.near=ft,q.far=F.far=C.far=wt,(D!==q.near||Y!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,Y=q.far),q.layers.mask=nt.layers.mask|6,C.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Et=nt.parent,vt=q.cameras;j(q,Et);for(let Dt=0;Dt<vt.length;Dt++)j(vt[Dt],Et);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&nt.isPerspectiveCamera&&(P={camera:nt,fov:nt.fov,zoom:nt.zoom}),I(nt,q,Et)};function I(nt,ft,wt){wt===null?nt.matrix.copy(ft.matrixWorld):(nt.matrix.copy(wt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ft.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ft.projectionMatrix),nt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=jl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(nt){return _[nt]};let rt=null;function At(nt,ft){if(u=ft.getViewerPose(c||o),p=ft,u!==null){let wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Et=!1;wt.length!==q.cameras.length&&(q.cameras.length=0,Et=!0);for(let Ct=0;Ct<wt.length;Ct++){let Gt=wt[Ct],Nt=null;if(f!==null)Nt=f.getViewport(Gt);else{let ce=d.getViewSubImage(h,Gt);Nt=ce.viewport,Ct===0&&(t.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(y))}let kt=U[Ct];kt===void 0&&(kt=new Wn,kt.layers.enable(Ct),kt.viewport=new Xe,U[Ct]=kt),kt.matrix.fromArray(Gt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Gt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Ct===0&&(q.matrix.copy(kt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Et===!0&&q.cameras.push(kt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Ct=d.getDepthInformation(wt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,i.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<wt.length;Ct++){let Gt=wt[Ct].camera;if(Gt){let Nt=_[Gt];Nt||(Nt=new pa,_[Gt]=Nt);let kt=d.getCameraImage(Gt);Nt.sourceTexture=kt}}}}for(let wt=0;wt<M.length;wt++){let Et=E[wt],vt=M[wt];Et!==null&&vt!==void 0&&vt.update(Et,ft,c||o)}rt&&rt(nt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Bt=new e0;Bt.setAnimationLoop(At),this.setAnimationLoop=function(nt){rt=nt},this.dispose=function(){}}},A1=new Ve,h0=new Zt;h0.set(-1,0,0,0,1,0,0,0,1);P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;pu=class{constructor(t={}){let{canvas:e=wm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=mi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Nc,Dc,Lc]),_=new Set([mi,ki,xo,Ts,Pc,Ic]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,E=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,U=null,q=null,D=null,Y=null;this._outputColorSpace=hi;let $=0,G=0,lt=null,j=-1,I=null,rt=new Xe,At=new Xe,Bt=null,nt=new qt(0),ft=0,wt=e.width,Et=e.height,vt=1,Dt=null,fe=null,Ct=new Xe(0,0,wt,Et),Gt=new Xe(0,0,wt,Et),Nt=!1,kt=new ys,ce=new sc,ee=!1,tt=!1,jt=new Ve,be=new Q,me=new Xe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ce(){return lt===null?vt:1}let V=n;function he(w,B){return e.getContext(w,B)}let ue,Vt,dt,re,Lt,zt,R,b,X,pt,ct,gt,bt,J,ot,_t,N,st,it,yt,mt,St,z;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",O,!1),V===null){let B="webgl2";if(V=he(B,w),V===null)throw he(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}L()}catch(w){throw e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",O,!1),$t("WebGLRenderer: "+w.message),w}function L(){ue=new GS(V),ue.init(),mt=new T1(V,ue),Vt=new IS(V,ue,t,mt),dt=new M1(V,ue),Vt.reversedDepthBuffer&&h&&dt.buffers.depth.setReversed(!0),q=V.createFramebuffer(),D=V.createFramebuffer(),Y=V.createFramebuffer(),re=new XS(V),Lt=new l1,zt=new b1(V,ue,dt,Lt,Vt,mt,re),R=new VS(C),b=new Yx(V),St=new RS(V,b),X=new HS(V,b,re,St),pt=new YS(V,X,b,St,re),st=new qS(V,Vt,zt),ot=new LS(Lt),ct=new a1(C,R,ue,Vt,St,ot),gt=new C1(C,Lt),bt=new u1,J=new g1(ue),N=new CS(C,R,dt,pt,p,l),_t=new S1(C,pt,Vt),z=new R1(V,re,Vt,dt),it=new PS(V,ue,re),yt=new WS(V,ue,re),re.programs=ct.programs,C.capabilities=Vt,C.extensions=ue,C.properties=Lt,C.renderLists=bt,C.shadowMap=_t,C.state=dt,C.info=re}g!==mi&&(P=new KS(g,e.width,e.height,a,i,s));let Z=new Uf(C,V);this.xr=Z,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w!==void 0&&(vt=w,this.setSize(wt,Et,!1))},this.getSize=function(w){return w.set(wt,Et)},this.setSize=function(w,B,et=!0){if(Z.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Et=B,e.width=Math.floor(w*vt),e.height=Math.floor(B*vt),et===!0&&(e.style.width=w+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(wt*vt,Et*vt).floor()},this.setDrawingBufferSize=function(w,B,et){wt=w,Et=B,vt=et,e.width=Math.floor(w*et),e.height=Math.floor(B*et),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(g===mi){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(rt)},this.getViewport=function(w){return w.copy(Ct)},this.setViewport=function(w,B,et,W){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,B,et,W),dt.viewport(rt.copy(Ct).multiplyScalar(Ce()).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,B,et,W){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,B,et,W),dt.scissor(At.copy(Gt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){dt.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){Dt=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,et=!0){let W=0;if(w){let A=!1;if(lt!==null){let k=lt.texture.format;A=m.has(k)}if(A){let k=lt.texture.type,H=_.has(k),at=N.getClearColor(),ut=N.getClearAlpha(),Tt=at.r,Ht=at.g,ne=at.b;H?(v[0]=Tt,v[1]=Ht,v[2]=ne,v[3]=ut,V.clearBufferuiv(V.COLOR,0,v)):(T[0]=Tt,T[1]=Ht,T[2]=ne,T[3]=ut,V.clearBufferiv(V.COLOR,0,T))}else W|=V.COLOR_BUFFER_BIT}B&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",O,!1),N.dispose(),bt.dispose(),J.dispose(),zt.dispose(),Lt.dispose(),R.dispose(),pt.dispose(),X.dispose(),St.dispose(),z.dispose(),ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Kt),Z.removeEventListener("sessionend",Mt),we.stop()};function K(w){w.preventDefault(),Sf("WebGLRenderer: Context Lost."),F=!0}function ht(){Sf("WebGLRenderer: Context Restored."),F=!1;let w=re.autoReset,B=_t.enabled,et=_t.autoUpdate,W=_t.needsUpdate,A=_t.type;L(),re.autoReset=w,_t.enabled=B,_t.autoUpdate=et,_t.needsUpdate=W,_t.type=A}function O(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let B=w.target;B.removeEventListener("dispose",xt),Rt(B)}function Rt(w){It(w),Lt.remove(w)}function It(w){let B=Lt.get(w).programs;B!==void 0&&(B.forEach(function(et){ct.releaseProgram(et)}),w.isShaderMaterial&&ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,et,W,A,k){B===null&&(B=te);let H=A.isMesh&&A.matrixWorld.determinantAffine()<0,at=ei(w,B,et,W,A);dt.setMaterial(W,H);let ut=et.index,Tt=1;if(W.wireframe===!0){if(ut=X.getWireframeAttribute(et),ut===void 0)return;Tt=2}let Ht=et.drawRange,ne=et.attributes.position,Ot=Ht.start*Tt,de=(Ht.start+Ht.count)*Tt;k!==null&&(Ot=Math.max(Ot,k.start*Tt),de=Math.min(de,(k.start+k.count)*Tt)),ut!==null?(Ot=Math.max(Ot,0),de=Math.min(de,ut.count)):ne!=null&&(Ot=Math.max(Ot,0),de=Math.min(de,ne.count));let en=de-Ot;if(en<0||en===1/0)return;St.setup(A,W,at,et,ut);let Oe,De=it;if(ut!==null&&(Oe=b.get(ut),De=yt,De.setIndex(Oe)),A.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Ce()),De.setMode(V.LINES)):De.setMode(V.TRIANGLES);else if(A.isLine){let An=W.linewidth;An===void 0&&(An=1),dt.setLineWidth(An*Ce()),A.isLineSegments?De.setMode(V.LINES):A.isLineLoop?De.setMode(V.LINE_LOOP):De.setMode(V.LINE_STRIP)}else A.isPoints?De.setMode(V.POINTS):A.isSprite&&De.setMode(V.TRIANGLES);if(A.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))De.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let An=A._multiDrawStarts,Ut=A._multiDrawCounts,Gn=A._multiDrawCount,Me=ut?b.get(ut).bytesPerElement:1,ds=Lt.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)ds.setValue(V,"_gl_DrawID",Cn),De.render(An[Cn]/Me,Ut[Cn])}else if(A.isInstancedMesh)De.renderInstances(Ot,en,A.count);else if(et.isInstancedBufferGeometry){let An=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,An);De.renderInstances(Ot,en,Ut)}else De.render(Ot,en)};function Pe(w,B,et,W){U!==null&&w.isNodeMaterial&&U.setObject(W,w),ee===!0&&ot.setState(w,et,!1),w.transparent===!0&&w.side===Zi&&w.forceSinglePass===!1?(w.side=qn,w.needsUpdate=!0,En(w,B,W),w.side=Yr,w.needsUpdate=!0,En(w,B,W),w.side=Zi):En(w,B,W)}this.compile=function(w,B,et=null){et===null&&(et=w),U!==null&&U.renderStart(w,B,et),E=J.get(et),E.init(B),S.push(E),et.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),w!==et&&w.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),tt=this.localClippingEnabled,ee=ot.init(this.clippingPlanes,tt),ee===!0&&ot.setGlobalState(this.clippingPlanes,B),U!==null&&_t.render(E.state.shadowsArray,et,B);let W=new Set;return w.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let k=A.material;if(k)if(Array.isArray(k))for(let H=0;H<k.length;H++){let at=k[H];Pe(at,et,B,A),W.add(at)}else Pe(k,et,B,A),W.add(k)}),E=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(w,B,et=null){let W=this.compile(w,B,et);return new Promise(A=>{function k(){if(W.forEach(function(H){let ut=Lt.get(H).currentProgram;(ut===void 0||ut.isReady())&&W.delete(H)}),W.size===0){A(w);return}setTimeout(k,10)}ue.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let Xt=null;function Qt(w){Xt&&Xt(w)}function Kt(){we.stop()}function Mt(){we.start()}let we=new e0;we.setAnimationLoop(Qt),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(w){Xt=w,Z.setAnimationLoop(w),w===null?we.stop():we.start()},Z.addEventListener("sessionstart",Kt),Z.addEventListener("sessionend",Mt),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(w,B);let et=Z.enabled===!0&&Z.isPresenting===!0,W=P!==null&&(lt===null||et)&&P.begin(C,lt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,lt),E=J.get(w,S.length),E.init(B),E.state.textureUnits=zt.getTextureUnits(),S.push(E),jt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ce.setFromArrayCamera(B):kt.setFromProjectionMatrix(jt,wi,B.reversedDepth),tt=this.localClippingEnabled,ee=ot.init(this.clippingPlanes,tt),M=bt.get(w,x.length),M.init(),x.push(M),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let H=C.xr.getDepthSensingMesh();H!==null&&ve(H,B,-1/0,C.sortObjects)}ve(w,B,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(Dt,fe),Te=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Te&&N.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),ee===!0&&ot.beginShadows();let A=E.state.shadowsArray;if(_t.render(A,w,B),ee===!0&&ot.endShadows(),(W&&P.hasRenderPass())===!1){let H=M.opaque,at=M.transmissive;if(E.setupLights(),B.isArrayCamera){let ut=B.cameras;if(at.length>0)for(let Tt=0,Ht=ut.length;Tt<Ht;Tt++){let ne=ut[Tt];tn(H,at,w,ne)}Te&&N.render(w);for(let Tt=0,Ht=ut.length;Tt<Ht;Tt++){let ne=ut[Tt];Le(M,w,ne,ne.viewport)}}else at.length>0&&tn(H,at,w,B),Te&&N.render(w),Le(M,w,B)}lt!==null&&G===0&&(zt.updateMultisampleRenderTarget(lt),zt.updateRenderTargetMipmap(lt)),W&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),St.resetDefaultState(),j=-1,I=null,S.pop(),S.length>0?(E=S[S.length-1],zt.setTextureUnits(E.state.textureUnits),ee===!0&&ot.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function ve(w,B,et,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)et=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let H=B.isArrayCamera?ce:kt;if(!w.frustumCulled||w.intersectsFrustum(H)){W&&me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(jt);let at=pt.update(w),ut=w.material;ut.visible&&M.push(w,at,ut,et,me.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let H=B.isArrayCamera?ce:kt;if(!w.frustumCulled||w.intersectsFrustum(H)){let at=pt.update(w),ut=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),me.copy(w.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),me.copy(at.boundingSphere.center)),me.applyMatrix4(w.matrixWorld).applyMatrix4(jt)),Array.isArray(ut)){let Tt=at.groups;for(let Ht=0,ne=Tt.length;Ht<ne;Ht++){let Ot=Tt[Ht],de=ut[Ot.materialIndex];de&&de.visible&&M.push(w,at,de,et,me.z,Ot,B)}}else ut.visible&&M.push(w,at,ut,et,me.z,null,B)}}}let k=w.children;for(let H=0,at=k.length;H<at;H++)ve(k[H],B,et,W)}function Le(w,B,et,W){let{opaque:A,transmissive:k,transparent:H}=w;E.setupLightsView(et),ee===!0&&ot.setGlobalState(C.clippingPlanes,et),W&&dt.viewport(rt.copy(W)),A.length>0&&Fe(A,B,et),k.length>0&&Fe(k,B,et),H.length>0&&Fe(H,B,et),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function tn(w,B,et,W){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ot=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:Ot?Vi:mi,minFilter:xr,samples:Math.max(4,Vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let k=E.state.transmissionRenderTarget[W.id],H=W.viewport||rt;k.setSize(H.z*C.transmissionResolutionScale,H.w*C.transmissionResolutionScale);let at=C.getRenderTarget(),ut=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(nt),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),Te&&N.render(et);let Ht=C.toneMapping;C.toneMapping=Ji;let ne=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),ee===!0&&ot.setGlobalState(C.clippingPlanes,W),Fe(w,et,W),zt.updateMultisampleRenderTarget(k),zt.updateRenderTargetMipmap(k),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let de=0,en=B.length;de<en;de++){let Oe=B[de],{object:De,geometry:An,material:Ut,group:Gn}=Oe;if(Ut.side===Zi&&De.layers.test(W.layers)){let Me=Ut.side;Ut.side=qn,Ut.needsUpdate=!0,Be(De,et,W,An,Ut,Gn),Ut.side=Me,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(zt.updateMultisampleRenderTarget(k),zt.updateRenderTargetMipmap(k))}C.setRenderTarget(at,ut,Tt),C.setClearColor(nt,ft),ne!==void 0&&(W.viewport=ne),C.toneMapping=Ht}function Fe(w,B,et){let W=B.isScene===!0?B.overrideMaterial:null;for(let A=0,k=w.length;A<k;A++){let H=w[A],{object:at,geometry:ut,group:Tt}=H,Ht=H.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),at.layers.test(et.layers)&&Be(at,B,et,ut,Ht,Tt)}}function Be(w,B,et,W,A,k){U!==null&&A.isNodeMaterial&&U.setObject(w,A),w.onBeforeRender(C,B,et,W,A,k),w.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),A.onBeforeRender(C,B,et,W,w,k),A.transparent===!0&&A.side===Zi&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,C.renderBufferDirect(et,B,W,A,w,k),A.side=Yr,A.needsUpdate=!0,C.renderBufferDirect(et,B,W,A,w,k),A.side=Zi):C.renderBufferDirect(et,B,W,A,w,k),w.onAfterRender(C,B,et,W,A,k)}function ke(w){let B=0;for(let et of w)et.texture!==null&&B++;return B}function En(w,B,et){B.isScene!==!0&&(B=te);let W=Lt.get(w),A=E.state.lights,k=E.state.shadowsArray,H=A.state.version,at=ct.getParameters(w,A.state,k,B,et,E.state.lightProbeGridArray),ut=ct.getProgramCacheKey(at),Tt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Tt===void 0&&(w.addEventListener("dispose",xt),Tt=new Map,W.programs=Tt,W.programVariants=new Map);let ne=Tt.get(ut);if(ne!==void 0){if(W.currentProgram===ne&&W.lightsStateVersion===H)return ze(w,at),ne}else at.uniforms=ct.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,et,at),w.onBeforeCompile(at,C),ne=ct.acquireProgram(at,ut),Tt.set(ut,ne),W.uniforms=at.uniforms;let Ot=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),ze(w,at),W.needsLights=Lr(w),W.lightsStateVersion=H,W.needsLights&&(Ot.ambientLightColor.value=A.state.ambient,Ot.lightProbe.value=A.state.probe,Ot.sunLights.value=A.state.sun,Ot.sunLightShadows.value=A.state.sunShadow,Ot.directionalLights.value=A.state.directional,Ot.directionalLightShadows.value=A.state.directionalShadow,Ot.spotLights.value=A.state.spot,Ot.spotLightShadows.value=A.state.spotShadow,Ot.rectAreaLights.value=A.state.rectArea,Ot.ltc_1.value=A.state.rectAreaLTC1,Ot.ltc_2.value=A.state.rectAreaLTC2,Ot.pointLights.value=A.state.point,Ot.pointLightShadows.value=A.state.pointShadow,Ot.hemisphereLights.value=A.state.hemi,Ot.sunShadowMatrix.value=A.state.sunShadowMatrix,Ot.sunShadowCascade.value=A.state.sunShadowCascade,Ot.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ot.spotLightMatrix.value=A.state.spotLightMatrix,Ot.spotLightMap.value=A.state.spotLightMap,Ot.pointShadowMatrix.value=A.state.pointShadowMatrix),W.numLightProbeGrids=ke(E.state.lightProbeGridArray),W.currentProgram=ne,W.uniformsList=null,ne}function or(w,B,et,W,A){let k=Lt.get(w),H=k.currentProgram.id+","+W+","+A,at=k.programVariants.get(H);return at===void 0?(at=En(w,B,et),k.programVariants.set(H,at)):(k.currentProgram=at,k.uniformsList=null,k.outputColorSpace=W,k.toneMapping=A),at}function Qe(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=vo.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ze(w,B){let et=Lt.get(w);et.outputColorSpace=B.outputColorSpace,et.batching=B.batching,et.batchingColor=B.batchingColor,et.instancing=B.instancing,et.instancingColor=B.instancingColor,et.instancingMorph=B.instancingMorph,et.skinning=B.skinning,et.morphTargets=B.morphTargets,et.morphNormals=B.morphNormals,et.morphColors=B.morphColors,et.morphTargetsCount=B.morphTargetsCount,et.numClippingPlanes=B.numClippingPlanes,et.numIntersection=B.numClipIntersection,et.vertexAlphas=B.vertexAlphas,et.vertexTangents=B.vertexTangents,et.toneMapping=B.toneMapping}function ei(w,B,et,W,A){B.isScene!==!0&&(B=te),zt.resetTextureUnits();let k=B.fog,H=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,at=lt===null?C.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:pe.workingColorSpace,ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Tt=R.get(W.envMap||H,ut),Ht=W.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ne=!!et.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!et.morphAttributes.position,de=!!et.morphAttributes.normal,en=!!et.morphAttributes.color,Oe=Ji;W.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Oe=C.toneMapping);let De=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,An=De!==void 0?De.length:0,Ut=Lt.get(W),Gn=E.state.lights;if(ee===!0&&(tt===!0||w!==I)){let He=w===I&&W.id===j;ot.setState(W,w,He)}let Me=!1,ds=!1;W.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Gn.state.version||A.isBatchedMesh&&Ut.batching===!1||!A.isBatchedMesh&&Ut.batching===!0||A.isBatchedMesh&&Ut.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Ut.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Ut.instancing===!1||!A.isInstancedMesh&&Ut.instancing===!0||A.isSkinnedMesh&&Ut.skinning===!1||!A.isSkinnedMesh&&Ut.skinning===!0||A.isInstancedMesh&&Ut.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Ut.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Ut.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Ut.instancingMorph===!1&&A.morphTexture!==null||Ut.envMap!==Tt||W.fog===!0&&Ut.fog!==k||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ot.numPlanes||Ut.numIntersection!==ot.numIntersection)||Ut.vertexAlphas!==Ht||Ut.vertexTangents!==ne||Ut.morphTargets!==Ot||Ut.morphNormals!==de||Ut.morphColors!==en||Ut.morphTargetsCount!==An||Ut.numLightProbeGrids!==ke(E.state.lightProbeGridArray)?Me=!0:(Ut.outputColorSpace!==at||Ut.toneMapping!==Oe)&&(ds=!0):(Me=!0,Ut.__version=W.version);let Cn=Ut.currentProgram;(Me===!0||ds===!0)&&(Cn=ds===!0?or(W,B,A,at,Oe):En(W,B,A),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Cn,Ut));let gl=!1,Dr=!1,ps=!1,ye=Cn.getUniforms(),Sn=Ut.uniforms;if(dt.useProgram(Cn.program)&&(gl=!0,Dr=!0,ps=!0),W.id!==j&&(j=W.id,Dr=!0),gl||I!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ye.setValue(V,"projectionMatrix",w.projectionMatrix),ye.setValue(V,"viewMatrix",w.matrixWorldInverse);let pn=ye.map.cameraPosition;pn!==void 0&&pn.setValue(V,be.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&ye.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ye.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),I!==w&&(I=w,Dr=!0,ps=!0)}if(Ut.needsLights&&(Gn.state.sunShadowMap.length>0&&ye.setValue(V,"sunShadowMap",Gn.state.sunShadowMap,zt),Gn.state.directionalShadowMap.length>0&&ye.setValue(V,"directionalShadowMap",Gn.state.directionalShadowMap,zt),Gn.state.spotShadowMap.length>0&&ye.setValue(V,"spotShadowMap",Gn.state.spotShadowMap,zt),Gn.state.pointShadowMap.length>0&&ye.setValue(V,"pointShadowMap",Gn.state.pointShadowMap,zt)),A.isSkinnedMesh){ye.setOptional(V,A,"bindMatrix"),ye.setOptional(V,A,"bindMatrixInverse");let He=A.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ye.setValue(V,"boneTexture",He.boneTexture,zt))}A.isBatchedMesh&&(ye.setOptional(V,A,"batchingTexture"),ye.setValue(V,"batchingTexture",A._matricesTexture,zt),ye.setOptional(V,A,"batchingIdTexture"),ye.setValue(V,"batchingIdTexture",A._indirectTexture,zt),ye.setOptional(V,A,"batchingColorTexture"),A._colorsTexture!==null&&ye.setValue(V,"batchingColorTexture",A._colorsTexture,zt));let Ni=et.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&st.update(A,et,Cn),(Dr||Ut.receiveShadow!==A.receiveShadow)&&(Ut.receiveShadow=A.receiveShadow,ye.setValue(V,"receiveShadow",A.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=I1()),Dr){if(ye.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Ir(Sn,ps),k&&W.fog===!0&&gt.refreshFogUniforms(Sn,k),gt.refreshMaterialUniforms(Sn,W,vt,Et,E.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let He=y,pn=0;for(let ar of E.state.lightProbeGridArray)ar.texture!==null&&(He.textures[pn]=ar.texture,He.min[pn]=ar.boundingBox.min,He.max[pn]=ar.boundingBox.max,He.resolution[pn]=ar.resolution,pn++);for(let ar in He)He[ar].length=pn;Sn.probesSH.value=He.textures,Sn.probesMin.value=He.min,Sn.probesMax.value=He.max,Sn.probesResolution.value=He.resolution}vo.upload(V,Qe(Ut),Sn,zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(vo.upload(V,Qe(Ut),Sn,zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ye.setValue(V,"center",A.center),ye.setValue(V,"modelViewMatrix",A.modelViewMatrix),ye.setValue(V,"normalMatrix",A.normalMatrix),ye.setValue(V,"modelMatrix",A.matrixWorld),W.uniformsGroups!==void 0){let He=W.uniformsGroups;for(let pn=0,ar=He.length;pn<ar;pn++){let xp=He[pn];z.update(xp,Cn),z.bind(xp,Cn)}}return Cn}function Ir(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Lr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(w,B,et){let W=Lt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=B,Lt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:et,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let et=Lt.get(w);et.__webglFramebuffer=B,et.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,et=0){lt=w,$=B,G=et;let W=null,A=!1,k=!1;if(w){let at=Lt.get(w);if(at.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,at.__webglFramebuffer),rt.copy(w.viewport),At.copy(w.scissor),Bt=w.scissorTest,dt.viewport(rt),dt.scissor(At),dt.setScissorTest(Bt),j=-1;return}else if(at.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(at.__hasExternalTextures)zt.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(at.__boundDepthTexture!==Ht){if(Ht!==null&&Lt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let ut=w.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(k=!0);let Tt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Tt[B])?W=Tt[B][et]:W=Tt[B],A=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?W=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Tt)?W=Tt[et]:W=Tt,rt.copy(w.viewport),At.copy(w.scissor),Bt=w.scissorTest}else rt.copy(Ct).multiplyScalar(vt).floor(),At.copy(Gt).multiplyScalar(vt).floor(),Bt=Nt;if(et!==0&&(W=q),dt.bindFramebuffer(V.FRAMEBUFFER,W)&&dt.drawBuffers(w,W),dt.viewport(rt),dt.scissor(At),dt.setScissorTest(Bt),A){let at=Lt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,at.__webglTexture,et)}else if(k){let at=B;for(let ut=0;ut<w.textures.length;ut++){let Tt=Lt.get(w.textures[ut]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ut,Tt.__webglTexture,et,at)}}else if(w!==null&&et!==0){let at=Lt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,at.__webglTexture,et)}j=-1};function qi(w){let B=Lt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Vt.textureFormatReadable(w.format),B.__typeReadable=Vt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,et,W,A,k,H,at=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&H!==void 0&&(ut=ut[H],Array.isArray(ut)&&(ut=ut[0])),ut){dt.bindFramebuffer(V.FRAMEBUFFER,ut);try{let Tt=w.textures[at],Ht=Tt.format,ne=Tt.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+at);let Ot=qi(Tt);if(Ot.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&et>=0&&et<=w.height-A&&V.readPixels(B,et,W,A,mt.convert(Ht),mt.convert(ne),k)}finally{let Tt=lt!==null?Lt.get(lt).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,B,et,W,A,k,H,at=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&H!==void 0&&(ut=ut[H],Array.isArray(ut)&&(ut=ut[0])),ut)if(B>=0&&B<=w.width-W&&et>=0&&et<=w.height-A){dt.bindFramebuffer(V.FRAMEBUFFER,ut);let Tt=w.textures[at],Ht=Tt.format,ne=Tt.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+at);let Ot=qi(Tt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,de),V.bufferData(V.PIXEL_PACK_BUFFER,k.byteLength,V.STREAM_READ),V.readPixels(B,et,W,A,mt.convert(Ht),mt.convert(ne),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let en=lt!==null?Lt.get(lt).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,en);let Oe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Am(V,Oe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,de),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,k),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(de),V.deleteSync(Oe),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,et=0){let W=Math.pow(2,-et),A=Math.floor(w.image.width*W),k=Math.floor(w.image.height*W),H=B!==null?B.x:0,at=B!==null?B.y:0;zt.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,H,at,A,k),dt.unbindTexture()},this.copyTextureToTexture=function(w,B,et=null,W=null,A=0,k=0){let H,at,ut,Tt,Ht,ne,Ot,de,en,Oe=w.isCompressedTexture?w.mipmaps[k]:w.image;if(et!==null)H=et.max.x-et.min.x,at=et.max.y-et.min.y,ut=et.isBox3?et.max.z-et.min.z:1,Tt=et.min.x,Ht=et.min.y,ne=et.isBox3?et.min.z:0;else{let ye=Math.pow(2,-A);H=Math.floor(Oe.width*ye),at=Math.floor(Oe.height*ye),w.isDataArrayTexture?ut=Oe.depth:w.isData3DTexture?ut=Math.floor(Oe.depth*ye):ut=1,Tt=0,Ht=0,ne=0}W!==null?(Ot=W.x,de=W.y,en=W.z):(Ot=0,de=0,en=0);let De=mt.convert(B.format),An=mt.convert(B.type),Ut;B.isData3DTexture?(zt.setTexture3D(B,0),Ut=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(zt.setTexture2DArray(B,0),Ut=V.TEXTURE_2D_ARRAY):(zt.setTexture2D(B,0),Ut=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=dt.getParameter(V.UNPACK_ROW_LENGTH),Me=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),ds=dt.getParameter(V.UNPACK_SKIP_PIXELS),Cn=dt.getParameter(V.UNPACK_SKIP_ROWS),gl=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Oe.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Oe.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Tt),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Ht),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,ne);let Dr=w.isDataArrayTexture||w.isData3DTexture,ps=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ye=Lt.get(w),Sn=Lt.get(B),Ni=Lt.get(ye.__renderTarget),He=Lt.get(Sn.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ni.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let pn=0;pn<ut;pn++)Dr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,A,ne+pn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,k,en+pn)),V.blitFramebuffer(Tt,Ht,Tt+H,Ht+at,Ot,de,Ot+H,de+at,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(A!==0||w.isRenderTargetTexture||Lt.has(w)){let ye=Lt.get(w),Sn=Lt.get(B);dt.bindFramebuffer(V.READ_FRAMEBUFFER,D),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Y);for(let Ni=0;Ni<ut;Ni++)Dr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ye.__webglTexture,A,ne+Ni):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ye.__webglTexture,A),ps?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Sn.__webglTexture,k,en+Ni):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Sn.__webglTexture,k),A!==0?V.blitFramebuffer(Tt,Ht,Tt+H,Ht+at,Ot,de,Ot+H,de+at,V.COLOR_BUFFER_BIT,V.NEAREST):ps?V.copyTexSubImage3D(Ut,k,Ot,de,en+Ni,Tt,Ht,H,at):V.copyTexSubImage2D(Ut,k,Ot,de,Tt,Ht,H,at);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ps?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Ut,k,Ot,de,en,H,at,ut,De,An,Oe.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Ut,k,Ot,de,en,H,at,ut,De,Oe.data):V.texSubImage3D(Ut,k,Ot,de,en,H,at,ut,De,An,Oe):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,k,Ot,de,H,at,De,An,Oe.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,k,Ot,de,Oe.width,Oe.height,De,Oe.data):V.texSubImage2D(V.TEXTURE_2D,k,Ot,de,H,at,De,An,Oe);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Gn),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,ds),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,gl),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Ut),dt.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){$=0,G=0,lt=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}});function Sr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function y0(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var oi,Oa,jf,Mn,Ge,Ai,Ie,Xf,L1,D1,S0,N1,F1,hn,Ke,br,Ru,nr,si,td,xu,M0,Nn,O1,U1,f0,ed,Rs,Bf,nd,B1,k1,Ye,tr,qf,id,_i,Mu,b0,T0,Pu,Ua,w0,Ba,z1,vu,V1,rd,Zr,Yf,E0,ii,kf,d0,yu,sd,od,Jr,ad,Yn,Ze,qe,Ps,G1,bu,ld,A0,C0,R0,xi,H1,Mo,p0,Tu,Da,W1,P0,Iu,Qr,Es,X1,$f,q1,m0,bo,wu,Lu,Du,I0,er,L0,D0,Y1,Eu,$1,K1,To,g0,Z1,Ei,Na,jr,Ga,bn,J1,Kf,N0,Q1,Ci,Zf,F0,O0,Jf,U0,B0,j1,tb,eb,k0,nb,ib,Eo,z0,rb,_0,gi,Ia,So,V0,G0,Ne,La,zf,H0,W0,x0,Mr,sb,cd,ka,ri,wo,xe,ob,ab,lb,cb,ub,hb,As,Is,X0,Vf,Gf,ud,za,Dn,fb,hd,db,fd,Kr,Qf,dd,pb,mb,gb,Fa,Au,q0,je,pd,Y0,_b,xb,Nu,$0,vb,md,gd,yb,Sb,Mb,_d,$n,Cs,Su,bb,v0,Tb,Hf,Va,K0,wb,Cu,Eb,Ab,Wf,Fn,Cb,Rb,Pb,Ib,Lb,Db,Nb,Fb,Ob,Ub,Bb,kb,zb,Vb,Gb,Hb,Wb,Xb,xd=Hn(()=>{oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Oa={duration:.5,overwrite:!1,delay:0},Ai=1e8,Ie=1/Ai,Xf=Math.PI*2,L1=Xf/4,D1=0,S0=Math.sqrt,N1=Math.cos,F1=Math.sin,hn=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},br=function(t){return typeof t=="number"},Ru=function(t){return typeof t>"u"},nr=function(t){return typeof t=="object"},si=function(t){return t!==!1},td=function(){return typeof window<"u"},xu=function(t){return Ke(t)||hn(t)},M0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,O1=/random\([^)]+\)/g,U1=/,\s*/g,f0=/(?:-?\.?\d|\.)+/gi,ed=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Rs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Bf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nd=/[+-]=-?[.\d]+/,B1=/[^,'"\[\]\s]+/gi,k1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,_i={},Mu={},T0=function(t){return(Mu=Mo(t,_i))&&Fn},Pu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ua=function(t,e){return!e&&console.warn(t)},w0=function(t,e){return t&&(_i[t]=e)&&Mu&&(Mu[t]=e)||_i},Ba=function(){return 0},z1={suppressEvents:!0,isStart:!0,kill:!1},vu={suppressEvents:!0,kill:!1},V1={suppressEvents:!0},rd={},Zr=[],Yf={},ii={},kf={},d0=30,yu=[],sd="",od=function(t){var e=t[0],n,i;if(nr(e)||Ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=yu.length;i--&&!yu[i].targetTest(e););n=yu[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new ud(t[i],n)))||t.splice(i,1);return t},Jr=function(t){return t._gsap||od(Ci(t))[0]._gsap},ad=function(t,e,n){return(n=t[e])&&Ke(n)?t[e]():Ru(n)&&t.getAttribute&&t.getAttribute(e)||n},Yn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ze=function(t){return Math.round(t*1e5)/1e5||0},qe=function(t){return Math.round(t*1e7)/1e7||0},Ps=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},G1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},bu=function(){var t=Zr.length,e=Zr.slice(0),n,i;for(Yf={},Zr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ld=function(t){return!!(t._initted||t._startAt||t.add)},A0=function(t,e,n,i){Zr.length&&!Mn&&bu(),t.render(e,n,i||!!(Mn&&e<0&&ld(t))),Zr.length&&!Mn&&bu()},C0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(B1).length<2?e:hn(t)?t.trim():t},R0=function(t){return t},xi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},H1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Mo=function(t,e){for(var n in e)t[n]=e[n];return t},p0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=nr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Tu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Da=function(t){var e=t.parent||Ye,n=t.keyframes?H1(Nn(t.keyframes)):xi;if(si(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},W1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},P0=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Iu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Qr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Es=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},X1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},$f=function(t,e,n,i){return t._startAt&&(Mn?t._startAt.revert(vu):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},q1=function r(t){return!t||t._ts&&r(t.parent)},m0=function(t){return t._repeat?bo(t._tTime,t=t.duration()+t._rDelay)*t:0},bo=function(t,e){var n=Math.floor(t=qe(t/e));return t&&n===t?n-1:n},wu=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Lu=function(t){return t._end=qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ie)||0))},Du=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=qe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Lu(t),n._dirty||Es(n,t)),t},I0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=wu(t.rawTime(),e),(!e._dur||Ga(0,e.totalDuration(),n)-e._tTime>Ie)&&e.render(n,!0)),Es(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ie}},er=function(t,e,n,i){return e.parent&&Qr(e),e._start=qe((br(n)?n:!n&&Eu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ye?Ei(t,n,e):t._time)+e._delay),e._end=qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),P0(t,e,"_first","_last",t._sort?"_start":0),Eu(e)||(t._recent=e),i||I0(t,e),t._ts<0&&Du(t,t._tTime),t},L0=function(t,e){return(_i.ScrollTrigger||Pu("scrollTrigger",e))&&_i.ScrollTrigger.create(e,t)},D0=function(t,e,n,i,s){if(dd(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&E0!==ri.frame)return Zr.push(t),t._lazy=[s,i],1},Y1=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Eu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},$1=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Y1(t)&&!(!t._initted&&Eu(t))||(t._ts<0||t._dp._ts<0)&&!Eu(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=Ga(0,t._tDur,e),u=bo(l,a),t._yoyo&&u&1&&(o=1-o),u!==bo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Mn||i||t._zTime===Ie||!e&&t._zTime){if(!t._initted&&D0(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Ie:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&$f(t,e,n,!0),t._onUpdate&&!n&&gi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&gi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Qr(t,1),!n&&!Mn&&(gi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},K1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},To=function(t,e,n,i){var s=t._repeat,o=qe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:qe(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Du(t,t._tTime=t._tDur*a),t.parent&&Lu(t),n||Es(t.parent,t),t},g0=function(t){return t instanceof Dn?Es(t):To(t,t._dur)},Z1={_start:0,endTime:Ba,totalDuration:Ba},Ei=function r(t,e,n){var i=t.labels,s=t._recent||Z1,o=t.duration()>=Ai?s.endTime(!1):t._dur,a,l,c;return hn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Na=function(t,e,n){var i=br(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new je(e[0],o,e[s+1])},jr=function(t,e){return t||t===0?e(t):e},Ga=function(t,e,n){return n<t?t:n>e?e:n},bn=function(t,e){return!hn(t)||!(e=k1.exec(t))?"":e[1]},J1=function(t,e,n){return jr(n,function(i){return Ga(t,e,i)})},Kf=[].slice,N0=function(t,e){return t&&nr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&nr(t[0]))&&!t.nodeType&&t!==tr},Q1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return hn(i)&&!e||N0(i,1)?(s=n).push.apply(s,Ci(i)):n.push(i)})||n},Ci=function(t,e,n){return Ge&&!e&&Ge.selector?Ge.selector(t):hn(t)&&!n&&(qf||!wo())?Kf.call((e||id).querySelectorAll(t),0):Nn(t)?Q1(t,n):N0(t)?Kf.call(t,0):t?[t]:[]},Zf=function(t){return t=Ci(t)[0]||Ua("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ci(e,n.querySelectorAll?n:n===t?Ua("Invalid scope")||id.createElement("div"):t)}},F0=function(t){return t.sort(function(){return .5-Math.random()})},O0=function(t){if(Ke(t))return t;var e=nr(t)?t:{each:t},n=As(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return hn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var g=(p||e).length,m=o[g],_,v,T,y,M,E,x,S,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Ai])[1],!P){for(x=-Ai;x<(x=p[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=o[g]=[],_=l?Math.min(P,g)*u-.5:i%P,v=P===Ai?0:l?g*d/P-.5:i/P|0,x=0,S=Ai,E=0;E<g;E++)T=E%P-_,y=v-(E/P|0),m[E]=M=c?Math.abs(c==="y"?y:T):S0(T*T+y*y),M>x&&(x=M),M<S&&(S=M);i==="random"&&F0(m),m.max=x-S,m.min=S,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=bn(e.amount||e.each)||0,n=n&&g<0?hb(n):n}return g=(m[h]-m.min)/m.max||0,qe(m.b+(n?n(g):g)*m.v)+m.u}},Jf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=qe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(br(n)?0:bn(n))}},U0=function(t,e){var n=Nn(t),i,s;return!n&&nr(t)&&(i=n=t.radius||Ai,t.values?(t=Ci(t.values),(s=!br(t[0]))&&(i*=i)):t=Jf(t.increment)),jr(e,n?Ke(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ai,u=0,d=t.length,h,f;d--;)s?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?t[u]:o,s||u===o||br(o)?u:u+bn(o)}:Jf(t))},B0=function(t,e,n,i){return jr(Nn(t)?!e:n===!0?!!(n=0):!i,function(){return Nn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},j1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},tb=function(t,e){return function(n){return t(parseFloat(n))+(e||bn(n))}},eb=function(t,e,n){return z0(t,e,0,1,n)},k0=function(t,e,n){return jr(n,function(i){return t[~~e(i)]})},nb=function r(t,e,n){var i=e-t;return Nn(t)?k0(t,r(0,t.length),e):jr(n,function(s){return(i+(s-t)%i)%i+t})},ib=function r(t,e,n){var i=e-t,s=i*2;return Nn(t)?k0(t,r(0,t.length-1),e):jr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Eo=function(t){return t.replace(O1,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(U1);return B0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},z0=function(t,e,n,i,s){var o=e-t,a=i-n;return jr(s,function(l){return n+((l-t)/o*a||0)})},rb=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=hn(t),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Nn(t)&&!Nn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(p){p*=d;var g=Math.min(h,~~p);return u[g](p-g)},n=e}else i||(t=Mo(Nn(t)?[]:{},t));if(!u){for(l in e)hd.call(a,t,l,"get",e[l]);s=function(p){return gd(p,a)||(o?t.p:t)}}}return jr(n,s)},_0=function(t,e,n){var i=t.labels,s=Ai,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},gi=function(t,e,n){var i=t.vars,s=i[e],o=Ge,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Zr.length&&bu(),a&&(Ge=a),u=l?s.apply(c,l):s.call(c),Ge=o,u},Ia=function(t){return Qr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Mn),t.progress()<1&&gi(t,"onInterrupt"),t},V0=[],G0=function(t){if(t)if(t=!t.name&&t.default||t,td()||t.headless){var e=t.name,n=Ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Ba,render:gd,add:hd,kill:Sb,modifier:yb,rawVars:0},o={targetTest:0,get:0,getSetter:Nu,aliases:{},register:0};if(wo(),t!==i){if(ii[e])return;xi(i,xi(Tu(t,s),o)),Mo(i.prototype,Mo(s,Tu(t,o))),ii[i.prop=e]=i,t.targetTest&&(yu.push(i),rd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}w0(e,i),t.register&&t.register(Fn,i,$n)}else V0.push(t)},Ne=255,La={aqua:[0,Ne,Ne],lime:[0,Ne,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ne],navy:[0,0,128],white:[Ne,Ne,Ne],olive:[128,128,0],yellow:[Ne,Ne,0],orange:[Ne,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ne,0,0],pink:[Ne,192,203],cyan:[0,Ne,Ne],transparent:[Ne,Ne,Ne,0]},zf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ne+.5|0},H0=function(t,e,n){var i=t?br(t)?[t>>16,t>>8&Ne,t&Ne]:0:La.black,s,o,a,l,c,u,d,h,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),La[t])i=La[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ne,i&Ne,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ne,t&Ne]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(f0),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=zf(l+1/3,s,o),i[1]=zf(l,s,o),i[2]=zf(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(ed),n&&i.length<4&&(i[3]=1),i}else i=t.match(f0)||La.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Ne,o=i[1]/Ne,a=i[2]/Ne,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},W0=function(t){var e=[],n=[],i=-1;return t.split(Mr).forEach(function(s){var o=s.match(Rs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},x0=function(t,e,n){var i="",s=(t+i).match(Mr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(h){return(h=H0(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=W0(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Mr,"1").split(Rs),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Mr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Mr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in La)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),sb=/hsl[a]?\(/,cd=function(t){var e=t.join(" "),n;if(Mr.lastIndex=0,Mr.test(e))return n=sb.test(e),t[1]=x0(t[1],n),t[0]=x0(t[0],n,W0(t[1])),!0},ri=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,p=function g(m){var _=r()-i,v=m===!0,T,y,M,E;if((_>t||_<0)&&(n+=_-e),i+=_,M=i-n,T=M-o,(T>0||v)&&(E=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,o+=T+(T>=s?0:s-T),y=1),v||(l=c(g)),y)for(f=0;f<a.length;f++)a[f](M,h,E,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){b0&&(!qf&&td()&&(tr=qf=window,id=tr.document||{},_i.gsap=Fn,(tr.gsapVersions||(tr.gsapVersions=[])).push(Fn.version),T0(Mu||tr.GreenSockGlobals||!tr.gsap&&tr||{}),V0.forEach(G0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ka=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ka=0,c=Ba},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,_,v){var T=_?function(y,M,E,x){m(y,M,E,x),d.remove(T)}:m;return d.remove(m),a[v?"unshift":"push"](T),wo(),T},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),wo=function(){return!ka&&ri.wake()},xe={},ob=/^[\d.\-M][\d.\-,\s]/,ab=/["']/g,lb=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(ab,"").trim():+c,i=l.substr(a+1).trim();return e},cb=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},ub=function(t){var e=(t+"").split("("),n=xe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[lb(e[1])]:cb(t).split(",").map(C0)):xe._CE&&ob.test(t)?xe._CE("",t):n},hb=function(t){return function(e){return 1-t(1-e)}},As=function(t,e){return t&&(Ke(t)?t:xe[t]||ub(t))||e},Is=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Yn(t,function(a){xe[a]=_i[a]=s,xe[o=a.toLowerCase()]=n;for(var l in s)xe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xe[a+"."+l]=s[l]}),s},X0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Vf=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Xf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*F1((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:X0(a);return s=Xf/s,l.config=function(c,u){return r(t,c,u)},l},Gf=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:X0(n);return i.config=function(s){return r(t,s)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Is(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});xe.Linear.easeNone=xe.none=xe.Linear.easeIn;Is("Elastic",Vf("in"),Vf("out"),Vf());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Is("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Is("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Is("Circ",function(r){return-(S0(1-r*r)-1)});Is("Sine",function(r){return r===1?1:-N1(r*L1)+1});Is("Back",Gf("in"),Gf("out"),Gf());xe.SteppedEase=xe.steps=_i.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ie;return function(a){return((i*Ga(0,o,a)|0)+s)*n}}};Oa.ease=xe["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return sd+=r+","+r+"Params,"});ud=function(t,e){this.id=D1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ad,this.set=e?e.getSetter:Nu},za=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,To(this,+e.duration,1,1),this.data=e.data,Ge&&(this._ctx=Ge,Ge.data.push(this)),ka||ri.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,To(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(wo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Du(this,n),!s._dp||s.parent||I0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&er(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ie||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),A0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+m0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+m0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?bo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ie?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?wu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ie?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ga(-Math.abs(this._delay),a,s),i!==!1),Lu(this),X1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{wo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ie,o;if(s)for(this._tTime-=Ie,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ie){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=qe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&er(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?wu(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=V1);var i=Mn;return Mn=n,ld(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Mn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,g0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,g0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ei(this,n),si(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,si(i)),this._dur||(this._zTime=-Ie),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ie:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ie,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ie)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Ke(n)?n:R0,l=function(){var u=i.then;i.then=null,s&&s(),Ke(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Ia(this)},r})();xi(za.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ie,_prom:0,_ps:!1,_rts:1});Dn=(function(r){y0(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Ye&&er(n.parent||Ye,Sr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&L0(Sr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Na(0,arguments,this),this},e.from=function(i,s,o){return Na(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Na(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Da(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new je(i,s,Ei(this,o),1),this},e.call=function(i,s,o){return er(this,je.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new je(i,o,Ei(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Da(o).immediateRender=si(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Da(a).immediateRender=si(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qe(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,g,m,_,v,T,y,M,E,x;if(this!==Ye&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,T=this._ts,_=!T,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(h=qe(u%m),u===l?(g=this._repeat,h=c):(M=qe(u/m),g=~~M,g&&g===M&&(h=c,g--),h>c&&(h=c)),M=bo(this._tTime,m),!a&&this._tTime&&M!==g&&this._tTime-M*m-this._dur<=0&&(M=g),E&&g&1&&(h=c-h,x=1),g!==M&&!this._lock){var S=E&&M&1,P=S===(E&&g&1);if(g<M&&(S=!S),a=S?0:u%c?c:u,this._lock=1,this.render(a||(x?0:qe(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=K1(this,qe(a),qe(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!M&&(gi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-Ie);break}}f=p}else{f=this._last;for(var C=i<0?i:h;f;){if(p=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,s,o||Mn&&ld(f)),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=C?-Ie:Ie);break}}f=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-Ie)._zTime=h>=a?1:-1,this._ts))return this._start=y,Lu(this),this.render(i,s,o);this._onUpdate&&!s&&gi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Qr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(gi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(br(s)||(s=Ei(this,s,i)),!(i instanceof za)){if(Nn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(hn(i))return this.addLabel(i,s);if(Ke(i))i=je.delayedCall(0,i);else return this}return this!==i?er(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ai);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof je?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return hn(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(i.parent===this&&Iu(this,i),i===this._recent&&(this._recent=this._last),Es(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qe(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Ei(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=je.delayedCall(0,s||Ba,o);return a.data="isPause",this._hasPause=1,er(this,a,Ei(this,i))},e.removePause=function(i){var s=this._first;for(i=Ei(this,i);s;)s._start===i&&s.data==="isPause"&&Qr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Kr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ci(i),l=this._first,c=br(s),u;l;)l instanceof je?G1(l._targets,a)&&(c?(!Kr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Ei(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=je.to(o,xi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ie,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&To(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},s));return h?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,xi({startAt:{time:Ei(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),_0(this,Ei(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),_0(this,Ei(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ie)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=qe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Es(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Es(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ai,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,er(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=qe(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;To(o,o===Ye&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ye._ts&&(A0(Ye,wu(i,Ye)),E0=ri.frame),ri.frame>=d0){d0+=oi.autoSleep||120;var s=Ye._first;if((!s||!s._ts)&&oi.autoSleep&&ri._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ri.sleep()}}},t})(za);xi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});fb=function(t,e,n,i,s,o,a){var l=new $n(this._pt,t,e,0,1,md,null,s),c=0,u=0,d,h,f,p,g,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Eo(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),h=n.match(Bf)||[];d=Bf.exec(i);)p=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Ps(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Bf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(nd.test(i)||_)&&(l.e=0),this._pt=l,l},hd=function(t,e,n,i,s,o,a,l,c,u){Ke(i)&&(i=i(s||0,t,o));var d=t[e],h=n!=="get"?n:Ke(d)?c?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Ke(d)?c?_b:Y0:pd,p;if(hn(i)&&(~i.indexOf("random(")&&(i=Eo(i)),i.charAt(1)==="="&&(p=Ps(h,i)+(bn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Qf)return!isNaN(h*i)&&i!==""?(p=new $n(this._pt,t,e,+h||0,i-(h||0),typeof d=="boolean"?vb:$0,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&Pu(e,i),fb.call(this,t,e,h,i,f,l||oi.stringFilter,c))},db=function(t,e,n,i,s){if(Ke(t)&&(t=Fa(t,s,e,n,i)),!nr(t)||t.style&&t.nodeType||Nn(t)||M0(t))return hn(t)?Fa(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Fa(t[a],s,e,n,i);return o},fd=function(t,e,n,i,s,o){var a,l,c,u;if(ii[t]&&(a=new ii[t]).init(s,a.rawVars?e[t]:db(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new $n(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==So))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},dd=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:m,T=t._overwrite==="auto"&&!jf,y=t.timeline,M=i.easeReverse||d,E,x,S,P,C,F,U,q,D,Y,$,G,lt;if(y&&(!h||!s)&&(s="none"),t._ease=As(s,Oa.ease),t._rEase=M&&(As(M)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||h&&!i.stagger){if(q=m[0]?Jr(m[0]).harness:0,G=q&&i[q.prop],E=Tu(i,rd),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&p?vu:z1),g._lazy=0),o){if(Qr(t._startAt=je.set(m,xi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn||!a&&!f)&&t._startAt.revert(vu),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!g){if(e&&(a=!1),S=xi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&si(l),immediateRender:a,stagger:0,parent:_},E),G&&(S[q.prop]=G),Qr(t._startAt=je.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn?t._startAt.revert(vu):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ie,Ie);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&si(l)||l&&!p,x=0;x<m.length;x++){if(C=m[x],U=C._gsap||od(m)[x]._gsap,t._ptLookup[x]=Y={},Yf[U.id]&&Zr.length&&bu(),$=v===m?x:v.indexOf(C),q&&(D=new q).init(C,G||E,t,$,v)!==!1&&(t._pt=P=new $n(t._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(j){Y[j]=P}),D.priority&&(F=1)),!q||G)for(S in E)ii[S]&&(D=fd(S,E,t,$,C,v))?D.priority&&(F=1):Y[S]=P=hd.call(t,C,S,"get",E[S],$,v,0,i.stringFilter);t._op&&t._op[x]&&t.kill(C,t._op[x]),T&&t._pt&&(Kr=t,Ye.killTweensOf(C,Y,t.globalTime(e)),lt=!t.parent,Kr=0),t._pt&&l&&(Yf[U.id]=1)}F&&_d(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!lt,h&&e<=0&&y.render(Ai,!0,!0)},pb=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Qf=1,t.vars[e]="+=0",dd(t,a),Qf=0,l?Ua(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ze(n)+bn(d.e)),d.b&&(d.b=u.s+bn(d.b))},mb=function(t,e){var n=t[0]?Jr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Mo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},gb=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Nn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Fa=function(t,e,n,i,s){return Ke(t)?t.call(e,n,i,s):hn(t)&&~t.indexOf("random(")?Eo(t):t},Au=sd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",q0={};Yn(Au+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return q0[r]=1});Au=Au.split(",");je=(function(r){y0(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Da(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||Ye,v=(Nn(n)||M0(n)?br(n[0]):"length"in i)?[n]:Ci(n),T,y,M,E,x,S,P,C;if(a._targets=v.length?od(v):Ua("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||xu(c)||xu(u)){i=a.vars;var F=i.easeReverse||i.yoyoEase;if(T=a.timeline=new Dn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),T.kill(),T.parent=T._dp=Sr(a),T._start=0,h||xu(c)||xu(u)){if(E=v.length,P=h&&O0(h),nr(h))for(x in h)~Au.indexOf(x)&&(C||(C={}),C[x]=h[x]);for(y=0;y<E;y++)M=Tu(i,q0),M.stagger=0,F&&(M.easeReverse=F),C&&Mo(M,C),S=v[y],M.duration=+Fa(c,Sr(a),y,S,v),M.delay=(+Fa(u,Sr(a),y,S,v)||0)-a._delay,!h&&E===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),T.to(S,M,P?P(y,S,v):0),T._ease=xe.none;T.duration()?c=u=0:a.timeline=0}else if(p){Da(xi(T.vars.defaults,{ease:"none"})),T._ease=As(p.ease||i.ease||"none");var U=0,q,D,Y;if(Nn(p))p.forEach(function($){return T.to(v,$,">")}),T.duration();else{M={};for(x in p)x==="ease"||x==="easeEach"||gb(x,p[x],M,p.easeEach);for(x in M)for(q=M[x].sort(function($,G){return $.t-G.t}),U=0,y=0;y<q.length;y++)D=q[y],Y={ease:D.e,duration:(D.t-(y?q[y-1].t:0))/100*c},Y[x]=D.v,T.to(v,Y,U),U+=Y.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return f===!0&&!jf&&(Kr=Sr(a),Ye.killTweensOf(v),Kr=0),er(_,Sr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===qe(_._time)&&si(d)&&q1(Sr(a))&&_.data!=="nested")&&(a._tTime=-Ie,a.render(Math.max(0,-u)||0)),m&&L0(Sr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Ie&&!u?l:i<Ie?0:i,h,f,p,g,m,_,v,T;if(!c)$1(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,T=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(h=qe(d%g),d===l?(p=this._repeat,h=c):(m=qe(d/g),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),_=this._yoyo&&p&1,_&&(h=c-h),m=bo(this._tTime,g),h===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(qe(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(D0(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(gi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;T&&T.render(i<0?i:T._dur*T._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&$f(this,i,s,o),gi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&gi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&$f(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Qr(this,1),!s&&!(u&&!a)&&(d||a||_)&&(gi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){ka||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||dd(this,c),u=this._ease(c/this._dur),pb(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Du(this,0),this.parent||P0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ia(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Kr&&Kr.vars.overwrite!==!0)._first||Ia(this),this.parent&&o!==this.timeline.totalDuration()&&To(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ci(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,g,m,_;if((!s||s==="all")&&W1(a,l))return s==="all"&&(this._pt=0),Ia(this);for(d=this._op=this._op||[],s!=="all"&&(hn(s)&&(g={},Yn(s,function(v){return g[v]=1}),s=g),s=mb(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(d[_]=s,p=h,f={}):(f=d[_]=d[_]||{},p=s);for(g in p)m=h&&h[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Iu(this,m,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Ia(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Na(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Na(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ye.killTweensOf(i,s,o)},t})(za);xi(je.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(r){je[r]=function(){var t=new Dn,e=Kf.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});pd=function(t,e,n){return t[e]=n},Y0=function(t,e,n){return t[e](n)},_b=function(t,e,n,i){return t[e](i.fp,n)},xb=function(t,e,n){return t.setAttribute(e,n)},Nu=function(t,e){return Ke(t[e])?Y0:Ru(t[e])&&t.setAttribute?xb:pd},$0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},vb=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},md=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},gd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},yb=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},Sb=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Iu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Mb=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},_d=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},$n=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||$0,this.d=l||this,this.set=c||pd,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Mb,this.m=n,this.mt=s,this.tween=i},r})();Yn(sd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return rd[r]=1});_i.TweenMax=_i.TweenLite=je;_i.TimelineLite=_i.TimelineMax=Dn;Ye=new Dn({sortChildren:!1,defaults:Oa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=cd;Cs=[],Su={},bb=[],v0=0,Tb=0,Hf=function(t){return(Su[t]||bb).map(function(e){return e()})},Va=function(){var t=Date.now(),e=[];t-v0>2&&(Hf("matchMediaInit"),Cs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=tr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Hf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),v0=t,Hf("matchMedia"))},K0=(function(){function r(e,n){this.selector=n&&Zf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Tb++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ke(n)&&(s=i,i=n,n=Ke);var o=this,a=function(){var c=Ge,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Zf(s)),Ge=o,d=i.apply(o,arguments),Ke(d)&&o._r.push(d),Ge=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ge;Ge=null,n(this),Ge=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof je&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof je)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Cs.length;o--;)Cs[o].id===this.id&&Cs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Va):a.removeEventListener("change",Va)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),wb=(function(){function r(e){this.contexts=[],this.scope=e,Ge&&Ge.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){nr(n)||(n={matches:n});var o=new K0(0,s||this.scope),a=o.conditions={},l,c,u;Ge&&!o.selector&&(o.selector=Ge.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=tr.matchMedia(n[c]),l&&(Cs.indexOf(o)<0&&Cs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Va):l.addEventListener("change",Va),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Cu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return G0(i)})},timeline:function(t){return new Dn(t)},getTweensOf:function(t,e){return Ye.getTweensOf(t,e)},getProperty:function(t,e,n,i){hn(t)&&(t=Ci(t)[0]);var s=Jr(t||{}).get,o=n?R0:C0;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||s)(t,e,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ci(t),t.length>1){var i=t.map(function(u){return Fn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=ii[e],a=Jr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;So._pt=0,d.init(t,n?u+n:u,So,0,[t]),d.render(1,d),So._pt&&gd(1,So)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Fn.to(t,xi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ye.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=As(t.ease,Oa.ease)),p0(Oa,t||{})},config:function(t){return p0(oi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!_i[a]&&Ua(e+" effect requires "+a+" plugin.")}),kf[e]=function(a,l,c){return n(Ci(a),xi(l||{},s),c)},o&&(Dn.prototype[e]=function(a,l,c){return this.add(kf[e](a,nr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){xe[t]=As(e)},parseEase:function(t,e){return arguments.length?As(t,e):xe},getById:function(t){return Ye.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Dn(t),i,s;for(n.smoothChildTiming=si(t.smoothChildTiming),Ye.remove(n),n._dp=0,n._time=n._tTime=Ye._time,i=Ye._first;i;)s=i._next,(e||!(!i._dur&&i instanceof je&&i.vars.onComplete===i._targets[0]))&&er(n,i,i._start-i._delay),i=s;return er(Ye,n,0),n},context:function(t,e){return t?new K0(t,e):Ge},matchMedia:function(t){return new wb(t)},matchMediaRefresh:function(){return Cs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Va()},addEventListener:function(t,e){var n=Su[t]||(Su[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Su[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:nb,wrapYoyo:ib,distribute:O0,random:B0,snap:U0,normalize:eb,getUnit:bn,clamp:J1,splitColor:H0,toArray:Ci,selector:Zf,mapRange:z0,pipe:j1,unitize:tb,interpolate:rb,shuffle:F0},install:T0,effects:kf,ticker:ri,updateRoot:Dn.updateRoot,plugins:ii,globalTimeline:Ye,core:{PropTween:$n,globals:w0,Tween:je,Timeline:Dn,Animation:za,getCache:Jr,_removeLinkedListItem:Iu,reverting:function(){return Mn},context:function(t){return t&&Ge&&(Ge.data.push(t),t._ctx=Ge),Ge},suppressOverwrites:function(t){return jf=t}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Cu[r]=je[r]});ri.add(Dn.updateRoot);So=Cu.to({},{duration:0});Eb=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Ab=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Eb(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Wf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(hn(s)&&(l={},Yn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Ab(a,s)}}}},Fn=Cu.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Wf("roundProps",Jf),Wf("modifiers"),Wf("snap",U0))||Cu;je.version=Dn.version=Fn.version="3.15.1";b0=1;td()&&wo();Cb=xe.Power0,Rb=xe.Power1,Pb=xe.Power2,Ib=xe.Power3,Lb=xe.Power4,Db=xe.Linear,Nb=xe.Quad,Fb=xe.Cubic,Ob=xe.Quart,Ub=xe.Quint,Bb=xe.Strong,kb=xe.Elastic,zb=xe.Back,Vb=xe.SteppedEase,Gb=xe.Bounce,Hb=xe.Sine,Wb=xe.Expo,Xb=xe.Circ});var Z0,ts,Co,Td,Fs,qb,J0,wd,Yb,wr,Ns,Ro,Ao,Q0,Ed,$b,Kb,ir,yd,Zb,Jb,Qb,jb,og,ag,tT,eT,nT,iT,rT,sT,$e,ai,oT,lg,aT,cg,ug,Sd,vi,j0,Po,Md,tg,eg,hg,fg,ns,es,ng,lT,is,Tr,cT,ig,uT,hT,Fu,Wa,dg,pg,rg,Ad,bd,Xa,Ou,vd,fT,Ls,Ha,Ds,mg,dT,pT,sg,mT,Cd,gg=Hn(()=>{xd();Yb=function(){return typeof window<"u"},wr={},Ns=180/Math.PI,Ro=Math.PI/180,Ao=Math.atan2,Q0=1e8,Ed=/([A-Z])/g,$b=/(left|right|width|margin|padding|x)/i,Kb=/[\s,\(]\S/,ir={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Zb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Jb=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Qb=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},jb=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},og=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},ag=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},tT=function(t,e,n){return t.style[e]=n},eT=function(t,e,n){return t.style.setProperty(e,n)},nT=function(t,e,n){return t._gsap[e]=n},iT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},rT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},sT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},$e="transform",ai=$e+"Origin",oT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in wr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ir[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Tr(i,a)}):this.tfm[t]=o.x?o[t]:Tr(i,t),t===ai&&(this.tfm.zOrigin=o.zOrigin);else return ir.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf($e)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,e,"")),t=$e}(s||e)&&this.props.push(t,e,s[t])},lg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},aT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Ed,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=wd(),(!s||!s.isStart)&&!n[$e]&&(lg(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},cg=function(t,e){var n={target:t,props:[],revert:aT,save:oT};return t._gsap||Fn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Sd=function(t,e){var n=ts.createElementNS?ts.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ts.createElement(t);return n&&n.style?n:ts.createElement(t)},vi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Ed,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Po(e)||e,1)||""},j0="O,Moz,ms,Ms,Webkit".split(","),Po=function(t,e,n){var i=e||Fs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(j0[o]+t in s););return o<0?null:(o===3?"ms":o>=0?j0[o]:"")+t},Md=function(){Yb()&&window.document&&(Z0=window,ts=Z0.document,Co=ts.documentElement,Fs=Sd("div")||{style:{}},qb=Sd("div"),$e=Po($e),ai=$e+"Origin",Fs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ug=!!Po("perspective"),wd=Fn.core.reverting,Td=1)},tg=function(t){var e=t.ownerSVGElement,n=Sd("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Co.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Co.removeChild(n),s},eg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},hg=function(t){var e,n;try{e=t.getBBox()}catch{e=tg(t),n=1}return e&&(e.width||e.height)||n||(e=tg(t)),e&&!e.width&&!e.x&&!e.y?{x:+eg(t,["x","cx","x1"])||0,y:+eg(t,["y","cy","y1"])||0,width:0,height:0}:e},fg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&hg(t))},ns=function(t,e){if(e){var n=t.style,i;e in wr&&e!==ai&&(e=$e),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Ed,"-$1").toLowerCase())):n.removeAttribute(e)}},es=function(t,e,n,i,s,o){var a=new $n(t._pt,e,n,0,1,o?ag:og);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},ng={deg:1,rad:1,turn:1},lT={grid:1,flex:1},is=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Fs.style,l=$b.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,g,m,_;if(i===o||!s||ng[i]||ng[o])return s;if(o!=="px"&&!h&&(s=r(t,e,n,"px")),_=t.getCTM&&fg(t),(f||o==="%")&&(wr[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[u],Ze(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(h?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===ts||!g.appendChild)&&(g=ts.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ri.time&&!m.uncache)return Ze(s/m.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,p=t[u],v?t.style[e]=v:ns(t,e)}else(f||o==="%")&&!lT[vi(g,"display")]&&(a.position=vi(t,"position")),g===t&&(a.position="static"),g.appendChild(Fs),p=Fs[u],g.removeChild(Fs),a.position="absolute";return l&&f&&(m=Jr(g),m.time=ri.time,m.width=g[u]),Ze(h?p*s/d:p&&s?d/p*s:0)},Tr=function(t,e,n,i){var s;return Td||Md(),e in ir&&e!=="transform"&&(e=ir[e],~e.indexOf(",")&&(e=e.split(",")[0])),wr[e]&&e!=="transform"?(s=Xa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ou(vi(t,ai))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Fu[e]&&Fu[e](t,e,n)||vi(t,e)||ad(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?is(t,e,s,n)+n:s},cT=function(t,e,n,i){if(!n||n==="none"){var s=Po(e,t,1),o=s&&vi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=vi(t,"borderTopColor"))}var a=new $n(this._pt,t.style,e,0,1,md),l=0,c=0,u,d,h,f,p,g,m,_,v,T,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=vi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=vi(t,e)||i,g?t.style[e]=g:ns(t,e)),u=[n,i],cd(u),n=u[0],i=u[1],h=n.match(Rs)||[],M=i.match(Rs)||[],M.length){for(;d=Rs.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=h[c++]||"")&&(f=parseFloat(g)||0,y=g.substr((f+"").length),m.charAt(1)==="="&&(m=Ps(f,m)+y),_=parseFloat(m),T=m.substr((_+"").length),l=Rs.lastIndex-T.length,T||(T=T||oi.units[e]||y,l===i.length&&(i+=T,a.e+=T)),y!==T&&(f=is(t,e,g,T)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?ag:og;return nd.test(i)&&(a.e=0),this._pt=a,a},ig={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},uT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=ig[n]||n,e[1]=ig[i]||i,e.join(" ")},hT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],wr[a]&&(l=1,a=a==="transformOrigin"?ai:$e),ns(n,a);l&&(ns(n,$e),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Xa(n,1),o.uncache=1,lg(i)))}},Fu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new $n(t._pt,e,n,0,0,hT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Wa=[1,0,0,1,0,0],dg={},pg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},rg=function(t){var e=vi(t,$e);return pg(e)?Wa:e.substr(7).match(ed).map(Ze)},Ad=function(t,e){var n=t._gsap||Jr(t),i=t.style,s=rg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Wa:s):(s===Wa&&!t.offsetParent&&t!==Co&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Co.appendChild(t)),s=rg(t),l?i.display=l:ns(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Co.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},bd=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ad(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],T=e.split(" "),y=parseFloat(T[0])||0,M=parseFloat(T[1])||0,E,x,S,P;n?l!==Wa&&(x=f*m-p*g)&&(S=y*(m/x)+M*(-g/x)+(g*v-m*_)/x,P=y*(-p/x)+M*(f/x)-(f*v-p*_)/x,y=S,M=P):(E=hg(t),y=E.x+(~T[0].indexOf("%")?y/100*E.width:y),M=E.y+(~(T[1]||T[0]).indexOf("%")?M/100*E.height:M)),i||i!==!1&&a.smooth?(_=y-c,v=M-u,a.xOffset=d+(_*f+v*g)-_,a.yOffset=h+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ai]="0px 0px",o&&(es(o,a,"xOrigin",c,y),es(o,a,"yOrigin",u,M),es(o,a,"xOffset",d,a.xOffset),es(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+M)},Xa=function(t,e){var n=t._gsap||new ud(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=vi(t,ai)||"0",u,d,h,f,p,g,m,_,v,T,y,M,E,x,S,P,C,F,U,q,D,Y,$,G,lt,j,I,rt,At,Bt,nt,ft;return u=d=h=g=m=_=v=T=y=0,f=p=1,n.svg=!!(t.getCTM&&fg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[$e]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$e]!=="none"?l[$e]:"")),i.scale=i.rotate=i.translate="none"),x=Ad(t,n.svg),n.svg&&(n.uncache?(lt=t.getBBox(),c=n.xOrigin-lt.x+"px "+(n.yOrigin-lt.y)+"px",G=""):G=!e&&t.getAttribute("data-svg-origin"),bd(t,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,E=n.yOrigin||0,x!==Wa&&(F=x[0],U=x[1],q=x[2],D=x[3],u=Y=x[4],d=$=x[5],x.length===6?(f=Math.sqrt(F*F+U*U),p=Math.sqrt(D*D+q*q),g=F||U?Ao(U,F)*Ns:0,v=q||D?Ao(q,D)*Ns+g:0,v&&(p*=Math.abs(Math.cos(v*Ro))),n.svg&&(u-=M-(M*F+E*q),d-=E-(M*U+E*D))):(ft=x[6],Bt=x[7],I=x[8],rt=x[9],At=x[10],nt=x[11],u=x[12],d=x[13],h=x[14],S=Ao(ft,At),m=S*Ns,S&&(P=Math.cos(-S),C=Math.sin(-S),G=Y*P+I*C,lt=$*P+rt*C,j=ft*P+At*C,I=Y*-C+I*P,rt=$*-C+rt*P,At=ft*-C+At*P,nt=Bt*-C+nt*P,Y=G,$=lt,ft=j),S=Ao(-q,At),_=S*Ns,S&&(P=Math.cos(-S),C=Math.sin(-S),G=F*P-I*C,lt=U*P-rt*C,j=q*P-At*C,nt=D*C+nt*P,F=G,U=lt,q=j),S=Ao(U,F),g=S*Ns,S&&(P=Math.cos(S),C=Math.sin(S),G=F*P+U*C,lt=Y*P+$*C,U=U*P-F*C,$=$*P-Y*C,F=G,Y=lt),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=Ze(Math.sqrt(F*F+U*U+q*q)),p=Ze(Math.sqrt($*$+ft*ft)),S=Ao(Y,$),v=Math.abs(S)>2e-4?S*Ns:0,y=nt?1/(nt<0?-nt:nt):0),n.svg&&(G=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!pg(vi(t,$e)),G&&t.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Ze(f),n.scaleY=Ze(p),n.rotation=Ze(g)+a,n.rotationX=Ze(m)+a,n.rotationY=Ze(_)+a,n.skewX=v+a,n.skewY=T+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ai]=Ou(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?dT:ug?mg:fT,n.uncache=0,n},Ou=function(t){return(t=t.split(" "))[0]+" "+t[1]},vd=function(t,e,n){var i=bn(e);return Ze(parseFloat(e)+parseFloat(is(t,"x",n+"px",i)))+i},fT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,mg(t,e)},Ls="0deg",Ha="0px",Ds=") ",mg=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,T=n.zOrigin,y="",M=_==="auto"&&t&&t!==1||_===!0;if(T&&(d!==Ls||u!==Ls)){var E=parseFloat(u)*Ro,x=Math.sin(E),S=Math.cos(E),P;E=parseFloat(d)*Ro,P=Math.cos(E),o=vd(v,o,x*P*-T),a=vd(v,a,-Math.sin(E)*-T),l=vd(v,l,S*P*-T+T)}m!==Ha&&(y+="perspective("+m+Ds),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(M||o!==Ha||a!==Ha||l!==Ha)&&(y+=l!==Ha||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ds),c!==Ls&&(y+="rotate("+c+Ds),u!==Ls&&(y+="rotateY("+u+Ds),d!==Ls&&(y+="rotateX("+d+Ds),(h!==Ls||f!==Ls)&&(y+="skew("+h+", "+f+Ds),(p!==1||g!==1)&&(y+="scale("+p+", "+g+Ds),v.style[$e]=y||"translate(0, 0)"},dT=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,T=parseFloat(o),y=parseFloat(a),M,E,x,S,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ro,c*=Ro,M=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=Ro,P=Math.tan(c-u),P=Math.sqrt(1+P*P),x*=P,S*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),M*=P,E*=P)),M=Ze(M),E=Ze(E),x=Ze(x),S=Ze(S)):(M=d,S=h,E=x=0),(T&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(T=is(f,"x",o,"px"),y=is(f,"y",a,"px")),(p||g||m||_)&&(T=Ze(T+p-(p*M+g*x)+m),y=Ze(y+g-(p*E+g*S)+_)),(i||s)&&(P=f.getBBox(),T=Ze(T+i/100*P.width),y=Ze(y+s/100*P.height)),P="matrix("+M+","+E+","+x+","+S+","+T+","+y+")",f.setAttribute("transform",P),v&&(f.style[$e]=P)},pT=function(t,e,n,i,s){var o=360,a=hn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ns:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Q0)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Q0)%o-~~(c/o)*o)),t._pt=h=new $n(t._pt,e,n,i,c,Zb),h.e=u,h.u="deg",t._props.push(n),h},sg=function(t,e){for(var n in e)t[n]=e[n];return t},mT=function(t,e,n){var i=sg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[$e]=e,a=Xa(n,1),ns(n,$e),n.setAttribute("transform",c)):(c=getComputedStyle(n)[$e],o[$e]=e,a=Xa(n,1),o[$e]=c);for(l in wr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=bn(c),p=bn(u),d=f!==p?is(n,l,c,p):parseFloat(c),h=parseFloat(u),t._pt=new $n(t._pt,a,l,d,h-d,yd),t._pt.u=p||0,t._props.push(l));sg(a,i)};Yn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Fu[t>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return Tr(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,g){return f[p]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,f,d)}});Cd={name:"css",register:Md,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,p,g,m,_,v,T,y,M,E,x,S,P;Td||Md(),this.styles=this.styles||cg(t),S=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(ii[g]&&fd(g,e,n,i,t,s)))){if(f=typeof u,p=Fu[g],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Eo(u)),p)p(this,t,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",Mr.lastIndex=0,Mr.test(c)||(m=bn(c),_=bn(u),_?m!==_&&(c=is(t,g,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),S.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],hn(c)&&~c.indexOf("random(")&&(c=Eo(c)),bn(c+"")||c==="auto"||(c+=oi.units[g]||bn(Tr(t,g))||""),(c+"").charAt(1)==="="&&(c=Tr(t,g))):c=Tr(t,g),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in ir&&(g==="autoAlpha"&&(h===1&&Tr(t,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,a.visibility),es(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=ir[g],~g.indexOf(",")&&(g=g.split(",")[0]))),T=g in wr,T){if(this.styles.save(g),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=vi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=u,u=vi(t,"perspective"),C?t.style.perspective=C:ns(t,"perspective")}d=parseFloat(u)}if(y||(M=t._gsap,M.renderTransform&&!e.parseTransform||Xa(t,e.parseTransform),E=e.smoothOrigin!==!1&&M.smooth,y=this._pt=new $n(this._pt,a,$e,0,1,M.renderTransform,M,0,-1),y.dep=1),g==="scale")this._pt=new $n(this._pt,M,"scaleY",M.scaleY,(v?Ps(M.scaleY,v+d):d)-M.scaleY||0,yd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(ai,0,a[ai]),u=uT(u),M.svg?bd(t,u,0,E,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==M.zOrigin&&es(this,M,"zOrigin",M.zOrigin,_),es(this,a,g,Ou(c),Ou(u)));continue}else if(g==="svgOrigin"){bd(t,u,1,E,0,this);continue}else if(g in dg){pT(this,M,g,h,v?Ps(h,v+u):u);continue}else if(g==="smoothOrigin"){es(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){mT(this,u,t);continue}}else g in a||(g=Po(g)||g);if(T||(d||d===0)&&(h||h===0)&&!Kb.test(u)&&g in a)m=(c+"").substr((h+"").length),d||(d=0),_=bn(u)||(g in oi.units?oi.units[g]:m),m!==_&&(h=is(t,g,c,_)),this._pt=new $n(this._pt,T?M:a,g,h,(v?Ps(h,v+d):d)-h,!T&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?jb:yd),this._pt.u=_||0,T&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=Qb):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Jb);else if(g in a)cT.call(this,t,g,c,v?v+u:u);else if(g in t)this.add(t,g,c||t[g],v?v+u:u,i,s);else if(g!=="parseTransform"){Pu(g,u);continue}T||(g in a?S.push(g,0,a[g]):typeof t[g]=="function"?S.push(g,2,t[g]()):S.push(g,1,c||t[g])),o.push(g)}}x&&_d(this)},render:function(t,e){if(e.tween._time||!wd())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Tr,aliases:ir,getSetter:function(t,e,n){var i=ir[e];return i&&i.indexOf(",")<0&&(e=i),e in wr&&e!==ai&&(t._gsap.x||Tr(t,"x"))?n&&J0===n?e==="scale"?iT:nT:(J0=n||{})&&(e==="scale"?rT:sT):t.style&&!Ru(t.style[e])?tT:~e.indexOf("-")?eT:Nu(t,e)},core:{_removeProperty:ns,_getMatrix:Ad}};Fn.utils.checkPrefix=Po;Fn.core.getStyleSaver=cg;(function(r,t,e,n){var i=Yn(r+","+t+","+e,function(s){wr[s]=1});Yn(t,function(s){oi.units[s]="deg",dg[s]=1}),ir[i[13]]=r+","+t,Yn(n,function(s){var o=s.split(":");ir[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Fn.registerPlugin(Cd)});var Uu,MR,_g=Hn(()=>{xd();gg();Uu=Fn.registerPlugin(Cd)||Fn,MR=Uu.core.Tween});function xg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function gT(r,t,e){return t&&xg(r.prototype,t),e&&xg(r,e),r}var Tn,zu,_T,li,rs,ss,Lo,yg,Os,Do,Sg,Er,Hi,Mg,bg,Tg,Io,oe,Wi,Ya,Rd,xT,Cr,$a,Zn,Kn,Bu,ku,Pd,Vu,On,on,Jn,vT,Ar,Gu,qa,vg,wg,Eg,Je,Ag=Hn(()=>{bg=function(){return Tn||typeof window<"u"&&(Tn=window.gsap)&&Tn.registerPlugin&&Tn},Tg=1,Io=[],oe=[],Wi=[],Ya=Date.now,Rd=function(t,e){return e},xT=function(){var t=Do.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,oe),i.push.apply(i,Wi),oe=n,Wi=i,Rd=function(o,a){return e[o](a)}},Cr=function(t,e){return~Wi.indexOf(t)&&Wi[Wi.indexOf(t)+1][e]},$a=function(t){return!!~Sg.indexOf(t)},Zn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Kn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Bu="scrollLeft",ku="scrollTop",Pd=function(){return Er&&Er.isPressed||oe.cache++},Vu=function(t,e){var n=function i(s){if(s||s===0){Tg&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var o=Er&&Er.isPressed;s=i.v=Math.round(s)||(Er&&Er.iOS?1:0),t(s),i.cacheID=oe.cache,o&&Rd("ss",s)}else(e||oe.cache!==i.cacheID||Rd("ref"))&&(i.cacheID=oe.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},On={s:Bu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Vu(function(r){return arguments.length?li.scrollTo(r,on.sc()):li.pageXOffset||rs[Bu]||ss[Bu]||Lo[Bu]||0})},on={s:ku,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Vu(function(r){return arguments.length?li.scrollTo(On.sc(),r):li.pageYOffset||rs[ku]||ss[ku]||Lo[ku]||0})},Jn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Tn.utils.toArray)(t)[0]||(typeof t=="string"&&Tn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},vT=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ar=function(t,e){var n=e.s,i=e.sc;$a(t)&&(t=rs.scrollingElement||ss);var s=oe.indexOf(t),o=i===on.sc?1:2;!~s&&(s=oe.push(t)-1),oe[s+o]||Zn(t,"scroll",Pd);var a=oe[s+o],l=a||(oe[s+o]=Vu(Cr(t,n),!0)||($a(t)?i:Vu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Tn.getProperty(t,"scrollBehavior")==="smooth"),l},Gu=function(t,e,n){var i=t,s=t,o=Ya(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,g){var m=Ya();g||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(p){var g=a,m=s,_=Ya();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:u,reset:d,getVelocity:h}},qa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},vg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},wg=function(){Do=Tn.core.globals().ScrollTrigger,Do&&Do.core&&xT()},Eg=function(t){return Tn=t||bg(),!zu&&Tn&&typeof document<"u"&&document.body&&(li=window,rs=document,ss=rs.documentElement,Lo=rs.body,Sg=[li,rs,ss,Lo],_T=Tn.utils.clamp,Mg=Tn.core.context||function(){},Os="onpointerenter"in Lo?"pointer":"mouse",yg=Je.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Hi=Je.eventTypes=("ontouchstart"in ss?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ss?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Tg=0},500),zu=1),Do||wg(),zu};On.op=on;oe.cache=0;Je=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){zu||Eg(Tn)||console.warn("Please gsap.registerPlugin(Observer)"),Do||wg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,T=n.onPress,y=n.onRelease,M=n.onRight,E=n.onLeft,x=n.onUp,S=n.onDown,P=n.onChangeX,C=n.onChangeY,F=n.onChange,U=n.onToggleX,q=n.onToggleY,D=n.onHover,Y=n.onHoverEnd,$=n.onMove,G=n.ignoreCheck,lt=n.isNormalizer,j=n.onGestureStart,I=n.onGestureEnd,rt=n.onWheel,At=n.onEnable,Bt=n.onDisable,nt=n.onClick,ft=n.scrollSpeed,wt=n.capture,Et=n.allowClicks,vt=n.lockAxis,Dt=n.onLockAxis;this.target=a=Jn(a)||ss,this.vars=n,f&&(f=Tn.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,ft=ft||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(Lo).lineHeight)||22);var fe,Ct,Gt,Nt,kt,ce,ee,tt=this,jt=0,be=0,me=n.passive||!u&&n.passive!==!1,te=Ar(a,On),Te=Ar(a,on),Ce=te(),V=Te(),he=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Hi[0]==="pointerdown",ue=$a(a),Vt=a.ownerDocument||rs,dt=[0,0,0],re=[0,0,0],Lt=0,zt=function(){return Lt=Ya()},R=function(L,Z){return(tt.event=L)&&f&&vT(L.target,f)||Z&&he&&L.pointerType!=="touch"||G&&G(L,Z)},b=function(){tt._vx.reset(),tt._vy.reset(),Ct.pause(),d&&d(tt)},X=function(){var L=tt.deltaX=vg(dt),Z=tt.deltaY=vg(re),K=Math.abs(L)>=i,ht=Math.abs(Z)>=i;F&&(K||ht)&&F(tt,L,Z,dt,re),K&&(M&&tt.deltaX>0&&M(tt),E&&tt.deltaX<0&&E(tt),P&&P(tt),U&&tt.deltaX<0!=jt<0&&U(tt),jt=tt.deltaX,dt[0]=dt[1]=dt[2]=0),ht&&(S&&tt.deltaY>0&&S(tt),x&&tt.deltaY<0&&x(tt),C&&C(tt),q&&tt.deltaY<0!=be<0&&q(tt),be=tt.deltaY,re[0]=re[1]=re[2]=0),(Nt||Gt)&&($&&$(tt),Gt&&(m&&Gt===1&&m(tt),v&&v(tt),Gt=0),Nt=!1),ce&&!(ce=!1)&&Dt&&Dt(tt),kt&&(rt(tt),kt=!1),fe=0},pt=function(L,Z,K){dt[K]+=L,re[K]+=Z,tt._vx.update(L),tt._vy.update(Z),c?fe||(fe=requestAnimationFrame(X)):X()},ct=function(L,Z){vt&&!ee&&(tt.axis=ee=Math.abs(L)>Math.abs(Z)?"x":"y",ce=!0),ee!=="y"&&(dt[2]+=L,tt._vx.update(L,!0)),ee!=="x"&&(re[2]+=Z,tt._vy.update(Z,!0)),c?fe||(fe=requestAnimationFrame(X)):X()},gt=function(L){if(!R(L,1)){L=qa(L,u);var Z=L.clientX,K=L.clientY,ht=Z-tt.x,O=K-tt.y,xt=tt.isDragging;tt.x=Z,tt.y=K,(xt||(ht||O)&&(Math.abs(tt.startX-Z)>=s||Math.abs(tt.startY-K)>=s))&&(Gt||(Gt=xt?2:1),xt||(tt.isDragging=!0),ct(ht,O))}},bt=tt.onPress=function(z){R(z,1)||z&&z.button||(tt.axis=ee=null,Ct.pause(),tt.isPressed=!0,z=qa(z),jt=be=0,tt.startX=tt.x=z.clientX,tt.startY=tt.y=z.clientY,tt._vx.reset(),tt._vy.reset(),Zn(lt?a:Vt,Hi[1],gt,me,!0),tt.deltaX=tt.deltaY=0,T&&T(tt))},J=tt.onRelease=function(z){if(!R(z,1)){Kn(lt?a:Vt,Hi[1],gt,!0);var L=!isNaN(tt.y-tt.startY),Z=tt.isDragging,K=Z&&(Math.abs(tt.x-tt.startX)>3||Math.abs(tt.y-tt.startY)>3),ht=qa(z);!K&&L&&(tt._vx.reset(),tt._vy.reset(),u&&Et&&Tn.delayedCall(.08,function(){if(Ya()-Lt>300&&!z.defaultPrevented){if(z.target.click)z.target.click();else if(Vt.createEvent){var O=Vt.createEvent("MouseEvents");O.initMouseEvent("click",!0,!0,li,1,ht.screenX,ht.screenY,ht.clientX,ht.clientY,!1,!1,!1,!1,0,null),z.target.dispatchEvent(O)}}})),tt.isDragging=tt.isGesturing=tt.isPressed=!1,d&&Z&&!lt&&Ct.restart(!0),Gt&&X(),_&&Z&&_(tt),y&&y(tt,K)}},ot=function(L){return L.touches&&L.touches.length>1&&(tt.isGesturing=!0)&&j(L,tt.isDragging)},_t=function(){return(tt.isGesturing=!1)||I(tt)},N=function(L){if(!R(L)){var Z=te(),K=Te();pt((Z-Ce)*ft,(K-V)*ft,1),Ce=Z,V=K,d&&Ct.restart(!0)}},st=function(L){if(!R(L)){L=qa(L,u),rt&&(kt=!0);var Z=(L.deltaMode===1?l:L.deltaMode===2?li.innerHeight:1)*p;pt(L.deltaX*Z,L.deltaY*Z,0),d&&!lt&&Ct.restart(!0)}},it=function(L){if(!R(L)){var Z=L.clientX,K=L.clientY,ht=Z-tt.x,O=K-tt.y;tt.x=Z,tt.y=K,Nt=!0,d&&Ct.restart(!0),(ht||O)&&ct(ht,O)}},yt=function(L){tt.event=L,D(tt)},mt=function(L){tt.event=L,Y(tt)},St=function(L){return R(L)||qa(L,u)&&nt(tt)};Ct=tt._dc=Tn.delayedCall(h||.25,b).pause(),tt.deltaX=tt.deltaY=0,tt._vx=Gu(0,50,!0),tt._vy=Gu(0,50,!0),tt.scrollX=te,tt.scrollY=Te,tt.isDragging=tt.isGesturing=tt.isPressed=!1,Mg(this),tt.enable=function(z){return tt.isEnabled||(Zn(ue?Vt:a,"scroll",Pd),o.indexOf("scroll")>=0&&Zn(ue?Vt:a,"scroll",N,me,wt),o.indexOf("wheel")>=0&&Zn(a,"wheel",st,me,wt),(o.indexOf("touch")>=0&&yg||o.indexOf("pointer")>=0)&&(Zn(a,Hi[0],bt,me,wt),Zn(Vt,Hi[2],J),Zn(Vt,Hi[3],J),Et&&Zn(a,"click",zt,!0,!0),nt&&Zn(a,"click",St),j&&Zn(Vt,"gesturestart",ot),I&&Zn(Vt,"gestureend",_t),D&&Zn(a,Os+"enter",yt),Y&&Zn(a,Os+"leave",mt),$&&Zn(a,Os+"move",it)),tt.isEnabled=!0,tt.isDragging=tt.isGesturing=tt.isPressed=Nt=Gt=!1,tt._vx.reset(),tt._vy.reset(),Ce=te(),V=Te(),z&&z.type&&bt(z),At&&At(tt)),tt},tt.disable=function(){tt.isEnabled&&(Io.filter(function(z){return z!==tt&&$a(z.target)}).length||Kn(ue?Vt:a,"scroll",Pd),tt.isPressed&&(tt._vx.reset(),tt._vy.reset(),Kn(lt?a:Vt,Hi[1],gt,!0)),Kn(ue?Vt:a,"scroll",N,wt),Kn(a,"wheel",st,wt),Kn(a,Hi[0],bt,wt),Kn(Vt,Hi[2],J),Kn(Vt,Hi[3],J),Kn(a,"click",zt,!0),Kn(a,"click",St),Kn(Vt,"gesturestart",ot),Kn(Vt,"gestureend",_t),Kn(a,Os+"enter",yt),Kn(a,Os+"leave",mt),Kn(a,Os+"move",it),tt.isEnabled=tt.isPressed=tt.isDragging=!1,Bt&&Bt(tt))},tt.kill=tt.revert=function(){tt.disable();var z=Io.indexOf(tt);z>=0&&Io.splice(z,1),Er===tt&&(Er=0)},Io.push(tt),lt&&$a(a)&&(Er=tt),tt.enable(g)},gT(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Je.version="3.15.1";Je.create=function(r){return new Je(r)};Je.register=Eg;Je.getAll=function(){return Io.slice()};Je.getById=function(r){return Io.filter(function(t){return t.vars.id===r})[0]};bg()&&Tn.registerPlugin(Je)});var Ft,Uo,le,Re,Mi,Ae,Wd,rh,al,el,Za,Hu,Un,ah,Ud,jn,Cg,Rg,Bo,Xg,Id,qg,Qn,Bd,Yg,$g,os,kd,Xd,ko,qd,as,zd,Ld,Wu,Bn,Dd,Ii,Ja,Pg,Ig,yT,Lg,Dg,rr,Qa,Kg,Zg,Gs,Jg,Qg,ST,MT,sr,Xu,Si,kn,ja,Us,Ka,No,Fo,jg,t_,Yd,$d,ks,zs,nl,il,rl,sl,an,Ri,Vo,Kd,fn,Pi,bT,Ng,Rr,sh,e_,TT,Zd,wT,qu,vn,xn,Yu,Fg,$u,oh,ju,Ku,th,ae,Vd,ll,Og,Oo,Nd,tl,Hs,ET,n_,Ws,yi,i_,r_,Jd,s_,ti,Vs,Ug,AT,o_,Bg,Bs,Gd,eh,ol,Pr,Hd,nh,CT,Fd,RT,zo,Zu,PT,ih,kg,IT,zg,a_,Ju,Vg,ie,Gg,Od,Qu,LT,l_,DT,Hg,Wg,NT,c_=Hn(()=>{Ag();Wu=1,Bn=Date.now,Dd=Bn(),Ii=0,Ja=0,Pg=function(t,e,n){var i=Si(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Ig=function(t,e){return e&&(!Si(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},yT=function r(){return Ja&&requestAnimationFrame(r)},Lg=function(){return ah=1},Dg=function(){return ah=0},rr=function(t){return t},Qa=function(t){return Math.round(t*1e5)/1e5||0},Kg=function(){return typeof window<"u"},Zg=function(){return Ft||Kg()&&(Ft=window.gsap)&&Ft.registerPlugin&&Ft},Gs=function(t){return!!~Wd.indexOf(t)},Jg=function(t){return(t==="Height"?qd:le["inner"+t])||Mi["client"+t]||Ae["client"+t]},Qg=function(t){return Cr(t,"getBoundingClientRect")||(Gs(t)?function(){return ih.width=le.innerWidth,ih.height=qd,ih}:function(){return Rr(t)})},ST=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Cr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Jg(s):t["client"+s])||0}},MT=function(t,e){return!e||~Wi.indexOf(t)?Qg(t):function(){return ih}},sr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Cr(t,n))?o()-Qg(t)()[s]:Gs(t)?(Mi[n]||Ae[n])-Jg(i):t[n]-t["offset"+i])},Xu=function(t,e){for(var n=0;n<Bo.length;n+=3)(!e||~e.indexOf(Bo[n+1]))&&t(Bo[n],Bo[n+1],Bo[n+2])},Si=function(t){return typeof t=="string"},kn=function(t){return typeof t=="function"},ja=function(t){return typeof t=="number"},Us=function(t){return typeof t=="object"},Ka=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},No=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Fo=Math.abs,jg="left",t_="top",Yd="right",$d="bottom",ks="width",zs="height",nl="Right",il="Left",rl="Top",sl="Bottom",an="padding",Ri="margin",Vo="Width",Kd="Height",fn="px",Pi=function(t){return le.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},bT=function(t){var e=Pi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Ng=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Rr=function(t,e){var n=e&&Pi(t)[Ud]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ft.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},sh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},e_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},TT=function(t){return function(e){return Ft.utils.snap(e_(t),e)}},Zd=function(t){var e=Ft.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},wT=function(t){return function(e,n){return Zd(e_(t))(e,n.direction)}},qu=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},vn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},xn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Yu=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Fg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},$u={toggleActions:"play",anticipatePin:0},oh={top:0,left:0,center:.5,bottom:1,right:1},ju=function(t,e){if(Si(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in oh?oh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ku=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,p=Re.createElement("div"),g=Gs(n)||Cr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,_=g?Ae:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+d+";color:"+T+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(i===on?Yd:$d)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=y,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],th(p,0,i,v),p},th=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Vo]=1,s["border"+a+Vo]=0,s[n.p]=e+"px",Ft.set(t,s)},ae=[],Vd={},Og=function(){return Bn()-Ii>34&&(ll||(ll=requestAnimationFrame(Pr)))},Oo=function(){(!Qn||!Qn.isPressed||Qn.startX>Ae.clientWidth)&&(oe.cache++,Qn?ll||(ll=requestAnimationFrame(Pr)):Pr(),Ii||Ws("scrollStart"),Ii=Bn())},Nd=function(){$g=le.innerWidth,Yg=le.innerHeight},tl=function(t){oe.cache++,(t===!0||!Un&&!qg&&!Re.fullscreenElement&&!Re.webkitFullscreenElement&&(!Bd||$g!==le.innerWidth||Math.abs(le.innerHeight-Yg)>le.innerHeight*.25))&&rh.restart(!0)},Hs={},ET=[],n_=function r(){return xn(ie,"scrollEnd",r)||Bs(!0)},Ws=function(t){return Hs[t]&&Hs[t].map(function(e){return e()})||ET},yi=[],i_=function(t){for(var e=0;e<yi.length;e+=5)(!t||yi[e+4]&&yi[e+4].query===t)&&(yi[e].style.cssText=yi[e+1],yi[e].getBBox&&yi[e].setAttribute("transform",yi[e+2]||""),yi[e+3].uncache=1)},r_=function(){oe.cache++,oe.forEach(function(t){return kn(t)&&(t.rec=t())})},Jd=function(t,e){var n;for(jn=0;jn<ae.length;jn++)n=ae[jn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));as=!0,e&&i_(e),e||Ws("revert")},s_=function(t,e){oe.cache++,(e||!ti)&&oe.forEach(function(n){return kn(n)&&n.cacheID++&&(n.rec=0)}),Si(t)&&(Xd=t,le.history.scrollRestoration!==t&&(le.history.scrollRestoration=t))},Vs=0,AT=function(){if(Ug!==Vs){var t=Ug=Vs;requestAnimationFrame(function(){return t===Vs&&Bs(!0)})}},o_=function(){Ae.appendChild(ko),qd=!Qn&&ko.offsetHeight||le.innerHeight,Ae.removeChild(ko)},Bg=function(t){return al(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Bs=function(t,e){if(Mi=Re.documentElement,Ae=Re.body,Wd=[le,Re,Mi,Ae],Ii&&!t&&!as){vn(ie,"scrollEnd",n_);return}o_(),ti=ie.isRefreshing=!0,as||r_();var n=Ws("refreshInit");Xg&&ie.sort(),e||Jd(),oe.forEach(function(i){kn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ae.slice(0).forEach(function(i){return i.refresh()}),as=!1,ae.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),zd=1,Bg(!0),ae.forEach(function(i){var s=sr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Bg(!1),zd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),oe.forEach(function(i){kn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),s_(Xd,1),rh.pause(),Vs++,ti=2,Pr(2),ae.forEach(function(i){return kn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ti=ie.isRefreshing=!1,Ws("refresh")},Gd=0,eh=1,Pr=function(t){if(t===2||!ti&&!as){ie.isUpdating=!0,ol&&ol.update(0);var e=ae.length,n=Bn(),i=n-Dd>=50,s=e&&ae[0].scroll();if(eh=Gd>s?-1:1,ti||(Gd=s),i&&(Ii&&!ah&&n-Ii>200&&(Ii=0,Ws("scrollEnd")),Za=Dd,Dd=n),eh<0){for(jn=e;jn-- >0;)ae[jn]&&ae[jn].update(0,i);eh=1}else for(jn=0;jn<e;jn++)ae[jn]&&ae[jn].update(0,i);ie.isUpdating=!1}ll=0},Hd=[jg,t_,$d,Yd,Ri+sl,Ri+nl,Ri+rl,Ri+il,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],nh=Hd.concat([ks,zs,"boxSizing","max"+Vo,"max"+Kd,"position",Ri,an,an+rl,an+nl,an+sl,an+il]),CT=function(t,e,n){zo(n);var i=t._gsap;if(i.spacerIsNative)zo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Fd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Hd.length,o=e.style,a=t.style,l;s--;)l=Hd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[$d]=a[Yd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ks]=sh(t,On)+fn,o[zs]=sh(t,on)+fn,o[an]=a[Ri]=a[t_]=a[jg]="0",zo(i),a[ks]=a["max"+Vo]=n[ks],a[zs]=a["max"+Kd]=n[zs],a[an]=n[an],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},RT=/([A-Z])/g,zo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ft.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(RT,"-$1").toLowerCase())}},Zu=function(t){for(var e=nh.length,n=t.style,i=[],s=0;s<e;s++)i.push(nh[s],n[nh[s]]);return i.t=t,i},PT=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},ih={left:0,top:0},kg=function(t,e,n,i,s,o,a,l,c,u,d,h,f,p){kn(t)&&(t=t(l)),Si(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?ju("0"+t.substr(3),n):0));var g=f?f.time():0,m,_,v;if(f&&f.seek(0),isNaN(t)||(t=+t),ja(t))f&&(t=Ft.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&th(a,n,i,!0);else{kn(e)&&(e=e(l));var T=(t||"0").split(" "),y,M,E,x;v=Jn(e,l)||Ae,y=Rr(v)||{},(!y||!y.left&&!y.top)&&Pi(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Rr(v),x?v.style.display=x:v.style.removeProperty("display")),M=ju(T[0],y[i.d]),E=ju(T[1]||"0",n),t=y[i.p]-c[i.p]-u+M+s-E,a&&th(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var S=t+n,P=o._isStart;m="scroll"+i.d2,th(o,S,i,P&&S>20||!P&&(d?Math.max(Ae[m],Mi[m]):o.parentNode[m])<=S+1),d&&(c=Rr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+fn))}return f&&v&&(m=Rr(v),f.seek(h),_=Rr(v),f._caScrollDist=m[i.p]-_[i.p],t=t/f._caScrollDist*h),f&&f.seek(g),f?t:Math.round(t)},IT=/(webkit|moz|length|cssText|inset)/i,zg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ae){t._stOrig=s.cssText,a=Pi(t);for(o in a)!+o&&!IT.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ft.core.getCache(t).uncache=1,e.appendChild(t)}},a_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Ju=function(t,e,n){var i={};i[e.p]="+="+n,Ft.set(t,i)},Vg=function(t,e){var n=Ar(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var g=a_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){oe.cache++,o.tween&&Pr()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Ft.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},vn(t,"wheel",n.wheelHandler),ie.isTouch&&vn(t,"touchmove",n.wheelHandler),s},ie=(function(){function r(e,n){Uo||r.register(Ft)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),kd(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ja){this.update=this.refresh=this.kill=rr;return}n=Ng(Si(n)||ja(n)||n.nodeType?{trigger:n}:n,$u);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,M=s.pinReparent,E=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,P=s.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:on,F=!d&&d!==0,U=Jn(n.scroller||le),q=Ft.core.getCache(U),D=Gs(U),Y=("pinType"in n?n.pinType:Cr(U,"pinType")||D&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=F&&n.toggleActions.split(" "),lt="markers"in n?n.markers:$u.markers,j=D?0:parseFloat(Pi(U)["border"+C.p2+Vo])||0,I=this,rt=n.onRefreshInit&&function(){return n.onRefreshInit(I)},At=ST(U,D,C),Bt=MT(U,D),nt=0,ft=0,wt=0,Et=Ar(U,C),vt,Dt,fe,Ct,Gt,Nt,kt,ce,ee,tt,jt,be,me,te,Te,Ce,V,he,ue,Vt,dt,re,Lt,zt,R,b,X,pt,ct,gt,bt,J,ot,_t,N,st,it,yt,mt;if(I._startClamp=I._endClamp=!1,I._dir=C,m*=45,I.scroller=U,I.scroll=x?x.time.bind(x):Et,Ct=Et(),as&&Et.rec==null&&(Et.rec=Ct),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(Xg=1,n.refreshPriority===-9999&&(ol=I)),q.tweenScroll=q.tweenScroll||{top:Vg(U,on),left:Vg(U,On)},I.tweenTo=vt=q.tweenScroll[C.p],I.scrubDuration=function(K){ot=ja(K)&&K,ot?J?J.duration(K):J=Ft.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ot,paused:!0,onComplete:function(){return _&&_(I)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(d),gt=0,l||(l=i.vars.id)),y&&((!Us(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Ae.style&&Ft.set(D?[Ae,Mi]:U,{scrollBehavior:"auto"}),oe.forEach(function(K){return kn(K)&&K.target===(D?Re.scrollingElement||Mi:U)&&(K.smooth=!1)}),fe=kn(y.snapTo)?y.snapTo:y.snapTo==="labels"?TT(i):y.snapTo==="labelsDirectional"?wT(i):y.directional!==!1?function(K,ht){return Zd(y.snapTo)(K,Bn()-ft<500?0:ht.direction)}:Ft.utils.snap(y.snapTo),_t=y.duration||{min:.1,max:2},_t=Us(_t)?el(_t.min,_t.max):el(_t,_t),N=Ft.delayedCall(y.delay||ot/2||.1,function(){var K=Et(),ht=Bn()-ft<500,O=vt.tween;if((ht||Math.abs(I.getVelocity())<10)&&!O&&!ah&&nt!==K){var xt=(K-Nt)/te,Rt=i&&!F?i.totalProgress():xt,It=ht?0:(Rt-bt)/(Bn()-Za)*1e3||0,Pe=Ft.utils.clamp(-xt,1-xt,Fo(It/2)*It/.185),Xt=xt+(y.inertia===!1?0:Pe),Qt,Kt,Mt=y,we=Mt.onStart,ve=Mt.onInterrupt,Le=Mt.onComplete;if(Qt=fe(Xt,I),ja(Qt)||(Qt=Xt),Kt=Math.max(0,Math.round(Nt+Qt*te)),K<=kt&&K>=Nt&&Kt!==K){if(O&&!O._initted&&O.data<=Fo(Kt-K))return;y.inertia===!1&&(Pe=Qt-xt),vt(Kt,{duration:_t(Fo(Math.max(Fo(Xt-Rt),Fo(Qt-Rt))*.185/It/.05||0)),ease:y.ease||"power3",data:Fo(Kt-K),onInterrupt:function(){return N.restart(!0)&&ve&&No(I,ve)},onComplete:function(){I.update(),nt=Et(),i&&!F&&(J?J.resetTo("totalProgress",Qt,i._tTime/i._tDur):i.progress(Qt)),gt=bt=i&&!F?i.totalProgress():I.progress,v&&v(I),Le&&No(I,Le)}},K,Pe*te,Kt-K-Pe*te),we&&No(I,we,vt.tween)}}else I.isActive&&nt!==K&&N.restart(!0)}).pause()),l&&(Vd[l]=I),h=I.trigger=Jn(h||f!==!0&&f),mt=h&&h._gsap&&h._gsap.stRevert,mt&&(mt=mt(I)),f=f===!0?h:Jn(f),Si(a)&&(a={targets:h,className:a}),f&&(p===!1||p===Ri||(p=!p&&f.parentNode&&f.parentNode.style&&Pi(f.parentNode).display==="flex"?!1:an),I.pin=f,Dt=Ft.core.getCache(f),Dt.spacer?Te=Dt.pinState:(E&&(E=Jn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Dt.spacerIsNative=!!E,E&&(Dt.spacerState=Zu(E))),Dt.spacer=he=E||Re.createElement("div"),he.classList.add("pin-spacer"),l&&he.classList.add("pin-spacer-"+l),Dt.pinState=Te=Zu(f)),n.force3D!==!1&&Ft.set(f,{force3D:!0}),I.spacer=he=Dt.spacer,ct=Pi(f),zt=ct[p+C.os2],Vt=Ft.getProperty(f),dt=Ft.quickSetter(f,C.a,fn),Fd(f,he,ct),V=Zu(f)),lt){be=Us(lt)?Ng(lt,Fg):Fg,tt=Ku("scroller-start",l,U,C,be,0),jt=Ku("scroller-end",l,U,C,be,0,tt),ue=tt["offset"+C.op.d2];var St=Jn(Cr(U,"content")||U);ce=this.markerStart=Ku("start",l,St,C,be,ue,0,x),ee=this.markerEnd=Ku("end",l,St,C,be,ue,0,x),x&&(yt=Ft.quickSetter([ce,ee],C.a,fn)),!Y&&!(Wi.length&&Cr(U,"fixedMarkers")===!0)&&(bT(D?Ae:U),Ft.set([tt,jt],{force3D:!0}),b=Ft.quickSetter(tt,C.a,fn),pt=Ft.quickSetter(jt,C.a,fn))}if(x){var z=x.vars.onUpdate,L=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){I.update(0,0,1),z&&z.apply(x,L||[])})}if(I.previous=function(){return ae[ae.indexOf(I)-1]},I.next=function(){return ae[ae.indexOf(I)+1]},I.revert=function(K,ht){if(!ht)return I.kill(!0);var O=K!==!1||!I.enabled,xt=Un;O!==I.isReverted&&(O&&(st=Math.max(Et(),I.scroll.rec||0),wt=I.progress,it=i&&i.progress()),ce&&[ce,ee,tt,jt].forEach(function(Rt){return Rt.style.display=O?"none":"block"}),O&&(Un=I,I.update(O)),f&&(!M||!I.isActive)&&(O?CT(f,he,Te):Fd(f,he,Pi(f),R)),O||I.update(O),Un=xt,I.isReverted=O)},I.refresh=function(K,ht,O,xt){if(!((Un||!I.enabled)&&!ht)){if(f&&K&&Ii){vn(r,"scrollEnd",n_);return}!ti&&rt&&rt(I),Un=I,vt.tween&&!O&&(vt.tween.kill(),vt.tween=0),J&&J.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Rt=At(),It=Bt(),Pe=x?x.duration():sr(U,C),Xt=te<=.01||!te,Qt=0,Kt=xt||0,Mt=Us(O)?O.end:n.end,we=n.endTrigger||h,ve=Us(O)?O.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Le=I.pinnedContainer=n.pinnedContainer&&Jn(n.pinnedContainer,I),tn=h&&Math.max(0,ae.indexOf(I))||0,Fe=tn,Be,ke,En,or,Qe,ze,ei,Ir,Lr,qi,w,B,et;for(lt&&Us(O)&&(B=Ft.getProperty(tt,C.p),et=Ft.getProperty(jt,C.p));Fe-- >0;)ze=ae[Fe],ze.end||ze.refresh(0,1)||(Un=I),ei=ze.pin,ei&&(ei===h||ei===f||ei===Le)&&!ze.isReverted&&(qi||(qi=[]),qi.unshift(ze),ze.revert(!0,!0)),ze!==ae[Fe]&&(tn--,Fe--);for(kn(ve)&&(ve=ve(I)),ve=Pg(ve,"start",I),Nt=kg(ve,h,Rt,C,Et(),ce,tt,I,It,j,Y,Pe,x,I._startClamp&&"_startClamp")||(f?-.001:0),kn(Mt)&&(Mt=Mt(I)),Si(Mt)&&!Mt.indexOf("+=")&&(~Mt.indexOf(" ")?Mt=(Si(ve)?ve.split(" ")[0]:"")+Mt:(Qt=ju(Mt.substr(2),Rt),Mt=Si(ve)?ve:(x?Ft.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Nt):Nt)+Qt,we=h)),Mt=Pg(Mt,"end",I),kt=Math.max(Nt,kg(Mt||(we?"100% 0":Pe),we,Rt,C,Et()+Qt,ee,jt,I,It,j,Y,Pe,x,I._endClamp&&"_endClamp"))||-.001,Qt=0,Fe=tn;Fe--;)ze=ae[Fe]||{},ei=ze.pin,ei&&ze.start-ze._pinPush<=Nt&&!x&&ze.end>0&&(Be=ze.end-(I._startClamp?Math.max(0,ze.start):ze.start),(ei===h&&ze.start-ze._pinPush<Nt||ei===Le)&&isNaN(ve)&&(Qt+=Be*(1-ze.progress)),ei===f&&(Kt+=Be));if(Nt+=Qt,kt+=Qt,I._startClamp&&(I._startClamp+=Qt),I._endClamp&&!ti&&(I._endClamp=kt||-.001,kt=Math.min(kt,sr(U,C))),te=kt-Nt||(Nt-=.01)&&.001,Xt&&(wt=Ft.utils.clamp(0,1,Ft.utils.normalize(Nt,kt,st))),I._pinPush=Kt,ce&&Qt&&(Be={},Be[C.a]="+="+Qt,Le&&(Be[C.p]="-="+Et()),Ft.set([ce,ee],Be)),f&&!(zd&&I.end>=sr(U,C)))Be=Pi(f),or=C===on,En=Et(),re=parseFloat(Vt(C.a))+Kt,!Pe&&kt>1&&(w=(D?Re.scrollingElement||Mi:U).style,w={style:w,value:w["overflow"+C.a.toUpperCase()]},D&&Pi(Ae)["overflow"+C.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+C.a.toUpperCase()]="scroll")),Fd(f,he,Be),V=Zu(f),ke=Rr(f,!0),Ir=Y&&Ar(U,or?On:on)(),p?(R=[p+C.os2,te+Kt+fn],R.t=he,Fe=p===an?sh(f,C)+te+Kt:0,Fe&&(R.push(C.d,Fe+fn),he.style.flexBasis!=="auto"&&(he.style.flexBasis=Fe+fn)),zo(R),Le&&ae.forEach(function(W){W.pin===Le&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),Y&&Et(st)):(Fe=sh(f,C),Fe&&he.style.flexBasis!=="auto"&&(he.style.flexBasis=Fe+fn)),Y&&(Qe={top:ke.top+(or?En-Nt:Ir)+fn,left:ke.left+(or?Ir:En-Nt)+fn,boxSizing:"border-box",position:"fixed"},Qe[ks]=Qe["max"+Vo]=Math.ceil(ke.width)+fn,Qe[zs]=Qe["max"+Kd]=Math.ceil(ke.height)+fn,Qe[Ri]=Qe[Ri+rl]=Qe[Ri+nl]=Qe[Ri+sl]=Qe[Ri+il]="0",Qe[an]=Be[an],Qe[an+rl]=Be[an+rl],Qe[an+nl]=Be[an+nl],Qe[an+sl]=Be[an+sl],Qe[an+il]=Be[an+il],Ce=PT(Te,Qe,M),ti&&Et(0)),i?(Lr=i._initted,Id(1),i.render(i.duration(),!0,!0),Lt=Vt(C.a)-re+te+Kt,X=Math.abs(te-Lt)>1,Y&&X&&Ce.splice(Ce.length-2,2),i.render(0,!0,!0),Lr||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Id(0)):Lt=te,w&&(w.value?w.style["overflow"+C.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+C.a));else if(h&&Et()&&!x)for(ke=h.parentNode;ke&&ke!==Ae;)ke._pinOffset&&(Nt-=ke._pinOffset,kt-=ke._pinOffset),ke=ke.parentNode;qi&&qi.forEach(function(W){return W.revert(!1,!0)}),I.start=Nt,I.end=kt,Ct=Gt=ti?st:Et(),!x&&!ti&&!as&&(Ct<st&&Et(st),I.scroll.rec=0),I.revert(!1,!0),ft=Bn(),N&&(nt=-1,N.restart(!0)),Un=0,i&&F&&(i._initted||it)&&i.progress()!==it&&i.progress(it||0,!0).render(i.time(),!0,!0),(Xt||wt!==I.progress||x||g||i&&!i._initted)&&(i&&!F&&(i._initted||wt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Nt<-.001&&!wt?Ft.utils.normalize(Nt,kt,0):wt,!0),I.progress=Xt||(Ct-Nt)/te===wt?0:wt),f&&p&&(he._pinOffset=Math.round(I.progress*Lt)),J&&J.invalidate(),isNaN(B)||(B-=Ft.getProperty(tt,C.p),et-=Ft.getProperty(jt,C.p),Ju(tt,C,B),Ju(ce,C,B-(xt||0)),Ju(jt,C,et),Ju(ee,C,et-(xt||0))),Xt&&!ti&&I.update(),u&&!ti&&!me&&(me=!0,u(I),me=!1)}},I.getVelocity=function(){return(Et()-Gt)/(Bn()-Za)*1e3||0},I.endAnimation=function(){Ka(I.callbackAnimation),i&&(J?J.progress(1):i.paused()?F||Ka(i,I.direction<0,1):Ka(i,i.reversed()))},I.labelToScroll=function(K){return i&&i.labels&&(Nt||I.refresh()||Nt)+i.labels[K]/i.duration()*te||0},I.getTrailing=function(K){var ht=ae.indexOf(I),O=I.direction>0?ae.slice(0,ht).reverse():ae.slice(ht+1);return(Si(K)?O.filter(function(xt){return xt.vars.preventOverlaps===K}):O).filter(function(xt){return I.direction>0?xt.end<=Nt:xt.start>=kt})},I.update=function(K,ht,O){if(!(x&&!O&&!K)){var xt=ti===!0?st:I.scroll(),Rt=K?0:(xt-Nt)/te,It=Rt<0?0:Rt>1?1:Rt||0,Pe=I.progress,Xt,Qt,Kt,Mt,we,ve,Le,tn;if(ht&&(Gt=Ct,Ct=x?Et():xt,y&&(bt=gt,gt=i&&!F?i.totalProgress():It)),m&&f&&!Un&&!Wu&&Ii&&(!It&&Nt<xt+(xt-Gt)/(Bn()-Za)*m?It=1e-4:It===1&&kt>xt+(xt-Gt)/(Bn()-Za)*m&&(It=.9999)),It!==Pe&&I.enabled){if(Xt=I.isActive=!!It&&It<1,Qt=!!Pe&&Pe<1,ve=Xt!==Qt,we=ve||!!It!=!!Pe,I.direction=It>Pe?1:-1,I.progress=It,we&&!Un&&(Kt=It&&!Pe?0:It===1?1:Pe===1?2:3,F&&(Mt=!ve&&G[Kt+1]!=="none"&&G[Kt+1]||G[Kt],tn=i&&(Mt==="complete"||Mt==="reset"||Mt in i))),P&&(ve||tn)&&(tn||d||!i)&&(kn(P)?P(I):I.getTrailing(P).forEach(function(En){return En.endAnimation()})),F||(J&&!Un&&!Wu?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",It,i._tTime/i._tDur):(J.vars.totalProgress=It,J.invalidate().restart())):i&&i.totalProgress(It,!!(Un&&(ft||K)))),f){if(K&&p&&(he.style[p+C.os2]=zt),!Y)dt(Qa(re+Lt*It));else if(we){if(Le=!K&&It>Pe&&kt+1>xt&&xt+1>=sr(U,C),M)if(!K&&(Xt||Le)){var Fe=Rr(f,!0),Be=xt-Nt;zg(f,Ae,Fe.top+(C===on?Be:0)+fn,Fe.left+(C===on?0:Be)+fn)}else zg(f,he);zo(Xt||Le?Ce:V),X&&It<1&&Xt||dt(re+(It===1&&!Le?Lt:0))}}y&&!vt.tween&&!Un&&!Wu&&N.restart(!0),a&&(ve||T&&It&&(It<1||!Ld))&&al(a.targets).forEach(function(En){return En.classList[Xt||T?"add":"remove"](a.className)}),o&&!F&&!K&&o(I),we&&!Un?(F&&(tn&&(Mt==="complete"?i.pause().totalProgress(1):Mt==="reset"?i.restart(!0).pause():Mt==="restart"?i.restart(!0):i[Mt]()),o&&o(I)),(ve||!Ld)&&(c&&ve&&No(I,c),$[Kt]&&No(I,$[Kt]),T&&(It===1?I.kill(!1,1):$[Kt]=0),ve||(Kt=It===1?1:3,$[Kt]&&No(I,$[Kt]))),S&&!Xt&&Math.abs(I.getVelocity())>(ja(S)?S:2500)&&(Ka(I.callbackAnimation),J?J.progress(1):Ka(i,Mt==="reverse"?1:!It,1))):F&&o&&!Un&&o(I)}if(pt){var ke=x?xt/x.duration()*(x._caScrollDist||0):xt;b(ke+(tt._isFlipped?1:0)),pt(ke)}yt&&yt(-xt/x.duration()*(x._caScrollDist||0))}},I.enable=function(K,ht){I.enabled||(I.enabled=!0,vn(U,"resize",tl),D||vn(U,"scroll",Oo),rt&&vn(r,"refreshInit",rt),K!==!1&&(I.progress=wt=0,Ct=Gt=nt=Et()),ht!==!1&&I.refresh())},I.getTween=function(K){return K&&vt?vt.tween:J},I.setPositions=function(K,ht,O,xt){if(x){var Rt=x.scrollTrigger,It=x.duration(),Pe=Rt.end-Rt.start;K=Rt.start+Pe*K/It,ht=Rt.start+Pe*ht/It}I.refresh(!1,!1,{start:Ig(K,O&&!!I._startClamp),end:Ig(ht,O&&!!I._endClamp)},xt),I.update()},I.adjustPinSpacing=function(K){if(R&&K){var ht=R.indexOf(C.d)+1;R[ht]=parseFloat(R[ht])+K+fn,R[1]=parseFloat(R[1])+K+fn,zo(R)}},I.disable=function(K,ht){if(K!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,ht||J&&J.pause(),st=0,Dt&&(Dt.uncache=1),rt&&xn(r,"refreshInit",rt),N&&(N.pause(),vt.tween&&vt.tween.kill()&&(vt.tween=0)),!D)){for(var O=ae.length;O--;)if(ae[O].scroller===U&&ae[O]!==I)return;xn(U,"resize",tl),D||xn(U,"scroll",Oo)}},I.kill=function(K,ht){I.disable(K,ht),J&&!ht&&J.kill(),l&&delete Vd[l];var O=ae.indexOf(I);O>=0&&ae.splice(O,1),O===jn&&eh>0&&jn--,O=0,ae.forEach(function(xt){return xt.scroller===I.scroller&&(O=1)}),O||ti||as||(I.scroll.rec=0),i&&(i.scrollTrigger=null,K&&i.revert({kill:!1}),ht||i.kill()),ce&&[ce,ee,tt,jt].forEach(function(xt){return xt.parentNode&&xt.parentNode.removeChild(xt)}),ol===I&&(ol=0),f&&(Dt&&(Dt.uncache=1),O=0,ae.forEach(function(xt){return xt.pin===f&&O++}),O||(Dt.spacer=0)),n.onKill&&n.onKill(I)},ae.push(I),I.enable(!1,!1),mt&&mt(I),i&&i.add&&!te){var Z=I.update;I.update=function(){I.update=Z,oe.cache++,Nt||kt||I.refresh()},Ft.delayedCall(.01,I.update),te=.01,Nt=kt=0}else I.refresh();f&&AT()},r.register=function(n){return Uo||(Ft=n||Zg(),Kg()&&window.document&&r.enable(),Uo=Ja),Uo},r.defaults=function(n){if(n)for(var i in n)$u[i]=n[i];return $u},r.disable=function(n,i){Ja=0,ae.forEach(function(o){return o[i?"kill":"disable"](n)}),xn(le,"wheel",Oo),xn(Re,"scroll",Oo),clearInterval(Hu),xn(Re,"touchcancel",rr),xn(Ae,"touchstart",rr),qu(xn,Re,"pointerdown,touchstart,mousedown",Lg),qu(xn,Re,"pointerup,touchend,mouseup",Dg),rh.kill(),Xu(xn);for(var s=0;s<oe.length;s+=3)Yu(xn,oe[s],oe[s+1]),Yu(xn,oe[s],oe[s+2])},r.enable=function(){if(le=window,Re=document,Mi=Re.documentElement,Ae=Re.body,Ft){if(al=Ft.utils.toArray,el=Ft.utils.clamp,kd=Ft.core.context||rr,Id=Ft.core.suppressOverwrites||rr,Xd=le.history.scrollRestoration||"auto",Gd=le.pageYOffset||0,Ft.core.globals("ScrollTrigger",r),Ae){Ja=1,ko=document.createElement("div"),ko.style.height="100vh",ko.style.position="absolute",o_(),yT(),Je.register(Ft),r.isTouch=Je.isTouch,os=Je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Bd=Je.isTouch===1,vn(le,"wheel",Oo),Wd=[le,Re,Mi,Ae],Ft.matchMedia?(r.matchMedia=function(u){var d=Ft.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Ft.addEventListener("matchMediaInit",function(){r_(),Jd()}),Ft.addEventListener("matchMediaRevert",function(){return i_()}),Ft.addEventListener("matchMedia",function(){Bs(0,1),Ws("matchMedia")}),Ft.matchMedia().add("(orientation: portrait)",function(){return Nd(),Nd})):console.warn("Requires GSAP 3.11.0 or later"),Nd(),vn(Re,"scroll",Oo);var n=Ae.hasAttribute("style"),i=Ae.style,s=i.borderTopStyle,o=Ft.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Rr(Ae),on.m=Math.round(a.top+on.sc())||0,On.m=Math.round(a.left+On.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Ae.setAttribute("style",""),Ae.removeAttribute("style")),Hu=setInterval(Og,250),Ft.delayedCall(.5,function(){return Wu=0}),vn(Re,"touchcancel",rr),vn(Ae,"touchstart",rr),qu(vn,Re,"pointerdown,touchstart,mousedown",Lg),qu(vn,Re,"pointerup,touchend,mouseup",Dg),Ud=Ft.utils.checkPrefix("transform"),nh.push(Ud),Uo=Bn(),rh=Ft.delayedCall(.2,Bs).pause(),Bo=[Re,"visibilitychange",function(){var u=le.innerWidth,d=le.innerHeight;Re.hidden?(Cg=u,Rg=d):(Cg!==u||Rg!==d)&&tl()},Re,"DOMContentLoaded",Bs,le,"load",Bs,le,"resize",tl],Xu(vn),ae.forEach(function(u){return u.enable(0,1)}),l=0;l<oe.length;l+=3)Yu(xn,oe[l],oe[l+1]),Yu(xn,oe[l],oe[l+2])}else if(Re){var c=function u(){r.enable(),Re.removeEventListener("DOMContentLoaded",u)};Re.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Ld=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Hu)||(Hu=i)&&setInterval(Og,i),"ignoreMobileResize"in n&&(Bd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Xu(xn)||Xu(vn,n.autoRefreshEvents||"none"),qg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Jn(n),o=oe.indexOf(s),a=Gs(s);~o&&oe.splice(o,a?6:2),i&&(a?Wi.unshift(le,i,Ae,i,Mi,i):Wi.unshift(s,i))},r.clearMatchMedia=function(n){ae.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Si(n)?Jn(n):n).getBoundingClientRect(),a=o[s?ks:zs]*i||0;return s?o.right-a>0&&o.left+a<le.innerWidth:o.bottom-a>0&&o.top+a<le.innerHeight},r.positionInViewport=function(n,i,s){Si(n)&&(n=Jn(n));var o=n.getBoundingClientRect(),a=o[s?ks:zs],l=i==null?a/2:i in oh?oh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/le.innerWidth:(o.top+l)/le.innerHeight},r.killAll=function(n){if(ae.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Hs.killAll||[];Hs={},i.forEach(function(s){return s()})}},r})();ie.version="3.15.1";ie.saveStyles=function(r){return r?al(r).forEach(function(t){if(t&&t.style){var e=yi.indexOf(t);e>=0&&yi.splice(e,5),yi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ft.core.getCache(t),kd())}}):yi};ie.revert=function(r,t){return Jd(!r,t)};ie.create=function(r,t){return new ie(r,t)};ie.refresh=function(r){return r?tl(!0):(Uo||ie.register())&&Bs(!0)};ie.update=function(r){return++oe.cache&&Pr(r===!0?2:0)};ie.clearScrollMemory=s_;ie.maxScroll=function(r,t){return sr(r,t?On:on)};ie.getScrollFunc=function(r,t){return Ar(Jn(r),t?On:on)};ie.getById=function(r){return Vd[r]};ie.getAll=function(){return ae.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ie.isScrolling=function(){return!!Ii};ie.snapDirectional=Zd;ie.addEventListener=function(r,t){var e=Hs[r]||(Hs[r]=[]);~e.indexOf(t)||e.push(t)};ie.removeEventListener=function(r,t){var e=Hs[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ie.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Ft.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),s<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&kn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return kn(s)&&(s=s(),vn(ie,"refresh",function(){return s=t.batchMax()})),al(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ie.create(c))}),e};Gg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Od=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Je.isTouch?" pinch-zoom":""):"none",t===Mi&&r(Ae,e)},Qu={auto:1,scroll:1},LT=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ft.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ae&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Qu[(l=Pi(s)).overflowY]||Qu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Gs(s)&&(Qu[(l=Pi(s)).overflowY]||Qu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},l_=function(t,e,n,i){return Je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&LT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&vn(Re,Je.eventTypes[0],Wg,!1,!0)},onDisable:function(){return xn(Re,Je.eventTypes[0],Wg,!0)}})},DT=/(input|label|select|textarea)/i,Wg=function(t){var e=DT.test(t.target.tagName);(e||Hg)&&(t._gsapAllow=!0,Hg=e)},NT=function(t){Us(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Jn(t.target)||Mi,u=Ft.core.globals().ScrollSmoother,d=u&&u.get(),h=os&&(t.content&&Jn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=Ar(c,on),p=Ar(c,On),g=1,m=(Je.isTouch&&le.visualViewport?le.visualViewport.scale*le.visualViewport.width:le.outerWidth)/le.innerWidth,_=0,v=kn(i)?function(){return i(a)}:function(){return i||2.8},T,y,M=l_(c,t.type,!0,s),E=function(){return y=!1},x=rr,S=rr,P=function(){l=sr(c,on),S=el(os?1:0,l),n&&(x=el(0,sr(c,On))),T=Vs},C=function(){h._gsap.y=Qa(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},F=function(){if(y){requestAnimationFrame(E);var lt=Qa(a.deltaY/2),j=S(f.v-lt);if(h&&j!==f.v+f.offset){f.offset=j-f.v;var I=Qa((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=oe.cache,Pr()}return!0}f.offset&&C(),y=!0},U,q,D,Y,$=function(){P(),U.isActive()&&U.vars.scrollY>l&&(f()>l?U.progress(1)&&f(l):U.resetTo("scrollY",l))};return h&&Ft.set(h,{y:"+=0"}),t.ignoreCheck=function(G){return os&&G.type==="touchmove"&&F(G)||g>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},t.onPress=function(){y=!1;var G=g;g=Qa((le.visualViewport&&le.visualViewport.scale||1)/m),U.pause(),G!==g&&Od(c,g>1.01?!0:n?!1:"x"),q=p(),D=f(),P(),T=Vs},t.onRelease=t.onGestureStart=function(G,lt){if(f.offset&&C(),!lt)Y.restart(!0);else{oe.cache++;var j=v(),I,rt;n&&(I=p(),rt=I+j*.05*-G.velocityX/.227,j*=Gg(p,I,rt,sr(c,On)),U.vars.scrollX=x(rt)),I=f(),rt=I+j*.05*-G.velocityY/.227,j*=Gg(f,I,rt,sr(c,on)),U.vars.scrollY=S(rt),U.invalidate().duration(j).play(.01),(os&&U.vars.scrollY>=l||I>=l-1)&&Ft.to({},{onUpdate:$,duration:j})}o&&o(G)},t.onWheel=function(){U._ts&&U.pause(),Bn()-_>1e3&&(T=0,_=Bn())},t.onChange=function(G,lt,j,I,rt){if(Vs!==T&&P(),lt&&n&&p(x(I[2]===lt?q+(G.startX-G.x):p()+lt-I[1])),j){f.offset&&C();var At=rt[2]===j,Bt=At?D+G.startY-G.y:f()+j-rt[1],nt=S(Bt);At&&Bt!==nt&&(D+=nt-Bt),f(nt)}(j||lt)&&Pr()},t.onEnable=function(){Od(c,n?!1:"x"),ie.addEventListener("refresh",$),vn(le,"resize",$),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),M.enable()},t.onDisable=function(){Od(c,!0),xn(le,"resize",$),ie.removeEventListener("refresh",$),M.kill()},t.lockAxis=t.lockAxis!==!1,a=new Je(t),a.iOS=os,os&&!f()&&f(1),os&&Ft.ticker.add(rr),Y=a._dc,U=Ft.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:a_(f,f(),function(){return U.pause()})},onUpdate:Pr,onComplete:Y.vars.onComplete}),a};ie.sort=function(r){if(kn(r))return ae.sort(r);var t=le.pageYOffset||0;return ie.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+le.innerHeight}),ae.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ie.observe=function(r){return new Je(r)};ie.normalizeScroll=function(r){if(typeof r>"u")return Qn;if(r===!0&&Qn)return Qn.enable();if(r===!1){Qn&&Qn.kill(),Qn=r;return}var t=r instanceof Je?r:NT(r);return Qn&&Qn.target===t.target&&Qn.kill(),Gs(t.target)&&(Qn=t),t};ie.core={_getVelocityProp:Gu,_inputObserver:l_,_scrollers:oe,_proxies:Wi,bridge:{ss:function(){Ii||Ws("scrollStart"),Ii=Bn()},ref:function(){return Un}}};Zg()&&Ft.registerPlugin(ie)});function FT(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function OT(r,t,e,n,i){let s={move:r,variations:i};return t&&(s.suffix=t),e&&(s.nag=e),n!==null&&(s.comment=n),s}function UT(...r){let[t,...e]=r,n=t;for(let i of e)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return t}function BT(r,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:r,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function kT(r,t){function e(){this.constructor=r}e.prototype=t.prototype,r.prototype=new e}function Ho(r,t,e,n){var i=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Ho.prototype),i.expected=t,i.found=e,i.location=n,i.name="SyntaxError",i}function Qd(r,t,e){return e=e||" ",r.length>t?r:(t-=r.length,e+=e.repeat(t),r+e.slice(0,t))}function zT(r,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,i={pgn:ve},s=ve,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",p="$",g="{",m="}",_=";",v="(",T=")",y="1-0",M="0-1",E="1/2-1/2",x="*",S=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,F=/^[.]/,U=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,D=/^[!?]/,Y=/^[^}]/,$=/^[^\r\n]/,G=/^[ \t\r\n]/,lt=Xt("tag pair"),j=Rt("[",!1),I=Rt('"',!1),rt=Rt("]",!1),At=Xt("tag name"),Bt=It([["a","z"],["A","Z"]],!1,!1),nt=Xt("tag value"),ft=It(['"'],!0,!1),wt=Xt("move number"),Et=It([["0","9"]],!1,!1),vt=Rt(".",!1),Dt=It(["."],!1,!1),fe=Xt("standard algebraic notation"),Ct=Rt("O-O-O",!1),Gt=Rt("O-O",!1),Nt=Rt("0-0-0",!1),kt=Rt("0-0",!1),ce=It([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ee=It(["+","#"],!1,!1),tt=Xt("suffix annotation"),jt=It(["!","?"],!1,!1),be=Xt("NAG"),me=Rt("$",!1),te=Xt("brace comment"),Te=Rt("{",!1),Ce=It(["}"],!0,!1),V=Rt("}",!1),he=Xt("rest of line comment"),ue=Rt(";",!1),Vt=It(["\r",`
`],!0,!1),dt=Xt("variation"),re=Rt("(",!1),Lt=Rt(")",!1),zt=Xt("game termination marker"),R=Rt("1-0",!1),b=Rt("0-1",!1),X=Rt("1/2-1/2",!1),pt=Rt("*",!1),ct=Xt("whitespace"),gt=It([" ","	","\r",`
`],!1,!1),bt=function(A,k){return BT(A,k)},J=function(A){return Object.fromEntries(A)},ot=function(A,k){return[A,k]},_t=function(A,k){return{root:A,marker:k}},N=function(A,k){return UT(FT(A),...k.flat())},st=function(A,k,H,at,ut){return OT(A,k,H,at,ut)},it=function(A){return A},yt=function(A){return A.replace(/[\r\n]+/g," ")},mt=function(A){return A.trim()},St=function(A){return A},z=function(A,k){return{result:A,comment:k}},L=t.peg$currPos|0,Z=[{line:1,column:1}],K=L,ht=t.peg$maxFailExpected||[],O=t.peg$silentFails|0,xt;if(t.startRule){if(!(t.startRule in i))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');s=i[t.startRule]}function Rt(A,k){return{type:"literal",text:A,ignoreCase:k}}function It(A,k,H){return{type:"class",parts:A,inverted:k,ignoreCase:H}}function Pe(){return{type:"end"}}function Xt(A){return{type:"other",description:A}}function Qt(A){var k=Z[A],H;if(k)return k;if(A>=Z.length)H=Z.length-1;else for(H=A;!Z[--H];);for(k=Z[H],k={line:k.line,column:k.column};H<A;)r.charCodeAt(H)===10?(k.line++,k.column=1):k.column++,H++;return Z[A]=k,k}function Kt(A,k,H){var at=Qt(A),ut=Qt(k),Tt={source:n,start:{offset:A,line:at.line,column:at.column},end:{offset:k,line:ut.line,column:ut.column}};return Tt}function Mt(A){L<K||(L>K&&(K=L,ht=[]),ht.push(A))}function we(A,k,H){return new Ho(Ho.buildMessage(A,k),A,k,H)}function ve(){var A,k,H;return A=L,k=Le(),H=ke(),A=bt(k,H),A}function Le(){var A,k,H;for(A=L,k=[],H=tn();H!==e;)k.push(H),H=tn();return H=W(),A=J(k),A}function tn(){var A,k,H,at,ut,Tt,Ht;return O++,A=L,W(),r.charCodeAt(L)===91?(k=o,L++):(k=e,O===0&&Mt(j)),k!==e?(W(),H=Fe(),H!==e?(W(),r.charCodeAt(L)===34?(at=a,L++):(at=e,O===0&&Mt(I)),at!==e?(ut=Be(),r.charCodeAt(L)===34?(Tt=a,L++):(Tt=e,O===0&&Mt(I)),Tt!==e?(W(),r.charCodeAt(L)===93?(Ht=l,L++):(Ht=e,O===0&&Mt(rt)),Ht!==e?A=ot(H,ut):(L=A,A=e)):(L=A,A=e)):(L=A,A=e)):(L=A,A=e)):(L=A,A=e),O--,A===e&&O===0&&Mt(lt),A}function Fe(){var A,k,H;if(O++,A=L,k=[],H=r.charAt(L),S.test(H)?L++:(H=e,O===0&&Mt(Bt)),H!==e)for(;H!==e;)k.push(H),H=r.charAt(L),S.test(H)?L++:(H=e,O===0&&Mt(Bt));else k=e;return k!==e?A=r.substring(A,L):A=k,O--,A===e&&(k=e,O===0&&Mt(At)),A}function Be(){var A,k,H;for(O++,A=L,k=[],H=r.charAt(L),P.test(H)?L++:(H=e,O===0&&Mt(ft));H!==e;)k.push(H),H=r.charAt(L),P.test(H)?L++:(H=e,O===0&&Mt(ft));return A=r.substring(A,L),O--,k=e,O===0&&Mt(nt),A}function ke(){var A,k,H;return A=L,k=En(),W(),H=et(),H===e&&(H=null),W(),A=_t(k,H),A}function En(){var A,k,H,at;for(A=L,k=Lr(),k===e&&(k=null),H=[],at=or();at!==e;)H.push(at),at=or();return A=N(k,H),A}function or(){var A,k,H,at,ut,Tt,Ht,ne;if(A=L,W(),Qe(),W(),k=ze(),k!==e){for(H=ei(),H===e&&(H=null),at=[],ut=Ir();ut!==e;)at.push(ut),ut=Ir();for(ut=W(),Tt=Lr(),Tt===e&&(Tt=null),Ht=[],ne=B();ne!==e;)Ht.push(ne),ne=B();A=st(k,H,at,Tt,Ht)}else L=A,A=e;return A}function Qe(){var A,k,H,at,ut,Tt;for(O++,A=L,k=[],H=r.charAt(L),C.test(H)?L++:(H=e,O===0&&Mt(Et));H!==e;)k.push(H),H=r.charAt(L),C.test(H)?L++:(H=e,O===0&&Mt(Et));if(r.charCodeAt(L)===46?(H=c,L++):(H=e,O===0&&Mt(vt)),H!==e){for(at=W(),ut=[],Tt=r.charAt(L),F.test(Tt)?L++:(Tt=e,O===0&&Mt(Dt));Tt!==e;)ut.push(Tt),Tt=r.charAt(L),F.test(Tt)?L++:(Tt=e,O===0&&Mt(Dt));k=[k,H,at,ut],A=k}else L=A,A=e;return O--,A===e&&(k=e,O===0&&Mt(wt)),A}function ze(){var A,k,H,at,ut,Tt;if(O++,A=L,k=L,r.substr(L,5)===u?(H=u,L+=5):(H=e,O===0&&Mt(Ct)),H===e&&(r.substr(L,3)===d?(H=d,L+=3):(H=e,O===0&&Mt(Gt)),H===e&&(r.substr(L,5)===h?(H=h,L+=5):(H=e,O===0&&Mt(Nt)),H===e&&(r.substr(L,3)===f?(H=f,L+=3):(H=e,O===0&&Mt(kt)),H===e))))if(H=L,at=r.charAt(L),S.test(at)?L++:(at=e,O===0&&Mt(Bt)),at!==e){if(ut=[],Tt=r.charAt(L),U.test(Tt)?L++:(Tt=e,O===0&&Mt(ce)),Tt!==e)for(;Tt!==e;)ut.push(Tt),Tt=r.charAt(L),U.test(Tt)?L++:(Tt=e,O===0&&Mt(ce));else ut=e;ut!==e?(at=[at,ut],H=at):(L=H,H=e)}else L=H,H=e;return H!==e?(at=r.charAt(L),q.test(at)?L++:(at=e,O===0&&Mt(ee)),at===e&&(at=null),H=[H,at],k=H):(L=k,k=e),k!==e?A=r.substring(A,L):A=k,O--,A===e&&(k=e,O===0&&Mt(fe)),A}function ei(){var A,k,H;for(O++,A=L,k=[],H=r.charAt(L),D.test(H)?L++:(H=e,O===0&&Mt(jt));H!==e;)k.push(H),k.length>=2?H=e:(H=r.charAt(L),D.test(H)?L++:(H=e,O===0&&Mt(jt)));return k.length<1?(L=A,A=e):A=k,O--,A===e&&(k=e,O===0&&Mt(tt)),A}function Ir(){var A,k,H,at,ut;if(O++,A=L,W(),r.charCodeAt(L)===36?(k=p,L++):(k=e,O===0&&Mt(me)),k!==e){if(H=L,at=[],ut=r.charAt(L),C.test(ut)?L++:(ut=e,O===0&&Mt(Et)),ut!==e)for(;ut!==e;)at.push(ut),ut=r.charAt(L),C.test(ut)?L++:(ut=e,O===0&&Mt(Et));else at=e;at!==e?H=r.substring(H,L):H=at,H!==e?A=it(H):(L=A,A=e)}else L=A,A=e;return O--,A===e&&O===0&&Mt(be),A}function Lr(){var A;return A=qi(),A===e&&(A=w()),A}function qi(){var A,k,H,at,ut;if(O++,A=L,r.charCodeAt(L)===123?(k=g,L++):(k=e,O===0&&Mt(Te)),k!==e){for(H=L,at=[],ut=r.charAt(L),Y.test(ut)?L++:(ut=e,O===0&&Mt(Ce));ut!==e;)at.push(ut),ut=r.charAt(L),Y.test(ut)?L++:(ut=e,O===0&&Mt(Ce));H=r.substring(H,L),r.charCodeAt(L)===125?(at=m,L++):(at=e,O===0&&Mt(V)),at!==e?A=yt(H):(L=A,A=e)}else L=A,A=e;return O--,A===e&&(k=e,O===0&&Mt(te)),A}function w(){var A,k,H,at,ut;if(O++,A=L,r.charCodeAt(L)===59?(k=_,L++):(k=e,O===0&&Mt(ue)),k!==e){for(H=L,at=[],ut=r.charAt(L),$.test(ut)?L++:(ut=e,O===0&&Mt(Vt));ut!==e;)at.push(ut),ut=r.charAt(L),$.test(ut)?L++:(ut=e,O===0&&Mt(Vt));H=r.substring(H,L),A=mt(H)}else L=A,A=e;return O--,A===e&&(k=e,O===0&&Mt(he)),A}function B(){var A,k,H,at;return O++,A=L,W(),r.charCodeAt(L)===40?(k=v,L++):(k=e,O===0&&Mt(re)),k!==e?(H=En(),H!==e?(W(),r.charCodeAt(L)===41?(at=T,L++):(at=e,O===0&&Mt(Lt)),at!==e?A=St(H):(L=A,A=e)):(L=A,A=e)):(L=A,A=e),O--,A===e&&O===0&&Mt(dt),A}function et(){var A,k,H;return O++,A=L,r.substr(L,3)===y?(k=y,L+=3):(k=e,O===0&&Mt(R)),k===e&&(r.substr(L,3)===M?(k=M,L+=3):(k=e,O===0&&Mt(b)),k===e&&(r.substr(L,7)===E?(k=E,L+=7):(k=e,O===0&&Mt(X)),k===e&&(r.charCodeAt(L)===42?(k=x,L++):(k=e,O===0&&Mt(pt))))),k!==e?(W(),H=Lr(),H===e&&(H=null),A=z(k,H)):(L=A,A=e),O--,A===e&&(k=e,O===0&&Mt(zt)),A}function W(){var A,k;for(O++,A=[],k=r.charAt(L),G.test(k)?L++:(k=e,O===0&&Mt(gt));k!==e;)A.push(k),k=r.charAt(L),G.test(k)?L++:(k=e,O===0&&Mt(gt));return O--,k=e,O===0&&Mt(ct),A}if(xt=s(),t.peg$library)return{peg$result:xt,peg$currPos:L,peg$FAILED:e,peg$maxFailExpected:ht,peg$maxFailPos:K};if(xt!==e&&L===r.length)return xt;throw xt!==e&&L<r.length&&Mt(Pe()),we(ht,K<r.length?r.charAt(K):null,K<r.length?Kt(K,K+1):Kt(K,K))}function jd(r,t){return(r<<t|r>>64n-t)&0xffffffffffffffffn}function u_(r,t){return r*t&ch}function VT(r){return function(){let t=BigInt(r&ch),e=BigInt(r>>64n&ch),n=u_(jd(u_(t,5n),7n),9n);return e^=t,t=(jd(t,24n)^e^e<<16n)&ch,e=jd(e,37n),r=e<<64n|t,n}}function qs(r){return r>>4}function hl(r){return r&15}function p_(r){return"0123456789".indexOf(r)!==-1}function yn(r){let t=hl(r),e=qs(r);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function cl(r){return r===zn?bi:zn}function nw(r){let t=r.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=t[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(p_(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of s){if(!a.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((t[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function iw(r,t){let e=r.from,n=r.to,i=r.piece,s=0,o=0,a=0;for(let l=0,c=t.length;l<c;l++){let u=t[l].from,d=t[l].to,h=t[l].piece;i===h&&e!==u&&n===d&&(s++,qs(e)===qs(u)&&o++,hl(e)===hl(u)&&a++)}return s>0?o>0&&a>0?yn(e):a>0?yn(e).charAt(1):yn(e).charAt(0):""}function cs(r,t,e,n,i,s=void 0,o=Jt.NORMAL){let a=qs(n);if(i===ln&&(a===JT||a===tw))for(let l=0;l<f_.length;l++){let c=f_[l];r.push({color:t,from:e,to:n,piece:i,captured:s,promotion:c,flags:o|Jt.PROMOTION})}else r.push({color:t,from:e,to:n,piece:i,captured:s,flags:o})}function d_(r){let t=r.charAt(0);return t>="a"&&t<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:ln:(t=t.toLowerCase(),t==="o"?dn:t)}function rp(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var ch,fh,GT,HT,WT,tp,zn,bi,ln,sp,uh,ul,us,dn,ep,Go,wn,Xs,Jt,op,XT,qT,Yt,np,h_,YT,$T,KT,ZT,f_,JT,QT,jT,tw,lh,ls,ew,ip,hh,m_=Hn(()=>{kT(Ho,Error);Ho.prototype.format=function(r){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<r.length;n++)if(r[n].source===this.location.source){e=r[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+s.line+":"+s.column;if(e){var a=this.location.end,l=Qd("",s.line.toString().length," "),c=e[i.line-1],u=i.line===a.line?a.column:c.length+1,d=u-i.column||1;t+=`
 --> `+o+`
`+l+` |
`+s.line+" | "+c+`
`+l+" | "+Qd("",i.column-1," ")+Qd("",d,"^")}else t+=`
 at `+o}return t};Ho.buildMessage=function(r,t){var e={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?s(d[0])+"-"+s(d[1]):s(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function s(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return e[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(r)+" but "+l(t)+" found."};ch=0xffffffffffffffffn;fh=VT(0xa187eb39cdcaed8f31c4b365b102e01en),GT=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>fh()))),HT=Array.from({length:8},()=>fh()),WT=Array.from({length:16},()=>fh()),tp=fh(),zn="w",bi="b",ln="p",sp="n",uh="b",ul="r",us="q",dn="k",ep="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Go=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:n,piece:i,from:s,to:o,flags:a,captured:l,promotion:c}=e,u=yn(s),d=yn(o);this.color=n,this.piece=i,this.from=u,this.to=d,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=u+d,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let h in Jt)Jt[h]&a&&(this.flags+=Xs[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Xs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Xs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Xs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Xs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Xs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Xs.BIG_PAWN)>-1}},wn=-1,Xs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Jt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},op={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},XT={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},qT={...op,...XT},Yt={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},np={b:[16,32,17,15],w:[-16,-32,-17,-15]},h_={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},YT=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],$T=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],KT={p:1,n:2,b:4,r:8,q:16,k:32},ZT="pnbrqkPNBRQK",f_=[sp,uh,ul,us],JT=7,QT=6,jT=1,tw=0,lh={[dn]:Jt.KSIDE_CASTLE,[us]:Jt.QSIDE_CASTLE},ls={w:[{square:Yt.a1,flag:Jt.QSIDE_CASTLE},{square:Yt.h1,flag:Jt.KSIDE_CASTLE}],b:[{square:Yt.a8,flag:Jt.QSIDE_CASTLE},{square:Yt.h8,flag:Jt.KSIDE_CASTLE}]},ew={b:jT,w:QT},ip="--";hh=class{_board=new Array(128);_turn=zn;_header={};_kings={w:wn,b:wn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=ep,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:wn,b:wn},this._turn=zn,this._castling={w:0,b:0},this._epSquare=wn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...qT},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let i=t.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];t=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=t.split(/\s+/),!e){let{ok:a,error:l}=nw(t);if(!a)throw new Error(l)}let s=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<s.length;a++){let l=s.charAt(a);if(l==="/")o+=8;else if(p_(l))o+=parseInt(l,10);else{let c=l<"a"?zn:bi;this._put({type:l.toLowerCase(),color:c},yn(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=Jt.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=Jt.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=Jt.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=Jt.QSIDE_CASTLE),this._epSquare=i[3]==="-"?wn:Yt[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let o=Yt.a8;o<=Yt.h1;o++){if(this._board[o]){e>0&&(n+=e,e=0);let{color:a,type:l}=this._board[o];n+=a===zn?l.toUpperCase():l.toLowerCase()}else e++;o+1&136&&(e>0&&(n+=e),o!==Yt.h1&&(n+="/"),e=0,o+=8)}let i="";this._castling[zn]&Jt.KSIDE_CASTLE&&(i+="K"),this._castling[zn]&Jt.QSIDE_CASTLE&&(i+="Q"),this._castling[bi]&Jt.KSIDE_CASTLE&&(i+="k"),this._castling[bi]&Jt.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==wn)if(t)s=yn(this._epSquare);else{let o=this._epSquare+(this._turn===zn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===ln){this._makeMove({color:c,from:l,to:this._epSquare,piece:ln,captured:ln,flags:Jt.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){s=yn(this._epSquare);break}}}}return[n,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],i={w:0,b:1}[e],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return GT[i][s][t]}_epKey(){return this._epSquare===wn?0n:HT[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return WT[t]}_computeHash(){let t=0n;for(let e=Yt.a8;e<=Yt.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=tp),t}_updateSetup(t){this._history.length>0||(t!==ep?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ep)}get(t){return this._board[Yt[t]]}findPiece(t){let e=[];for(let n=Yt.a8;n<=Yt.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(yn(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(ZT.indexOf(t.toLowerCase())===-1||!(n in Yt))return!1;let i=Yt[n];if(t==dn&&!(this._kings[e]==wn||this._kings[e]==i))return!1;let s=this._board[i];return s&&s.type===dn&&(this._kings[s.color]=wn),this._set(i,{type:t,color:e}),t===dn&&(this._kings[e]=i),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(Yt[t]),e&&e.type===dn&&(this._kings[e.color]=wn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[Yt.e1]?.type===dn&&this._board[Yt.e1]?.color===zn,e=this._board[Yt.e8]?.type===dn&&this._board[Yt.e8]?.color===bi;(!t||this._board[Yt.a1]?.type!==ul||this._board[Yt.a1]?.color!==zn)&&(this._castling.w&=-65),(!t||this._board[Yt.h1]?.type!==ul||this._board[Yt.h1]?.color!==zn)&&(this._castling.w&=-33),(!e||this._board[Yt.a8]?.type!==ul||this._board[Yt.a8]?.color!==bi)&&(this._castling.b&=-65),(!e||this._board[Yt.h8]?.type!==ul||this._board[Yt.h8]?.color!==bi)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===wn)return;let t=this._epSquare+(this._turn===zn?-16:16),e=this._epSquare+(this._turn===zn?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==cl(this._turn)||this._board[e]?.type!==ln){this._hash^=this._epKey(),this._epSquare=wn;return}let i=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===ln;n.some(i)||(this._hash^=this._epKey(),this._epSquare=wn)}_attacked(t,e,n){let i=[];for(let s=Yt.a8;s<=Yt.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==t)continue;let o=this._board[s],a=s-e;if(a===0)continue;let l=a+119;if(YT[l]&KT[o.type]){if(o.type===ln){if(a>0&&o.color===zn||a<=0&&o.color===bi)if(n)i.push(yn(s));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(yn(s));continue}else return!0;let c=$T[l],u=s+c,d=!1;for(;u!==e;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){i.push(yn(s));continue}else return!0}}return n?i:!1}attackers(t,e){return e?this._attacked(e,Yt[t],!0):this._attacked(this._turn,Yt[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(cl(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,Yt[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,i=0;for(let s=Yt.a8;s<=Yt.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}let o=this._board[s];o&&(t[o.type]=o.type in t?t[o.type]+1:1,o.type===uh&&e.push(i),n++)}if(n===2)return!0;if(n===3&&(t[uh]===1||t[sp]===1))return!0;if(n===t[uh]+2){let s=0,o=e.length;for(let a=0;a<o;a++)s+=e[a];if(s===0||s===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let i=this._moves({square:e,piece:n});return t?i.map(s=>new Go(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,s=e?.toLowerCase(),o=[],a=this._turn,l=cl(a),c=Yt.a8,u=Yt.h1,d=!1;if(i)if(i in Yt)c=u=Yt[i],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:p}=this._board[f],g;if(p===ln){if(s&&s!==p)continue;g=f+np[a][0],this._board[g]||(cs(o,a,f,g,ln),g=f+np[a][1],ew[a]===qs(f)&&!this._board[g]&&cs(o,a,f,g,ln,void 0,Jt.BIG_PAWN));for(let m=2;m<4;m++)g=f+np[a][m],!(g&136)&&(this._board[g]?.color===l?cs(o,a,f,g,ln,this._board[g].type,Jt.CAPTURE):g===this._epSquare&&cs(o,a,f,g,ln,ln,Jt.EP_CAPTURE))}else{if(s&&s!==p)continue;for(let m=0,_=h_[p].length;m<_;m++){let v=h_[p][m];for(g=f;g+=v,!(g&136);){if(!this._board[g])cs(o,a,f,g,p);else{if(this._board[g].color===a)break;cs(o,a,f,g,p,this._board[g].type,Jt.CAPTURE);break}if(p===sp||p===dn)break}}}}if((s===void 0||s===dn)&&(!d||u===this._kings[a])){if(this._castling[a]&Jt.KSIDE_CASTLE){let f=this._kings[a],p=f+2;!this._board[f+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,p)&&cs(o,a,this._kings[a],p,dn,void 0,Jt.KSIDE_CASTLE)}if(this._castling[a]&Jt.QSIDE_CASTLE){let f=this._kings[a],p=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,p)&&cs(o,a,this._kings[a],p,dn,void 0,Jt.QSIDE_CASTLE)}}if(!t||this._kings[a]===-1)return o;let h=[];for(let f=0,p=o.length;f<p;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(ip,e);else if(typeof t=="object"){let s=this._moves();for(let o=0,a=s.length;o<a;o++)if(t.from===yn(s[o].from)&&t.to===yn(s[o].to)&&(!("promotion"in s[o])||t.promotion===s[o].promotion)){n=s[o];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&Jt.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Go(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=cl(e);if(this._push(t),t.flags&Jt.NULL_MOVE){e===bi&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=wn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&Jt.EP_CAPTURE&&(this._turn===bi?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===dn){if(this._kings[e]=t.to,t.flags&Jt.KSIDE_CASTLE){let i=t.to-1,s=t.to+1;this._movePiece(s,i)}else if(t.flags&Jt.QSIDE_CASTLE){let i=t.to+1,s=t.to-2;this._movePiece(s,i)}this._castling[e]=0}if(this._castling[e]){for(let i=0,s=ls[e].length;i<s;i++)if(t.from===ls[e][i].square&&this._castling[e]&ls[e][i].flag){this._castling[e]^=ls[e][i].flag;break}}if(this._castling[n]){for(let i=0,s=ls[n].length;i<s;i++)if(t.to===ls[n][i].square&&this._castling[n]&ls[n][i].flag){this._castling[n]^=ls[n][i].flag;break}}if(this._hash^=this._castlingKey(),t.flags&Jt.BIG_PAWN){let i;e===bi?i=t.to-16:i=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===ln&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===ln&&this._board[t.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=wn}else this._epSquare=wn;t.piece===ln?this._halfMoves=0:t.flags&(Jt.CAPTURE|Jt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===bi&&this._moveNumber++,this._turn=n,this._hash^=tp}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new Go(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=tp;let n=this._turn,i=cl(n);if(e.flags&Jt.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&Jt.EP_CAPTURE){let s;n===bi?s=e.to-16:s=e.to+16,this._set(s,{type:ln,color:i})}else this._set(e.to,{type:e.captured,color:i});if(e.flags&(Jt.KSIDE_CASTLE|Jt.QSIDE_CASTLE)){let s,o;e.flags&Jt.KSIDE_CASTLE?(s=e.to+1,o=e.to-1):(s=e.to-2,o=e.to+1),this._movePiece(o,s)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],i=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+t),i=!0;i&&this._history.length&&n.push(t);let s=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let p=h.length>0?" ":"";h=`${h}${p}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(s(""));o.length>0;){l=s(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(s(l)),a.push(this._header.Result||"*"),e===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let p of f.split(" "))if(p){if(h+p.length>e){for(;c();)h--;n.push(t),h=0}n.push(p),h+=p.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>e&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>e&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??op[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=op[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let i=zT(t);this.reset();let s=i.headers,o="";for(let c in s)c.toLowerCase()==="fen"&&(o=s[c]),this.header(c,s[c]);if(!e)o&&this.load(o,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let n="";if(t.flags&Jt.KSIDE_CASTLE)n="O-O";else if(t.flags&Jt.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&Jt.NULL_MOVE)return ip;if(t.piece!==ln){let i=iw(t,e);n+=t.piece.toUpperCase()+i}t.flags&(Jt.CAPTURE|Jt.EP_CAPTURE)&&(t.piece===ln&&(n+=yn(t.from)[0]),n+="x"),n+=yn(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=rp(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==ip)return{color:this._turn,from:0,to:0,piece:"k",flags:Jt.NULL_MOVE};let i=d_(n),s=this._moves({legal:!0,piece:i});for(let h=0,f=s.length;h<f;h++)if(n===rp(this._moveToSan(s[h],s)))return s[h];if(e)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),i=d_(n),s=this._moves({legal:!0,piece:o||i}),!c)return null;for(let h=0,f=s.length;h<f;h++)if(l){if((!o||o.toLowerCase()==s[h].piece)&&Yt[l]==s[h].from&&Yt[c]==s[h].to&&(!u||u.toLowerCase()==s[h].promotion))return s[h];if(d){let p=yn(s[h].from);if((!o||o.toLowerCase()==s[h].piece)&&Yt[c]==s[h].to&&(l==p[0]||l==p[1])&&(!u||u.toLowerCase()==s[h].promotion))return s[h]}}else if(n===rp(this._moveToSan(s[h],s)).replace("x",""))return s[h];return null}ascii(){let t=`   +------------------------+
`;for(let e=Yt.a8;e<=Yt.h1;e++){if(hl(e)===0&&(t+=" "+"87654321"[qs(e)]+" |"),this._board[e]){let n=this._board[e].type,s=this._board[e].color===zn?n.toUpperCase():n.toLowerCase();t+=" "+s+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,i=this._turn;for(let s=0,o=e.length;s<o;s++)this._makeMove(e[s]),this._isKingAttacked(i)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=Yt.a8;n<=Yt.h1;n++)this._board[n]==null?e.push(null):e.push({square:yn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in Yt){let e=Yt[t];return(qs(e)+hl(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let i=e.pop();if(!i)break;t?n.push(new Go(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=i=>{i in this._comments&&(e[i]=this._comments[i])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let i=t.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let i of[dn,us])e[i]!==void 0&&(e[i]?this._castling[t]|=lh[i]:this._castling[t]&=~lh[i]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[dn]===void 0||e[dn]===n[dn])&&(e[us]===void 0||e[us]===n[us])}getCastlingRights(t){return{[dn]:(this._castling[t]&lh[dn])!==0,[us]:(this._castling[t]&lh[us])!==0}}moveNumber(){return this._moveNumber}}});function g_(r=rw){let t=new hh,e=[],n={};for(let a of t.board())for(let l of a){if(!l)continue;let c=`${l.color}${l.type.toUpperCase()}-${l.square}`;e.push({id:c,type:l.type,color:l.color,start:l.square}),n[l.square]=c}let i=()=>{let a={};for(let l of e)a[l.id]=null;for(let[l,c]of Object.entries(n))a[c]=l;return a},s=[i()],o=[];for(let a of r){let l;try{l=t.move(a)}catch{throw new Error(`[blitz-chess] Illegal move "${a}" at ply ${o.length+1}`)}let c=[],u=null;if(l.captured){let h=l.flags.includes("e")?l.to[0]+l.from[1]:l.to;u=n[h],delete n[h]}let d=n[l.from];if(delete n[l.from],n[l.to]=d,c.push({id:d,from:l.from,to:l.to}),l.flags.includes("k")||l.flags.includes("q")){let h=l.from[1],[f,p]=l.flags.includes("k")?["h","f"]:["a","d"],g=n[f+h];delete n[f+h],n[p+h]=g,c.push({id:g,from:f+h,to:p+h})}l.promotion&&(c[0].promotion=l.promotion),o.push({san:l.san,piece:l.piece,color:l.color,movers:c,captured:u,check:t.inCheck(),mate:t.isCheckmate()}),s.push(i())}if(!t.isCheckmate())throw new Error("[blitz-chess] Game did not end in checkmate");return{pieces:e,states:s,plies:o}}function Li(r){let t=sw.indexOf(r[0]),e=parseInt(r[1],10)-1;return[t-3.5,3.5-e]}var rw,sw,dh=Hn(()=>{m_();rw=["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Be7","Nxd4","O-O","Nc3","Nxd4","Qxd4","d6","Bf4","Re8","Rad1","Nd7","Qd5","Nb6","Qxf7+","Kh8","Be5","dxe5","Rxd8","Rxd8","Qxe7","Bf5","exf5","Rd6","Be6","Rc6","f6","Rg8","fxg7+","Rxg7","Qe8+","Rg8","Qxg8#"],sw="abcdefgh"});function gh(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function y_(r,t=8,e=!1){let n=[],i=r.length,s=a=>e?r[(a+i)%i]:r[Math.max(0,Math.min(i-1,a))],o=e?i:i-1;for(let a=0;a<o;a++){let l=s(a-1),c=s(a),u=s(a+1),d=s(a+2);for(let h=0;h<t;h++){let f=h/t,p=f*f,g=p*f,m=_=>.5*(2*c[_]+(-l[_]+u[_])*f+(2*l[_]-5*c[_]+4*u[_]-d[_])*p+(-l[_]+3*c[_]-3*u[_]+d[_])*g);n.push([m(0),m(1)])}}return e||n.push(r[i-1]),n}function Di(r,{sub:t=10,reject:e=null}={}){let n=y_(r,t),i=[],s=0;for(let o=0;o<n.length-1;o++){let[a,l]=n[o],[c,u]=n[o+1],d=c-a,h=u-l,f=Math.hypot(d,h)||1e-6,p=Math.PI*(l+u)*f+1e-7;s+=p,i.push({y0:a,r0:l,dy:d,dr:h,nR:d/f,nY:-h/f,acc:s})}return{kind:"lathe",prof:n,reject:e,area:()=>s,sample(o){let a=o()*s,l=0,c=i.length-1;for(;l<c;){let T=l+c>>1;i[T].acc<a?l=T+1:c=T}let u=i[l],d=o(),h=u.y0+u.dy*d,f=Math.max(0,u.r0+u.dr*d),p=o()*Math.PI*2,g=Math.cos(p),m=Math.sin(p),_=g*f,v=m*f;return e&&e(_,h,v)?null:[_,h,v,g*u.nR,u.nY,m*u.nR]}}}function ow(r,t,e,n=1){let i=Math.PI*(e*e-t*t);return{area:()=>i,sample(s){let o=Math.sqrt(t*t+s()*(e*e-t*t)),a=s()*Math.PI*2;return[Math.cos(a)*o,r,Math.sin(a)*o,0,n,0]}}}function fl(r,t,e,n,i,s,o=null){let a=4*Math.PI*Math.pow((Math.pow(n*i,1.6)+Math.pow(n*s,1.6)+Math.pow(i*s,1.6))/3,.625);return{kind:"ellipsoid",c:[r,t,e],r:[n,i,s],reject:o,area:()=>a,sample(l){let c=l()*2-1,u=l()*Math.PI*2,d=Math.sqrt(1-c*c),h=Math.cos(u)*d,f=c,p=Math.sin(u)*d,g=r+h*n,m=t+f*i,_=e+p*s;if(o&&o(g,m,_))return null;let v=new Q(h/n,f/i,p/s).normalize();return[g,m,_,v.x,v.y,v.z]}}}function __(r,t,e,n,i,s){let o=[i*s,i*s,n*s,n*s,n*i,n*i],a=o.reduce((l,c)=>l+c,0);return{area:()=>2*a,sample(l){let c=l()*a,u=0;for(;c>o[u];)c-=o[u],u++;let d=l()-.5,h=l()-.5,f=u%2?.5:-.5;return u<2?[r+f*n,t+d*i,e+h*s,Math.sign(f),0,0]:u<4?[r+d*n,t+f*i,e+h*s,0,Math.sign(f),0]:[r+d*n,t+h*i,e+f*s,0,0,Math.sign(f)]}}}function aw(r,t,e,n,i,s=5,o=.3){let a=h=>{let f=Math.PI*2/s;return(h%f+f)%f<o},l=2*Math.PI*(e+n)*(t-r),c=Math.PI*(n*n-e*e),u=s*2*(n-e)*(t-i),d=l+c+u;return{area:()=>d,sample(h){let f=h()*d;if(f<l){let M=h()<n/(e+n),E=M?n:e,x=h()*Math.PI*2,S=r+h()*(t-r);if(S>i&&a(x))return null;let P=M?1:-1;return[Math.cos(x)*E,S,Math.sin(x)*E,Math.cos(x)*P,0,Math.sin(x)*P]}if(f<l+c){let M=Math.sqrt(e*e+h()*(n*n-e*e)),E=h()*Math.PI*2,x=!a(E);return[Math.cos(E)*M,x?t:i,Math.sin(E)*M,0,1,0]}let p=Math.PI*2/s,g=Math.floor(h()*s),m=h()<.5?0:o,_=g*p+m,v=e+h()*(n-e),T=i+h()*(t-i),y=m===0?1:-1;return[Math.cos(_)*v,T,Math.sin(_)*v,-Math.sin(_)*y,0,Math.cos(_)*y]}}}function lw(r,t,{bevel:e=.1,reject:n=null,gradBias:i=!0}={}){let s=1/0,o=-1/0,a=1/0,l=-1/0;for(let[p,g]of r)s=Math.min(s,p),o=Math.max(o,p),a=Math.min(a,g),l=Math.max(l,g);let c=(p,g)=>{let m=!1;for(let _=0,v=r.length-1;_<r.length;v=_++){let[T,y]=r[_],[M,E]=r[v];y>g!=E>g&&p<(M-T)*(g-y)/(E-y)+T&&(m=!m)}return m},u=(p,g)=>{let m=1/0;for(let _=0,v=r.length-1;_<r.length;v=_++){let[T,y]=r[v],[M,E]=r[_],x=M-T,S=E-y,P=Math.max(0,Math.min(1,((p-T)*x+(g-y)*S)/(x*x+S*S)));m=Math.min(m,Math.hypot(p-T-x*P,g-y-S*P))}return m},d=(p,g)=>{let m=Math.min(1,u(p,g)/e);return t(p,g)*Math.sqrt(1-(1-m)*(1-m))},h=0;for(let p=0,g=r.length-1;p<r.length;g=p++)h+=(r[g][0]+r[p][0])*(r[g][1]-r[p][1]);h=Math.abs(h/2)*2.6;let f=.004;return{area:()=>h,h:d,inside:c,sample(p){for(let g=0;g<30;g++){let m=s+p()*(o-s),_=a+p()*(l-a);if(!c(m,_))continue;let v=d(m,_),T=(d(m+f,_)-d(m-f,_))/(2*f),y=(d(m,_+f)-d(m,_-f))/(2*f);if(i){let S=Math.sqrt(1+T*T+y*y);if(p()*4>S)continue}let M=p()<.5?1:-1,E=M*v;if(n&&n(m,_,E))continue;let x=new Q(-T*M,-y*M,1*M).normalize();return[m,_,E,x.x*M*M,x.y,x.z]}return null}}}function mh(r,t,e=1,n=.002){return{area:()=>e,sample(i){let s=i(),[o,a]=r(s);if(!t.inside(o,a))return null;let l=i()<.5?1:-1,c=l*Math.max(0,t.h(o,a)-n);return[o+(i()-.5)*.004,a+(i()-.5)*.004,c,0,0,l]}}}function x_(r,t,e,n,i,s=0){return{area:()=>i,sample(o){let a=o()*Math.PI*2,l=r+Math.cos(a)*e,c=t+Math.sin(a)*e,u=s||(o()<.5?1:-1);return[l,c,u*n.h(l,c),0,0,u]}}}function cw(r){let t=r();return t<.7?0:t<.9?1:t<.955?2:3}function S_(r,t,e){let n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Q;for(let d=0;d<t;d++){let h=r[d],f=(e()-.5)*.006;n.set([h[0]+h[3]*f,h[1]+h[4]*f,h[2]+h[5]*f],d*3),i.set([h[3],h[4],h[5]],d*3),c.set(e()-.5,e()*.9+.1,e()-.5).normalize(),s.set([c.x,c.y,c.z,e()],d*4),o[d]=cw(e),a[d]=Math.min(1.7,.55+Math.pow(e(),2.2)*1.1),l[d]=e()}let u=new rn;return u.setAttribute("position",new Se(n,3)),u.setAttribute("normal",new Se(i,3)),u.setAttribute("aRand",new Se(s,4)),u.setAttribute("aKind",new Se(o,1)),u.setAttribute("aSize",new Se(a,1)),u.setAttribute("aTone",new Se(l,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1.5,u}function hw(r,t,e,n){let i=r.prof,s=[0];for(let c=1;c<i.length;c++)s.push(s[c-1]+Math.hypot(i[c][0]-i[c-1][0],i[c][1]-i[c-1][1]));let o=s[s.length-1],a=Math.max(1,Math.round(o/(t*.88))),l=0;for(let c=0;c<=a;c++){let u=c/a*o;for(;l<i.length-2&&s[l+1]<u;)l++;let d=(u-s[l])/Math.max(1e-9,s[l+1]-s[l]),[h,f]=i[l],[p,g]=i[l+1],m=h+(p-h)*d,_=f+(g-f)*d,v=p-h,T=g-f,y=Math.hypot(v,T)||1,M=v/y,E=-T/y,x=Math.max(1,Math.round(2*Math.PI*_/t));if(_<t*.3){e.push([0,m,0,0,Math.sign(E)||1,0,0,1]);continue}let S=c%2*.5,P=Math.abs(T/Math.max(1e-6,Math.abs(v)+Math.abs(T)))>.55&&_>.15;for(let C=0;C<x;C++){let F=(C+S)/x*Math.PI*2+(n()-.5)*.08/x,U=Math.cos(F),q=Math.sin(F),D=U*_,Y=q*_;if(r.reject&&r.reject(D,m,Y))continue;let $=0;Math.abs(E)<.55&&C%4===0&&c%2===0?$=1:P&&C%6===0&&($=2),e.push([D,m,Y,U*M,E,q*M,$,1])}}}function fw(r,t,e){let[n,i,s]=r.c,[o,a,l]=r.r,c=Math.max(12,Math.round(r.area()/(t*t*.92)));for(let u=0;u<c;u++){let d=1-2*(u+.5)/c,h=Math.sqrt(1-d*d),f=uw*u,p=Math.cos(f)*h,g=Math.sin(f)*h,m=n+p*o,_=i+d*a,v=s+g*l;if(r.reject&&r.reject(m,_,v))continue;let T=new Q(p/o,d/a,g/l).normalize();e.push([m,_,v,T.x,T.y,T.z,u%11===0?2:0,1])}}function dw(r,t,e){let n=Math.round(2*Math.PI*r.r/(t*.45));for(let i=0;i<n;i++){let s=i/n*Math.PI*2,o=Math.cos(s),a=Math.sin(s);e.push([o*r.r,r.y,a*r.r,o,0,a,0,.9])}}function pw(r,t,e){let n=Math.hypot(r.y1-r.y0,r.r1-r.r0),i=Math.round(n/(t*.5));for(let s=0;s<r.flutes;s++){let o=s/r.flutes*Math.PI*2,a=Math.cos(o),l=Math.sin(o);for(let c=0;c<=i;c++){let u=c/i,d=r.y0+(r.y1-r.y0)*u,h=r.r0+(r.r1-r.r0)*u+.003;e.push([a*h,d,l*h,a,.4,l,c%3===0?1:0,.9])}}}function mw(r,t){let e=ap.q(!0),n=g=>{let m=[];for(let _ of e)_.kind==="lathe"?hw(_,g,m,t):_.kind==="ellipsoid"?fw(_,g,m):_.kind==="ring"?dw(_,g,m):_.kind==="flutes"&&pw(_,g,m);return m},i=.012,s=n(i);i*=Math.sqrt(s.length/r),s=n(i);let o=s.length,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Float32Array(o),d=new Float32Array(o),h=new Float32Array(o),f=new Q;for(let g=0;g<o;g++){let m=s[g],_=(t()-.5)*i*.12;a.set([m[0]+m[3]*_,m[1]+m[4]*_,m[2]+m[5]*_],g*3),l.set([m[3],m[4],m[5]],g*3),f.set(t()-.5,t()*.9+.1,t()-.5).normalize(),c.set([f.x,f.y,f.z,t()],g*4),u[g]=m[6],d[g]=m[6]===1?.95:.9+t()*.14,h[g]=.7+.3*m[7]*t()}let p=new rn;return p.setAttribute("position",new Se(a,3)),p.setAttribute("normal",new Se(l,3)),p.setAttribute("aRand",new Se(c,4)),p.setAttribute("aKind",new Se(u,1)),p.setAttribute("aSize",new Se(d,1)),p.setAttribute("aTone",new Se(h,1)),p.computeBoundingSphere(),p.boundingSphere.radius+=1.5,p}function M_(r=1,t=1858){let e={},n=t;for(let i of["p","r","n","b","q","k","Q"]){let s=gh(n++*7919);if(i==="Q"){e.Q=mw(Math.round(v_.Q*r),s);continue}let o=ap[i](),a=o.map(h=>h.area()),l=a.reduce((h,f)=>h+f,0),c=Math.max(400,Math.round(v_[i]*r)),u=[],d=0;for(;u.length<c&&d++<c*40;){let h=s()*l,f=0;for(;h>a[f]&&f<o.length-1;)h-=a[f],f++;let p=o[f].sample(s);p&&u.push(p)}e[i]=S_(u,u.length,s)}return e}function b_(r,t=26e3,e=4242){let n=gh(e),i=ap[r](!0),s=i.map(d=>d.area()),o=s.reduce((d,h)=>d+h,0),a=[],l=0;for(;a.length<t&&l++<t*40;){let d=n()*o,h=0;for(;d>s[h]&&h<i.length-1;)d-=s[h],h++;let f=i[h].sample(n);f&&a.push(f)}let c=S_(a,a.length,n),u=c.getAttribute("aSize");for(let d=0;d<u.count;d++)u.array[d]=.85+n()*.2;return c}var ph,Wo,ap,v_,uw,lp=Hn(()=>{Pa();ph=(r,t,e)=>{let n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)};Wo=[[0,0],[0,.36],[.02,.385],[.045,.39],[.07,.375],[.09,.345],[.11,.33],[.13,.345],[.15,.345],[.17,.32],[.2,.28]],ap={p(){return[Di([...Wo,[.25,.22],[.32,.165],[.4,.125],[.46,.115],[.475,.17],[.495,.205],[.515,.2],[.53,.15],[.545,.1],[.56,.09]]),fl(0,.685,0,.148,.148,.148)]},r(){return[Di([...Wo,[.24,.27],[.32,.245],[.5,.228],[.66,.225],[.72,.24],[.76,.28],[.79,.305],[.81,.31]],{sub:12}),aw(.81,1,.235,.31,.91,5,.32),ow(.9,0,.235,1)]},b(){let r=new Q(.75,.66,0).normalize(),t=(e,n)=>Math.abs((e-.02)*r.x+(n-1.02)*r.y)<.016&&e>-.03&&n>.86;return[Di([...Wo,[.25,.23],[.33,.18],[.45,.14],[.58,.115],[.66,.105],[.675,.17],[.7,.195],[.72,.19],[.74,.14],[.76,.1]],{sub:12}),Di([[.76,.1],[.8,.14],[.87,.172],[.95,.176],[1.03,.15],[1.1,.105],[1.15,.06],[1.175,.02],[1.18,0]],{sub:14,reject:t}),Di([[1.17,0],[1.18,.022],[1.19,.018],[1.2,0]],{sub:4}),fl(0,1.235,0,.038,.038,.038)]},q(r=!1){let t=[Di([...Wo,[.22,.265],[.28,.226],[.36,.19],[.48,.158],[.62,.136],[.76,.123],[.84,.122],[.858,.165],[.875,.205],[.895,.216],[.915,.205],[.93,.158],[.945,.198],[.96,.206],[.977,.19],[.995,.134]],{sub:r?16:10}),Di([[.995,.134],[1.06,.152],[1.13,.192],[1.2,.232],[1.25,.258],[1.275,.268],[1.285,.256],[1.29,.238]],{sub:r?14:8}),Di([[1.27,.222],[1.31,.185],[1.345,.125],[1.37,.065],[1.378,.03],[1.39,.032],[1.4,0]],{sub:r?10:6}),fl(0,1.452,0,.056,.056,.056)],e=9;for(let n=0;n<e;n++){let i=n/e*Math.PI*2+.17;t.push(fl(Math.cos(i)*.262,1.318,Math.sin(i)*.262,.03,.058,.03)),t.push(fl(Math.cos(i)*.272,1.39,Math.sin(i)*.272,.024,.024,.024))}if(r){let n=(s,o,a)=>({kind:"ring",y:s,r:o,area:()=>a,sample(l){let c=l()*Math.PI*2;return[Math.cos(c)*o,s,Math.sin(c)*o,Math.cos(c),0,Math.sin(c)]}});t.push(n(.858,.166,.01),n(.93,.16,.01),n(1.276,.27,.016),n(.22,.266,.014),n(.045,.392,.014),n(.995,.136,.01));let i=18;t.push({kind:"flutes",flutes:i,y0:1.005,y1:1.265,r0:.139,r1:.267,area:()=>.05,sample(s){let o=Math.floor(s()*i),a=o/i*Math.PI*2,l=s(),c=1.005+l*.26,u=.136+l*.128+.003;return[Math.cos(a)*u,c,Math.sin(a)*u,Math.cos(a),.4,Math.sin(a)]}})}return t},k(){return[Di([...Wo,[.26,.24],[.38,.185],[.58,.148],[.8,.128],[.9,.13],[.93,.2],[.96,.218],[.985,.212],[1.005,.155],[1.03,.14],[1.12,.18],[1.2,.225],[1.26,.25],[1.285,.252]],{sub:12}),Di([[1.285,.252],[1.3,.215],[1.335,.17],[1.365,.105],[1.38,.05],[1.385,0]],{sub:8}),Di([[1.38,0],[1.385,.04],[1.41,.034],[1.42,0]],{sub:4}),__(0,1.55,0,.052,.26,.052),__(0,1.585,0,.19,.052,.052)]},n(r=!1){let e=y_([[.27,.22],[.255,.33],[.2,.45],[.17,.55],[.2,.625],[.3,.665],[.44,.69],[.555,.722],[.6,.77],[.607,.83],[.578,.882],[.5,.918],[.4,.962],[.3,1.022],[.22,1.09],[.17,1.17],[.14,1.295],[.08,1.225],[.02,1.205],[-.03,1.285],[-.085,1.2],[-.16,1.1],[-.24,.96],[-.29,.8],[-.31,.62],[-.305,.45],[-.29,.31],[-.29,.22]],r?7:5,!0),n=(u,d)=>{let h=ph(.14,.6,u)*ph(.6,.8,d),f=ph(1.17,1.3,d);return .172-.08*h-.1*f+.01*ph(.9,.3,d)},i=[.29,.99],s=[.545,.865],a=lw(e,n,{bevel:.105,reject:(u,d)=>Math.hypot(u-i[0],d-i[1])<.024||Math.hypot(u-s[0],d-s[1])<.014||u>.42&&u<.61&&Math.abs(d-(.765+(u-.42)*.13))<.006}),l=(u,d,h)=>f=>[(1-f)*(1-f)*u[0]+2*(1-f)*f*d[0]+f*f*h[0],(1-f)*(1-f)*u[1]+2*(1-f)*f*d[1]+f*f*h[1]],c=[Di([...Wo,[.22,.27],[.24,.255]],{sub:10}),a,x_(i[0],i[1],.03,a,.012),x_(s[0],s[1],.019,a,.006),mh(l([.21,.64],[.27,.84],[.43,.9]),a,.014),mh(l([.2,1.07],[.27,1.03],[.36,1.035]),a,.008),mh(l([.21,.66],[.13,.75],[.07,.9]),a,.008)];for(let u=0;u<13;u++){let d=u/12,h=1.17-d*.78,f=-.1-.2*Math.sin(Math.PI*Math.min(1,d*1.3))-.02;c.push(mh(l([f,h],[f+.05,h-.02],[f+.1,h-.07]),a,.006))}return c}},v_={p:3300,r:4800,n:7600,b:4800,q:6200,k:6200,Q:4e4};uw=Math.PI*(3-Math.sqrt(5))});function T_(r=1,t=64){let e=gh(t),n=[],i=[],s=[],o=[],a=(h,f,p,g,m,_)=>{n.push(h,f,p),i.push(g),s.push(m),o.push(_)},l=Math.round(170*Math.sqrt(r));for(let h=0;h<l;h++)for(let f=0;f<l;f++){let p=-4+(h+e())/l*8,g=-4+(f+e())/l*8,m=Math.floor(p+4),_=Math.floor(4-g),v=(m+_)%2===0;!v&&e()<.78||a(p,0,g,0,v?.42:.16,.8+e()*.5)}let c=Math.round(5200*r);for(let h=0;h<c;h++){let f=Math.floor(e()*4),p=e()<.65?4:4.16,g=-p+e()*2*p,[m,_]=f===0?[g,p]:f===1?[g,-p]:f===2?[p,g]:[-p,g];a(m,0,_,0,p===4?.8:.42,.9)}for(let h=0;h<8;h++){let f=h-3.5;for(let p=0;p<40*r+10;p++){let g=4.24+e()*.14;a(f,0,g,0,.42,.7),a(f,0,-g,0,.42,.7),a(g,0,f,0,.42,.7),a(-g,0,f,0,.42,.7)}}let u=Math.round(42e3*r);for(let h=0;h<u;h++){let f=4.4+Math.pow(e(),1.6)*34,p=e()*Math.PI*2,g=Math.cos(p)*f,m=Math.sin(p)*f*.85;if(Math.abs(g)<4.35&&Math.abs(m)<4.35)continue;let _=.26*Math.exp(-(f-4.4)/13);a(g,(e()-.5)*.01,m,e()<.08?1:0,_,.6+e()*.6)}for(let h=-22;h<=22;h+=2)for(let f=-22;f<=22;f+=2){if(Math.abs(h)<=5&&Math.abs(f)<=5)continue;let p=Math.hypot(h,f);p>23||e()<.35||a(h,0,f,3,.4*Math.exp(-(p-5)/8),1.1)}let d=new rn;return d.setAttribute("position",new We(n,3)),d.setAttribute("aKind",new We(i,1)),d.setAttribute("aAlpha",new We(s,1)),d.setAttribute("aSize",new We(o,1)),d.computeBoundingSphere(),d}function w_(r=30){let t=[],e=[],n=[],i=[],s=(a,l)=>{if(Math.abs(a)<=4.001&&Math.abs(l)<=4.001)return .26;let u=Math.max(Math.abs(a),Math.abs(l))-4;return .17*Math.exp(-u/18)};for(let a=-r;a<=r;a++)for(let l=-r;l<r;l++){let c=Math.abs(a)<=4&&l>=-4&&l<4,u=c;t.push(a,.002,l,a,.002,l+1);let d=Math.abs(a)===4&&c?2.2:1;e.push(s(a,l)*d,s(a,l+1)*d),n.push(u?1:0,u?1:0),i.push(1,1);let h=Math.abs(a)<=4&&l>=-4&&l<4;t.push(l,.002,a,l+1,.002,a);let f=Math.abs(a)===4&&h?2.2:1;e.push(s(l,a)*f,s(l+1,a)*f),n.push(h?1:0,h?1:0),i.push(0,0)}let o=new rn;return o.setAttribute("position",new We(t,3)),o.setAttribute("aAlpha",new We(e,1)),o.setAttribute("aSolid",new We(n,1)),o.setAttribute("aDir",new We(i,1)),o}function E_(r){let n=document.createElement("canvas");n.width=128,n.height=80;let i=n.getContext("2d"),s=new fa(n);s.minFilter=_n,s.magFilter=_n,s.generateMipmaps=!1;let o=[],a="",l="filter"in i;return{texture:s,collect(){o=r?Array.from(document.querySelectorAll(r)):[],a=""},update(){let c=window.innerWidth,u=window.innerHeight,d=[];for(let p of o){let g=p.getBoundingClientRect();g.bottom<-40||g.top>u+40||g.width===0||d.push(g)}let h=d.map(p=>`${p.left|0},${p.top|0},${p.width|0},${p.height|0}`).join("|")+c+"x"+u;if(h===a)return!1;a=h,i.clearRect(0,0,128,80),i.fillStyle="#fff",l&&(i.filter="blur(2.5px)");let f=10;for(let p of d)i.fillRect((p.left-f)/c*128,(p.top-f)/u*80,(p.width+f*2)/c*128,(p.height+f*2)/u*80);return l&&(i.filter="none"),s.needsUpdate=!0,!0}}}var A_=Hn(()=>{Pa();lp()});var Vn,hs,cp,C_,R_,P_,I_,L_,D_,N_,F_,O_,U_,B_,k_,z_,V_,G_,H_,up=Hn(()=>{Vn=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform sampler2D uMask;   // soft screen-space mask of text blocks
  uniform vec2 uRes;
  uniform float uMaskAmt;
  float depthFade(float d) { return 1.0 - smoothstep(uFogNear, uFogFar, d); }
`,hs=`
  float textClear() {
    vec2 uv = gl_FragCoord.xy / uRes;
    return 1.0 - uMaskAmt * texture2D(uMask, uv).r;
  }
`,cp=`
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
`,C_=`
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
`,R_=`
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
  ${hs}
  ${cp}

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
`,P_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,I_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${hs}
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = uStrength * (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * depthFade(vDepth)) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,L_=`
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
`,D_=`
  uniform vec3 uColor;
  varying float vAlpha;
  ${Vn}
  ${hs}
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.25, 0.5, d)) * textClear();
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,N_=`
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
`,F_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Vn}
  ${hs}
  ${cp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    float r = clamp(vRing * 1.3, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, r);
    float a = s * uOpacity * clamp(vAlpha + vRing * 0.85, 0.0, 1.0) * textClear();
    if (a < 0.006) discard;
    gl_FragColor = vec4(col, a);
  }
`,O_=`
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
`,U_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Vn}
  ${hs}
  void main() {
    // fine dotted rule (the board frame stays a solid hairline)
    float along = vDir > 0.5 ? vXZ.y : vXZ.x;
    float dots = step(fract(along * 16.0), 0.42);
    float a = vAlpha * uOpacity * mix(dots, 1.0, vSolid) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,B_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,k_=`
  uniform vec3 uAccent;
  uniform float uStrength;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${hs}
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
`,z_=`
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  void main() {
    vXZ = position.xz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,V_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  ${hs}
  void main() {
    vec2 sq = floor(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float dark = 1.0 - mod(sq.x + sq.y, 2.0);
    vec2 f = fract(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float inset = step(0.035, f.x) * step(f.x, 0.965) * step(0.035, f.y) * step(f.y, 0.965);
    float a = (dark * 0.075 * inset + (1.0 - dark) * 0.012) * uOpacity * mix(0.5, 1.0, depthFade(vDepth)) * textClear();
    if (a < 0.002) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,G_=`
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
`,H_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vAlpha;
  varying float vKind;
  ${Vn}
  ${hs}
  ${cp}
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
`});function W_(r,t){let e={};for(let p in r)r[p]&&(e[r[p]]=p);let n=r[t];if(!n)return[];let i=t[1].toLowerCase(),s=t[0],[o,a]=Xo(n),l=[],c=(p,g)=>p>=0&&p<8&&g>=0&&g<8,u=(p,g)=>{let m=o+p,_=a+g;for(;c(m,_)&&(l.push(pl(m,_)),!e[pl(m,_)]);)m+=p,_+=g},d=(p,g)=>{c(o+p,a+g)&&l.push(pl(o+p,a+g))},h=[[1,0],[-1,0],[0,1],[0,-1]],f=[[1,1],[1,-1],[-1,1],[-1,-1]];if((i==="r"||i==="q")&&h.forEach(([p,g])=>u(p,g)),(i==="b"||i==="q")&&f.forEach(([p,g])=>u(p,g)),i==="n"&&[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([p,g])=>d(p,g)),i==="k"&&[...h,...f].forEach(([p,g])=>d(p,g)),i==="p"){let p=s==="w"?1:-1;d(1,p),d(-1,p)}return l}function Y_(r,t){let e=new rn,n=new Float32Array(dl*3),i=new Float32Array(dl),s=new Float32Array(dl),o=new Float32Array(dl);e.setAttribute("position",new Se(n,3)),e.setAttribute("aKind",new Se(i,1)),e.setAttribute("aT",new Se(s,1)),e.setAttribute("aW",new Se(o,1)),e.setDrawRange(0,0);let a={...r,uReveal:{value:0},uStrength:{value:0},uColor:{value:new qt},uSize:{value:2.9}},l=new gr(e,new sn({uniforms:a,vertexShader:G_,fragmentShader:H_,transparent:!0,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=4;let c=0,u="",d=(m,_,v,T,y=1)=>{c>=dl||(n[c*3]=m,n[c*3+1]=.014,n[c*3+2]=_,i[c]=v,s[c]=T,o[c]=y,c++)},h=(m,_,v,T=0,y=.8,M=0,E=1)=>{let[x,S]=Li(m),[P,C]=Li(_),F=Math.hypot(P-x,C-S),U=Math.max(2,Math.round(F/v));for(let q=0;q<=U;q++){let D=q/U;d(x+(P-x)*D,S+(C-S)*D,T,M+(E-M)*D,y)}},f=(m,_,v=1)=>{let[T,y]=Li(m);d(T,y,3,_,v)},p=(m,_,v=.55)=>{let[T,y]=Li(m),M=.44;for(let E=0;E<=14;E++){let x=-M+2*M*E/14;d(T+x,y-M,0,_,v),d(T+x,y+M,0,_,v),d(T-M,y+x,0,_,v),d(T+M,y+x,0,_,v)}};function g(m,_){c=0;let v=_.states[m.state];if(m.type==="control"){let T=v[m.piece],y=Xo(T),M={};for(let E of W_(v,m.piece)){let x=Xo(E),S=Math.max(Math.abs(y[0]-x[0]),Math.abs(y[1]-x[1])),P=m.piece[1]==="N"?E:`${Math.sign(x[0]-y[0])},${Math.sign(x[1]-y[1])}`;(!M[P]||M[P].d<S)&&(M[P]={sq:E,d:S}),f(E,S/7,1),p(E,S/7+.05,.5)}for(let E in M)h(T,M[E].sq,.1,0,.75,0,M[E].d/7);a.uColor.value.set(m.piece[0]==="w"?t.blitz.mid:t.opponent.mid)}else if(m.type==="link"){let T=v[m.a],y=m.b.length===2?m.b:v[m.b];h(T,y,.06,0,1,0,1),m.also&&h(v[m.also],y,.06,0,1,0,1),p(y,1,.9),f(y,1,1),a.uColor.value.set(t.blitz.mid)}else if(m.type==="path"){let T=v[m.piece];h(T,m.to_,.07,0,.9,0,1);let[y,M]=Xo(T),[E,x]=Xo(m.to_),S=Math.max(Math.abs(E-y),Math.abs(x-M));for(let P=1;P<=S;P++){let C=pl(y+Math.sign(E-y)*P,M+Math.sign(x-M)*P);p(C,P/S,.45)}a.uColor.value.set(t.blitz.mid)}else if(m.type==="mate"){let T=v[m.queen],y=Object.keys(v).find(P=>P.startsWith("bK")&&v[P]),M=v[y],E=new Set(W_(v,m.queen)),[x,S]=Xo(M);for(let P=-1;P<=1;P++)for(let C=-1;C<=1;C++){if(!P&&!C)continue;let F=x+P,U=S+C;if(F<0||F>7||U<0||U>7)continue;let q=pl(F,U);(E.has(q)||q===T)&&(h(T,q,.07,0,.8,0,.6),f(q,.6),p(q,.8,.6))}p(M,1,.9),v[m.support]&&h(v[m.support],T,.06,0,1,.2,1),a.uColor.value.set(t.queen.mid)}for(let T of["position","aKind","aT","aW"])e.getAttribute(T).needsUpdate=!0;e.setDrawRange(0,c)}return{points:l,update(m,_,v,T,y){let M=null,E=0,x=0;if(_>.02&&m>=v.plies.length){M=gw;let P=_;E=Math.min(1,P/.15)*(1-Math.min(1,Math.max(0,(P-.7)/.28))),x=Math.min(1,P/.35),M.state=v.plies.length}else for(let P of T)if(m>P.from&&m<P.to){let C=P.to-P.from,F=(m-P.from)/C;M=P,E=Math.min(1,F/.25)*Math.min(1,(1-F)/.3),x=Math.min(1,F/.45);break}y&&(x=1);let S=M?JSON.stringify(M):"";S!==u&&(u=S,M?g(M,v):e.setDrawRange(0,0)),a.uStrength.value=M?E:0,a.uReveal.value=x,l.visible=!!M&&E>.005}}}var X_,pl,Xo,q_,gw,dl,$_=Hn(()=>{Pa();dh();up();X_="abcdefgh",pl=(r,t)=>X_[r]+(t+1),Xo=r=>[X_.indexOf(r[0]),+r[1]-1];q_=[{from:14.9,to:16.8,state:15,type:"control",piece:"wQ-d1"},{from:20.9,to:22.9,state:21,type:"link",a:"wB-f1",b:"f7",also:"wQ-d1"},{from:25.5,to:27,state:26,type:"path",piece:"wR-a1",to_:"d8"},{from:32.9,to:34.8,state:33,type:"control",piece:"wB-f1"},{from:38.9,to:40.4,state:39,type:"path",piece:"wQ-d1",to_:"h8"}],gw={type:"mate",queen:"wQ-d1",support:"wB-f1"},dl=6e3});function xw(r){let t={...K_,...r};return{cx:t.cam[0],cy:t.cam[1],cz:t.cam[2],tx:t.target[0],ty:t.target[1],tz:t.target[2],fov:t.fov,sx:t.sx,sy:t.sy,follow:t.follow,dim:t.dim,focus:t.focus,antic:t.antic,dof:t.dof}}function vw(r,t){let e={...K_,...r.shot},n=1+.42*t,i=e.cam.map((l,c)=>e.target[c]+(l-e.target[c])*n);i[1]+=.9*t;let s={...e,cam:i,fov:e.fov+5*t,sx:e.sx*(1-t),sy:e.sy*(1-t)-.16*t,dim:e.dim*(1-.1*t)};if(!r.mobile)return s;let o=Math.min(1,t*2),a={...s};for(let[l,c]of Object.entries(r.mobile)){let u=s[l];a[l]=Array.isArray(c)?c.map((d,h)=>u[h]+(d-u[h])*o):u+(c-u)*o}return a}function yw(r,t,e){if(t==="end")return 1;if(!r)return null;let n=r.getBoundingClientRect(),s=n.top+window.scrollY+t*n.height-window.innerHeight*.5;return Math.min(1,Math.max(0,s/e))}function Z_(r,t=.003,e=1){if(!r.length)return r;r[r.length-1].p=Math.min(r[r.length-1].p,e);for(let n=r.length-2;n>=0;n--)r[n].p=Math.min(r[n].p,r[n+1].p-t);for(let n=1;n<r.length;n++)r[n].p=Math.max(r[n].p,r[n-1].p+t);return r}function J_(r,t,e,n,i=null){let s=[];for(let o of r){let a=o.ply!=null?i?i(o.ply):null:yw(t(o.section),o.at,e);a!==null&&s.push({p:a,v:xw(n>0?vw(o,n):o.shot)})}return s.sort((o,a)=>o.p-a.p),s[0].p=0,Z_(s,.004)}function Q_(r,t,e,n=.05){let i=[{p:0,ply:0}],s=window.innerHeight,o=r.filter(a=>a.el).sort((a,l)=>a.from-l.from);for(let a of o){let l=a.el.getBoundingClientRect(),c=l.top+window.scrollY,u=a.window,d=Math.min(1,Math.max(0,(u?c-s*u[0]:c-s*.88)/t)),h=Math.min(1,Math.max(0,(u?c-s*u[1]:c+l.height*.5-s*.5)/t));i.push({p:d,ply:a.from},{p:Math.max(h,d+.002),ply:a.to})}return i[i.length-1].ply<e&&i.push({p:1-n,ply:e}),i.slice(1).forEach(a=>{a.p=Math.max(a.p,.001)}),Z_(i,.002,1-n)}function hp(r,t){if(t<=r[0].p)return r[0].ply;for(let e=1;e<r.length;e++)if(t<=r[e].p){let n=r[e-1],i=r[e];return n.ply+(i.ply-n.ply)*((t-n.p)/(i.p-n.p))}return r[r.length-1].ply}function j_(r,t,e){let n=r.length;if(t<=r[0].p)return Object.assign(e,r[0].v),e;if(t>=r[n-1].p)return Object.assign(e,r[n-1].v),e;let i=0;for(;i<n-2&&t>r[i+1].p;)i++;let s=r[i],o=r[i+1],a=o.p-s.p,l=(t-s.p)/a,c=l*l,u=c*l,d=2*u-3*c+1,h=u-2*c+l,f=-2*u+3*c,p=u-c;for(let g of _w){let m=v=>{if(v<=0||v>=n-1)return 0;let T=r[v-1],y=r[v+1],M=r[v],E=M.p-T.p,x=y.p-M.p,S=(M.v[g]-T.v[g])/E,P=(y.v[g]-M.v[g])/x;if(S*P<=0)return 0;let C=2*x+E,F=x+2*E;return(C+F)/(C/S+F/P)},_=d*s.v[g]+h*a*m(i)+f*o.v[g]+p*a*m(i+1);e[g]=_}return e}function tx(r,t,e){let n=r[0];for(let i of r)Math.abs(i.p-t)<Math.abs(n.p-t)&&(n=i);return Object.assign(e,n.v)}function fp(r,t){for(let e=1;e<r.length;e++){let n=r[e-1],i=r[e];if(t<=i.ply&&i.ply>n.ply)return n.p+(i.p-n.p)*Math.max(0,(t-n.ply)/(i.ply-n.ply))}return r[r.length-1].p}var _w,_h,K_,dp=Hn(()=>{_w=["cx","cy","cz","tx","ty","tz","fov","sx","sy","follow","dim","focus","antic","dof"],_h=[{section:"hero",at:0,shot:{cam:[1.1,1.16,7.3],target:[-.5,.76,3.5],fov:27,sx:.21,sy:0,focus:1,dof:.3},mobile:{cam:[2,1.62,9.7],target:[-.5,.8,3.5],fov:30,sx:0,sy:.21}},{section:"hero",at:.85,shot:{cam:[-1.7,1.8,7.7],target:[-.2,.5,2.2],fov:31,sx:.2,focus:.15,dof:.22}},{section:"services",at:.25,shot:{cam:[-3.7,2.7,6.5],target:[.1,.35,.6],fov:33,sx:.2,follow:.35,dof:.18}},{section:"services",at:.9,shot:{cam:[2.4,3.6,7.6],target:[.8,.3,1.4],fov:33,sx:.24,follow:.3,dof:.18}},{section:"workflow",at:.14,shot:{cam:[8.8,7.2,1],target:[0,.2,.4],fov:33,sx:-.25,follow:.3,dof:.12}},{ply:15,shot:{cam:[4.9,2.2,2.1],target:[-.6,.6,.3],fov:31,sx:-.27,follow:.4,dof:.22}},{section:"portfolio",at:.04,shot:{cam:[2.2,5.8,8.2],target:[-.3,.2,0],fov:34,sx:.22,follow:.35,dim:.9,dof:.12}},{section:"portfolio",at:.45,shot:{cam:[.8,9.2,7.2],target:[.2,0,-.6],fov:36,sx:0,follow:.3,dim:.62,dof:.08}},{section:"portfolio",at:.88,shot:{cam:[3.8,8.2,5.2],target:[.9,0,-1.6],fov:36,sx:0,follow:.35,dim:.62,dof:.08}},{ply:22.6,shot:{cam:[4.6,3.8,3.4],target:[1.7,.45,-2.2],fov:33,sx:.13,sy:.12,follow:.4,dof:.18}},{section:"contact",at:.35,shot:{cam:[4,2.8,4.4],target:[.4,.35,-1.8],fov:33,sx:.2,follow:.4,dof:.18}},{section:"contact",at:.8,shot:{cam:[3.3,2.2,1.9],target:[1.3,.6,-2.9],fov:31,sx:.22,antic:1,follow:.25,dof:.22}},{ply:36.5,shot:{cam:[4.8,2.6,-.2],target:[2,.5,-3],fov:32,sx:.18,follow:.45,dof:.18},mobile:{sy:.18}},{ply:39.4,shot:{cam:[6,1.7,-1.6],target:[1.8,.6,-3.4],fov:30,sx:.22,follow:.35,dof:.2},mobile:{sy:.18}},{ply:40.97,shot:{cam:[5.2,1.75,-.7],target:[2.95,.65,-3.45],fov:30,sx:.25,follow:.2,dof:.12},mobile:{sy:.18}},{section:"footer",at:"end",shot:{cam:[5.4,3.5,1.9],target:[2.9,.5,-3.3],fov:31,sx:.2,sy:-.04,dof:.06},mobile:{sy:.2}}],K_={fov:34,sx:0,sy:0,follow:0,dim:1,focus:0,antic:0,dof:.18}});var nx={};lx(nx,{createBlitzChess:()=>bw});function Sw(r){if(r!=="auto")return r;let t=window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,n=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||8;return t||e?"low":n<=4||i<=4?"medium":"high"}function bw(r={}){let t={...pp,...r,sections:{...pp.sections,...r.sections},colors:{...pp.colors,...r.colors}},e=window.matchMedia("(prefers-reduced-motion: reduce)"),n=e.matches,i=Sw(t.quality),s=Mw[i],o=i==="low",a=g_(t.moves),l=a.plies.length,c=a.plies[l-1],u=new pu({antialias:!1,alpha:!1,powerPreference:"high-performance"}),d=new qt(t.colors.background);u.setClearColor(d,1);let h=Math.min(window.devicePixelRatio||1,t.maxPixelRatio,s.dpr),f=h;u.setPixelRatio(f);let p=u.domElement;p.setAttribute("aria-hidden","true"),p.setAttribute("role","presentation"),p.className="blitz-chess-canvas",Object.assign(p.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"block",zIndex:String(t.zIndex),pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.9s cubic-bezier(.2,.7,.2,1)"}),(t.container||document.body).prepend(p);let g=new aa,m=new Wn(30,1,.08,120),_=E_(t.clearText),v={uFogNear:{value:10},uFogFar:{value:30},uMask:{value:_.texture},uRes:{value:new _e(1,1)},uMaskAmt:{value:t.textClearAmount},uTime:{value:0},uIdle:{value:n||!t.idle?0:1},uForm:{value:1},uPixelRatio:{value:f},uFocusDist:{value:5},uDof:{value:.2},uAccent:{value:new qt(t.colors.accent)}},T={...v,uSize:{value:o?2:1.75},uRipple:{value:0},uOrigin:{value:new _e(...Li(c.movers[0].to))},uColor:{value:new qt(t.colors.field)},uOpacity:{value:1}},y=new gr(T_(s.field),new sn({uniforms:T,vertexShader:N_,fragmentShader:F_,transparent:!0,depthWrite:!1}));y.frustumCulled=!1,g.add(y);let M={...v,uFogNear:{value:10},uFogFar:{value:80},uColor:{value:new qt(t.colors.field)},uOpacity:{value:1}},E=new ua(w_(56),new sn({uniforms:M,vertexShader:O_,fragmentShader:U_,transparent:!0,depthWrite:!1}));E.frustumCulled=!1,g.add(E);let x={...v,uColor:{value:new qt(t.colors.field)},uOpacity:{value:1}},S=new ni(new Hr(8,8),new sn({uniforms:x,vertexShader:z_,fragmentShader:V_,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.001,g.add(S);let P=new Hr(1,1),C=[0,1,2,3].map(()=>{let z=new ni(P,new sn({uniforms:{...v,uStrength:{value:0},uOpacity:{value:1}},vertexShader:B_,fragmentShader:k_,transparent:!0,depthWrite:!1}));return z.rotation.x=-Math.PI/2,z.position.y=.006,z.visible=!1,z.renderOrder=1,g.add(z),z}),F=(z,L,Z)=>{let K=C[z];if(!L||Z<.01){K.visible=!1;return}let[ht,O]=Li(L);K.position.x=ht,K.position.z=O,K.material.uniforms.uStrength.value=Z,K.visible=!0},U=o?260:560,q=new rn,D=new Float32Array(U),Y=new Float32Array(U*3);for(let z=0;z<U;z++)D[z]=z/(U-1),Y.set([Math.random()-.5,Math.random()-.5,Math.random()-.5],z*3);q.setAttribute("position",new Se(new Float32Array(U*3),3)),q.setAttribute("aT",new Se(D,1)),q.setAttribute("aJ",new Se(Y,3));let $={...v,uFrom:{value:new Q},uTo:{value:new Q},uArc:{value:0},uProgress:{value:0},uStrength:{value:0},uSize:{value:2.2},uColor:{value:new qt}},G=new gr(q,new sn({uniforms:$,vertexShader:L_,fragmentShader:D_,transparent:!0,depthWrite:!1}));G.frustumCulled=!1,G.renderOrder=3,g.add(G);let lt=Y_(v,t.colors);g.add(lt.points);let j=M_(s.density),I=new Q(-.62,.66,.42).normalize(),rt={},At={},Bt=new qt("#231e1b");for(let z of a.pieces){let L=z.color==="w",Z=z.id===t.heroPiece,K=!!t.focusPiece&&z.id===t.focusPiece&&!Z,ht=Z||K?t.colors.queen:L?t.colors.blitz:t.colors.opponent,O=new sn({uniforms:{...v,uSize:{value:(Z?2.45:2.3)*(o?1.15:1)},uLight:{value:I},uDissolve:{value:0},uEmph:{value:0},uOpacity:{value:1},uDark:{value:new qt(ht.dark)},uMid:{value:new qt(ht.mid)},uLightCol:{value:new qt(ht.light)}},vertexShader:C_,fragmentShader:R_,transparent:!0,depthWrite:!1}),xt=Z?j.Q:K?b_(z.type,Math.round(26e3*s.density)):j[z.type];K&&(O.uniforms.uSize.value=1.9*(o?1.15:1));let Rt=new gr(xt,O);Rt.userData={...z,hero:Z,baseQ:new fi,palette:ht},z.type==="n"&&Rt.userData.baseQ.setFromAxisAngle(In.DEFAULT_UP,L?Math.PI/2:-Math.PI/2),Rt.quaternion.copy(Rt.userData.baseQ),Rt.renderOrder=2,g.add(Rt),rt[z.id]=Rt;let It=new ni(P,new sn({uniforms:{...v,uColor:{value:Bt},uStrength:{value:.2}},vertexShader:P_,fragmentShader:I_,transparent:!0,depthWrite:!1}));It.rotation.x=-Math.PI/2,It.position.y=.004,It.scale.setScalar(z.type==="p"?.72:.86),It.renderOrder=1,g.add(It),At[z.id]=It}let nt=rt[t.heroPiece],ft=!0,wt=0,Et=[],vt=0,Dt=-1,fe=[],Ct=[],Gt=0,Nt=z=>{let L=t.sections[z];return typeof L=="string"?document.querySelector(L):L||null};function kt(){return t.sync?t.sync.map(z=>({el:z.el||document.querySelector(z.selector),from:z.from,to:z.to,window:z.window||null})):Array.from(document.querySelectorAll("[data-chess-plies]")).map(z=>{let[L,Z]=z.dataset.chessPlies.split("-").map(Number),K=z.dataset.chessWindow?z.dataset.chessWindow.split(",").map(Number):null;return{el:z,from:L,to:Z,window:K}})}function ce(){let z=Math.max(1,ie.maxScroll(window)),L=window.innerWidth/window.innerHeight;Gt=Xi((1-L)/.38),Ct=t.mode==="still"?[{p:0,ply:t.stillPly??l},{p:1,ply:t.stillPly??l}]:Q_(kt(),z,l),fe=J_(t.camera,Nt,z,Gt,Z=>fp(Ct,Z)),_.collect(),v.uMaskAmt.value=t.textClearAmount*(1-.25*Gt),ft=!0}let ee={p:0},tt=Uu.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:n?!0:t.scrub,onRefresh:ce,onUpdate:()=>{ft=!0}}});tt.fromTo(ee,{p:0},{p:1,ease:"none",duration:1});let jt=tt.scrollTrigger;tt.progress(jt.progress);let be=t.intro&&!n&&jt.progress<.02?-1:null,me=new Q,te=new Q,Te=new Q,Ce=new Q,V=new fi,he=(z,L)=>{let[Z,K]=Li(z);return L.set(Z,0,K)};function ue(z,L){z=Math.min(l,Math.max(0,z)),n&&(z=Math.round(z));let Z=Math.min(l,Math.floor(z)),K=Z>=l?0:z-Z,ht=a.states[Z],O=a.plies[Z],xt=a.plies[Z-1],Rt=Xi((K-.08)/.84),It=qo(Rt),Pe=ex(It);for(let Xt in rt){let Qt=rt[Xt],Kt=Qt.material.uniforms,Mt=ht[Xt];if(!Mt){Qt.visible=!1,At[Xt].visible=!1;continue}Qt.visible=!0,he(Mt,Qt.position),Qt.quaternion.copy(Qt.userData.baseQ),Kt.uDissolve.value=0,Kt.uEmph.value=xt?.check&&xt.movers[0].id===Xt?.6*(1-It):0}if($.uStrength.value=0,Z>=l){let Xt=rt[c.movers[0].id];Xt.material.uniforms.uEmph.value=1,F(0,null,0),F(1,c.movers[0].to,.9),F(2,null,0),Te.copy(Xt.position)}else{if(O.movers.forEach((Kt,Mt)=>{let we=rt[Kt.id],ve=Mt===0?Pe:ex(qo((Rt-.3)/.7)),Le=Mt===0?It:qo((Rt-.3)/.7);he(Kt.from,me),he(Kt.to,te);let tn=we.userData.type==="n",Fe=Math.sin(Math.PI*Le)*(tn?.62:Mt===1?.32:.04);if(we.position.lerpVectors(me,te,ve),we.position.y=Fe,Ce.set(te.z-me.z,0,-(te.x-me.x)),Ce.lengthSq()>0&&(Ce.normalize(),V.setFromAxisAngle(Ce,Math.sin(Math.PI*Le)*(tn?.16:.05)*(1-2*Le)),we.quaternion.copy(V).multiply(we.userData.baseQ)),Mt===0){let Be=we.material.uniforms;Be.uEmph.value=O.mate?Le:O.check?Math.max(Math.sin(Math.PI*Le),.6*Le):Math.sin(Math.PI*Le);let ke=we.userData.hero?1:O.captured||O.check?.45:0;ke>0&&($.uFrom.value.copy(me),$.uTo.value.copy(te),$.uArc.value=tn?.62:.05,$.uProgress.value=Xi(ve),$.uStrength.value=ke*Math.pow(Math.sin(Math.PI*Math.min(1,Le*1.15)),.7)*(n?0:1),$.uColor.value.set(we.userData.palette.mid))}}),O.captured){let Kt=rt[O.captured];Kt.material.uniforms.uDissolve.value=n?0:qo((It-.42)/.58),n&&K>.5&&(Kt.visible=!1,At[O.captured].visible=!1)}let Xt=O.movers[0];F(0,Xt.from,.85*(1-It)*qo(K/.12)),F(1,Xt.to,.85*It),F(2,xt?xt.movers[0].to:null,xt?.85*(1-qo(K/.5)):0);let Qt=rt[Xt.id].position;xt?Te.copy(rt[xt.movers[0].id].visible?rt[xt.movers[0].id].position:Qt).lerp(Qt,It):Te.copy(Qt)}L>.01&&Z<l-1?(F(3,c.movers[0].to,.7*L),nt.material.uniforms.uEmph.value=Math.max(nt.material.uniforms.uEmph.value,.45*L)):F(3,null,0);for(let Xt in rt){let Qt=rt[Xt],Kt=At[Xt];if(!Qt.visible){Kt.visible=!1;continue}Kt.visible=!0,Kt.position.x=Qt.position.x,Kt.position.z=Qt.position.z;let Mt=Xi(Qt.position.y/.6);Kt.material.uniforms.uStrength.value=.12*(1-.7*Mt)*(1-Qt.material.uniforms.uDissolve.value)*Qt.material.uniforms.uOpacity.value}return Te.y=.6,Z}let Vt={},dt={x:0,y:0,sx:0,sy:0},re=new Q,Lt=new Q,zt=new Q,R=new Q(0,1,0),b=1,X=1;function pt(z){if(re.set(z.tx,z.ty,z.tz).lerp(Te,Xi(z.follow)*.6),Lt.set(z.cx,z.cy,z.cz),!n){let xt=Lt.distanceTo(re);zt.subVectors(re,Lt).cross(R).normalize(),Lt.addScaledVector(zt,dt.sx*.04*xt).addScaledVector(R,-dt.sy*.025*xt)}m.position.copy(Lt),m.lookAt(re),m.fov=z.fov,m.aspect=b/X;let L=b/X,Z=Math.abs(z.sx)>.1?z.sx+Math.sign(z.sx)*.08*Xi((1.65-L)/.45)*(1-Gt):z.sx;m.setViewOffset(b,X,-Z*b,-z.sy*X,b,X),m.updateProjectionMatrix();let K=Lt.distanceTo(re),ht=Xi(z.focus);v.uFocusDist.value=K,v.uDof.value=z.dof,v.uFogNear.value=K+4-2.4*ht,v.uFogFar.value=K+30-16*ht;let O=Xi(z.dim);T.uOpacity.value=(.6+.4*O)*(1-.12*ht),M.uOpacity.value=(.6+.4*O)*(1-.12*ht),x.uOpacity.value=.6+.4*O,M.uFogNear.value=K+6,M.uFogFar.value=K+85;for(let xt of C)xt.material.uniforms.uOpacity.value=.5+.5*O;for(let xt in rt){let Rt=rt[xt],It=xt===(t.focusPiece||t.heroPiece)?1:1-.45*ht;Rt.material.uniforms.uOpacity.value=(.68+.32*O)*It}}let ct=performance.now(),gt=null;t.debug&&(gt=document.createElement("div"),Object.assign(gt.style,{position:"fixed",right:"16px",bottom:"14px",font:"11px/1 ui-monospace,monospace",color:"#777",zIndex:9999,pointerEvents:"none"}),document.body.appendChild(gt));function bt(z){if(!t.adaptiveResolution||(vt&&Et.push(z-vt),vt=z,Et.length<45))return;Et.sort((K,ht)=>K-ht);let L=Et[22];Et=[];let Z=f;L>22&&f>.75?Z=Math.max(.75,f-.25):L<13&&f<h&&(Z=Math.min(h,f+.25)),Z!==f&&(f=Z,u.setPixelRatio(f),u.setSize(b,X,!1),v.uPixelRatio.value=f,v.uRes.value.set(b*f,X*f))}let J=null;function ot(z){wt=requestAnimationFrame(ot),J!==null&&(z=J);let L=dt.x-dt.sx,Z=dt.y-dt.sy;if(Math.abs(L)+Math.abs(Z)>4e-4&&(dt.sx+=L*.05,dt.sy+=Z*.05,ft=!0),_.update()&&(ft=!0),be!==null){be<0&&(be=z);let Rt=Xi((z-be-250)/2600);v.uForm.value=ee.p>.03?1:Rt,v.uForm.value>=1&&(v.uForm.value=1,be=null),ft=!0}let K=v.uIdle.value>0;if(!ft&&!K){vt=0;return}ft=!1,v.uTime.value=(z-ct)/1e3;let ht=ee.p;n?tx(fe,ht,Vt):j_(fe,ht,Vt);let O=hp(Ct,ht),xt=Ct[Ct.length-1];if(T.uRipple.value=n?0:Xi((ht-xt.p)/Math.max(.001,1-xt.p-.01)),ue(O,Vt.antic),lt.update(O,T.uRipple.value,a,t.mode==="still"?[]:t.insights,n),pt(Vt),u.render(g,m),gt&&ht!==Dt){let Rt=Math.round(O);gt.textContent=`${i} \xB7 p ${ht.toFixed(3)} \xB7 ply ${O.toFixed(2)} \xB7 ${Rt?a.plies[Rt-1].san:"start"}`}Dt=ht,bt(z)}function _t(){b=window.innerWidth,X=window.innerHeight,u.setSize(b,X,!1),v.uRes.value.set(b*f,X*f),ft=!0}function N(z){n||!t.parallax||z.pointerType==="touch"||(dt.x=z.clientX/b*2-1,dt.y=z.clientY/X*2-1)}function st(z){n=z.matches,v.uIdle.value=n||!t.idle?0:1,n&&(dt.x=dt.y=dt.sx=dt.sy=0,v.uForm.value=1,be=null),ft=!0}function it(){document.hidden||(vt=0,ft=!0)}p.addEventListener("webglcontextlost",z=>{z.preventDefault(),cancelAnimationFrame(wt),p.dispatchEvent(new CustomEvent("blitzchess:contextlost",{bubbles:!0}))});let yt=0,mt=0,St=new ResizeObserver(()=>{clearTimeout(yt),yt=setTimeout(()=>{let z=document.documentElement.scrollHeight;z!==mt&&(mt=z,ie.refresh())},180)});return _t(),ce(),be!==null&&(v.uForm.value=0),window.addEventListener("resize",_t,{passive:!0}),window.addEventListener("pointermove",N,{passive:!0}),document.addEventListener("visibilitychange",it),e.addEventListener?.("change",st),mt=document.documentElement.scrollHeight,St.observe(document.body),wt=requestAnimationFrame(ot),requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.opacity="1"})),{canvas:p,game:a,quality:i,timeline:tt,get progress(){return ee.p},get ply(){let z=hp(Ct,ee.p);return n?Math.round(z):z},boardSnapshot(){let z={};for(let L in rt){let Z=rt[L];if(!Z.visible||Z.material.uniforms.uDissolve.value>=1)continue;let K="abcdefgh"[Math.round(Z.position.x+3.5)],ht=Math.round(3.5-Z.position.z)+1;z[K+ht]=L}return z},get _insightPoints(){return lt.points},get _camKeys(){return fe},get _camera(){return m},_qaTime(z){J=z,ft=!0},progressAtPly(z){return fp(Ct,z)},projectSquare(z,L=.5){let[Z,K]=Li(z),ht=new Q(Z,L,K).project(m);return{x:(ht.x*.5+.5)*b,y:(-ht.y*.5+.5)*X,behind:ht.z>1}},snapshotAt(z){ue(z,0);let L=this.boardSnapshot();return ft=!0,L},refresh(){ie.refresh()},destroy(){cancelAnimationFrame(wt),St.disconnect(),window.removeEventListener("resize",_t),window.removeEventListener("pointermove",N),document.removeEventListener("visibilitychange",it),e.removeEventListener?.("change",st),jt.kill(),tt.kill(),g.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()}),_.texture.dispose(),u.dispose(),p.remove(),gt?.remove()}}}var Xi,qo,ex,pp,Mw,ix=Hn(()=>{Pa();_g();c_();dh();lp();A_();$_();dp();up();Uu.registerPlugin(ie);Xi=r=>Math.min(1,Math.max(0,r)),qo=r=>(r=Xi(r),r*r*(3-2*r)),ex=r=>{let n=1-r;return 3*n*n*r*-.05+3*n*r*r*1.07+r*r*r},pp={sections:{hero:"#hero",services:"#services",workflow:"#workflow",portfolio:"#portfolio",contact:"#contact",footer:"footer"},sync:null,colors:{background:"#f4f2ee",blitz:{dark:"#A83C13",mid:"#E65D24",light:"#F58A52"},queen:{dark:"#8E2F0A",mid:"#EC5A1B",light:"#FF9A5E"},opponent:{dark:"#16181C",mid:"#30343A",light:"#6C727A"},field:"#2b2a28",accent:"#E65D24"},camera:_h,insights:q_,heroPiece:"wQ-d1",focusPiece:null,clearText:"h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]",textClearAmount:.7,scrub:.35,intro:!0,mode:"game",stillPly:null,quality:"auto",zIndex:-1,maxPixelRatio:2,parallax:!0,idle:!0,adaptiveResolution:!0,debug:!1,container:null};Mw={high:{density:1,dpr:2,field:1},medium:{density:.66,dpr:1.5,field:.75},low:{density:.42,dpr:1.75,field:.5}}});function Tw(){try{let r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}var ww=()=>new Promise(r=>{let t=()=>window.requestIdleCallback?requestIdleCallback(r,{timeout:1200}):setTimeout(r,150);document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})});function mp({fallbackImage:r,colors:t={},zIndex:e=-1}={}){if(!r||document.querySelector(".blitz-chess-fallback"))return null;let n=document.createElement("div");return n.className="blitz-chess-fallback",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"fixed",inset:"0",zIndex:String(e),pointerEvents:"none",background:`${t.background||"#f4f2ee"} url("${r}") no-repeat right center / cover`}),document.body.prepend(n),n}async function rx(r={}){if(typeof window>"u")return null;let t=navigator.connection?.saveData&&!r.ignoreSaveData;if(r.forceFallback||!Tw()||t)return mp(r),null;await ww();try{let{createBlitzChess:e}=await Promise.resolve().then(()=>(ix(),nx)),n=e(r);return n.canvas.addEventListener("blitzchess:contextlost",()=>{n.canvas.style.opacity="0",mp(r)}),n}catch(e){return console.warn("[blitz-chess] falling back to static image",e),mp(r),null}}dp();dh();var fs=window.BLITZ_PAGE||{variant:"home",assets:"assets/"},Yo=new URLSearchParams(location.search),Ew=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ox=[{section:"hero",at:0,shot:{cam:[.7,1.35,.6],target:[2.85,.72,-3.45],fov:27,sx:.25,focus:.3,dof:.12},mobile:{cam:[-.4,2,2.9],target:[2.85,.8,-3.45],fov:32,sx:0,sy:.38}},{section:"hero",at:1,shot:{cam:[-.8,3.6,2.6],target:[2,.4,-2.8],fov:31,sx:.2,dof:.1}},{section:"footer",at:"end",shot:{cam:[-4.2,8.6,6.8],target:[.6,0,-1.2],fov:35,sx:0,dim:.6,dof:.06}}],Aw=_h.map((r,t,e)=>{let n={...r.shot};return r.section==="workflow"&&r.at<.5&&(n.cam=n.cam.map((i,s)=>n.target[s]+(i-n.target[s])*1.16)),r.ply===22.6&&(n.sx=.2),r.section==="contact"&&(n.sx=.28),r.ply===36.5&&(n.sx=.27),t===e.length-1&&(n.sy=.2),{...r,shot:n}});function Cw({square:r,height:t,dir:e=[.3,.2,.93]}){let[n,i]=Li(r),s=[n,t*.5,i],o=t*2.75+.95,a=Math.hypot(...e),l=s.map((u,d)=>u+e[d]/a*o),c=s.map((u,d)=>u+e[d]/a*o*1.9+(d===1?1.6:0));return[{section:"hero",at:0,shot:{cam:l,target:s,fov:27,sx:.25,focus:.9,dof:.1},mobile:{cam:l.map((u,d)=>u+e[d]/a*1.2),target:s,fov:32,sx:0,sy:.36}},{section:"hero",at:1,shot:{cam:c,target:[s[0],.3,s[2]],fov:31,sx:.2,focus:.2,dof:.1}},ox[2]]}var Rw=[{section:"hero",at:0,shot:{cam:[4.4,4.6,3.6],target:[2.4,.4,-2.9],fov:32,sx:0,dim:.55,dof:.06}},{section:"footer",at:"end",shot:{cam:[-4.2,9.2,7.2],target:[.6,0,-1.2],fov:35,sx:0,dim:.5,dof:.05}}],gp=fs.variant==="home";rx({mode:gp?"game":"still",camera:gp?Aw:fs.focus?Cw(fs.focus):fs.variant==="legal"?Rw:ox,stillPly:fs.focus?0:null,focusPiece:fs.focus?fs.focus.id:null,sections:gp?void 0:{hero:"[data-chess-hero]",footer:"footer"},fallbackImage:fs.assets+"fallback.webp",debug:Yo.has("debug"),adaptiveResolution:!Yo.has("noadapt"),...Yo.has("scrub")?{scrub:Yo.get("scrub")==="0"?!0:+Yo.get("scrub")}:{},forceFallback:Yo.has("nowebgl"),ignoreSaveData:!0}).then(r=>{window.__blitzChess=r,document.documentElement.dataset.chess=r?"live":"fallback"});var sx=document.querySelector("[data-rotator]");if(sx&&!Ew){let r=sx.querySelectorAll(".w"),t=0;setInterval(()=>{r[t].classList.remove("on"),t=(t+1)%r.length,r[t].classList.add("on")},2600)}var _p=document.querySelector("[data-cal-inline]");if(_p){let r=_p.querySelector(".cal-inline"),t=()=>_p.classList.add("cal-ready");new MutationObserver(()=>{let e=r.querySelector("iframe");e&&e.addEventListener("load",t,{once:!0})}).observe(r,{childList:!0,subtree:!0});try{(function(n,i,s){let o=(l,c)=>l.q.push(c),a=n.document;n.Cal=n.Cal||function(){let l=n.Cal,c=arguments;if(l.loaded||(l.ns={},l.q=l.q||[],a.head.appendChild(a.createElement("script")).src=i,l.loaded=!0),c[0]===s){let u=function(){o(u,arguments)},d=c[1];u.q=u.q||[],typeof d=="string"?(l.ns[d]=l.ns[d]||u,o(l.ns[d],c),o(l,["initNamespace",d])):o(l,c);return}o(l,c)}})(window,"https://app.cal.com/embed/embed.js","init");let e=window.Cal;e("init","30min",{origin:"https://app.cal.com"}),e.config=e.config||{},e.config.forwardQueryParams=!0,e.ns["30min"]("inline",{elementOrSelector:"#my-cal-inline-30min",config:{layout:"month_view",useSlotsViewOnSmallScreen:"true",theme:"light"},calLink:"blitz-creative/30min"}),e.ns["30min"]("ui",{hideEventTypeDetails:!1,layout:"month_view",theme:"light",styles:{branding:{brandColor:"#161616"}},cssVarsPerTheme:{light:{"cal-brand":"#161616","cal-brand-emphasis":"#E65D24","cal-brand-text":"#ffffff","cal-bg":"#faf9f6","cal-bg-emphasis":"#efece6","cal-bg-subtle":"#f4f2ee","cal-bg-muted":"#f4f2ee","cal-border":"rgba(22,22,22,0.12)","cal-border-subtle":"rgba(22,22,22,0.08)","cal-text":"#161616","cal-text-emphasis":"#161616","cal-text-subtle":"#66625c","cal-text-muted":"#8a857d"}}})}catch{}}var ml=document.querySelector("[data-nav]");if(ml){let a=function(l){o&&(o.hidden=!l,s.setAttribute("aria-expanded",String(l)),document.body.classList.toggle("menu-open",l),ml.classList.toggle("scrolled",l||window.scrollY>24))},r=()=>ml.classList.toggle("scrolled",window.scrollY>24);r(),window.addEventListener("scroll",r,{passive:!0});let t=ml.querySelector("[data-dd]"),e=t&&t.querySelector(".dd-btn"),n=0,i=l=>{t&&(t.toggleAttribute("data-open",l),e.setAttribute("aria-expanded",String(l)))};t&&(window.matchMedia("(hover: hover)").matches&&(t.addEventListener("mouseenter",()=>{clearTimeout(n),i(!0)}),t.addEventListener("mouseleave",()=>{n=setTimeout(()=>i(!1),160)})),e.addEventListener("click",()=>i(!t.hasAttribute("data-open"))),t.addEventListener("focusout",c=>{t.contains(c.relatedTarget)||i(!1)}),document.addEventListener("keydown",c=>{c.key==="Escape"&&(i(!1),a(!1))}),document.addEventListener("click",c=>{t.contains(c.target)||i(!1)}));let s=ml.querySelector("[data-menu-btn]"),o=document.getElementById("mobile-menu");s&&(s.addEventListener("click",()=>a(o.hidden)),o.querySelectorAll("a").forEach(l=>l.addEventListener("click",()=>a(!1))),window.addEventListener("resize",()=>{window.innerWidth>860&&a(!1)}))}})();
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
