(()=>{var Tx=Object.defineProperty;var Wn=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var Ex=(s,t)=>{for(var e in t)Tx(s,e,{get:t[e],enumerable:!0})};function Cx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hm(){let s=pa("canvas");return s.style.display="block",s}function Ff(...s){let t="THREE."+s.shift();_o?_o("log",t,...s):console.log(t,...s)}function Wm(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=Wm(s);let t="THREE."+s.shift();if(_o)_o("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=Wm(s);let t="THREE."+s.shift();if(_o)_o("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ca(...s){let t=s.join(" ");t in Up||(Up[t]=!0,ie(...s))}function Xm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fa(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function Px(s,t){return(s%t+t)%t}function Dh(s,t,e){return(1-e)*s+e*t}function Ym(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Of(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ix(s,t){if(t.constructor===Float32Array)return s;let e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lx(s,t){if(t.constructor===Float32Array)return s;let e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function Dx(){let s={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(i.r=mo(i.r),i.g=mo(i.g),i.b=mo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ws?fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ha]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:kp,fromXYZ:zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:kp,fromXYZ:zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),s}function _s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}function kh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Yh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Mr.fromArray(s,r);let a=i.x*Math.abs(Mr.x)+i.y*Math.abs(Mr.y)+i.z*Math.abs(Mr.z),l=t.dot(Mr),c=e.dot(Mr),u=n.dot(Mr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Kx(s,t,e,n,i,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Qs,a),l===null)return null;zl.copy(a),zl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(zl);return c<e.near||c>e.far?null:{distance:c,point:zl.clone(),object:s}}function Vl(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ol),s.getVertexPosition(l,Ul),s.getVertexPosition(c,Bl);let u=Kx(s,t,e,n,Ol,Ul,Bl,Jp);if(u){let d=new Q;Ws.getBarycoord(Jp,Ol,Ul,Bl,d),i&&(u.uv=Ws.getInterpolatedAttribute(i,a,l,c,d,new be)),r&&(u.uv1=Ws.getInterpolatedAttribute(r,a,l,c,d,new be)),o&&(u.normal=Ws.getInterpolatedAttribute(o,a,l,c,d,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Q,materialIndex:0};Ws.getNormal(Ol,Ul,Bl,h.normal),u.face=h,u.barycoord=d}return u}function Wl(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(gc.fromBufferAttribute(a,i),_c.fromBufferAttribute(a,r),e.distanceSqToSegment(gc,_c,jh,tm)>n)return;jh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(jh);if(!(c<t.near||c>t.far))return{distance:c,point:tm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function sm(s,t,e,n,i,r,o){let a=rf.distanceSqToPoint(s);if(a<e){let l=new Q;rf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Ir(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(rm(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(rm(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Dn(s){let t={};for(let e=0;e<s.length;e++){let n=Ir(s[e]);for(let i in n)t[i]=n[i]}return t}function rm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Uf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function ho(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Yl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Zm(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function tv(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function ev(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Zm(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=tv(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function om(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function am(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}function zf(s,t,e,n){let i=uv(n);switch(e){case Af:return s*t;case Rf:return s*t/i.components*i.byteLength;case Vc:return s*t/i.components*i.byteLength;case js:return s*t*2/i.components*i.byteLength;case Gc:return s*t*2/i.components*i.byteLength;case Cf:return s*t*3/i.components*i.byteLength;case Yi:return s*t*4/i.components*i.byteLength;case Hc:return s*t*4/i.components*i.byteLength;case Ra:case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:case Yc:return Math.max(s,16)*Math.max(t,8)/4;case Wc:case qc:return Math.max(s,8)*Math.max(t,8)/2;case $c:case Kc:case Jc:case Qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Da:case jc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case eu:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case iu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case su:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ru:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ou:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case au:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case lu:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case uu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case du:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case pu:case mu:case gu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _u:case xu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Na:case vu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uv(s){switch(s){case xi:case bf:return{byteLength:1,components:1};case Eo:case wf:case qi:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case Wi:case Bc:case Xi:return{byteLength:4,components:1};case Tf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var um,lf,hm,Aa,fm,bo,Qs,Yn,es,Ar,wo,cf,uf,hf,dm,Cr,pm,mm,gm,_m,xm,vm,ym,Sm,ff,df,Mm,bm,wm,Tm,Em,Am,Cm,Rm,Pm,Ql,jl,tc,go,ec,nc,ic,sc,pf,Im,Lm,ns,mf,gf,_f,xf,vf,yf,Sf,Mf,Rr,To,Fc,Oc,rc,ji,oc,xn,Dm,Ca,vn,Uc,Ms,xi,bf,wf,Eo,Bc,Wi,Xi,qi,kc,zc,Pr,Tf,Ef,Af,Cf,Yi,xs,bs,Rf,Vc,js,Gc,Hc,Ra,Pa,Ia,La,Wc,Xc,qc,Yc,$c,Kc,Zc,Jc,Qc,Da,jc,tu,eu,nu,iu,su,ru,ou,au,lu,cu,uu,hu,fu,du,pu,mu,gu,_u,xu,Na,vu,ua,ac,Zl,tf,ef,nf,sf,Nm,Pf,Fm,ws,pi,ha,fa,Re,Jl,Om,Um,Bm,km,If,zm,Vm,Lf,Df,Gm,Nf,Ri,da,Up,_o,qm,ts,Pn,Lh,lc,be,mi,Q,Nh,Bp,ae,Fh,kp,zp,Se,eo,cc,Nx,xo,Fx,Uh,qn,qe,uc,gi,ma,hc,Ge,no,zi,Ox,Ux,ks,El,fi,Vp,Gp,Xs,ga,Bx,Hp,io,fs,Al,sa,kx,zx,Wp,Xp,qp,Yp,Vx,so,Bh,Ln,Tr,Gx,vo,$m,zs,Cl,se,In,_a,Vi,ds,zh,ps,ro,oo,$p,Vh,Gh,Hh,Wh,Xh,qh,Ws,qs,ms,Gi,Rl,ao,lo,co,Vs,Gs,Sr,ra,Pl,Il,Mr,sn,Ll,Hx,Ee,xa,va,Xe,Wx,oa,$h,Ys,Xx,Ci,Kh,uo,di,aa,_n,rn,Zh,qx,Yx,Hi,$x,vs,gs,Jh,Dl,Nl,yo,fc,Kp,br,Fl,Zp,Ol,Ul,Bl,Qh,kl,Jp,zl,ii,dc,wr,Zx,Gl,Er,Qp,pc,mc,gc,_c,jp,la,Hl,jh,tm,xc,em,nm,ya,vc,im,rf,Xl,ql,ys,Sa,Ma,Ss,ba,wa,So,$s,Km,Qx,jx,on,yc,Sc,Mc,Ks,bc,wc,Tc,Ec,_i,Zs,Ac,Cc,Rc,Ta,Js,Pc,Ic,Jm,Lc,$l,Kl,Qi,Ea,Hs,lm,cm,Xn,Dc,fo,po,Mo,Nc,Bf,nv,kf,iv,sv,rv,ov,av,lv,cv,of,ke,ZT,af,Vf=Wn(()=>{um=0,lf=1,hm=2,Aa=1,fm=2,bo=3,Qs=0,Yn=1,es=2,Ar=0,wo=1,cf=2,uf=3,hf=4,dm=5,Cr=100,pm=101,mm=102,gm=103,_m=104,xm=200,vm=201,ym=202,Sm=203,ff=204,df=205,Mm=206,bm=207,wm=208,Tm=209,Em=210,Am=211,Cm=212,Rm=213,Pm=214,Ql=0,jl=1,tc=2,go=3,ec=4,nc=5,ic=6,sc=7,pf=0,Im=1,Lm=2,ns=0,mf=1,gf=2,_f=3,xf=4,vf=5,yf=6,Sf=7,Mf=300,Rr=301,To=302,Fc=303,Oc=304,rc=1e3,ji=1001,oc=1002,xn=1003,Dm=1004,Ca=1005,vn=1006,Uc=1007,Ms=1008,xi=1009,bf=1010,wf=1011,Eo=1012,Bc=1013,Wi=1014,Xi=1015,qi=1016,kc=1017,zc=1018,Pr=1020,Tf=35902,Ef=35899,Af=1021,Cf=1022,Yi=1023,xs=1026,bs=1027,Rf=1028,Vc=1029,js=1030,Gc=1031,Hc=1033,Ra=33776,Pa=33777,Ia=33778,La=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,$c=36196,Kc=37492,Zc=37496,Jc=37488,Qc=37489,Da=37490,jc=37491,tu=37808,eu=37809,nu=37810,iu=37811,su=37812,ru=37813,ou=37814,au=37815,lu=37816,cu=37817,uu=37818,hu=37819,fu=37820,du=37821,pu=36492,mu=36494,gu=36495,_u=36283,xu=36284,Na=36285,vu=36286,ua=2300,ac=2301,Zl=2302,tf=2303,ef=2400,nf=2401,sf=2402,Nm=3200,Pf=0,Fm=1,ws="",pi="srgb",ha="srgb-linear",fa="linear",Re="srgb",Jl=7680,Om=519,Um=512,Bm=513,km=514,If=515,zm=516,Vm=517,Lf=518,Df=519,Gm=35044,Nf="300 es",Ri=2e3,da=2001;Up={},_o=null;qm={[Ql]:Ql,[tc]:ic,[ec]:ec,[go]:nc,[jl]:jl,[ic]:tc,[sc]:sc,[nc]:go},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=Math.PI/180,lc=180/Math.PI;be=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(d!==g||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*g;p<0&&(h=-h,f=-f,m=-m,g=-g,p=-p);let _=1-a;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);_=Math.sin(_*v)/w,a=Math.sin(a*v)/w,l=l*_+h*a,c=c*_+f*a,u=u*_+m*a,d=d*_+g*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+m*a,d=d*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-a*f,t[e+2]=c*m+u*f+a*h-l*d,t[e+3]=u*m-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new Q,Bp=new mi,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],g=i[0],p=i[3],_=i[6],v=i[1],w=i[4],y=i[7],M=i[2],E=i[5],x=i[8];return r[0]=o*g+a*v+l*M,r[3]=o*p+a*w+l*E,r[6]=o*_+a*y+l*x,r[1]=c*g+u*v+d*M,r[4]=c*p+u*w+d*E,r[7]=c*_+u*y+d*x,r[2]=h*g+f*v+m*M,r[5]=h*p+f*w+m*E,r[8]=h*_+f*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=d*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=h*g,t[4]=(u*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fh.makeScale(t,e)),this}rotate(t){return ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fh.makeRotation(-t)),this}translate(t,e){return ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new ae,kp=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=Dx();cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{eo===void 0&&(eo=pa("canvas")),eo.width=t.width,eo.height=t.height;let i=eo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nx=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Oh(i[o].image)):r.push(Oh(i[o]))}else r=Oh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};Fx=0,Uh=new Q,qn=class s extends ts{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ji,i=ji,r=vn,o=Ms,a=Yi,l=xi,c=s.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Fa(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Mf;qn.DEFAULT_ANISOTROPY=1;qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,M=(_+1)/2,E=(u+h)/4,x=(d+g)/4,b=(m+p)/4;return w>y&&w>M?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=x/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=b/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=x/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},hc=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ge=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,u,d,h,f,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,d,h,f,m,g,p)}set(t,e,n,i,r,o,a,l,c,u,d,h,f,m,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/no.setFromMatrixColumn(t,0).length(),r=1/no.setFromMatrixColumn(t,1).length(),o=1/no.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,m=a*u,g=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,g=c*d;e[0]=h+g*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,g=c*d;e[0]=h-g*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,m=a*u,g=a*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+g,e[1]=l*d,e[5]=g*c+h,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,m=a*l,g=a*c;e[0]=l*u,e[4]=g-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-g*d}else if(t.order==="XZY"){let h=o*l,f=o*c,m=a*l,g=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+g,e[5]=o*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*u,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ox,t,Ux)}lookAt(t,e,n){let i=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ks.crossVectors(n,fi),ks.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ks.crossVectors(n,fi)),ks.normalize(),El.crossVectors(fi,ks),i[0]=ks.x,i[4]=El.x,i[8]=fi.x,i[1]=ks.y,i[5]=El.y,i[9]=fi.y,i[2]=ks.z,i[6]=El.z,i[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],g=n[6],p=n[10],_=n[14],v=n[3],w=n[7],y=n[11],M=n[15],E=i[0],x=i[4],b=i[8],I=i[12],R=i[1],U=i[5],z=i[9],K=i[13],D=i[2],Z=i[6],Y=i[10],H=i[14],ot=i[3],j=i[7],L=i[11],rt=i[15];return r[0]=o*E+a*R+l*D+c*ot,r[4]=o*x+a*U+l*Z+c*j,r[8]=o*b+a*z+l*Y+c*L,r[12]=o*I+a*K+l*H+c*rt,r[1]=u*E+d*R+h*D+f*ot,r[5]=u*x+d*U+h*Z+f*j,r[9]=u*b+d*z+h*Y+f*L,r[13]=u*I+d*K+h*H+f*rt,r[2]=m*E+g*R+p*D+_*ot,r[6]=m*x+g*U+p*Z+_*j,r[10]=m*b+g*z+p*Y+_*L,r[14]=m*I+g*K+p*H+_*rt,r[3]=v*E+w*R+y*D+M*ot,r[7]=v*x+w*U+y*Z+M*j,r[11]=v*b+w*z+y*Y+M*L,r[15]=v*I+w*K+y*H+M*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],g=t[7],p=t[11],_=t[15],v=l*f-c*h,w=a*f-c*d,y=a*h-l*d,M=o*f-c*u,E=o*h-l*u,x=o*d-a*u;return e*(g*v-p*w+_*y)-n*(m*v-p*M+_*E)+i*(m*w-g*M+_*x)-r*(m*y-g*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],g=t[13],p=t[14],_=t[15],v=e*a-n*o,w=e*l-i*o,y=e*c-r*o,M=n*l-i*a,E=n*c-r*a,x=i*c-r*l,b=u*g-d*m,I=u*p-h*m,R=u*_-f*m,U=d*p-h*g,z=d*_-f*g,K=h*_-f*p,D=v*K-w*z+y*U+M*R-E*I+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/D;return t[0]=(a*K-l*z+c*U)*Z,t[1]=(i*z-n*K-r*U)*Z,t[2]=(g*x-p*E+_*M)*Z,t[3]=(h*E-d*x-f*M)*Z,t[4]=(l*R-o*K-c*I)*Z,t[5]=(e*K-i*R+r*I)*Z,t[6]=(p*y-m*x-_*w)*Z,t[7]=(u*x-h*y+f*w)*Z,t[8]=(o*z-a*R+c*b)*Z,t[9]=(n*R-e*z-r*b)*Z,t[10]=(m*E-g*y+_*v)*Z,t[11]=(d*y-u*E-f*v)*Z,t[12]=(a*I-o*U-l*b)*Z,t[13]=(e*U-n*I+i*b)*Z,t[14]=(g*w-m*M-p*v)*Z,t[15]=(u*M-d*w+h*v)*Z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,g=o*u,p=o*d,_=a*d,v=l*c,w=l*u,y=l*d,M=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*M,i[1]=(f+y)*M,i[2]=(m-w)*M,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(h+_))*E,i[6]=(p+v)*E,i[7]=0,i[8]=(m+w)*x,i[9]=(p-v)*x,i[10]=(1-(h+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=no.set(i[0],i[1],i[2]).length(),a=no.set(i[4],i[5],i[6]).length(),l=no.set(i[8],i[9],i[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,u=1/a,d=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,e.setFromRotationMatrix(zi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Ri,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===Ri)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ri,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===Ri)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===da)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},no=new Q,zi=new Ge,Ox=new Q(0,0,0),Ux=new Q(1,1,1),ks=new Q,El=new Q,fi=new Q,Vp=new Ge,Gp=new mi,Xs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,Hp=new Q,io=new mi,fs=new Ge,Al=new Q,sa=new Q,kx=new Q,zx=new mi,Wp=new Q(1,0,0),Xp=new Q(0,1,0),qp=new Q(0,0,1),Yp={type:"added"},Vx={type:"removed"},so={type:"childadded",child:null},Bh={type:"childremoved",child:null},Ln=class s extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Q,e=new Xs,n=new mi,i=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ae}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(Wp,t)}rotateY(t){return this.rotateOnAxis(Xp,t)}rotateZ(t){return this.rotateOnAxis(qp,t)}translateOnAxis(t,e){return Hp.copy(t).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wp,t)}translateY(t){return this.translateOnAxis(Xp,t)}translateZ(t){return this.translateOnAxis(qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Al.copy(t):Al.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(sa,Al,this.up):fs.lookAt(Al,sa,this.up),this.quaternion.setFromRotationMatrix(fs),i&&(fs.extractRotation(i.matrixWorld),io.setFromRotationMatrix(fs),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yp),so.child=t,this.dispatchEvent(so),so.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vx),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yp),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new Q(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Tr=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gx={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=Px(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kh(o,r,t+1/3),this.g=kh(o,r,t),this.b=kh(o,r,t-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(t,e=pi){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let n=$m[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return Se.workingToColorSpace(In.copy(this),t),Math.round(Me(In.r*255,0,255))*65536+Math.round(Me(In.g*255,0,255))*256+Math.round(Me(In.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,r=In.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=pi){Se.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Cl);let n=Dh(zs.h,Cl.h,e),i=Dh(zs.s,Cl.s,e),r=Dh(zs.l,Cl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new se;se.NAMES=$m;_a=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new Q,ds=new Q,zh=new Q,ps=new Q,ro=new Q,oo=new Q,$p=new Q,Vh=new Q,Gh=new Q,Hh=new Q,Wh=new qe,Xh=new qe,qh=new qe,Ws=class s{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vi.subVectors(t,e),i.cross(Vi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Vi.subVectors(i,e),ds.subVectors(n,e),zh.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(ds),l=Vi.dot(zh),c=ds.dot(ds),u=ds.dot(zh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(t,e),Xh.fromBufferAttribute(t,n),qh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(t,e,n,i){return Vi.subVectors(n,e),ds.subVectors(t,e),Vi.cross(ds).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Vi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ro.subVectors(i,n),oo.subVectors(r,n),Vh.subVectors(t,n);let l=ro.dot(Vh),c=oo.dot(Vh);if(l<=0&&c<=0)return e.copy(n);Gh.subVectors(t,i);let u=ro.dot(Gh),d=oo.dot(Gh);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(ro,o);Hh.subVectors(t,r);let f=ro.dot(Hh),m=oo.dot(Hh);if(m>=0&&f<=m)return e.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(oo,a);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return $p.subVectors(r,i),a=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector($p,a);let _=1/(p+g+h);return o=g*_,a=h*_,e.copy(n).addScaledVector(ro,o).addScaledVector(oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qs=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Pl.subVectors(this.max,ra),ao.subVectors(t.a,ra),lo.subVectors(t.b,ra),co.subVectors(t.c,ra),Vs.subVectors(lo,ao),Gs.subVectors(co,lo),Sr.subVectors(ao,co);let e=[0,-Vs.z,Vs.y,0,-Gs.z,Gs.y,0,-Sr.z,Sr.y,Vs.z,0,-Vs.x,Gs.z,0,-Gs.x,Sr.z,0,-Sr.x,-Vs.y,Vs.x,0,-Gs.y,Gs.x,0,-Sr.y,Sr.x,0];return!Yh(e,ao,lo,co,Pl)||(e=[1,0,0,0,1,0,0,0,1],!Yh(e,ao,lo,co,Pl))?!1:(Il.crossVectors(Vs,Gs),e=[Il.x,Il.y,Il.z],Yh(e,ao,lo,co,Pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Gi=new Q,Rl=new qs,ao=new Q,lo=new Q,co=new Q,Vs=new Q,Gs=new Q,Sr=new Q,ra=new Q,Pl=new Q,Il=new Q,Mr=new Q;sn=new Q,Ll=new be,Hx=0,Ee=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gm,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=t!==void 0?Of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ix(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lx(t,this.array)}},xa=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}},va=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Xe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wx=new qs,oa=new Q,$h=new Q,Ys=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(oa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add($h)),this.expandByPoint(oa.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xx=0,Ci=new Ge,Kh=new Ln,uo=new Q,di=new qs,aa=new qs,_n=new Q,rn=class s extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cx(t)?va:xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(di.min,aa.min),di.expandByPoint(_n),_n.addVectors(di.max,aa.max),di.expandByPoint(_n)):(di.expandByPoint(aa.min),di.expandByPoint(aa.max))}di.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(t,c),_n.add(uo)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new Q,l[I]=new Q;let u=new Q,d=new Q,h=new Q,f=new be,m=new be,g=new be,p=new Q,_=new Q;function v(I,R,U){c[I]=c[R]=c[U]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,U),d.sub(u),h.sub(u),m.sub(f),g.sub(f);let z=1/(m.x*g.y-g.x*m.y);isFinite(z)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(z),_.copy(h).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(z),a[I].add(p),a[R].add(p),a[U].add(p),l[I].add(_),l[R].add(_),l[U].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let U=w[I],z=U.start,K=U.count;for(let D=z,Z=z+K;D<Z;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new Q,M=new Q,E=new Q,x=new Q;function b(I){E.fromBufferAttribute(i,I),x.copy(E);let R=a[I];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),M.crossVectors(x,R);let z=M.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)h[m++]=c[f++]}return new Ee(h,u,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Q,qx=new Q,Yx=new ae,Hi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Zh.subVectors(n,e).cross(qx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yx.getNormalMatrix(t),i=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$x=0,vs=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=wo,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ff,this.blendDst=df,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gs=new Q,Jh=new Q,Dl=new Q,Nl=new Q,yo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jh.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),Nl.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Jh).addScaledVector(Dl,h),f}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),i=gs.dot(gs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,m=e.x-o.x,g=e.y-o.y,p=e.z-o.z,_=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(l),M=Math.abs(c),E=Math.abs(u),x,b,I,R,U,z,K,D,Z,Y,H,ot;if(y>=M&&y>=E?(I=l,z=d,Z=m,ot=_,l>=0?(x=c,b=u,R=h,U=f,K=g,D=p,Y=v,H=w):(x=u,b=c,R=f,U=h,K=p,D=g,Y=w,H=v)):M>=E?(I=c,z=h,Z=g,ot=v,c>=0?(x=u,b=l,R=f,U=d,K=p,D=m,Y=w,H=_):(x=l,b=u,R=d,U=f,K=m,D=p,Y=_,H=w)):(I=u,z=f,Z=p,ot=w,u>=0?(x=l,b=c,R=d,U=h,K=m,D=g,Y=_,H=v):(x=c,b=l,R=h,U=d,K=g,D=m,Y=v,H=_)),I===0)return null;let j=x/I,L=b/I,rt=1/I,It=R-j*z,kt=U-L*z,et=K-j*Z,yt=D-L*Z,Tt=Y-j*ot,Ct=H-L*ot,St=Tt*yt-Ct*et,Ft=It*Ct-kt*Tt,ve=et*kt-yt*It;if(i){if(St<0||Ft<0||ve<0)return null}else if((St<0||Ft<0||ve<0)&&(St>0||Ft>0||ve>0))return null;let Nt=St+Ft+ve;if(Nt===0)return null;let Kt=rt*(St*z+Ft*Z+ve*ot);return(Nt>0?Kt<0:Kt>0)?null:this.at(Kt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fc=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kp=new Ge,br=new yo,Fl=new Ys,Zp=new Q,Ol=new Q,Ul=new Q,Bl=new Q,Qh=new Q,kl=new Q,Jp=new Q,zl=new Q,ii=class extends Ln{constructor(t=new rn,e=new fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){kl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Qh.fromBufferAttribute(d,t),o?kl.addScaledVector(Qh,u):kl.addScaledVector(Qh.sub(e),u))}e.add(kl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Fl.containsPoint(br.origin)===!1&&(br.intersectSphere(Fl,Zp)===null||br.origin.distanceToSquared(Zp)>(t.far-t.near)**2))&&(Kp.copy(r).invert(),br.copy(t.ray).applyMatrix4(Kp),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){let p=h[m],_=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,M=w;y<M;y+=3){let E=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);i=Vl(this,_,t,n,c,u,d,E,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=m,_=g;p<_;p+=3){let v=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);i=Vl(this,o,t,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){let p=h[m],_=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,M=w;y<M;y+=3){let E=y,x=y+1,b=y+2;i=Vl(this,_,t,n,c,u,d,E,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=m,_=g;p<_;p+=3){let v=p,w=p+1,y=p+2;i=Vl(this,o,t,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};dc=class extends qn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=xn,u=xn,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wr=new Ys,Zx=new be(.5,.5),Gl=new Q,Er=class{constructor(t=new Hi,e=new Hi,n=new Hi,i=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],g=r[9],p=r[10],_=r[11],v=r[12],w=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-o,f-u,_-m,M-v).normalize(),i[1].setComponents(c+o,f+u,_+m,M+v).normalize(),i[2].setComponents(c+a,f+d,_+g,M+w).normalize(),i[3].setComponents(c-a,f-d,_-g,M-w).normalize(),n)i[4].setComponents(l,h,p,y).normalize(),i[5].setComponents(c-l,f-h,_-p,M-y).normalize();else if(i[4].setComponents(c-l,f-h,_-p,M-y).normalize(),e===Ri)i[5].setComponents(c+l,f+h,_+p,M+y).normalize();else if(e===da)i[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=Zx.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Gl.x=i.normal.x>0?t.max.x:t.min.x,Gl.y=i.normal.y>0?t.max.y:t.min.y,Gl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qp=new Ge,pc=class s{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Qp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Er),n[i].setFromProjectionMatrix(Qp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Er),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}},mc=class extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new Q,_c=new Q,jp=new Ge,la=new yo,Hl=new Ys,jh=new Q,tm=new Q,xc=class extends Ln{constructor(t=new rn,e=new mc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)gc.fromBufferAttribute(e,i-1),_c.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=gc.distanceTo(_c);t.setAttribute("lineDistance",new Xe(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(i),Hl.radius+=r,t.ray.intersectsSphere(Hl)===!1)return;jp.copy(i).invert(),la.copy(t.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=f,p=m-1;g<p;g+=c){let _=u.getX(g),v=u.getX(g+1),w=Wl(this,t,la,l,_,v,g);w&&e.push(w)}if(this.isLineLoop){let g=u.getX(m-1),p=u.getX(f),_=Wl(this,t,la,l,g,p,m-1);_&&e.push(_)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,p=m-1;g<p;g+=c){let _=Wl(this,t,la,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=Wl(this,t,la,l,m-1,f,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};em=new Q,nm=new Q,ya=class extends xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)em.fromBufferAttribute(e,i),nm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+em.distanceTo(nm);t.setAttribute("lineDistance",new Xe(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vc=class extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},im=new Ge,rf=new yo,Xl=new Ys,ql=new Q,ys=class extends Ln{constructor(t=new rn,e=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(i),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;im.copy(i).invert(),rf.copy(t.ray).applyMatrix4(im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,g=f;m<g;m++){let p=c.getX(m);ql.fromBufferAttribute(d,p),sm(ql,p,l,i,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,g=f;m<g;m++)ql.fromBufferAttribute(d,m),sm(ql,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Sa=class extends qn{constructor(t=[],e=Rr,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends qn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends qn{constructor(t,e,n=Wi,i,r,o,a=xn,l=xn,c,u=xs,d=1){if(u!==xs&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Ss{constructor(t,e=Wi,n=Rr,i,r,o=xn,a=xn,l,c=xs){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},So=class s extends rn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function m(g,p,_,v,w,y,M,E,x,b,I){let R=y/x,U=M/b,z=y/2,K=M/2,D=E/2,Z=x+1,Y=b+1,H=0,ot=0,j=new Q;for(let L=0;L<Y;L++){let rt=L*U-K;for(let It=0;It<Z;It++){let kt=It*R-z;j[g]=kt*v,j[p]=rt*w,j[_]=D,c.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[_]=E>0?1:-1,u.push(j.x,j.y,j.z),d.push(It/x),d.push(1-L/b),H+=1}}for(let L=0;L<b;L++)for(let rt=0;rt<x;rt++){let It=h+rt+Z*L,kt=h+rt+Z*(L+1),et=h+(rt+1)+Z*(L+1),yt=h+(rt+1)+Z*L;l.push(It,kt,yt),l.push(kt,et,yt),ot+=6}a.addGroup(f,ot,I),f+=ot,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$s=class s extends rn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],m=[],g=[],p=[];for(let _=0;_<u;_++){let v=_*h-o;for(let w=0;w<c;w++){let y=w*d-r;m.push(y,-v,0),g.push(0,0,1),p.push(w/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let w=v+c*_,y=v+c*(_+1),M=v+1+c*(_+1),E=v+1+c*_;f.push(w,y,E),f.push(y,M,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};Km={clone:Ir,merge:Dn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yc=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sc=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ks=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=t,a=2*e-n;break;case sf:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:o=t,l=2*n-e;break;case sf:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),g=m*m,p=g*m,_=-h*p+2*h*g-h*m,v=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*m+1,w=(-1-f)*p+(1.5+f)*g+.5*m,y=f*p-f*g;for(let M=0;M!==a;++M)r[M]=_*o[u+M]+v*o[c+M]+w*o[l+M]+y*o[d+M];return r}},wc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Tc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ec=class extends Ks{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(i-e),g=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*m;return r}let h=a*2,f=t-1;for(let m=0;m!==a;++m){let g=o[c+m],p=o[l+m],_=f*h+m*2,v=d[_],w=d[_+1],y=t*h+m*2,M=u[y],E=u[y+1],x=ev(n,e,v,M,i);r[m]=Zm(x,g,w,E,p)}return r}};_i=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Yl(t.settings)&&(n.settings={inTangents:ho(t.settings.inTangents,Array),outTangents:ho(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case Zl:e=this.InterpolantFactoryMethodSmooth;break;case tf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return tf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Yl(this.settings)&&(om(this.settings.inTangents,t),om(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Yl(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Rx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let g=e[d+m];if(g!==e[h+m]||g!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Yl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=ac;Zs=class extends _i{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=ua;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;Ac=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};Ac.prototype.ValueTypeName="color";Cc=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};Cc.prototype.ValueTypeName="number";Rc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;Js=class extends _i{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ua;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;Pc=class extends _i{constructor(t,e,n,i){super(t,e,n,i)}};Pc.prototype.ValueTypeName="vector";Ic=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jm=new Ic,Lc=class{constructor(t){this.manager=t!==void 0?t:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";$l=new Q,Kl=new mi,Qi=new Q,Ea=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($l,Kl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($l,Kl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hs=new Q,lm=new be,cm=new be,Xn=class extends Ea{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(Lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,lm,cm),e.subVectors(cm,lm)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dc=class extends Ea{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fo=-90,po=1,Mo=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(fo,po,t,e);i.layers=this.layers,this.add(i);let r=new Xn(fo,po,t,e);r.layers=this.layers,this.add(r);let o=new Xn(fo,po,t,e);o.layers=this.layers,this.add(o);let a=new Xn(fo,po,t,e);a.layers=this.layers,this.add(a);let l=new Xn(fo,po,t,e);l.layers=this.layers,this.add(l);let c=new Xn(fo,po,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nc=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bf="\\[\\]\\.:\\/",nv=new RegExp("["+Bf+"]","g"),kf="[^"+Bf+"]",iv="[^"+Bf.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",kf),rv=/(WCOD+)?/.source.replace("WCOD",iv),ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),lv=new RegExp("^"+sv+rv+ov+av+"$"),cv=["material","materials","bones","map"],of=class{constructor(t,e,n){let i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(t){let e=lv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=of;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ZT=new Float32Array(1),af=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function v0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fv(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],g=d[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let g=d[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function YS(s,t,e,n,i,r){let o=new se(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=t.get(w,y)}return w}function m(v){let w=!1,y=f(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),w=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new ii(new So(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ir(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qS.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y0),c.material.toneMapped=Se.getTransfer(y.colorSpace)!==Re,(u!==y||d!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ii(new $s(2,2),new on({name:"BackgroundMaterial",uniforms:Ir(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Se.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,w){v.getRGB(yu,Uf(s)),e.buffers.color.setClear(yu.r,yu.g,yu.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:g,dispose:_}}function $S(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(U,z,K,D,Z){let Y=!1,H=d(U,D,K,z);r!==H&&(r=H,c(r.object)),Y=f(U,D,K,Z),Y&&m(U,D,K,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(U,z,K,D),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function d(U,z,K,D){let Z=D.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let H=U.isInstancedMesh===!0?U.id:0,ot=Y[H];ot===void 0&&(ot={},Y[H]=ot);let j=ot[K.id];j===void 0&&(j={},ot[K.id]=j);let L=j[Z];return L===void 0&&(L=h(l()),j[Z]=L),L}function h(U){let z=[],K=[],D=[];for(let Z=0;Z<e;Z++)z[Z]=0,K[Z]=0,D[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:D,object:U,attributes:{},index:null}}function f(U,z,K,D){let Z=r.attributes,Y=z.attributes,H=0,ot=K.getAttributes();for(let j in ot)if(ot[j].location>=0){let rt=Z[j],It=Y[j];if(It===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(It=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(It=U.instanceColor)),rt===void 0||rt.attribute!==It||It&&rt.data!==It.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function m(U,z,K,D){let Z={},Y=z.attributes,H=0,ot=K.getAttributes();for(let j in ot)if(ot[j].location>=0){let rt=Y[j];rt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor));let It={};It.attribute=rt,rt&&rt.data&&(It.data=rt.data),Z[j]=It,H++}r.attributes=Z,r.attributesNum=H,r.index=D}function g(){let U=r.newAttributes;for(let z=0,K=U.length;z<K;z++)U[z]=0}function p(U){_(U,0)}function _(U,z){let K=r.newAttributes,D=r.enabledAttributes,Z=r.attributeDivisors;K[U]=1,D[U]===0&&(s.enableVertexAttribArray(U),D[U]=1),Z[U]!==z&&(s.vertexAttribDivisor(U,z),Z[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let K=0,D=z.length;K<D;K++)z[K]!==U[K]&&(s.disableVertexAttribArray(K),z[K]=0)}function w(U,z,K,D,Z,Y,H){H===!0?s.vertexAttribIPointer(U,z,K,Z,Y):s.vertexAttribPointer(U,z,K,D,Z,Y)}function y(U,z,K,D){g();let Z=D.attributes,Y=K.getAttributes(),H=z.defaultAttributeValues;for(let ot in Y){let j=Y[ot];if(j.location>=0){let L=Z[ot];if(L===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(L=U.instanceColor)),L!==void 0){let rt=L.normalized,It=L.itemSize,kt=t.get(L);if(kt===void 0)continue;let et=kt.buffer,yt=kt.type,Tt=kt.bytesPerElement,Ct=yt===s.INT||yt===s.UNSIGNED_INT||L.gpuType===Bc;if(L.isInterleavedBufferAttribute){let St=L.data,Ft=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ve=L.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Nt=0;Nt<j.locationSize;Nt++)_(j.location+Nt,St.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)p(j.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Nt=0;Nt<j.locationSize;Nt++)w(j.location+Nt,It/j.locationSize,yt,rt,Ft*Tt,(ve+It/j.locationSize*Nt)*Tt,Ct)}else{if(L.isInstancedBufferAttribute){for(let St=0;St<j.locationSize;St++)_(j.location+St,L.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let St=0;St<j.locationSize;St++)p(j.location+St);s.bindBuffer(s.ARRAY_BUFFER,et);for(let St=0;St<j.locationSize;St++)w(j.location+St,It/j.locationSize,yt,rt,It*Tt,It/j.locationSize*St*Tt,Ct)}}else if(H!==void 0){let rt=H[ot];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(j.location,rt);break;case 3:s.vertexAttrib3fv(j.location,rt);break;case 4:s.vertexAttrib4fv(j.location,rt);break;default:s.vertexAttrib1fv(j.location,rt)}}}}v()}function M(){I();for(let U in n){let z=n[U];for(let K in z){let D=z[K];for(let Z in D){let Y=D[Z];for(let H in Y)u(Y[H].object),delete Y[H];delete D[Z]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let K in z){let D=z[K];for(let Z in D){let Y=D[Z];for(let H in Y)u(Y[H].object),delete Y[H];delete D[Z]}}delete n[U.id]}function x(U){for(let z in n){let K=n[z];for(let D in K){let Z=K[D];if(Z[U.id]===void 0)continue;let Y=Z[U.id];for(let H in Y)u(Y[H].object),delete Y[H];delete Z[U.id]}}}function b(U){for(let z in n){let K=n[z],D=U.isInstancedMesh===!0?U.id:0,Z=K[D];if(Z!==void 0){for(let Y in Z){let H=Z[Y];for(let ot in H)u(H[ot].object),delete H[ot];delete Z[Y]}delete K[D],Object.keys(K).length===0&&delete n[z]}}}function I(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function KS(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ZS(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Yi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==Xi&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:M,samples:E}}function JS(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hi,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,_=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,w=v*4,y=_.clippingState||null;l.value=y,y=u(m,h,w,f);for(let M=0;M!==w;++M)y[M]=e[M];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let g=d!==null?d.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let _=f+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let w=0,y=f;w!==g;++w,y+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function jm(s,t,e){return new Ba(s,{minFilter:Ms,generateMipmaps:t,type:qi,colorSpace:ha,depthBuffer:e})}function ka(s,t,e){return new on({name:s,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Yn,blending:Ar,depthTest:!1,depthWrite:!1})}function iM(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function sM(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function rM(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jS}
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
	`)}function t0(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function e0(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fc||f===Oc)if(t.has(h)){let m=t.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let g=new Ba(m.height);return g.fromEquirectangularTexture(s,h),t.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Fc||f===Oc,g=f===Rr||f===To;if(m||g){let p=e.get(h),_=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Mu(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return m&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Mu(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Fc?h.mapping=Rr:f===Oc&&(h.mapping=To),h}function l(h){let f=0,m=6;for(let g=0;g<m;g++)h[g]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function aM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ca("WebGLRenderer: "+n+" extension not supported."),i}}}function lM(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function u(m){let g=m.attributes;for(let p in g)t.update(g[p],s.ARRAY_BUFFER)}function d(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let v=g!==null?g.array.length:p.array.length/3-1,w=p.count>=65535?va:xa,y=new w(Math.ceil(v/3)*6,1),M=y.array;if(g!==null){let x=g.array;_=g.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],U=x[b+1],z=x[b+2];M[I++]=R,M[I++]=U,M[I++]=U,M[I++]=z,M[I++]=z,M[I++]=R}}else{_=p.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,U=x+2;M[b++]=I,M[b++]=R,M[b++]=R,M[b++]=U,M[b++]=U,M[b++]=I}}y.version=_;let E=r.get(m);E&&t.remove(E),r.set(m,y)}function h(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in i){let g=i[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function cM(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let g=0;for(let p=0;p<f;p++)g+=h[p];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hM(s,t,e){let n=new WeakMap,i=new qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),g===!0&&(w=3);let y=a.attributes.position.count*w,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*M*4*d),x=new ma(E,y,M,d);x.type=Xi,x.needsUpdate=!0;let b=w*4;for(let R=0;R<d;R++){let U=p[R],z=_[R],K=v[R],D=y*M*4*R;for(let Z=0;Z<U.count;Z++){let Y=Z*b;f===!0&&(i.fromBufferAttribute(U,Z),E[D+Y+0]=i.x,E[D+Y+1]=i.y,E[D+Y+2]=i.z,E[D+Y+3]=0),m===!0&&(i.fromBufferAttribute(z,Z),E[D+Y+4]=i.x,E[D+Y+5]=i.y,E[D+Y+6]=i.z,E[D+Y+7]=0),g===!0&&(i.fromBufferAttribute(K,Z),E[D+Y+8]=i.x,E[D+Y+9]=i.y,E[D+Y+10]=i.z,E[D+Y+11]=K.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new be(y,M)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function fM(s,t,e,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function pM(s,t,e,n,i,r){let o=new gi(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new rn;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ii(u,d),f=new Dc(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,v=null,w=[],y=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(M,E)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let E=o.width,x=o.height;w.length>0&&a===null&&(a=new gi(E,x,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(E,x,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&w.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ss(E,x),r===!0&&(c.format=bs,c.type=Pr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<w.length;I++){let R=w[I];R.setSize&&R.setSize(E,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,E){if(p||M.toneMapping===ns&&w.length===0)return!1;if(v=E,E!==null){let x=E.width,b=E.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return y===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=ns,!0},this.hasRenderPass=function(){return y},this.end=function(M,E){M.toneMapping=_,p=!0;let x=o,b=a;for(let I=0;I<w.length;I++){let R=w[I];R.enabled!==!1&&(R.render(M,b,x,E),R.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(m!==M.outputColorSpace||g!==M.toneMapping){m=M.outputColorSpace,g=M.toneMapping,d.defines={},Se.getTransfer(m)===Re&&(d.defines.SRGB_TRANSFER="");let I=dM[g];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function Co(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=n0[i];if(r===void 0&&(r=new Float32Array(i),n0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function hn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function fn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wu(s,t){let e=i0[t];e===void 0&&(e=new Int32Array(t),i0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2fv(this.addr,t),fn(e,t)}}function _M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;s.uniform3fv(this.addr,t),fn(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4fv(this.addr,t),fn(e,t)}}function vM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,n))return;o0.set(n),s.uniformMatrix2fv(this.addr,!1,o0),fn(e,n)}}function yM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,n))return;r0.set(n),s.uniformMatrix3fv(this.addr,!1,r0),fn(e,n)}}function SM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,n))return;s0.set(n),s.uniformMatrix4fv(this.addr,!1,s0),fn(e,n)}}function MM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2iv(this.addr,t),fn(e,t)}}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3iv(this.addr,t),fn(e,t)}}function TM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4iv(this.addr,t),fn(e,t)}}function EM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function AM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2uiv(this.addr,t),fn(e,t)}}function CM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3uiv(this.addr,t),fn(e,t)}}function RM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4uiv(this.addr,t),fn(e,t)}}function Tu(s){return s.version===0&&(s.compareFunction=Df,s.needsUpdate=!0),s}function PM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Tu(w0):r=b0,e.setTexture2D(t||r,i)}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||A0,i)}function LM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Tu(T0):r=C0,e.setTextureCube(t||r,i)}function DM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||E0,i)}function NM(s){switch(s){case 5126:return mM;case 35664:return gM;case 35665:return _M;case 35666:return xM;case 35674:return vM;case 35675:return yM;case 35676:return SM;case 5124:case 35670:return MM;case 35667:case 35671:return bM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return EM;case 36294:return AM;case 36295:return CM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}function FM(s,t){s.uniform1fv(this.addr,t)}function OM(s,t){let e=Co(t,this.size,2);s.uniform2fv(this.addr,e)}function UM(s,t){let e=Co(t,this.size,3);s.uniform3fv(this.addr,e)}function BM(s,t){let e=Co(t,this.size,4);s.uniform4fv(this.addr,e)}function kM(s,t){let e=Co(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zM(s,t){let e=Co(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function VM(s,t){let e=Co(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function GM(s,t){s.uniform1iv(this.addr,t)}function HM(s,t){s.uniform2iv(this.addr,t)}function WM(s,t){s.uniform3iv(this.addr,t)}function XM(s,t){s.uniform4iv(this.addr,t)}function qM(s,t){s.uniform1uiv(this.addr,t)}function YM(s,t){s.uniform2uiv(this.addr,t)}function $M(s,t){s.uniform3uiv(this.addr,t)}function KM(s,t){s.uniform4uiv(this.addr,t)}function ZM(s,t,e){let n=this.cache,i=t.length,r=wu(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Tu(w0):o=b0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function JM(s,t,e){let n=this.cache,i=t.length,r=wu(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||A0,r[o])}function QM(s,t,e){let n=this.cache,i=t.length,r=wu(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Tu(T0):o=C0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function jM(s,t,e){let n=this.cache,i=t.length,r=wu(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||E0,r[o])}function t1(s){switch(s){case 5126:return FM;case 35664:return OM;case 35665:return UM;case 35666:return BM;case 35674:return kM;case 35675:return zM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return HM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return jM}}function a0(s,t){s.seq.push(t),s.map[t.id]=t}function e1(s,t,e){let n=s.name,i=n.length;for(Gf.lastIndex=0;;){let r=Gf.exec(n),o=Gf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){a0(e,c===void 0?new Wf(a,s,t):new Xf(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new qf(a),a0(e,d)),e=d}}}function l0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function s1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function r1(s){Se._getMatrix(c0,Se.workingColorSpace,s);let t=`mat3( ${c0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case fa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function u0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s1(s.getShaderSource(t),a)}else return r}function o1(s,t){let e=r1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function l1(s,t){let e=a1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c1(){Se.getLuminanceCoefficients(Su);let s=Su.x.toFixed(4),t=Su.y.toFixed(4),e=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function h1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ua(s){return s!==""}function h0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Yf(s){return s.replace(d1,p1)}function p1(s,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yf(e)}function d0(s){return s.replace(m1,g1)}function g1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function p0(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x1(s){return _1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function y1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function M1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":S1[s.combine]||"ENVMAP_BLENDING_NONE"}function b1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=x1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=y1(e),d=M1(e),h=u1(e),f=h1(r),m=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(g=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?me.tonemapping_pars_fragment:"",e.toneMapping!==ns?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=Yf(o),o=h0(o,e),o=f0(o,e),a=Yf(a),a=h0(a,e),a=f0(a,e),o=d0(o),a=d0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,w=_+p+a,y=l0(i,i.VERTEX_SHADER,v),M=l0(i,i.FRAGMENT_SHADER,w);i.attachShader(m,y),i.attachShader(m,M),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",z=i.getShaderInfoLog(y)||"",K=i.getShaderInfoLog(M)||"",D=U.trim(),Z=z.trim(),Y=K.trim(),H=!0,ot=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,M);else{let j=u0(i,y,"vertex"),L=u0(i,M,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+j+`
`+L)}else D!==""?ie("WebGLProgram: Program Info Log:",D):(Z===""||Y==="")&&(ot=!1);ot&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:Z,prefix:g},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(y),i.deleteShader(M),x=new Ao(i,m),b=f1(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,n1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}function T1(s){return s===js||s===Da||s===Na}function E1(s,t,e,n,i,r){let o=new ga,a=new $f,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,I,R,U,z){let K=R.fog,D=U.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||Z,Y),ot=h[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=L!==void 0?L.length:0,It=0;D.morphAttributes.position!==void 0&&(It=1),D.morphAttributes.normal!==void 0&&(It=2),D.morphAttributes.color!==void 0&&(It=3);let kt,et,yt,Tt;if(ot){let F=ss[ot];kt=F.vertexShader,et=F.fragmentShader}else{kt=x.vertexShader,et=x.fragmentShader;let F=a.getVertexShaderStage(x),ct=a.getFragmentShaderStage(x);a.update(x,F,ct),yt=F.id,Tt=ct.id}let Ct=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,Nt=!!x.map,Kt=!!x.matcap,Ut=!!H,zt=Ut&&H.isPMREMTexture===!0,ue=!!x.aoMap,he=!!x.lightMap,N=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Lt=!!x.displacementMap,Bt=!!x.emissiveMap,At=!!x.metalnessMap,Qt=!!x.roughnessMap,qt=x.anisotropy>0,k=x.clearcoat>0,Yt=x.diffuseRoughness>0,te=x.dispersion>0,Ht=x.retroreflectivity>0,vt=x.iridescence>0,Jt=x.sheen>0,Dt=x.transmission>0,Vt=qt&&!!x.anisotropyMap,P=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,q=k&&!!x.clearcoatRoughnessMap,ft=Yt&&!!x.diffuseRoughnessMap,ut=vt&&!!x.iridescenceMap,Mt=vt&&!!x.iridescenceThicknessMap,bt=Jt&&!!x.sheenColorMap,J=Jt&&!!x.sheenRoughnessMap,st=!!x.specularMap,_t=!!x.specularColorMap,O=!!x.specularIntensityMap,at=Dt&&!!x.transmissionMap,nt=Dt&&!!x.thicknessMap,Et=!!x.gradientMap,pt=!!x.alphaMap,wt=x.alphaTest>0,mt=!!x.alphaHash,S=!!x.extensions,W=ns;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(W=s.toneMapping);let B=zt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:et,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:Kt,envMap:Ut,envMapMode:Ut&&H.mapping,envMapPMREM:zt,envMapMaxLod:zt?B.length-1:null,envMapSize:zt?B[0].width:null,aoMap:ue,lightMap:he,bumpMap:N,normalMap:gt,displacementMap:Lt,emissiveMap:Bt,normalMapObjectSpace:gt&&x.normalMapType===Fm,normalMapTangentSpace:gt&&x.normalMapType===Pf,packedNormalMap:gt&&x.normalMapType===Pf&&T1(x.normalMap.format),metalnessMap:At,roughnessMap:Qt,anisotropy:qt,anisotropyMap:Vt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Yt,diffuseRoughnessMap:ft,dispersion:te,retroreflection:Ht,iridescence:vt,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:Jt,sheenColorMap:bt,sheenRoughnessMap:J,specularMap:st,specularColorMap:_t,specularIntensityMap:O,transmission:Dt,transmissionMap:at,thicknessMap:nt,gradientMap:Et,opaque:x.transparent===!1&&x.blending===wo&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:wt,alphaHash:mt,combine:x.combine,mapUv:Nt&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:he&&f(x.lightMap.channel),bumpMapUv:N&&f(x.bumpMap.channel),normalMapUv:gt&&f(x.normalMap.channel),displacementMapUv:Lt&&f(x.displacementMap.channel),emissiveMapUv:Bt&&f(x.emissiveMap.channel),metalnessMapUv:At&&f(x.metalnessMap.channel),roughnessMapUv:Qt&&f(x.roughnessMap.channel),anisotropyMapUv:Vt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:st&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:at&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||qt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Nt||pt),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:It,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(F=>F.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:W,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&Se.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&Se.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===es,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:S&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(S&&x.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),_(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function _(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=h[x.type],I;if(b){let R=ss[b];I=Km.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new b1(s,b,x,i),c.push(I),u.set(b,I)),I}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:E}}function A1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function C1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function m0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function g0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,g,p,_){let v=s[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:p,group:_},s[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=p,v.group=_),t++,v}function l(h,f,m,g,p,_,v){v.reversedDepth===!0&&(p=-p);let w=a(h,f,m,g,p,_);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):e.push(w)}function c(h,f,m,g,p,_){let v=a(h,f,m,g,p,_);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||C1),n.length>1&&n.sort(f||m0),i.length>1&&i.sort(f||m0)}function d(){for(let h=t,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function R1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new g0,s.set(n,[o])):i>=r.length?(o=new g0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function P1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new se};break;case"SpotLight":e={position:new Q,direction:new Q,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return s[t.id]=e,e}}}function I1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function D1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N1(s){let t=new P1,e=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let i=new Q,r=new Ge,o=new Ge;function a(c){let u=0,d=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,m=0,g=0,p=0,_=0,v=0,w=0,y=0,M=0,E=0,x=0,b=0,I=0,R=0;c.sort(D1);for(let z=0,K=c.length;z<K;z++){let D=c[z],Z=D.color,Y=D.intensity,H=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===js?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=Z.r*Y,d+=Z.g*Y,h+=Z.b*Y;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],Y);R++}else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,rt=e.get(D);rt.shadowIntensity=L.intensity,rt.shadowBias=L.bias,rt.shadowNormalBias=L.normalBias,rt.shadowRadius=L.radius,rt.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=rt,n.sunShadowMap[m]=ot;let It=L.getViewportCount();for(let kt=0;kt<It;kt++)n.sunShadowMatrix[g+kt]=L.getMatrix(kt),n.sunShadowCascade[g+kt]=L._cascadeData[kt];g+=It,m++}n.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,rt=e.get(D);rt.shadowIntensity=L.intensity,rt.shadowBias=L.bias,rt.shadowNormalBias=L.normalBias,rt.shadowRadius=L.radius,rt.shadowMapSize=L.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=j,p++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(Z).multiplyScalar(Y),j.distance=H,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;let L=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,L.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=L.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=L.intensity,rt.shadowBias=L.bias,rt.shadowNormalBias=L.normalBias,rt.shadowRadius=L.radius,rt.shadowMapSize=L.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=ot,x++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(Z).multiplyScalar(Y),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let L=D.shadow,rt=e.get(D);rt.shadowIntensity=L.intensity,rt.shadowBias=L.bias,rt.shadowNormalBias=L.normalBias,rt.shadowRadius=L.radius,rt.shadowMapSize=L.mapSize,rt.shadowCameraNear=L.camera.near,rt.shadowCameraFar=L.camera.far,n.pointShadow[_]=rt,n.pointShadowMap[_]=ot,n.pointShadowMatrix[_]=D.shadow.matrix,E++}n.point[_]=j,_++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(Y),j.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[y]=j,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==_||U.spotLength!==v||U.rectAreaLength!==w||U.hemiLength!==y||U.numSunShadows!==m||U.numDirectionalShadows!==M||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==b||U.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,U.sunLength=f,U.directionalLength=p,U.pointLength=_,U.spotLength=v,U.rectAreaLength=w,U.hemiLength=y,U.numSunShadows=m,U.numDirectionalShadows=M,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=b,U.numLightProbes=R,n.version=L1++)}function l(c,u){let d=0,h=0,f=0,m=0,g=0,p=0,_=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),h++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function _0(s){let t=new N1(s),e=[],n=[],i=[];function r(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new _0(s),t.set(i,[a])):r>=o.length?(a=new _0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function z1(s,t,e){let n=new Er,i=new be,r=new be,o=new qe,a=new Sc,l=new Mc,c={},u=e.maxTextureSize,d={[Qs]:Yn,[Yn]:Qs,[es]:es},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:O1,fragmentShader:U1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new rn;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ii(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let _=this.type;this.render=function(E,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===fm&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ar),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let K=_!==this.type;K&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Z=>Z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Z=E.length;D<Z;D++){let Y=E[D],H=Y.shadow;if(H===void 0){ie("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ot=H.getFrameExtents();i.multiply(ot),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ot.x),i.x=r.x*ot.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ot.y),i.y=r.y*ot.y,H.mapSize.y=r.y));let j=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||K===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===bo){if(Y.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new gi(i.x,i.y,{format:js,type:qi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Ss(i.x,i.y,Xi),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=xs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}else Y.isPointLight?(H.map=new Ba(i.x),H.map.depthTexture=new ba(i.x,Wi)):(H.map=new gi(i.x,i.y),H.map.depthTexture=new Ss(i.x,i.y,Wi)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=xs,this.type===Aa?(H.map.depthTexture.compareFunction=j?Lf:If,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let L=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let rt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let It=0;It<L;It++){let kt=H.getCamera(It);if(Y.isPointLight){let et=H.camera,yt=H.matrix,Tt=Y.distance||et.far;Tt!==et.far&&(et.far=Tt,et.updateProjectionMatrix()),Oa.setFromMatrixPosition(Y.matrixWorld),et.position.copy(Oa),Hf.copy(et.position),Hf.add(B1[It]),et.up.copy(k1[It]),et.lookAt(Hf),et.updateMatrixWorld(),yt.makeTranslation(-Oa.x,-Oa.y,-Oa.z),x0.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),H._frustum.setFromProjectionMatrix(x0,et.coordinateSystem,et.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,It),s.clear();else{It===0&&(s.setRenderTarget(H.map),s.clear());let et=H.getViewport(It);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),z.viewport(o)}n=H.getFrustum(It),y(x,b,kt,Y,rt,this.type)}H.isPointLightShadow!==!0&&this.type===bo&&v(H,b),H.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(I,R,U)};function v(E,x){let b=t.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new gi(i.x,i.y,{format:js,type:qi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,b,h,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,b,f,g,null)}function w(E,x,b,I){let R=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=R.uuid,K=x.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let Z=D[K];Z===void 0&&(Z=R.clone(),D[K]=Z,x.addEventListener("dispose",M)),R=Z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===bo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=s.properties.get(R);z.light=b}return R}function y(E,x,b,I,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===bo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let D=t.update(E),Z=E.material;if(Array.isArray(Z)){let Y=D.groups;for(let H=0,ot=Y.length;H<ot;H++){let j=Y[H],L=Z[j.materialIndex];if(L&&L.visible){let rt=w(E,L,I,U);E.onBeforeShadow(s,E,x,b,D,rt,j),s.renderBufferDirect(b,null,D,rt,E,j),E.onAfterShadow(s,E,x,b,D,rt,j)}}}else if(Z.visible){let Y=w(E,Z,I,U);E.onBeforeShadow(s,E,x,b,D,Y,null),s.renderBufferDirect(b,null,D,Y,E,null),E.onAfterShadow(s,E,x,b,D,Y,null)}}let K=E.children;for(let D=0,Z=K.length;D<Z;D++)y(K[D],x,b,I,R,U)}function M(E){E.target.removeEventListener("dispose",M);for(let b in c){let I=c[b],R=E.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function V1(s,t){function e(){let O=!1,at=new qe,nt=null,Et=new qe(0,0,0,0);return{setMask:function(pt){nt!==pt&&!O&&(s.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){O=pt},setClear:function(pt,wt,mt,S,W){W===!0&&(pt*=S,wt*=S,mt*=S),at.set(pt,wt,mt,S),Et.equals(at)===!1&&(s.clearColor(pt,wt,mt,S),Et.copy(at))},reset:function(){O=!1,nt=null,Et.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,nt=null,Et=null,pt=null;return{setReversed:function(wt){if(at!==wt){let mt=t.get("EXT_clip_control");wt?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),at=wt;let S=pt;pt=null,this.setClear(S)}},getReversed:function(){return at},setTest:function(wt){wt?St(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(wt){nt!==wt&&!O&&(s.depthMask(wt),nt=wt)},setFunc:function(wt){if(at&&(wt=qm[wt]),Et!==wt){switch(wt){case Ql:s.depthFunc(s.NEVER);break;case jl:s.depthFunc(s.ALWAYS);break;case tc:s.depthFunc(s.LESS);break;case go:s.depthFunc(s.LEQUAL);break;case ec:s.depthFunc(s.EQUAL);break;case nc:s.depthFunc(s.GEQUAL);break;case ic:s.depthFunc(s.GREATER);break;case sc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=wt}},setLocked:function(wt){O=wt},setClear:function(wt){pt!==wt&&(pt=wt,at&&(wt=1-wt),s.clearDepth(wt))},reset:function(){O=!1,nt=null,Et=null,pt=null,at=!1}}}function i(){let O=!1,at=null,nt=null,Et=null,pt=null,wt=null,mt=null,S=null,W=null;return{setTest:function(B){O||(B?St(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(B){at!==B&&!O&&(s.stencilMask(B),at=B)},setFunc:function(B,tt,F){(nt!==B||Et!==tt||pt!==F)&&(s.stencilFunc(B,tt,F),nt=B,Et=tt,pt=F)},setOp:function(B,tt,F){(wt!==B||mt!==tt||S!==F)&&(s.stencilOp(B,tt,F),wt=B,mt=tt,S=F)},setLocked:function(B){O=B},setClear:function(B){W!==B&&(s.clearStencil(B),W=B)},reset:function(){O=!1,at=null,nt=null,Et=null,pt=null,wt=null,mt=null,S=null,W=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],g=null,p=!1,_=null,v=null,w=null,y=null,M=null,E=null,x=null,b=new se(0,0,0),I=0,R=!1,U=null,z=null,K=null,D=null,Z=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ot>=2);let L=null,rt={},It=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),et=new qe().fromArray(It),yt=new qe().fromArray(kt);function Tt(O,at,nt,Et){let pt=new Uint8Array(4),wt=s.createTexture();s.bindTexture(O,wt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let mt=0;mt<nt;mt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(at+mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return wt}let Ct={};Ct[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(s.DEPTH_TEST),o.setFunc(go),N(!1),gt(lf),St(s.CULL_FACE),ue(Ar);function St(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Ft(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function ve(O,at){return h[O]!==at?(s.bindFramebuffer(O,at),h[O]=at,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=at),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Nt(O,at){let nt=m,Et=!1;if(O){nt=f.get(at),nt===void 0&&(nt=[],f.set(at,nt));let pt=O.textures;if(nt.length!==pt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,mt=pt.length;wt<mt;wt++)nt[wt]=s.COLOR_ATTACHMENT0+wt;nt.length=pt.length,Et=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,Et=!0);Et&&s.drawBuffers(nt)}function Kt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let Ut={[Cr]:s.FUNC_ADD,[pm]:s.FUNC_SUBTRACT,[mm]:s.FUNC_REVERSE_SUBTRACT};Ut[gm]=s.MIN,Ut[_m]=s.MAX;let zt={[xm]:s.ZERO,[vm]:s.ONE,[ym]:s.SRC_COLOR,[ff]:s.SRC_ALPHA,[Em]:s.SRC_ALPHA_SATURATE,[wm]:s.DST_COLOR,[Mm]:s.DST_ALPHA,[Sm]:s.ONE_MINUS_SRC_COLOR,[df]:s.ONE_MINUS_SRC_ALPHA,[Tm]:s.ONE_MINUS_DST_COLOR,[bm]:s.ONE_MINUS_DST_ALPHA,[Am]:s.CONSTANT_COLOR,[Cm]:s.ONE_MINUS_CONSTANT_COLOR,[Rm]:s.CONSTANT_ALPHA,[Pm]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(O,at,nt,Et,pt,wt,mt,S,W,B){if(O===Ar){p===!0&&(Ft(s.BLEND),p=!1);return}if(p===!1&&(St(s.BLEND),p=!0),O!==dm){if(O!==_||B!==R){if((v!==Cr||M!==Cr)&&(s.blendEquation(s.FUNC_ADD),v=Cr,M=Cr),B)switch(O){case wo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cf:s.blendFunc(s.ONE,s.ONE);break;case uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",O);break}else switch(O){case wo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uf:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",O);break}w=null,y=null,E=null,x=null,b.set(0,0,0),I=0,_=O,R=B}return}pt=pt||at,wt=wt||nt,mt=mt||Et,(at!==v||pt!==M)&&(s.blendEquationSeparate(Ut[at],Ut[pt]),v=at,M=pt),(nt!==w||Et!==y||wt!==E||mt!==x)&&(s.blendFuncSeparate(zt[nt],zt[Et],zt[wt],zt[mt]),w=nt,y=Et,E=wt,x=mt),(S.equals(b)===!1||W!==I)&&(s.blendColor(S.r,S.g,S.b,W),b.copy(S),I=W),_=O,R=!1}function he(O,at){O.side===es?Ft(s.CULL_FACE):St(s.CULL_FACE);let nt=O.side===Yn;at&&(nt=!nt),N(nt),O.blending===wo&&O.transparent===!1?ue(Ar):ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Et=O.stencilWrite;a.setTest(Et),Et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function N(O){U!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),U=O)}function gt(O){O!==um?(St(s.CULL_FACE),O!==z&&(O===lf?s.cullFace(s.BACK):O===hm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),z=O}function Lt(O){O!==K&&(H&&s.lineWidth(O),K=O)}function Bt(O,at,nt){O?(St(s.POLYGON_OFFSET_FILL),(D!==at||Z!==nt)&&(D=at,Z=nt,o.getReversed()&&(at=-at,nt=-nt),s.polygonOffset(at,nt))):Ft(s.POLYGON_OFFSET_FILL)}function At(O){O?St(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function Qt(O){O===void 0&&(O=s.TEXTURE0+Y-1),L!==O&&(s.activeTexture(O),L=O)}function qt(O,at,nt){nt===void 0&&(L===null?nt=s.TEXTURE0+Y-1:nt=L);let Et=rt[nt];Et===void 0&&(Et={type:void 0,texture:void 0},rt[nt]=Et),(Et.type!==O||Et.texture!==at)&&(L!==nt&&(s.activeTexture(nt),L=nt),s.bindTexture(O,at||Ct[O]),Et.type=O,Et.texture=at)}function k(){let O=rt[L];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Yt(){try{s.compressedTexImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function Ht(){try{s.texSubImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function vt(){try{s.texSubImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function Jt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function Vt(){try{s.texStorage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function P(){try{s.texStorage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function q(){try{s.texImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function ft(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function ut(O,at){d[O]!==at&&(s.pixelStorei(O,at),d[O]=at)}function Mt(O){et.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function bt(O){yt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),yt.copy(O))}function J(O,at){let nt=c.get(at);nt===void 0&&(nt=new WeakMap,c.set(at,nt));let Et=nt.get(O);Et===void 0&&(Et=s.getUniformBlockIndex(at,O.name),s.uniformBlockBinding(at,Et,Et),nt.set(O,Et))}function st(O,at,nt){let pt=c.get(at).get(O);l[pt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},L=null,rt={},h={},l={},f=new WeakMap,m=[],g=null,p=!1,_=null,v=null,w=null,y=null,M=null,E=null,x=null,b=new se(0,0,0),I=0,R=!1,U=null,z=null,K=null,D=null,Z=null,et.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Ft,bindFramebuffer:ve,drawBuffers:Nt,useProgram:Kt,setBlending:ue,setMaterial:he,setFlipSided:N,setCullFace:gt,setLineWidth:Lt,setPolygonOffset:Bt,setScissorTest:At,activeTexture:Qt,bindTexture:qt,unbindTexture:k,compressedTexImage2D:Yt,compressedTexImage3D:te,texImage2D:T,texImage3D:q,pixelStorei:ut,getParameter:ft,updateUBOMapping:J,uniformBlockBinding:st,texStorage2D:Vt,texStorage3D:P,texSubImage2D:Ht,texSubImage3D:vt,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Dt,scissor:Mt,viewport:bt,reset:_t}}function G1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,g=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return p?new OffscreenCanvas(P,T):pa("canvas")}function v(P,T,q){let ft=1,ut=Vt(P);if((ut.width>q||ut.height>q)&&(ft=q/Math.max(ut.width,ut.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Mt=Math.floor(ft*ut.width),bt=Math.floor(ft*ut.height);h===void 0&&(h=_(Mt,bt));let J=T?_(Mt,bt):h;return J.width=Mt,J.height=bt,J.getContext("2d").drawImage(P,0,0,Mt,bt),ie("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+bt+")."),J}else return"data"in P&&ie("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function w(P){return P.generateMipmaps}function y(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(P,T,q,ft,ut,Mt=!1){if(P!==null){if(s[P]!==void 0)return s[P];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(q===s.FLOAT&&(J=s.R32F),q===s.HALF_FLOAT&&(J=s.R16F),q===s.UNSIGNED_BYTE&&(J=s.R8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.R16_EXT),q===s.SHORT&&bt&&(J=bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.R8UI),q===s.UNSIGNED_SHORT&&(J=s.R16UI),q===s.UNSIGNED_INT&&(J=s.R32UI),q===s.BYTE&&(J=s.R8I),q===s.SHORT&&(J=s.R16I),q===s.INT&&(J=s.R32I)),T===s.RG&&(q===s.FLOAT&&(J=s.RG32F),q===s.HALF_FLOAT&&(J=s.RG16F),q===s.UNSIGNED_BYTE&&(J=s.RG8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.RG16_EXT),q===s.SHORT&&bt&&(J=bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RG8UI),q===s.UNSIGNED_SHORT&&(J=s.RG16UI),q===s.UNSIGNED_INT&&(J=s.RG32UI),q===s.BYTE&&(J=s.RG8I),q===s.SHORT&&(J=s.RG16I),q===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGB8UI),q===s.UNSIGNED_SHORT&&(J=s.RGB16UI),q===s.UNSIGNED_INT&&(J=s.RGB32UI),q===s.BYTE&&(J=s.RGB8I),q===s.SHORT&&(J=s.RGB16I),q===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),q===s.UNSIGNED_INT&&(J=s.RGBA32UI),q===s.BYTE&&(J=s.RGBA8I),q===s.SHORT&&(J=s.RGBA16I),q===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&bt&&(J=bt.RGB16_EXT),q===s.SHORT&&bt&&(J=bt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let st=Mt?fa:Se.getTransfer(ut);q===s.FLOAT&&(J=s.RGBA32F),q===s.HALF_FLOAT&&(J=s.RGBA16F),q===s.UNSIGNED_BYTE&&(J=st===Re?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.RGBA16_EXT),q===s.SHORT&&bt&&(J=bt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,T){let q;return P?T===null||T===Wi||T===Pr?q=s.DEPTH24_STENCIL8:T===Xi?q=s.DEPTH32F_STENCIL8:T===Eo&&(q=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===Pr?q=s.DEPTH_COMPONENT24:T===Xi?q=s.DEPTH_COMPONENT32F:T===Eo&&(q=s.DEPTH_COMPONENT16),q}function b(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);n.get(P).__ref=T,m.add(T),g.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(m.delete(T),g.unregister(T))}function U(P){K(P.target)}function z(P){D(P.target)}function K(P){P.removeEventListener("dispose",U),R(P),Y(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",z),R(P),ot(P)}function Z(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):K(T))}m.clear(),d.clear()}function Y(P){let T=n.get(P);if(T.__webglInit===void 0)return;let q=P.source,ft=f.get(q);if(ft){let ut=ft[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&H(P),Object.keys(ft).length===0&&f.delete(q)}n.remove(P)}function H(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let q=P.source,ft=f.get(q);delete ft[T.__cacheKey],o.memory.textures--}function ot(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&K(q),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Mt=0;Mt<T.__webglFramebuffer[ut].length;Mt++)s.deleteFramebuffer(T.__webglFramebuffer[ut][Mt]);else s.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[ut]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=P.textures;for(let ut=0,Mt=ft.length;ut<Mt;ut++){let bt=n.get(ft[ut]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ft[ut])}n.remove(P)}let j=0;function L(){j=0}function rt(){return j}function It(P){j=P}function kt(){let P=j;return P>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,P}function et(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function yt(P,T){let q=n.get(P);if(P.isVideoTexture&&Jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ft=P.image;if(ft===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function Tt(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){he(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function Ct(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){he(q,P,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function St(P,T){let q=n.get(P);if(P.version>0&&q.__version!==P.version){N(q,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let Ft={[rc]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[oc]:s.MIRRORED_REPEAT},ve={[xn]:s.NEAREST,[Dm]:s.NEAREST_MIPMAP_NEAREST,[Ca]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Uc]:s.LINEAR_MIPMAP_NEAREST,[Ms]:s.LINEAR_MIPMAP_LINEAR},Nt={[Um]:s.NEVER,[Df]:s.ALWAYS,[Bm]:s.LESS,[If]:s.LEQUAL,[km]:s.EQUAL,[Lf]:s.GEQUAL,[zm]:s.GREATER,[Vm]:s.NOTEQUAL};function Kt(P,T){if(T.type===Xi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Uc||T.magFilter===Ca||T.magFilter===Ms||T.minFilter===vn||T.minFilter===Uc||T.minFilter===Ca||T.minFilter===Ms)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ft[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ft[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ft[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ve[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Ca&&T.minFilter!==Ms||T.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U),I(T));let ft=T.source,ut=f.get(ft);ut===void 0&&(ut={},f.set(ft,ut));let Mt=et(T);if(Mt!==P.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[Mt].usedTimes++;let bt=ut[P.__cacheKey];bt!==void 0&&(ut[P.__cacheKey].usedTimes--,bt.usedTimes===0&&H(T)),P.__cacheKey=Mt,P.__webglTexture=ut[Mt].texture}return q}function zt(P,T,q){return Math.floor(Math.floor(P/q)/T)}function ue(P,T,q,ft){let Mt=P.updateRanges;if(Mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,ft,T.data);else{Mt.sort((O,at)=>O.start-at.start);let bt=0;for(let O=1;O<Mt.length;O++){let at=Mt[bt],nt=Mt[O],Et=at.start+at.count,pt=zt(nt.start,T.width,4),wt=zt(at.start,T.width,4);nt.start<=Et+1&&pt===wt&&zt(nt.start+nt.count-1,T.width,4)===pt?at.count=Math.max(at.count,nt.start+nt.count-at.start):(++bt,Mt[bt]=nt)}Mt.length=bt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,at=Mt.length;O<at;O++){let nt=Mt[O],Et=Math.floor(nt.start/4),pt=Math.ceil(nt.count/4),wt=Et%T.width,mt=Math.floor(Et/T.width),S=pt,W=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,wt,mt,S,W,q,ft,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function he(P,T,q){let ft=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=s.TEXTURE_3D);let ut=Ut(P,T),Mt=T.source;e.bindTexture(ft,P.__webglTexture,s.TEXTURE0+q);let bt=n.get(Mt);if(Mt.version!==bt.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let W=Se.getPrimaries(Se.workingColorSpace),B=T.colorSpace===ws?null:Se.getPrimaries(T.colorSpace),tt=T.colorSpace===ws||W===B?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let st=v(T.image,!1,i.maxTextureSize);st=Dt(T,st);let _t=r.convert(T.format,T.colorSpace),O=r.convert(T.type),at=E(T.internalFormat,_t,O,T.normalized,T.colorSpace,T.isVideoTexture);Kt(ft,T);let nt,Et=T.mipmaps,pt=T.isVideoTexture!==!0,wt=bt.__version===void 0||ut===!0,mt=Mt.dataReady,S=b(T,st);if(T.isDepthTexture)at=x(T.format===bs,T.type),wt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,at,st.width,st.height,0,_t,O,null));else if(T.isDataTexture)if(Et.length>0){pt&&wt&&e.texStorage2D(s.TEXTURE_2D,S,at,Et[0].width,Et[0].height);for(let W=0,B=Et.length;W<B;W++)nt=Et[W],pt?mt&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,nt.width,nt.height,_t,O,nt.data):e.texImage2D(s.TEXTURE_2D,W,at,nt.width,nt.height,0,_t,O,nt.data);T.generateMipmaps=!1}else pt?(wt&&e.texStorage2D(s.TEXTURE_2D,S,at,st.width,st.height),mt&&ue(T,st,_t,O)):e.texImage2D(s.TEXTURE_2D,0,at,st.width,st.height,0,_t,O,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,S,at,Et[0].width,Et[0].height,st.depth);for(let W=0,B=Et.length;W<B;W++)if(nt=Et[W],T.format!==Yi)if(_t!==null)if(pt){if(mt)if(T.layerUpdates.size>0){let tt=zf(nt.width,nt.height,T.format,T.type);for(let F of T.layerUpdates){let ct=nt.data.subarray(F*tt/nt.data.BYTES_PER_ELEMENT,(F+1)*tt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,F,nt.width,nt.height,1,_t,ct)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,nt.width,nt.height,st.depth,_t,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,at,nt.width,nt.height,st.depth,0,nt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,nt.width,nt.height,st.depth,_t,O,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,at,nt.width,nt.height,st.depth,0,_t,O,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pt&&wt&&e.texStorage2D(s.TEXTURE_2D,S,at,Et[0].width,Et[0].height);for(let W=0,B=Et.length;W<B;W++)nt=Et[W],T.format!==Yi?_t!==null?pt?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,nt.width,nt.height,_t,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,at,nt.width,nt.height,0,nt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?mt&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,nt.width,nt.height,_t,O,nt.data):e.texImage2D(s.TEXTURE_2D,W,at,nt.width,nt.height,0,_t,O,nt.data)}else if(T.isDataArrayTexture)if(pt){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,S,at,st.width,st.height,st.depth),mt)if(T.layerUpdates.size>0){let W=zf(st.width,st.height,T.format,T.type);for(let B of T.layerUpdates){let tt=st.data.subarray(B*W/st.data.BYTES_PER_ELEMENT,(B+1)*W/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,B,st.width,st.height,1,_t,O,tt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,O,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,_t,O,st.data);else if(T.isData3DTexture)pt?(wt&&e.texStorage3D(s.TEXTURE_3D,S,at,st.width,st.height,st.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,O,st.data)):e.texImage3D(s.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,_t,O,st.data);else if(T.isFramebufferTexture){if(wt)if(pt)e.texStorage2D(s.TEXTURE_2D,S,at,st.width,st.height);else{let W=st.width,B=st.height;for(let tt=0;tt<S;tt++)e.texImage2D(s.TEXTURE_2D,tt,at,W,B,0,_t,O,null),W>>=1,B>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let W=s.canvas;if(W.hasAttribute("layoutsubtree")||W.setAttribute("layoutsubtree","true"),st.parentNode!==W){W.appendChild(st),d.add(T),W.onpaint=B=>{let tt=B.changedElements;for(let F of d)tt.includes(F.image)&&(F.needsUpdate=!0)},W.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,st);else{let tt=s.RGBA,F=s.RGBA,ct=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,tt,F,ct,st)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Et.length>0){if(pt&&wt){let W=Vt(Et[0]);e.texStorage2D(s.TEXTURE_2D,S,at,W.width,W.height)}for(let W=0,B=Et.length;W<B;W++)nt=Et[W],pt?mt&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t,O,nt):e.texImage2D(s.TEXTURE_2D,W,at,_t,O,nt);T.generateMipmaps=!1}else if(pt){if(wt){let W=Vt(st);e.texStorage2D(s.TEXTURE_2D,S,at,W.width,W.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,O,st)}else e.texImage2D(s.TEXTURE_2D,0,at,_t,O,st);w(T)&&T.mipmapsAutoUpdate===!0&&y(ft),bt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function N(P,T,q){if(T.image.length!==6)return;let ft=Ut(P,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let Mt=n.get(ut);if(ut.version!==Mt.__version||ft===!0){e.activeTexture(s.TEXTURE0+q);let bt=Se.getPrimaries(Se.workingColorSpace),J=T.colorSpace===ws?null:Se.getPrimaries(T.colorSpace),st=T.colorSpace===ws||bt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,at=[];for(let F=0;F<6;F++)!_t&&!O?at[F]=v(T.image[F],!0,i.maxCubemapSize):at[F]=O?T.image[F].image:T.image[F],at[F]=Dt(T,at[F]);let nt=at[0],Et=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),wt=E(T.internalFormat,Et,pt,T.normalized,T.colorSpace),mt=T.isVideoTexture!==!0,S=Mt.__version===void 0||ft===!0,W=ut.dataReady,B=b(T,nt);Kt(s.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(wt=x(T.format===bs,T.type),S)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,nt.width,nt.height);else for(let F=0;F<6;F++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,wt,nt.width,nt.height,0,Et,pt,null)}else if(_t){mt&&S&&e.texStorage2D(s.TEXTURE_CUBE_MAP,B,wt,nt.width,nt.height);for(let F=0;F<6;F++){tt=at[F].mipmaps;for(let ct=0;ct<tt.length;ct++){let xt=tt[ct];T.format!==Yi?Et!==null?mt?W&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct,0,0,xt.width,xt.height,Et,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct,wt,xt.width,xt.height,0,xt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct,0,0,xt.width,xt.height,Et,pt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct,wt,xt.width,xt.height,0,Et,pt,xt.data)}}}else{if(tt=T.mipmaps,mt&&S){tt.length>0&&B++;let F=Vt(at[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,B,wt,F.width,F.height)}for(let F=0;F<6;F++)if(O){mt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,at[F].width,at[F].height,Et,pt,at[F].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,wt,at[F].width,at[F].height,0,Et,pt,at[F].data);for(let ct=0;ct<tt.length;ct++){let Pt=tt[ct].image[F].image;mt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct+1,0,0,Pt.width,Pt.height,Et,pt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct+1,wt,Pt.width,Pt.height,0,Et,pt,Pt.data)}}else{mt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Et,pt,at[F]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,wt,Et,pt,at[F]);for(let ct=0;ct<tt.length;ct++){let xt=tt[ct];mt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct+1,0,0,Et,pt,xt.image[F]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct+1,wt,Et,pt,xt.image[F])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Mt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function gt(P,T,q,ft,ut,Mt){let bt=r.convert(q.format,q.colorSpace),J=r.convert(q.type),st=E(q.internalFormat,bt,J,q.normalized,q.colorSpace),_t=n.get(T),O=n.get(q);if(O.__renderTarget=T,!_t.__hasExternalTextures){let at=Math.max(1,T.width>>Mt),nt=Math.max(1,T.height>>Mt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,st,at,nt,T.depth,0,bt,J,null):e.texImage2D(ut,Mt,st,at,nt,0,bt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,ut,O.__webglTexture,0,Ht(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,ut,O.__webglTexture,Mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(P,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let ft=T.depthTexture,ut=ft&&ft.isDepthTexture?ft.type:null,Mt=x(T.stencilBuffer,ut),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(T),Mt,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(T),Mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,P)}else{let ft=T.textures;for(let ut=0;ut<ft.length;ut++){let Mt=ft[ut],bt=r.convert(Mt.format,Mt.colorSpace),J=r.convert(Mt.type),st=E(Mt.internalFormat,bt,J,Mt.normalized,Mt.colorSpace);vt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(T),st,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(T),st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(P,T,q){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(T.depthTexture);ut.__renderTarget=T;let Mt=ft?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),ft?St(T.depthTexture,0):yt(T.depthTexture,0);let bt=ut.__webglTexture,J=Ht(T),st=ft?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,_t=T.depthTexture.format===bs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===xs)vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,st,bt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,_t,st,bt,0);else if(T.depthTexture.format===bs)vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,st,bt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,_t,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(P){let T=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",ut)};ft.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=ft}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Bt(T.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],P,0):Bt(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=s.createRenderbuffer(),Lt(T.__webglDepthbuffer[ft],P,!1);else{let ut=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Lt(T.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(P,T,q){let ft=n.get(P);T!==void 0&&gt(ft.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&At(P)}function qt(P){let T=P.texture,q=n.get(P),ft=n.get(T);P.addEventListener("dispose",z),I(P);let ut=P.textures,Mt=P.isWebGLCubeRenderTarget===!0,bt=ut.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=T.version,o.memory.textures++),Mt){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let st=0;st<T.mipmaps.length;st++)q.__webglFramebuffer[J][st]=s.createFramebuffer()}else q.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)q.__webglFramebuffer[J]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(bt)for(let J=0,st=ut.length;J<st;J++){let _t=n.get(ut[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<ut.length;J++){let st=ut[J];q.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let _t=r.convert(st.format,st.colorSpace),O=r.convert(st.type),at=E(st.internalFormat,_t,O,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),nt=Ht(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,at,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,q.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)gt(q.__webglFramebuffer[J][st],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,st);else gt(q.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let J=0,st=ut.length;J<st;J++){let _t=ut[J],O=n.get(_t),at=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,O.__webglTexture),Kt(at,_t),gt(q.__webglFramebuffer,P,_t,s.COLOR_ATTACHMENT0+J,at,0),w(_t)&&y(at)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,ft.__webglTexture),Kt(J,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)gt(q.__webglFramebuffer[st],P,T,s.COLOR_ATTACHMENT0,J,st);else gt(q.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,J,0);w(T)?y(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&At(P)}function k(P){let T=P.textures;for(let q=0,ft=T.length;q<ft;q++){let ut=T[q];if(w(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=M(P),bt=n.get(ut).__webglTexture;e.bindTexture(Mt,bt),y(Mt),e.unbindTexture()}}}let Yt=[];function te(P){if(P.samples>0){if(vt(P)===!1){let T=P.textures,q=P.width,ft=P.height,ut=s.COLOR_BUFFER_BIT,Mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(P),J=T.length>1;if(J)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let O=n.get(T[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,q,ft,0,0,q,ft,ut,s.NEAREST),l===!0&&(Yt.length=0,Yt.push(s.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Yt.push(Mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let O=n.get(T[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ht(P){return Math.min(i.maxSamples,P.samples)}function vt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Jt(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Dt(P,T){let q=P.colorSpace,ft=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ha&&q!==ws&&(Se.getTransfer(q)===Re?(ft!==Yi||ut!==xi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",q)),T}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=L,this.getTextureUnits=rt,this.setTextureUnits=It,this.setTexture2D=yt,this.setTexture2DArray=Tt,this.setTexture3D=Ct,this.setTextureCube=St,this.rebindTextures=Qt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=vt,this.dispose=Z}function H1(s,t){function e(n,i=ws){let r,o=Se.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===kc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return s.BYTE;if(n===wf)return s.SHORT;if(n===Eo)return s.UNSIGNED_SHORT;if(n===Bc)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===Xi)return s.FLOAT;if(n===qi)return s.HALF_FLOAT;if(n===Af)return s.ALPHA;if(n===Cf)return s.RGB;if(n===Yi)return s.RGBA;if(n===xs)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===Rf)return s.RED;if(n===Vc)return s.RED_INTEGER;if(n===js)return s.RG;if(n===Gc)return s.RG_INTEGER;if(n===Hc)return s.RGBA_INTEGER;if(n===Ra||n===Pa||n===Ia||n===La)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Kc||n===Zc||n===Jc||n===Qc||n===Da||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Kc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===fu||n===du)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===iu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===su)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ru)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ou)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===au)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fu)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===du)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pu||n===mu||n===gu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pu)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===xu||n===Na||n===vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function Y1(s,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Uf(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,v,w,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),d(p,_)):_.isMeshPhongMaterial?(r(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),h(p,_),_.isMeshPhysicalMaterial&&f(p,_,y)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,v,w):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Yn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Yn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=t.get(_),w=v.envMap,y=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(R0),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,w){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=w*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function h(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Yn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let v=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $1(s,t,e,n){let i={},r={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,w){let y=i[v.id];y===void 0&&(m(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",p));let M=w.program;n.updateUBOMapping(v,M);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let w=s.createBuffer(),y=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(v){let w=i[v.id],y=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=y.length;E<x;E++){let b=y[E];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],E,I,M);else u(b,E,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,w,y,M){if(h(v,w,y,M)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],U=g(R,!0);d(R,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function h(v,w,y,M){let E=v.value,x=w+"_"+y;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);let b=M[x],I=!1;for(let R=0;R<E.length;R++)f(E[R],b,R)===!0&&(I=!0);return I}return f(E,M,x)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let M=w[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let w=v.uniforms,y=0,M=16;for(let x=0,b=w.length;x<b;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=I.length;R<U;R++){let z=I[R],K=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(w[x])||Array.isArray(z.value),Z=y;for(let H=0,ot=K.length;H<ot;H++){let j=K[H],L=g(j,D),rt=y%M,It=rt%L.boundary,kt=rt+It;y+=It,kt!==0&&M-kt<L.storage&&(y+=M-kt),H===0&&(Z=y),y+=L.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((y-Z)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Z}}let E=y%M;return E>0&&(y+=M-E),v.__size=y,v.__cache={},this}function g(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let w=v.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function _(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:_}}function Z1(){return is===null&&(is=new dc(K1,16,16,js,qi),is.name="DFG_LUT",is.minFilter=vn,is.magFilter=vn,is.wrapS=ji,is.wrapT=ji,is.generateMipmaps=!1,is.needsUpdate=!0),is}var dv,pv,mv,gv,_v,xv,vv,yv,Sv,Mv,bv,wv,Tv,Ev,Av,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Fv,Ov,Uv,Bv,kv,zv,Vv,Gv,Hv,Wv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,jv,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,_y,xy,vy,yy,Sy,My,by,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Oy,Uy,By,ky,zy,Vy,Gy,Hy,Wy,Xy,qy,Yy,$y,Ky,Zy,Jy,Qy,jy,tS,eS,nS,iS,sS,rS,oS,aS,lS,cS,uS,hS,fS,dS,pS,mS,gS,_S,xS,vS,yS,SS,MS,bS,wS,TS,ES,AS,CS,RS,PS,IS,LS,DS,NS,FS,OS,US,BS,kS,zS,VS,GS,HS,WS,XS,me,Ot,ss,yu,qS,y0,Ba,Qm,QS,jS,S0,M0,tM,eM,nM,Mu,dM,b0,w0,T0,E0,A0,C0,n0,i0,s0,r0,o0,Wf,Xf,qf,Gf,Ao,n1,i1,c0,a1,Su,d1,m1,_1,v1,S1,w1,$f,Kf,L1,O1,U1,B1,k1,x0,Oa,Hf,W1,X1,Zf,Jf,q1,R0,K1,is,bu,za=Wn(()=>{Vf();Vf();dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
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
#endif`,yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ev=`#ifdef USE_IRIDESCENCE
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
#endif`,Av=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ov=`#define PI 3.141592653589793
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
} // validated`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jv=`#ifdef USE_GRADIENTMAP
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
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cy=`PhysicalMaterial material;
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
#endif`,uy=`uniform sampler2D dfgLUT;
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
}`,hy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,py=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,tS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eS=`#ifdef USE_SKINNING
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
#endif`,nS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oS=`#ifdef USE_TRANSMISSION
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
#endif`,aS=`#ifdef USE_TRANSMISSION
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dS=`uniform sampler2D t2D;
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform float backgroundBlurriness;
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
}`,gS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_S=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`#include <common>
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
}`,vS=`#if DEPTH_PACKING == 3200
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
}`,yS=`#define DISTANCE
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
}`,SS=`#define DISTANCE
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`uniform float scale;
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
}`,TS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,AS=`uniform vec3 diffuse;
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
}`,CS=`#define LAMBERT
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
}`,RS=`#define LAMBERT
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
}`,PS=`#define MATCAP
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
}`,IS=`#define MATCAP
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
}`,LS=`#define NORMAL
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
}`,DS=`#define NORMAL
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
}`,NS=`#define PHONG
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
}`,FS=`#define PHONG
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
}`,OS=`#define STANDARD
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
}`,US=`#define STANDARD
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
}`,BS=`#define TOON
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
}`,kS=`#define TOON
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
}`,zS=`uniform float size;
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
}`,VS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,HS=`uniform vec3 color;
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
}`,WS=`uniform float rotation;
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
}`,XS=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:dv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:_v,alphatest_pars_fragment:xv,aomap_fragment:vv,aomap_pars_fragment:yv,batching_pars_vertex:Sv,batching_vertex:Mv,begin_vertex:bv,beginnormal_vertex:wv,bsdfs:Tv,iridescence_fragment:Ev,bumpmap_pars_fragment:Av,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Fv,common:Ov,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Bv,displacementmap_vertex:kv,emissivemap_fragment:zv,emissivemap_pars_fragment:Vv,colorspace_fragment:Gv,colorspace_pars_fragment:Hv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:Yv,envmap_physical_pars_fragment:sy,envmap_vertex:$v,fog_vertex:Kv,fog_pars_vertex:Zv,fog_fragment:Jv,fog_pars_fragment:Qv,gradientmap_pars_fragment:jv,lightmap_pars_fragment:ty,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:ry,lights_toon_pars_fragment:oy,lights_phong_fragment:ay,lights_phong_pars_fragment:ly,lights_physical_fragment:cy,lights_physical_pars_fragment:uy,lights_fragment_begin:hy,lights_fragment_maps:fy,lights_fragment_end:dy,lightprobes_pars_fragment:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:xy,map_fragment:vy,map_pars_fragment:yy,map_particle_fragment:Sy,map_particle_pars_fragment:My,metalnessmap_fragment:by,metalnessmap_pars_fragment:wy,morphinstance_vertex:Ty,morphcolor_vertex:Ey,morphnormal_vertex:Ay,morphtarget_pars_vertex:Cy,morphtarget_vertex:Ry,normal_fragment_begin:Py,normal_fragment_maps:Iy,normal_pars_fragment:Ly,normal_pars_vertex:Dy,normal_vertex:Ny,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:By,iridescence_pars_fragment:ky,opaque_fragment:zy,packing:Vy,premultiplied_alpha_fragment:Gy,project_vertex:Hy,dithering_fragment:Wy,dithering_pars_fragment:Xy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:Jy,skinbase_vertex:Qy,skinning_pars_vertex:jy,skinning_vertex:tS,skinnormal_vertex:eS,specularmap_fragment:nS,specularmap_pars_fragment:iS,tonemapping_fragment:sS,tonemapping_pars_fragment:rS,transmission_fragment:oS,transmission_pars_fragment:aS,uv_pars_fragment:lS,uv_pars_vertex:cS,uv_vertex:uS,worldpos_vertex:hS,background_vert:fS,background_frag:dS,backgroundCube_vert:pS,backgroundCube_frag:mS,cube_vert:gS,cube_frag:_S,depth_vert:xS,depth_frag:vS,distance_vert:yS,distance_frag:SS,equirect_vert:MS,equirect_frag:bS,linedashed_vert:wS,linedashed_frag:TS,meshbasic_vert:ES,meshbasic_frag:AS,meshlambert_vert:CS,meshlambert_frag:RS,meshmatcap_vert:PS,meshmatcap_frag:IS,meshnormal_vert:LS,meshnormal_frag:DS,meshphong_vert:NS,meshphong_frag:FS,meshphysical_vert:OS,meshphysical_frag:US,meshtoon_vert:BS,meshtoon_frag:kS,points_vert:zS,points_frag:VS,shadow_vert:GS,shadow_frag:HS,sprite_vert:WS,sprite_frag:XS},Ot={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ss={basic:{uniforms:Dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Dn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Dn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Dn([Ot.points,Ot.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Dn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Dn([Ot.common,Ot.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Dn([Ot.sprite,Ot.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Dn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Dn([Ot.lights,Ot.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ss.physical={uniforms:Dn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};yu={r:0,b:0,g:0},qS=new Ge,y0=new ae;y0.set(-1,0,0,0,1,0,0,0,1);Ba=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new So(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Ar});r.uniforms.tEquirect.value=e;let o=new ii(i,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=vn),new Mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Qm=256,QS=3,jS=20,S0=256,M0=16,tM=3,eM=new Q,nM=new se,Mu=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new ii(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=eM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(nM));let p=new Mo(n,i,u);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qm,Ym(t))}_fromTexture(t,e){t.mapping===Rr||t.mapping===To?this._setSize(t.image.length===0?Qm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jm(t,!1,!1),n=Math.log2(t)-QS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rr||t.mapping===To?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iM(),this._integrationMaterial=sM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/M0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-tM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};dM={[mf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[xf]:"ACES_FILMIC_TONE_MAPPING",[yf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};b0=new qn,w0=new Ss(1,1),T0=new ba(1),E0=new ma,A0=new hc,C0=new Sa,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),o0=new Float32Array(4);Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}},Xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Gf=/(\w+)(\])?(\[|\.)?/g;Ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);e1(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};n1=37297,i1=0;c0=new ae;a1={[mf]:"Linear",[gf]:"Reinhard",[_f]:"Cineon",[xf]:"ACESFilmic",[yf]:"AgX",[Sf]:"Neutral",[vf]:"Custom"};Su=new Q;d1=/^[ \t]*#include +<([\w\d./]+)>/gm;m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_1={[Aa]:"SHADOWMAP_TYPE_PCF",[bo]:"SHADOWMAP_TYPE_VSM"};v1={[To]:"ENVMAP_MODE_REFRACTION"};S1={[pf]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Lm]:"ENVMAP_BLENDING_ADD"};w1=0,$f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kf(t),e.set(t,n)),n}},Kf=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};L1=0;O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`,B1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],k1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],x0=new Ge,Oa=new Q,Hf=new Q;W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends ts{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,g=typeof XRWebGLBinding<"u",p=new Zf,_={},v=e.getContextAttributes(),w=null,y=null,M=[],E=[],x=new be,b=null,I=null,R=new Xn;R.viewport=new qe;let U=new Xn;U.viewport=new qe;let z=[R,U],K=new Nc,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=M[et];return yt===void 0&&(yt=new vo,M[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=M[et];return yt===void 0&&(yt=new vo,M[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=M[et];return yt===void 0&&(yt=new vo,M[et]=yt),yt.getHandSpace()};function Y(et){let yt=E.indexOf(et.inputSource);if(yt===-1)return;let Tt=M[yt];Tt!==void 0&&(Tt.update(et.inputSource,et.frame,c||o),Tt.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ot);for(let et=0;et<M.length;et++){let yt=E[et];yt!==null&&(E[et]=null,M[et].disconnect(yt))}D=null,Z=null,p.reset();for(let et in _)delete _[et];if(t.setRenderTarget(w),f=null,h=null,d=null,i=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ct=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?bs:xs,Ct=v.stencil?Pr:Wi);let Ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ft),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new gi(h.textureWidth,h.textureHeight,{format:Yi,type:xi,depthTexture:new Ss(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(et){for(let yt=0;yt<et.removed.length;yt++){let Tt=et.removed[yt],Ct=E.indexOf(Tt);Ct>=0&&(E[Ct]=null,M[Ct].disconnect(Tt))}for(let yt=0;yt<et.added.length;yt++){let Tt=et.added[yt],Ct=E.indexOf(Tt);if(Ct===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=E.length){E.push(Tt),Ct=Ft;break}else if(E[Ft]===null){E[Ft]=Tt,Ct=Ft;break}if(Ct===-1)break}let St=M[Ct];St&&St.connect(Tt)}}function j(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let yt=et.near,Tt=et.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),K.near=U.near=R.near=yt,K.far=U.far=R.far=Tt,(D!==K.near||Z!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),D=K.near,Z=K.far),K.layers.mask=et.layers.mask|6,R.layers.mask=K.layers.mask&-5,U.layers.mask=K.layers.mask&-3;let Ct=et.parent,St=K.cameras;j(K,Ct);for(let Ft=0;Ft<St.length;Ft++)j(St[Ft],Ct);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),L(et,K,Ct)};function L(et,yt,Tt){Tt===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(Tt.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=lc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(et){return _[et]};let rt=null;function It(et,yt){if(u=yt.getViewerPose(c||o),m=yt,u!==null){let Tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;Tt.length!==K.cameras.length&&(K.cameras.length=0,Ct=!0);for(let Nt=0;Nt<Tt.length;Nt++){let Kt=Tt[Nt],Ut=null;if(f!==null)Ut=f.getViewport(Kt);else{let ue=d.getViewSubImage(h,Kt);Ut=ue.viewport,Nt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(y))}let zt=z[Nt];zt===void 0&&(zt=new Xn,zt.layers.enable(Nt),zt.viewport=new qe,z[Nt]=zt),zt.matrix.fromArray(Kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Nt===0&&(K.matrix.copy(zt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ct===!0&&K.cameras.push(zt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Nt=d.getDepthInformation(Tt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,i.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Tt.length;Nt++){let Kt=Tt[Nt].camera;if(Kt){let Ut=_[Kt];Ut||(Ut=new wa,_[Kt]=Ut);let zt=d.getCameraImage(Kt);Ut.sourceTexture=zt}}}}for(let Tt=0;Tt<M.length;Tt++){let Ct=E[Tt],St=M[Tt];Ct!==null&&St!==void 0&&St.update(Ct,yt,c||o)}rt&&rt(et,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),m=null}let kt=new v0;kt.setAnimationLoop(It),this.setAnimationLoop=function(et){rt=et},this.dispose=function(){}}},q1=new Ge,R0=new ae;R0.set(-1,0,0,0,1,0,0,0,1);K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;bu=class{constructor(t={}){let{canvas:e=Hm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=f,p=new Set([Hc,Gc,Vc]),_=new Set([xi,Wi,Eo,Pr,kc,zc]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,E=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,K=null,D=null,Z=null;this._outputColorSpace=pi;let Y=0,H=0,ot=null,j=-1,L=null,rt=new qe,It=new qe,kt=null,et=new se(0),yt=0,Tt=e.width,Ct=e.height,St=1,Ft=null,ve=null,Nt=new qe(0,0,Tt,Ct),Kt=new qe(0,0,Tt,Ct),Ut=!1,zt=new Er,ue=new pc,he=!1,N=!1,gt=new Ge,Lt=new Q,Bt=new qe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function qt(){return ot===null?St:1}let k=n;function Yt(A,V){return e.getContext(A,V)}let te,Ht,vt,Jt,Dt,Vt,P,T,q,ft,ut,Mt,bt,J,st,_t,O,at,nt,Et,pt,wt,mt;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",F,!1),k===null){let V="webgl2";if(k=Yt(V,A),k===null)throw Yt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}S()}catch(A){throw e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",F,!1),oe("WebGLRenderer: "+A.message),A}function S(){te=new aM(k),te.init(),pt=new H1(k,te),Ht=new ZS(k,te,t,pt),vt=new V1(k,te),Ht.reversedDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),K=k.createFramebuffer(),D=k.createFramebuffer(),Z=k.createFramebuffer(),Jt=new uM(k),Dt=new A1,Vt=new G1(k,te,vt,Dt,Ht,pt,Jt),P=new oM(R),T=new fv(k),wt=new $S(k,T),q=new lM(k,T,Jt,wt),ft=new fM(k,q,T,wt,Jt),at=new hM(k,Ht,Vt),st=new JS(Dt),ut=new E1(R,P,te,Ht,wt,st),Mt=new Y1(R,Dt),bt=new R1,J=new F1(te),O=new YS(R,P,vt,ft,m,l),_t=new z1(R,ft,Ht),mt=new $1(k,Jt,Ht,vt),nt=new KS(k,te,Jt),Et=new cM(k,te,Jt),Jt.programs=ut.programs,R.capabilities=Ht,R.extensions=te,R.properties=Dt,R.renderLists=bt,R.shadowMap=_t,R.state=vt,R.info=Jt}g!==xi&&(I=new pM(g,e.width,e.height,a,i,r));let W=new Jf(R,k);this.xr=W,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A!==void 0&&(St=A,this.setSize(Tt,Ct,!1))},this.getSize=function(A){return A.set(Tt,Ct)},this.setSize=function(A,V,it=!0){if(W.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=A,Ct=V,e.width=Math.floor(A*St),e.height=Math.floor(V*St),it===!0&&(e.style.width=A+"px",e.style.height=V+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Tt*St,Ct*St).floor()},this.setDrawingBufferSize=function(A,V,it){Tt=A,Ct=V,St=it,e.width=Math.floor(A*it),e.height=Math.floor(V*it),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(g===xi){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,V,it,$){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,V,it,$),vt.viewport(rt.copy(Nt).multiplyScalar(qt()).round())},this.getScissor=function(A){return A.copy(Kt)},this.setScissor=function(A,V,it,$){A.isVector4?Kt.set(A.x,A.y,A.z,A.w):Kt.set(A,V,it,$),vt.scissor(It.copy(Kt).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(A){vt.setScissorTest(Ut=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,it=!0){let $=0;if(A){let C=!1;if(ot!==null){let G=ot.texture.format;C=p.has(G)}if(C){let G=ot.texture.type,X=_.has(G),lt=O.getClearColor(),ht=O.getClearAlpha(),Rt=lt.r,ee=lt.g,fe=lt.b;X?(v[0]=Rt,v[1]=ee,v[2]=fe,v[3]=ht,k.clearBufferuiv(k.COLOR,0,v)):(w[0]=Rt,w[1]=ee,w[2]=fe,w[3]=ht,k.clearBufferiv(k.COLOR,0,w))}else $|=k.COLOR_BUFFER_BIT}V&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",F,!1),O.dispose(),bt.dispose(),J.dispose(),Vt.dispose(),Dt.dispose(),P.dispose(),ft.dispose(),q.dispose(),wt.dispose(),mt.dispose(),ut.dispose(),W.dispose(),W.removeEventListener("sessionstart",Zt),W.removeEventListener("sessionend",dt),pe.stop()};function B(A){A.preventDefault(),Ff("WebGLRenderer: Context Lost."),U=!0}function tt(){Ff("WebGLRenderer: Context Restored."),U=!1;let A=Jt.autoReset,V=_t.enabled,it=_t.autoUpdate,$=_t.needsUpdate,C=_t.type;S(),Jt.autoReset=A,_t.enabled=V,_t.autoUpdate=it,_t.needsUpdate=$,_t.type=C}function F(A){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){let V=A.target;V.removeEventListener("dispose",ct),xt(V)}function xt(A){Pt(A),Dt.remove(A)}function Pt(A){let V=Dt.get(A).programs;V!==void 0&&(V.forEach(function(it){ut.releaseProgram(it)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,it,$,C,G){V===null&&(V=At);let X=C.isMesh&&C.matrixWorld.determinantAffine()<0,lt=ni(A,V,it,$,C);vt.setMaterial($,X);let ht=it.index,Rt=1;if($.wireframe===!0){if(ht=q.getWireframeAttribute(it),ht===void 0)return;Rt=2}let ee=it.drawRange,fe=it.attributes.position,Wt=ee.start*Rt,ye=(ee.start+ee.count)*Rt;G!==null&&(Wt=Math.max(Wt,G.start*Rt),ye=Math.min(ye,(G.start+G.count)*Rt)),ht!==null?(Wt=Math.max(Wt,0),ye=Math.min(ye,ht.count)):fe!=null&&(Wt=Math.max(Wt,0),ye=Math.min(ye,fe.count));let nn=ye-Wt;if(nn<0||nn===1/0)return;wt.setup(C,$,lt,it,ht);let Be,Oe=nt;if(ht!==null&&(Be=T.get(ht),Oe=Et,Oe.setIndex(Be)),C.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*qt()),Oe.setMode(k.LINES)):Oe.setMode(k.TRIANGLES);else if(C.isLine){let Cn=$.linewidth;Cn===void 0&&(Cn=1),vt.setLineWidth(Cn*qt()),C.isLineSegments?Oe.setMode(k.LINES):C.isLineLoop?Oe.setMode(k.LINE_LOOP):Oe.setMode(k.LINE_STRIP)}else C.isPoints?Oe.setMode(k.POINTS):C.isSprite&&Oe.setMode(k.TRIANGLES);if(C.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Oe.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let Cn=C._multiDrawStarts,Xt=C._multiDrawCounts,Hn=C._multiDrawCount,Ce=ht?T.get(ht).bytesPerElement:1,_r=Dt.get($).currentProgram.getUniforms();for(let Rn=0;Rn<Hn;Rn++)_r.setValue(k,"_gl_DrawID",Rn),Oe.render(Cn[Rn]/Ce,Xt[Rn])}else if(C.isInstancedMesh)Oe.renderInstances(Wt,nn,C.count);else if(it.isInstancedBufferGeometry){let Cn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Xt=Math.min(it.instanceCount,Cn);Oe.renderInstances(Wt,nn,Xt)}else Oe.render(Wt,nn)};function ne(A,V,it,$){z!==null&&A.isNodeMaterial&&z.setObject($,A),he===!0&&st.setState(A,it,!1),A.transparent===!0&&A.side===es&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Ze(A,V,$),A.side=Qs,A.needsUpdate=!0,Ze(A,V,$),A.side=es):Ze(A,V,$)}this.compile=function(A,V,it=null){it===null&&(it=A),z!==null&&z.renderStart(A,V,it),E=J.get(it),E.init(V),b.push(E),it.traverseVisible(function(C){C.isLight&&C.layers.test(V.layers)&&(E.pushLight(C),C.castShadow&&E.pushShadow(C))}),A!==it&&A.traverseVisible(function(C){C.isLight&&C.layers.test(V.layers)&&(E.pushLight(C),C.castShadow&&E.pushShadow(C))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),N=this.localClippingEnabled,he=st.init(this.clippingPlanes,N),he===!0&&st.setGlobalState(this.clippingPlanes,V),z!==null&&_t.render(E.state.shadowsArray,it,V);let $=new Set;return A.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let G=C.material;if(G)if(Array.isArray(G))for(let X=0;X<G.length;X++){let lt=G[X];ne(lt,it,V,C),$.add(lt)}else ne(G,it,V,C),$.add(G)}),E=b.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(A,V,it=null){let $=this.compile(A,V,it);return new Promise(C=>{function G(){if($.forEach(function(X){let ht=Dt.get(X).currentProgram;(ht===void 0||ht.isReady())&&$.delete(X)}),$.size===0){C(A);return}setTimeout(G,10)}te.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let $t=null;function jt(A){$t&&$t(A)}function Zt(){pe.stop()}function dt(){pe.start()}let pe=new v0;pe.setAnimationLoop(jt),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(A){$t=A,W.setAnimationLoop(A),A===null?pe.stop():pe.start()},W.addEventListener("sessionstart",Zt),W.addEventListener("sessionend",dt),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(A,V);let it=W.enabled===!0&&W.isPresenting===!0,$=I!==null&&(ot===null||it)&&I.begin(R,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(V),V=W.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,ot),E=J.get(A,b.length),E.init(V),E.state.textureUnits=Vt.getTextureUnits(),b.push(E),gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ue.setFromArrayCamera(V):zt.setFromProjectionMatrix(gt,Ri,V.reversedDepth),N=this.localClippingEnabled,he=st.init(this.clippingPlanes,N),M=bt.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let X=R.xr.getDepthSensingMesh();X!==null&&ce(X,V,-1/0,R.sortObjects)}ce(A,V,0,R.sortObjects),M.finish(),z!==null&&z.updateLights(E.state.lightsArray),R.sortObjects===!0&&M.sort(Ft,ve),Qt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Qt&&O.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&st.beginShadows();let C=E.state.shadowsArray;if(_t.render(C,A,V),he===!0&&st.endShadows(),($&&I.hasRenderPass())===!1){let X=M.opaque,lt=M.transmissive;if(E.setupLights(),V.isArrayCamera){let ht=V.cameras;if(lt.length>0)for(let Rt=0,ee=ht.length;Rt<ee;Rt++){let fe=ht[Rt];Le(X,lt,A,fe)}Qt&&O.render(A);for(let Rt=0,ee=ht.length;Rt<ee;Rt++){let fe=ht[Rt];ze(M,A,fe,fe.viewport)}}else lt.length>0&&Le(X,lt,A,V),Qt&&O.render(A),ze(M,A,V)}ot!==null&&H===0&&(Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot)),$&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),wt.resetDefaultState(),j=-1,L=null,b.pop(),b.length>0?(E=b[b.length-1],Vt.setTextureUnits(E.state.textureUnits),he===!0&&st.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,z!==null&&z.renderEnd()};function ce(A,V,it,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)it=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let X=V.isArrayCamera?ue:zt;if(!A.frustumCulled||A.intersectsFrustum(X)){$&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let lt=ft.update(A),ht=A.material;ht.visible&&M.push(A,lt,ht,it,Bt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let X=V.isArrayCamera?ue:zt;if(!A.frustumCulled||A.intersectsFrustum(X)){let lt=ft.update(A),ht=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Bt.copy(lt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(ht)){let Rt=lt.groups;for(let ee=0,fe=Rt.length;ee<fe;ee++){let Wt=Rt[ee],ye=ht[Wt.materialIndex];ye&&ye.visible&&M.push(A,lt,ye,it,Bt.z,Wt,V)}}else ht.visible&&M.push(A,lt,ht,it,Bt.z,null,V)}}}let G=A.children;for(let X=0,lt=G.length;X<lt;X++)ce(G[X],V,it,$)}function ze(A,V,it,$){let{opaque:C,transmissive:G,transparent:X}=A;E.setupLightsView(it),he===!0&&st.setGlobalState(R.clippingPlanes,it),$&&vt.viewport(rt.copy($)),C.length>0&&Ae(C,V,it),G.length>0&&Ae(G,V,it),X.length>0&&Ae(X,V,it),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Le(A,V,it,$){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Wt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new gi(1,1,{generateMipmaps:!0,type:Wt?qi:xi,minFilter:Ms,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let G=E.state.transmissionRenderTarget[$.id],X=$.viewport||rt;G.setSize(X.z*R.transmissionResolutionScale,X.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),ht=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(G),R.getClearColor(et),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),Qt&&O.render(it);let ee=R.toneMapping;R.toneMapping=ns;let fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),he===!0&&st.setGlobalState(R.clippingPlanes,$),Ae(A,it,$),Vt.updateMultisampleRenderTarget(G),Vt.updateRenderTargetMipmap(G),te.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ye=0,nn=V.length;ye<nn;ye++){let Be=V[ye],{object:Oe,geometry:Cn,material:Xt,group:Hn}=Be;if(Xt.side===es&&Oe.layers.test($.layers)){let Ce=Xt.side;Xt.side=Yn,Xt.needsUpdate=!0,De(Oe,it,$,Cn,Xt,Hn),Xt.side=Ce,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Vt.updateMultisampleRenderTarget(G),Vt.updateRenderTargetMipmap(G))}R.setRenderTarget(lt,ht,Rt),R.setClearColor(et,yt),fe!==void 0&&($.viewport=fe),R.toneMapping=ee}function Ae(A,V,it){let $=V.isScene===!0?V.overrideMaterial:null;for(let C=0,G=A.length;C<G;C++){let X=A[C],{object:lt,geometry:ht,group:Rt}=X,ee=X.material;ee.allowOverride===!0&&$!==null&&(ee=$),lt.layers.test(it.layers)&&De(lt,V,it,ht,ee,Rt)}}function De(A,V,it,$,C,G){z!==null&&C.isNodeMaterial&&z.setObject(A,C),A.onBeforeRender(R,V,it,$,C,G),A.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),C.onBeforeRender(R,V,it,$,A,G),C.transparent===!0&&C.side===es&&C.forceSinglePass===!1?(C.side=Yn,C.needsUpdate=!0,R.renderBufferDirect(it,V,$,C,A,G),C.side=Qs,C.needsUpdate=!0,R.renderBufferDirect(it,V,$,C,A,G),C.side=es):R.renderBufferDirect(it,V,$,C,A,G),A.onAfterRender(R,V,it,$,C,G)}function Ne(A){let V=0;for(let it of A)it.texture!==null&&V++;return V}function Ze(A,V,it){V.isScene!==!0&&(V=At);let $=Dt.get(A),C=E.state.lights,G=E.state.shadowsArray,X=C.state.version,lt=ut.getParameters(A,C.state,G,V,it,E.state.lightProbeGridArray),ht=ut.getProgramCacheKey(lt),Rt=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=P.get(A.envMap||$.environment,ee),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",ct),Rt=new Map,$.programs=Rt,$.programVariants=new Map);let fe=Rt.get(ht);if(fe!==void 0){if($.currentProgram===fe&&$.lightsStateVersion===X)return Ve(A,lt),fe}else lt.uniforms=ut.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,it,lt),A.onBeforeCompile(lt,R),fe=ut.acquireProgram(lt,ht),Rt.set(ht,fe),$.uniforms=lt.uniforms;let Wt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=st.uniform),Ve(A,lt),$.needsLights=Os(A),$.lightsStateVersion=X,$.needsLights&&(Wt.ambientLightColor.value=C.state.ambient,Wt.lightProbe.value=C.state.probe,Wt.sunLights.value=C.state.sun,Wt.sunLightShadows.value=C.state.sunShadow,Wt.directionalLights.value=C.state.directional,Wt.directionalLightShadows.value=C.state.directionalShadow,Wt.spotLights.value=C.state.spot,Wt.spotLightShadows.value=C.state.spotShadow,Wt.rectAreaLights.value=C.state.rectArea,Wt.ltc_1.value=C.state.rectAreaLTC1,Wt.ltc_2.value=C.state.rectAreaLTC2,Wt.pointLights.value=C.state.point,Wt.pointLightShadows.value=C.state.pointShadow,Wt.hemisphereLights.value=C.state.hemi,Wt.sunShadowMatrix.value=C.state.sunShadowMatrix,Wt.sunShadowCascade.value=C.state.sunShadowCascade,Wt.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Wt.spotLightMatrix.value=C.state.spotLightMatrix,Wt.spotLightMap.value=C.state.spotLightMap,Wt.pointShadowMatrix.value=C.state.pointShadowMatrix),$.numLightProbeGrids=Ne(E.state.lightProbeGridArray),$.currentProgram=fe,$.uniformsList=null,fe}function Ai(A,V,it,$,C){let G=Dt.get(A),X=G.currentProgram.id+","+$+","+C,lt=G.programVariants.get(X);return lt===void 0?(lt=Ze(A,V,it),G.programVariants.set(X,lt)):(G.currentProgram=lt,G.uniformsList=null,G.outputColorSpace=$,G.toneMapping=C),lt}function tn(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Ao.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Ve(A,V){let it=Dt.get(A);it.outputColorSpace=V.outputColorSpace,it.batching=V.batching,it.batchingColor=V.batchingColor,it.instancing=V.instancing,it.instancingColor=V.instancingColor,it.instancingMorph=V.instancingMorph,it.skinning=V.skinning,it.morphTargets=V.morphTargets,it.morphNormals=V.morphNormals,it.morphColors=V.morphColors,it.morphTargetsCount=V.morphTargetsCount,it.numClippingPlanes=V.numClippingPlanes,it.numIntersection=V.numClipIntersection,it.vertexAlphas=V.vertexAlphas,it.vertexTangents=V.vertexTangents,it.toneMapping=V.toneMapping}function ni(A,V,it,$,C){V.isScene!==!0&&(V=At),Vt.resetTextureUnits();let G=V.fog,X=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,lt=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Se.workingColorSpace,ht=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Rt=P.get($.envMap||X,ht),ee=$.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,fe=!!it.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!it.morphAttributes.position,ye=!!it.morphAttributes.normal,nn=!!it.morphAttributes.color,Be=ns;$.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Oe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Cn=Oe!==void 0?Oe.length:0,Xt=Dt.get($),Hn=E.state.lights;if(he===!0&&(N===!0||A!==L)){let We=A===L&&$.id===j;st.setState($,A,We)}let Ce=!1,_r=!1;$.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Hn.state.version||C.isBatchedMesh&&Xt.batching===!1||!C.isBatchedMesh&&Xt.batching===!0||C.isBatchedMesh&&Xt.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&Xt.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&Xt.instancing===!1||!C.isInstancedMesh&&Xt.instancing===!0||C.isSkinnedMesh&&Xt.skinning===!1||!C.isSkinnedMesh&&Xt.skinning===!0||C.isInstancedMesh&&Xt.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Xt.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Xt.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Xt.instancingMorph===!1&&C.morphTexture!==null||Xt.envMap!==Rt||$.fog===!0&&Xt.fog!==G||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==st.numPlanes||Xt.numIntersection!==st.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==fe||Xt.morphTargets!==Wt||Xt.morphNormals!==ye||Xt.morphColors!==nn||Xt.morphTargetsCount!==Cn||Xt.numLightProbeGrids!==Ne(E.state.lightProbeGridArray)?Ce=!0:(Xt.outputColorSpace!==lt||Xt.toneMapping!==Be)&&(_r=!0):(Ce=!0,Xt.__version=$.version);let Rn=Xt.currentProgram;(Ce===!0||_r===!0)&&(Rn=_r===!0?Ai($,V,C,lt,Be):Ze($,V,C),z&&$.isNodeMaterial&&z.onUpdateProgram($,Rn,Xt));let Tl=!1,Us=!1,xr=!1,Te=Rn.getUniforms(),bn=Xt.uniforms;if(vt.useProgram(Rn.program)&&(Tl=!0,Us=!0,xr=!0),$.id!==j&&(j=$.id,Us=!0),Tl||L!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",A.projectionMatrix),Te.setValue(k,"viewMatrix",A.matrixWorldInverse);let gn=Te.map.cameraPosition;gn!==void 0&&gn.setValue(k,Lt.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Te.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),L!==A&&(L=A,Us=!0,xr=!0)}if(Xt.needsLights&&(Hn.state.sunShadowMap.length>0&&Te.setValue(k,"sunShadowMap",Hn.state.sunShadowMap,Vt),Hn.state.directionalShadowMap.length>0&&Te.setValue(k,"directionalShadowMap",Hn.state.directionalShadowMap,Vt),Hn.state.spotShadowMap.length>0&&Te.setValue(k,"spotShadowMap",Hn.state.spotShadowMap,Vt),Hn.state.pointShadowMap.length>0&&Te.setValue(k,"pointShadowMap",Hn.state.pointShadowMap,Vt)),C.isSkinnedMesh){Te.setOptional(k,C,"bindMatrix"),Te.setOptional(k,C,"bindMatrixInverse");let We=C.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Te.setValue(k,"boneTexture",We.boneTexture,Vt))}C.isBatchedMesh&&(Te.setOptional(k,C,"batchingTexture"),Te.setValue(k,"batchingTexture",C._matricesTexture,Vt),Te.setOptional(k,C,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",C._indirectTexture,Vt),Te.setOptional(k,C,"batchingColorTexture"),C._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",C._colorsTexture,Vt));let Bi=it.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&at.update(C,it,Rn),(Us||Xt.receiveShadow!==C.receiveShadow)&&(Xt.receiveShadow=C.receiveShadow,Te.setValue(k,"receiveShadow",C.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=Z1()),Us){if(Te.setValue(k,"toneMappingExposure",R.toneMappingExposure),Xt.needsLights&&Fs(bn,xr),G&&$.fog===!0&&Mt.refreshFogUniforms(bn,G),Mt.refreshMaterialUniforms(bn,$,St,Ct,E.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let We=y,gn=0;for(let hs of E.state.lightProbeGridArray)hs.texture!==null&&(We.textures[gn]=hs.texture,We.min[gn]=hs.boundingBox.min,We.max[gn]=hs.boundingBox.max,We.resolution[gn]=hs.resolution,gn++);for(let hs in We)We[hs].length=gn;bn.probesSH.value=We.textures,bn.probesMin.value=We.min,bn.probesMax.value=We.max,bn.probesResolution.value=We.resolution}Ao.upload(k,tn(Xt),bn,Vt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ao.upload(k,tn(Xt),bn,Vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Te.setValue(k,"center",C.center),Te.setValue(k,"modelViewMatrix",C.modelViewMatrix),Te.setValue(k,"normalMatrix",C.normalMatrix),Te.setValue(k,"modelMatrix",C.matrixWorld),$.uniformsGroups!==void 0){let We=$.uniformsGroups;for(let gn=0,hs=We.length;gn<hs;gn++){let Dp=We[gn];mt.update(Dp,Rn),mt.bind(Dp,Rn)}}return Rn}function Fs(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Os(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,V,it){let $=Dt.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Dt.get(A.texture).__webglTexture=V,Dt.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:it,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let it=Dt.get(A);it.__webglFramebuffer=V,it.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,it=0){ot=A,Y=V,H=it;let $=null,C=!1,G=!1;if(A){let lt=Dt.get(A);if(lt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,lt.__webglFramebuffer),rt.copy(A.viewport),It.copy(A.scissor),kt=A.scissorTest,vt.viewport(rt),vt.scissor(It),vt.setScissorTest(kt),j=-1;return}else if(lt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(lt.__hasExternalTextures)Vt.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(lt.__boundDepthTexture!==ee){if(ee!==null&&Dt.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let ht=A.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(G=!0);let Rt=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Rt[V])?$=Rt[V][it]:$=Rt[V],C=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?$=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Rt)?$=Rt[it]:$=Rt,rt.copy(A.viewport),It.copy(A.scissor),kt=A.scissorTest}else rt.copy(Nt).multiplyScalar(St).floor(),It.copy(Kt).multiplyScalar(St).floor(),kt=Ut;if(it!==0&&($=K),vt.bindFramebuffer(k.FRAMEBUFFER,$)&&vt.drawBuffers(A,$),vt.viewport(rt),vt.scissor(It),vt.setScissorTest(kt),C){let lt=Dt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,lt.__webglTexture,it)}else if(G){let lt=V;for(let ht=0;ht<A.textures.length;ht++){let Rt=Dt.get(A.textures[ht]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ht,Rt.__webglTexture,it,lt)}}else if(A!==null&&it!==0){let lt=Dt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,lt.__webglTexture,it)}j=-1};function Ji(A){let V=Dt.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Ht.textureFormatReadable(A.format),V.__typeReadable=Ht.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,it,$,C,G,X,lt=0){if(!(A&&A.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&X!==void 0&&(ht=ht[X],Array.isArray(ht)&&(ht=ht[0])),ht){vt.bindFramebuffer(k.FRAMEBUFFER,ht);try{let Rt=A.textures[lt],ee=Rt.format,fe=Rt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+lt);let Wt=Ji(Rt);if(Wt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&it>=0&&it<=A.height-C&&k.readPixels(V,it,$,C,pt.convert(ee),pt.convert(fe),G)}finally{let Rt=ot!==null?Dt.get(ot).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,V,it,$,C,G,X,lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&X!==void 0&&(ht=ht[X],Array.isArray(ht)&&(ht=ht[0])),ht)if(V>=0&&V<=A.width-$&&it>=0&&it<=A.height-C){vt.bindFramebuffer(k.FRAMEBUFFER,ht);let Rt=A.textures[lt],ee=Rt.format,fe=Rt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+lt);let Wt=Ji(Rt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.bufferData(k.PIXEL_PACK_BUFFER,G.byteLength,k.STREAM_READ),k.readPixels(V,it,$,C,pt.convert(ee),pt.convert(fe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let nn=ot!==null?Dt.get(ot).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,nn);let Be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xm(k,Be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,G),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ye),k.deleteSync(Be),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,it=0){let $=Math.pow(2,-it),C=Math.floor(A.image.width*$),G=Math.floor(A.image.height*$),X=V!==null?V.x:0,lt=V!==null?V.y:0;Vt.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,it,0,0,X,lt,C,G),vt.unbindTexture()},this.copyTextureToTexture=function(A,V,it=null,$=null,C=0,G=0){let X,lt,ht,Rt,ee,fe,Wt,ye,nn,Be=A.isCompressedTexture?A.mipmaps[G]:A.image;if(it!==null)X=it.max.x-it.min.x,lt=it.max.y-it.min.y,ht=it.isBox3?it.max.z-it.min.z:1,Rt=it.min.x,ee=it.min.y,fe=it.isBox3?it.min.z:0;else{let Te=Math.pow(2,-C);X=Math.floor(Be.width*Te),lt=Math.floor(Be.height*Te),A.isDataArrayTexture?ht=Be.depth:A.isData3DTexture?ht=Math.floor(Be.depth*Te):ht=1,Rt=0,ee=0,fe=0}$!==null?(Wt=$.x,ye=$.y,nn=$.z):(Wt=0,ye=0,nn=0);let Oe=pt.convert(V.format),Cn=pt.convert(V.type),Xt;V.isData3DTexture?(Vt.setTexture3D(V,0),Xt=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Vt.setTexture2DArray(V,0),Xt=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(V,0),Xt=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Hn=vt.getParameter(k.UNPACK_ROW_LENGTH),Ce=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),_r=vt.getParameter(k.UNPACK_SKIP_PIXELS),Rn=vt.getParameter(k.UNPACK_SKIP_ROWS),Tl=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Be.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Rt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,fe);let Us=A.isDataArrayTexture||A.isData3DTexture,xr=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Te=Dt.get(A),bn=Dt.get(V),Bi=Dt.get(Te.__renderTarget),We=Dt.get(bn.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,Bi.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let gn=0;gn<ht;gn++)Us&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,C,fe+gn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(V).__webglTexture,G,nn+gn)),k.blitFramebuffer(Rt,ee,Rt+X,ee+lt,Wt,ye,Wt+X,ye+lt,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(C!==0||A.isRenderTargetTexture||Dt.has(A)){let Te=Dt.get(A),bn=Dt.get(V);vt.bindFramebuffer(k.READ_FRAMEBUFFER,D),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let Bi=0;Bi<ht;Bi++)Us?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,C,fe+Bi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,C),xr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,G,nn+Bi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,G),C!==0?k.blitFramebuffer(Rt,ee,Rt+X,ee+lt,Wt,ye,Wt+X,ye+lt,k.COLOR_BUFFER_BIT,k.NEAREST):xr?k.copyTexSubImage3D(Xt,G,Wt,ye,nn+Bi,Rt,ee,X,lt):k.copyTexSubImage2D(Xt,G,Wt,ye,Rt,ee,X,lt);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Xt,G,Wt,ye,nn,X,lt,ht,Oe,Cn,Be.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Xt,G,Wt,ye,nn,X,lt,ht,Oe,Be.data):k.texSubImage3D(Xt,G,Wt,ye,nn,X,lt,ht,Oe,Cn,Be):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,G,Wt,ye,X,lt,Oe,Cn,Be.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,G,Wt,ye,Be.width,Be.height,Oe,Be.data):k.texSubImage2D(k.TEXTURE_2D,G,Wt,ye,X,lt,Oe,Cn,Be);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Hn),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,_r),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,Tl),G===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Xt),vt.unbindTexture()},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){Y=0,H=0,ot=null,vt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}});function Ts(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function B0(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var ai,qa,dd,wn,He,Ii,Fe,rd,J1,Q1,k0,j1,tb,dn,Je,As,Bu,as,oi,pd,Au,z0,Fn,eb,nb,P0,md,Fr,Qf,gd,ib,sb,$e,rs,od,_d,yi,Iu,V0,G0,ku,Ya,H0,$a,rb,Cu,ob,xd,er,ad,W0,si,jf,I0,Ru,vd,yd,nr,Sd,$n,Qe,Ye,Or,ab,Lu,Md,X0,q0,Y0,Si,lb,Po,L0,Du,Ha,cb,$0,zu,ir,Lr,ub,ld,hb,D0,Io,Nu,Vu,Gu,K0,os,Z0,J0,fb,Fu,db,pb,Lo,N0,mb,Pi,Wa,sr,Qa,Tn,gb,cd,Q0,_b,Li,ud,j0,tg,hd,eg,ng,xb,vb,yb,ig,Sb,Mb,No,sg,bb,F0,vi,Va,Ro,rg,og,Ue,Ga,td,ag,lg,O0,Es,wb,bd,Ka,ri,Do,we,Tb,Eb,Ab,Cb,Rb,Pb,Dr,Ur,cg,ed,nd,wd,Za,Nn,Ib,Td,Lb,Ed,tr,fd,Ad,Db,Nb,Fb,Xa,Ou,ug,en,Cd,hg,Ob,Ub,Hu,fg,Bb,Rd,Pd,kb,zb,Vb,Id,Kn,Nr,Pu,Gb,U0,Hb,id,Ja,dg,Wb,Uu,Xb,qb,sd,On,Yb,$b,Kb,Zb,Jb,Qb,jb,tw,ew,nw,iw,sw,rw,ow,aw,lw,cw,uw,Ld=Wn(()=>{ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},qa={duration:.5,overwrite:!1,delay:0},Ii=1e8,Fe=1/Ii,rd=Math.PI*2,J1=rd/4,Q1=0,k0=Math.sqrt,j1=Math.cos,tb=Math.sin,dn=function(t){return typeof t=="string"},Je=function(t){return typeof t=="function"},As=function(t){return typeof t=="number"},Bu=function(t){return typeof t>"u"},as=function(t){return typeof t=="object"},oi=function(t){return t!==!1},pd=function(){return typeof window<"u"},Au=function(t){return Je(t)||dn(t)},z0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,eb=/random\([^)]+\)/g,nb=/,\s*/g,P0=/(?:-?\.?\d|\.)+/gi,md=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Qf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gd=/[+-]=-?[.\d]+/,ib=/[^,'"\[\]\s]+/gi,sb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,yi={},Iu={},G0=function(t){return(Iu=Po(t,yi))&&On},ku=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ya=function(t,e){return!e&&console.warn(t)},H0=function(t,e){return t&&(yi[t]=e)&&Iu&&(Iu[t]=e)||yi},$a=function(){return 0},rb={suppressEvents:!0,isStart:!0,kill:!1},Cu={suppressEvents:!0,kill:!1},ob={suppressEvents:!0},xd={},er=[],ad={},si={},jf={},I0=30,Ru=[],vd="",yd=function(t){var e=t[0],n,i;if(as(e)||Je(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Ru.length;i--&&!Ru[i].targetTest(e););n=Ru[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new wd(t[i],n)))||t.splice(i,1);return t},nr=function(t){return t._gsap||yd(Li(t))[0]._gsap},Sd=function(t,e,n){return(n=t[e])&&Je(n)?t[e]():Bu(n)&&t.getAttribute&&t.getAttribute(e)||n},$n=function(t,e){return(t=t.split(",")).forEach(e)||t},Qe=function(t){return Math.round(t*1e5)/1e5||0},Ye=function(t){return Math.round(t*1e7)/1e7||0},Or=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},ab=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Lu=function(){var t=er.length,e=er.slice(0),n,i;for(ad={},er.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Md=function(t){return!!(t._initted||t._startAt||t.add)},X0=function(t,e,n,i){er.length&&!wn&&Lu(),t.render(e,n,i||!!(wn&&e<0&&Md(t))),er.length&&!wn&&Lu()},q0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(ib).length<2?e:dn(t)?t.trim():t},Y0=function(t){return t},Si=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},lb=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Po=function(t,e){for(var n in e)t[n]=e[n];return t},L0=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=as(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},Du=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ha=function(t){var e=t.parent||$e,n=t.keyframes?lb(Fn(t.keyframes)):Si;if(oi(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},cb=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},$0=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},zu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},ir=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Lr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},ub=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ld=function(t,e,n,i){return t._startAt&&(wn?t._startAt.revert(Cu):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},hb=function s(t){return!t||t._ts&&s(t.parent)},D0=function(t){return t._repeat?Io(t._tTime,t=t.duration()+t._rDelay)*t:0},Io=function(t,e){var n=Math.floor(t=Ye(t/e));return t&&n===t?n-1:n},Nu=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Vu=function(t){return t._end=Ye(t._start+(t._tDur/Math.abs(t._ts||t._rts||Fe)||0))},Gu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ye(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Vu(t),n._dirty||Lr(n,t)),t},K0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Nu(t.rawTime(),e),(!e._dur||Qa(0,e.totalDuration(),n)-e._tTime>Fe)&&e.render(n,!0)),Lr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Fe}},os=function(t,e,n,i){return e.parent&&ir(e),e._start=Ye((As(n)?n:!n&&Fu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==$e?Pi(t,n,e):t._time)+e._delay),e._end=Ye(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),$0(t,e,"_first","_last",t._sort?"_start":0),Fu(e)||(t._recent=e),i||K0(t,e),t._ts<0&&Gu(t,t._tTime),t},Z0=function(t,e){return(yi.ScrollTrigger||ku("scrollTrigger",e))&&yi.ScrollTrigger.create(e,t)},J0=function(t,e,n,i,r){if(Ad(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!wn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&W0!==ri.frame)return er.push(t),t._lazy=[r,i],1},fb=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Fu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},db=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&fb(t)&&!(!t._initted&&Fu(t))||(t._ts<0||t._dp._ts<0)&&!Fu(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=Qa(0,t._tDur,e),u=Io(l,a),t._yoyo&&u&1&&(o=1-o),u!==Io(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||wn||i||t._zTime===Fe||!e&&t._zTime){if(!t._initted&&J0(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Fe:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ld(t,e,n,!0),t._onUpdate&&!n&&vi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&vi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ir(t,1),!n&&!wn&&(vi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},pb=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Lo=function(t,e,n,i){var r=t._repeat,o=Ye(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ye(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Gu(t,t._tTime=t._tDur*a),t.parent&&Vu(t),n||Lr(t.parent,t),t},N0=function(t){return t instanceof Nn?Lr(t):Lo(t,t._dur)},mb={_start:0,endTime:$a,totalDuration:$a},Pi=function s(t,e,n){var i=t.labels,r=t._recent||mb,o=t.duration()>=Ii?r.endTime(!1):t._dur,a,l,c;return dn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Fn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Wa=function(t,e,n){var i=As(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=oi(l.vars.inherit)&&l.parent;o.immediateRender=oi(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new en(e[0],o,e[r+1])},sr=function(t,e){return t||t===0?e(t):e},Qa=function(t,e,n){return n<t?t:n>e?e:n},Tn=function(t,e){return!dn(t)||!(e=sb.exec(t))?"":e[1]},gb=function(t,e,n){return sr(n,function(i){return Qa(t,e,i)})},cd=[].slice,Q0=function(t,e){return t&&as(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&as(t[0]))&&!t.nodeType&&t!==rs},_b=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return dn(i)&&!e||Q0(i,1)?(r=n).push.apply(r,Li(i)):n.push(i)})||n},Li=function(t,e,n){return He&&!e&&He.selector?He.selector(t):dn(t)&&!n&&(od||!Do())?cd.call((e||_d).querySelectorAll(t),0):Fn(t)?_b(t,n):Q0(t)?cd.call(t,0):t?[t]:[]},ud=function(t){return t=Li(t)[0]||Ya("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Li(e,n.querySelectorAll?n:n===t?Ya("Invalid scope")||_d.createElement("div"):t)}},j0=function(t){return t.sort(function(){return .5-Math.random()})},tg=function(t){if(Je(t))return t;var e=as(t)?t:{each:t},n=Dr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return dn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,m){var g=(m||e).length,p=o[g],_,v,w,y,M,E,x,b,I;if(!p){if(I=e.grid==="auto"?0:(e.grid||[1,Ii])[1],!I){for(x=-Ii;x<(x=m[I++].getBoundingClientRect().left)&&I<g;);I<g&&I--}for(p=o[g]=[],_=l?Math.min(I,g)*u-.5:i%I,v=I===Ii?0:l?g*d/I-.5:i/I|0,x=0,b=Ii,E=0;E<g;E++)w=E%I-_,y=v-(E/I|0),p[E]=M=c?Math.abs(c==="y"?y:w):k0(w*w+y*y),M>x&&(x=M),M<b&&(b=M);i==="random"&&j0(p),p.max=x-b,p.min=b,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(I>g?g-1:c?c==="y"?g/I:I:Math.max(I,g/I))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Tn(e.amount||e.each)||0,n=n&&g<0?Pb(n):n}return g=(p[h]-p.min)/p.max||0,Ye(p.b+(n?n(g):g)*p.v)+p.u}},hd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ye(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(As(n)?0:Tn(n))}},eg=function(t,e){var n=Fn(t),i,r;return!n&&as(t)&&(i=n=t.radius||Ii,t.values?(t=Li(t.values),(r=!As(t[0]))&&(i*=i)):t=hd(t.increment)),sr(e,n?Je(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Ii,u=0,d=t.length,h,f;d--;)r?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?t[u]:o,r||u===o||As(o)?u:u+Tn(o)}:hd(t))},ng=function(t,e,n,i){return sr(Fn(t)?!e:n===!0?!!(n=0):!i,function(){return Fn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},xb=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},vb=function(t,e){return function(n){return t(parseFloat(n))+(e||Tn(n))}},yb=function(t,e,n){return sg(t,e,0,1,n)},ig=function(t,e,n){return sr(n,function(i){return t[~~e(i)]})},Sb=function s(t,e,n){var i=e-t;return Fn(t)?ig(t,s(0,t.length),e):sr(n,function(r){return(i+(r-t)%i)%i+t})},Mb=function s(t,e,n){var i=e-t,r=i*2;return Fn(t)?ig(t,s(0,t.length-1),e):sr(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},No=function(t){return t.replace(eb,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(nb);return ng(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},sg=function(t,e,n,i,r){var o=e-t,a=i-n;return sr(r,function(l){return n+((l-t)/o*a||0)})},bb=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=dn(t),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Fn(t)&&!Fn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(s(t[c-1],t[c]));d--,r=function(m){m*=d;var g=Math.min(h,~~m);return u[g](m-g)},n=e}else i||(t=Po(Fn(t)?[]:{},t));if(!u){for(l in e)Td.call(a,t,l,"get",e[l]);r=function(m){return Pd(m,a)||(o?t.p:t)}}}return sr(n,r)},F0=function(t,e,n){var i=t.labels,r=Ii,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},vi=function(t,e,n){var i=t.vars,r=i[e],o=He,a=t._ctx,l,c,u;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&er.length&&Lu(),a&&(He=a),u=l?r.apply(c,l):r.call(c),He=o,u},Va=function(t){return ir(t),t.scrollTrigger&&t.scrollTrigger.kill(!!wn),t.progress()<1&&vi(t,"onInterrupt"),t},rg=[],og=function(t){if(t)if(t=!t.name&&t.default||t,pd()||t.headless){var e=t.name,n=Je(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:$a,render:Pd,add:Td,kill:zb,modifier:kb,rawVars:0},o={targetTest:0,get:0,getSetter:Hu,aliases:{},register:0};if(Do(),t!==i){if(si[e])return;Si(i,Si(Du(t,r),o)),Po(i.prototype,Po(r,Du(t,o))),si[i.prop=e]=i,t.targetTest&&(Ru.push(i),xd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}H0(e,i),t.register&&t.register(On,i,Kn)}else rg.push(t)},Ue=255,Ga={aqua:[0,Ue,Ue],lime:[0,Ue,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ue],navy:[0,0,128],white:[Ue,Ue,Ue],olive:[128,128,0],yellow:[Ue,Ue,0],orange:[Ue,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ue,0,0],pink:[Ue,192,203],cyan:[0,Ue,Ue],transparent:[Ue,Ue,Ue,0]},td=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ue+.5|0},ag=function(t,e,n){var i=t?As(t)?[t>>16,t>>8&Ue,t&Ue]:0:Ga.black,r,o,a,l,c,u,d,h,f,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ga[t])i=Ga[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ue,i&Ue,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ue,t&Ue]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(P0),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=td(l+1/3,r,o),i[1]=td(l,r,o),i[2]=td(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(md),n&&i.length<4&&(i[3]=1),i}else i=t.match(P0)||Ga.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/Ue,o=i[1]/Ue,a=i[2]/Ue,d=Math.max(r,o,a),h=Math.min(r,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(o-a)/f+(o<a?6:0):d===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},lg=function(t){var e=[],n=[],i=-1;return t.split(Es).forEach(function(r){var o=r.match(Fr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},O0=function(t,e,n){var i="",r=(t+i).match(Es),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!r)return t;if(r=r.map(function(h){return(h=ag(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=lg(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Es,"1").split(Fr),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=t.split(Es),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},Es=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ga)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),wb=/hsl[a]?\(/,bd=function(t){var e=t.join(" "),n;if(Es.lastIndex=0,Es.test(e))return n=wb.test(e),t[1]=O0(t[1],n),t[0]=O0(t[0],n,lg(t[1])),!0},ri=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,d,h,f,m=function g(p){var _=s()-i,v=p===!0,w,y,M,E;if((_>t||_<0)&&(n+=_-e),i+=_,M=i-n,w=M-o,(w>0||v)&&(E=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,o+=w+(w>=r?0:r-w),y=1),v||(l=c(g)),y)for(f=0;f<a.length;f++)a[f](M,h,E,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){V0&&(!od&&pd()&&(rs=od=window,_d=rs.document||{},yi.gsap=On,(rs.gsapVersions||(rs.gsapVersions=[])).push(On.version),G0(Iu||rs.GreenSockGlobals||!rs.gsap&&rs||{}),rg.forEach(og)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,o-d.time*1e3+1|0)},Ka=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ka=0,c=$a},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){r=1e3/(p||240),o=d.time*1e3+r},add:function(p,_,v){var w=_?function(y,M,E,x){p(y,M,E,x),d.remove(w)}:p;return d.remove(p),a[v?"unshift":"push"](w),Do(),w},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),Do=function(){return!Ka&&ri.wake()},we={},Tb=/^[\d.\-M][\d.\-,\s]/,Eb=/["']/g,Ab=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Eb,"").trim():+c,i=l.substr(a+1).trim();return e},Cb=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Rb=function(t){var e=(t+"").split("("),n=we[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Ab(e[1])]:Cb(t).split(",").map(q0)):we._CE&&Tb.test(t)?we._CE("",t):n},Pb=function(t){return function(e){return 1-t(1-e)}},Dr=function(t,e){return t&&(Je(t)?t:we[t]||Rb(t))||e},Ur=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return $n(t,function(a){we[a]=yi[a]=r,we[o=a.toLowerCase()]=n;for(var l in r)we[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=we[a+"."+l]=r[l]}),r},cg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ed=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/rd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*tb((u-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:cg(a);return r=rd/r,l.config=function(c,u){return s(t,c,u)},l},nd=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:cg(n);return i.config=function(r){return s(t,r)},i};$n("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Ur(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});we.Linear.easeNone=we.none=we.Linear.easeIn;Ur("Elastic",ed("in"),ed("out"),ed());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Ur("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ur("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Ur("Circ",function(s){return-(k0(1-s*s)-1)});Ur("Sine",function(s){return s===1?1:-j1(s*J1)+1});Ur("Back",nd("in"),nd("out"),nd());we.SteppedEase=we.steps=yi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Fe;return function(a){return((i*Qa(0,o,a)|0)+r)*n}}};qa.ease=we["quad.out"];$n("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return vd+=s+","+s+"Params,"});wd=function(t,e){this.id=Q1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Sd,this.set=e?e.getSetter:Hu},Za=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Lo(this,+e.duration,1,1),this.data=e.data,He&&(this._ctx=He,He.data.push(this)),Ka||ri.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Lo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Do(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Gu(this,n),!r._dp||r.parent||K0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&os(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Fe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),X0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+D0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+D0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Io(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Fe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Nu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Fe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Qa(-Math.abs(this._delay),a,r),i!==!1),Vu(this),ub(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Do(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Fe,o;if(r)for(this._tTime-=Fe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Fe){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ye(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&os(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(oi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Nu(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=ob);var i=wn;return wn=n,Md(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,N0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,N0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Pi(this,n),oi(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,oi(i)),this._dur||(this._zTime=-Fe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Fe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Fe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Fe)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Je(n)?n:Y0,l=function(){var u=i.then;i.then=null,r&&r(),Je(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Va(this)},s})();Si(Za.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Fe,_prom:0,_ps:!1,_rts:1});Nn=(function(s){B0(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=oi(n.sortChildren),$e&&os(n.parent||$e,Ts(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Z0(Ts(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Wa(0,arguments,this),this},e.from=function(i,r,o){return Wa(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Wa(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,Ha(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new en(i,r,Pi(this,o),1),this},e.call=function(i,r,o){return os(this,en.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new en(i,o,Pi(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,Ha(o).immediateRender=oi(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},e.staggerFromTo=function(i,r,o,a,l,c,u,d){return a.startAt=o,Ha(a).immediateRender=oi(a.immediateRender),this.staggerTo(i,r,a,l,c,u,d)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ye(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,m,g,p,_,v,w,y,M,E,x;if(this!==$e&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,w=this._ts,_=!w,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(h=Ye(u%p),u===l?(g=this._repeat,h=c):(M=Ye(u/p),g=~~M,g&&g===M&&(h=c,g--),h>c&&(h=c)),M=Io(this._tTime,p),!a&&this._tTime&&M!==g&&this._tTime-M*p-this._dur<=0&&(M=g),E&&g&1&&(h=c-h,x=1),g!==M&&!this._lock){var b=E&&M&1,I=b===(E&&g&1);if(g<M&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Ye(g*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&vi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=pb(this,Ye(a),Ye(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!M&&(vi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,o),h!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=-Fe);break}}f=m}else{f=this._last;for(var R=i<0?i:h;f;){if(m=f._prev,(f._act||R<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,r,o||wn&&Md(f)),h!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=R?-Fe:Fe);break}}f=m}}if(v&&!r&&(this.pause(),v.render(h>=a?0:-Fe)._zTime=h>=a?1:-1,this._ts))return this._start=y,Vu(this),this.render(i,r,o);this._onUpdate&&!r&&vi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ir(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(vi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(As(r)||(r=Pi(this,r,i)),!(i instanceof Za)){if(Fn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(dn(i))return this.addLabel(i,r);if(Je(i))i=en.delayedCall(0,i);else return this}return this!==i?os(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ii);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return dn(i)?this.removeLabel(i):Je(i)?this.killTweensOf(i):(i.parent===this&&zu(this,i),i===this._recent&&(this._recent=this._last),Lr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ye(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Pi(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=en.delayedCall(0,r||$a,o);return a.data="isPause",this._hasPause=1,os(this,a,Pi(this,i))},e.removePause=function(i){var r=this._first;for(i=Pi(this,i);r;)r._start===i&&r.data==="isPause"&&ir(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)tr!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Li(i),l=this._first,c=As(r),u;l;)l instanceof en?ab(l._targets,a)&&(c?(!tr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Pi(o,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,m=en.to(o,Si({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Fe,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Lo(m,p,0,1).render(m._time,!0,!0),f=1}u&&u.apply(m,d||[])}},r));return h?m.render(0):m},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,Si({startAt:{time:Pi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),F0(this,Pi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),F0(this,Pi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Fe)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Ye(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Lr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Lr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Ii,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,os(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Ye(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Lo(o,o===$e&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if($e._ts&&(X0($e,Nu(i,$e)),W0=ri.frame),ri.frame>=I0){I0+=ai.autoSleep||120;var r=$e._first;if((!r||!r._ts)&&ai.autoSleep&&ri._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ri.sleep()}}},t})(Za);Si(Nn.prototype,{_lock:0,_hasPause:0,_forcing:0});Ib=function(t,e,n,i,r,o,a){var l=new Kn(this._pt,t,e,0,1,Rd,null,r),c=0,u=0,d,h,f,m,g,p,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=No(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),h=n.match(Qf)||[];d=Qf.exec(i);)m=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),m!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:m.charAt(1)==="="?Or(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=Qf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(gd.test(i)||_)&&(l.e=0),this._pt=l,l},Td=function(t,e,n,i,r,o,a,l,c,u){Je(i)&&(i=i(r||0,t,o));var d=t[e],h=n!=="get"?n:Je(d)?c?t[e.indexOf("set")||!Je(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Je(d)?c?Ob:hg:Cd,m;if(dn(i)&&(~i.indexOf("random(")&&(i=No(i)),i.charAt(1)==="="&&(m=Or(h,i)+(Tn(h)||0),(m||m===0)&&(i=m))),!u||h!==i||fd)return!isNaN(h*i)&&i!==""?(m=new Kn(this._pt,t,e,+h||0,i-(h||0),typeof d=="boolean"?Bb:fg,0,f),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!d&&!(e in t)&&ku(e,i),Ib.call(this,t,e,h,i,f,l||ai.stringFilter,c))},Lb=function(t,e,n,i,r){if(Je(t)&&(t=Xa(t,r,e,n,i)),!as(t)||t.style&&t.nodeType||Fn(t)||z0(t))return dn(t)?Xa(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Xa(t[a],r,e,n,i);return o},Ed=function(t,e,n,i,r,o){var a,l,c,u;if(si[t]&&(a=new si[t]).init(r,a.rawVars?e[t]:Lb(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Kn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Ro))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ad=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,m=t._dur,g=t._startAt,p=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:p,w=t._overwrite==="auto"&&!dd,y=t.timeline,M=i.easeReverse||d,E,x,b,I,R,U,z,K,D,Z,Y,H,ot;if(y&&(!h||!r)&&(r="none"),t._ease=Dr(r,qa.ease),t._rEase=M&&(Dr(M)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||h&&!i.stagger){if(K=p[0]?nr(p[0]).harness:0,H=K&&i[K.prop],E=Du(i,xd),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&m?Cu:rb),g._lazy=0),o){if(ir(t._startAt=en.set(p,Si({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&oi(l),startAt:null,delay:0,onUpdate:c&&function(){return vi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn||!a&&!f)&&t._startAt.revert(Cu),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&m&&!g){if(e&&(a=!1),b=Si({overwrite:!1,data:"isFromStart",lazy:a&&!g&&oi(l),immediateRender:a,stagger:0,parent:_},E),H&&(b[K.prop]=H),ir(t._startAt=en.set(p,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn?t._startAt.revert(Cu):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Fe,Fe);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&oi(l)||l&&!m,x=0;x<p.length;x++){if(R=p[x],z=R._gsap||yd(p)[x]._gsap,t._ptLookup[x]=Z={},ad[z.id]&&er.length&&Lu(),Y=v===p?x:v.indexOf(R),K&&(D=new K).init(R,H||E,t,Y,v)!==!1&&(t._pt=I=new Kn(t._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(j){Z[j]=I}),D.priority&&(U=1)),!K||H)for(b in E)si[b]&&(D=Ed(b,E,t,Y,R,v))?D.priority&&(U=1):Z[b]=I=Td.call(t,R,b,"get",E[b],Y,v,0,i.stringFilter);t._op&&t._op[x]&&t.kill(R,t._op[x]),w&&t._pt&&(tr=t,$e.killTweensOf(R,Z,t.globalTime(e)),ot=!t.parent,tr=0),t._pt&&l&&(ad[z.id]=1)}U&&Id(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ot,h&&e<=0&&y.render(Ii,!0,!0)},Db=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return fd=1,t.vars[e]="+=0",Ad(t,a),fd=0,l?Ya(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Qe(n)+Tn(d.e)),d.b&&(d.b=u.s+Tn(d.b))},Nb=function(t,e){var n=t[0]?nr(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Po({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Fb=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Fn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Xa=function(t,e,n,i,r){return Je(t)?t.call(e,n,i,r):dn(t)&&~t.indexOf("random(")?No(t):t},Ou=vd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",ug={};$n(Ou+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return ug[s]=1});Ou=Ou.split(",");en=(function(s){B0(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Ha(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,m=l.keyframes,g=l.defaults,p=l.scrollTrigger,_=i.parent||$e,v=(Fn(n)||z0(n)?As(n[0]):"length"in i)?[n]:Li(n),w,y,M,E,x,b,I,R;if(a._targets=v.length?yd(v):Ya("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,m||h||Au(c)||Au(u)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(w=a.timeline=new Nn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),w.kill(),w.parent=w._dp=Ts(a),w._start=0,h||Au(c)||Au(u)){if(E=v.length,I=h&&tg(h),as(h))for(x in h)~Ou.indexOf(x)&&(R||(R={}),R[x]=h[x]);for(y=0;y<E;y++)M=Du(i,ug),M.stagger=0,U&&(M.easeReverse=U),R&&Po(M,R),b=v[y],M.duration=+Xa(c,Ts(a),y,b,v),M.delay=(+Xa(u,Ts(a),y,b,v)||0)-a._delay,!h&&E===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),w.to(b,M,I?I(y,b,v):0),w._ease=we.none;w.duration()?c=u=0:a.timeline=0}else if(m){Ha(Si(w.vars.defaults,{ease:"none"})),w._ease=Dr(m.ease||i.ease||"none");var z=0,K,D,Z;if(Fn(m))m.forEach(function(Y){return w.to(v,Y,">")}),w.duration();else{M={};for(x in m)x==="ease"||x==="easeEach"||Fb(x,m[x],M,m.easeEach);for(x in M)for(K=M[x].sort(function(Y,H){return Y.t-H.t}),z=0,y=0;y<K.length;y++)D=K[y],Z={ease:D.e,duration:(D.t-(y?K[y-1].t:0))/100*c},Z[x]=D.v,w.to(v,Z,z),z+=Z.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return f===!0&&!dd&&(tr=Ts(a),$e.killTweensOf(v),tr=0),os(_,Ts(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!m&&a._start===Ye(_._time)&&oi(d)&&hb(Ts(a))&&_.data!=="nested")&&(a._tTime=-Fe,a.render(Math.max(0,-u)||0)),p&&Z0(Ts(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Fe&&!u?l:i<Fe?0:i,h,f,m,g,p,_,v,w;if(!c)db(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,w=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(h=Ye(d%g),d===l?(m=this._repeat,h=c):(p=Ye(d/g),m=~~p,m&&m===p?(h=c,m--):h>c&&(h=c)),_=this._yoyo&&m&1,_&&(h=c-h),p=Io(this._tTime,g),h===a&&!o&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(Ye(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(J0(this,u?i:h,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!p&&(vi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;w&&w.render(i<0?i:w._dur*w._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&ld(this,i,r,o),vi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&vi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&ld(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ir(this,1),!r&&!(u&&!a)&&(d||a||_)&&(vi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){Ka||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ad(this,c),u=this._ease(c/this._dur),Db(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(Gu(this,0),this.parent||$0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Va(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,tr&&tr.vars.overwrite!==!0)._first||Va(this),this.parent&&o!==this.timeline.totalDuration()&&Lo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Li(i):a,c=this._ptLookup,u=this._pt,d,h,f,m,g,p,_;if((!r||r==="all")&&cb(a,l))return r==="all"&&(this._pt=0),Va(this);for(d=this._op=this._op||[],r!=="all"&&(dn(r)&&(g={},$n(r,function(v){return g[v]=1}),r=g),r=Nb(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],r==="all"?(d[_]=r,m=h,f={}):(f=d[_]=d[_]||{},m=r);for(g in m)p=h&&h[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&zu(this,p,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Va(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Wa(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Wa(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return $e.killTweensOf(i,r,o)},t})(Za);Si(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});$n("staggerTo,staggerFrom,staggerFromTo",function(s){en[s]=function(){var t=new Nn,e=cd.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});Cd=function(t,e,n){return t[e]=n},hg=function(t,e,n){return t[e](n)},Ob=function(t,e,n,i){return t[e](i.fp,n)},Ub=function(t,e,n){return t.setAttribute(e,n)},Hu=function(t,e){return Je(t[e])?hg:Bu(t[e])&&t.setAttribute?Ub:Cd},fg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Bb=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Rd=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Pd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},kb=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},zb=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?zu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Vb=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Id=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Kn=(function(){function s(e,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||fg,this.d=l||this,this.set=c||Cd,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Vb,this.m=n,this.mt=r,this.tween=i},s})();$n(vd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return xd[s]=1});yi.TweenMax=yi.TweenLite=en;yi.TimelineLite=yi.TimelineMax=Nn;$e=new Nn({sortChildren:!1,defaults:qa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=bd;Nr=[],Pu={},Gb=[],U0=0,Hb=0,id=function(t){return(Pu[t]||Gb).map(function(e){return e()})},Ja=function(){var t=Date.now(),e=[];t-U0>2&&(id("matchMediaInit"),Nr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=rs.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),id("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),U0=t,id("matchMedia"))},dg=(function(){function s(e,n){this.selector=n&&ud(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Hb++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Je(n)&&(r=i,i=n,n=Je);var o=this,a=function(){var c=He,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=ud(r)),He=o,d=i.apply(o,arguments),Je(d)&&o._r.push(d),He=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Je?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=He;He=null,n(this),He=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof en&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Nn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Nr.length;o--;)Nr[o].id===this.id&&Nr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ja):a.removeEventListener("change",Ja)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),Wb=(function(){function s(e){this.contexts=[],this.scope=e,He&&He.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){as(n)||(n={matches:n});var o=new dg(0,r||this.scope),a=o.conditions={},l,c,u;He&&!o.selector&&(o.selector=He.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=rs.matchMedia(n[c]),l&&(Nr.indexOf(o)<0&&Nr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ja):l.addEventListener("change",Ja),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Uu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return og(i)})},timeline:function(t){return new Nn(t)},getTweensOf:function(t,e){return $e.getTweensOf(t,e)},getProperty:function(t,e,n,i){dn(t)&&(t=Li(t)[0]);var r=nr(t||{}).get,o=n?Y0:q0;return n==="native"&&(n=""),t&&(e?o((si[e]&&si[e].get||r)(t,e,n,i)):function(a,l,c){return o((si[a]&&si[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Li(t),t.length>1){var i=t.map(function(u){return On.quickSetter(u,e,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}t=t[0]||{};var o=si[e],a=nr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;Ro._pt=0,d.init(t,n?u+n:u,Ro,0,[t]),d.render(1,d),Ro._pt&&Pd(1,Ro)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,r=On.to(t,Si((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(e,l,c,u)};return o.tween=r,o},isTweening:function(t){return $e.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Dr(t.ease,qa.ease)),L0(qa,t||{})},config:function(t){return L0(ai,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!si[a]&&!yi[a]&&Ya(e+" effect requires "+a+" plugin.")}),jf[e]=function(a,l,c){return n(Li(a),Si(l||{},r),c)},o&&(Nn.prototype[e]=function(a,l,c){return this.add(jf[e](a,as(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){we[t]=Dr(e)},parseEase:function(t,e){return arguments.length?Dr(t,e):we},getById:function(t){return $e.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Nn(t),i,r;for(n.smoothChildTiming=oi(t.smoothChildTiming),$e.remove(n),n._dp=0,n._time=n._tTime=$e._time,i=$e._first;i;)r=i._next,(e||!(!i._dur&&i instanceof en&&i.vars.onComplete===i._targets[0]))&&os(n,i,i._start-i._delay),i=r;return os($e,n,0),n},context:function(t,e){return t?new dg(t,e):He},matchMedia:function(t){return new Wb(t)},matchMediaRefresh:function(){return Nr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ja()},addEventListener:function(t,e){var n=Pu[t]||(Pu[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Pu[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Sb,wrapYoyo:Mb,distribute:tg,random:ng,snap:eg,normalize:yb,getUnit:Tn,clamp:gb,splitColor:ag,toArray:Li,selector:ud,mapRange:sg,pipe:xb,unitize:vb,interpolate:bb,shuffle:j0},install:G0,effects:jf,ticker:ri,updateRoot:Nn.updateRoot,plugins:si,globalTimeline:$e,core:{PropTween:Kn,globals:H0,Tween:en,Timeline:Nn,Animation:Za,getCache:nr,_removeLinkedListItem:zu,reverting:function(){return wn},context:function(t){return t&&He&&(He.data.push(t),t._ctx=He),He},suppressOverwrites:function(t){return dd=t}}};$n("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Uu[s]=en[s]});ri.add(Nn.updateRoot);Ro=Uu.to({},{duration:0});Xb=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},qb=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Xb(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},sd=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(dn(r)&&(l={},$n(r,function(u){return l[u]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}qb(a,r)}}}},On=Uu.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},sd("roundProps",hd),sd("modifiers"),sd("snap",eg))||Uu;en.version=Nn.version=On.version="3.15.1";V0=1;pd()&&Do();Yb=we.Power0,$b=we.Power1,Kb=we.Power2,Zb=we.Power3,Jb=we.Power4,Qb=we.Linear,jb=we.Quad,tw=we.Cubic,ew=we.Quart,nw=we.Quint,iw=we.Strong,sw=we.Elastic,rw=we.Back,ow=we.SteppedEase,aw=we.Bounce,lw=we.Sine,cw=we.Expo,uw=we.Circ});var pg,rr,Oo,Bd,Vr,hw,mg,kd,fw,Rs,zr,Uo,Fo,gg,zd,dw,pw,ls,Nd,mw,gw,_w,xw,wg,Tg,vw,yw,Sw,Mw,bw,ww,Ke,li,Tw,Eg,Ew,Ag,Cg,Fd,Mi,_g,Bo,Od,xg,vg,Rg,Pg,ar,or,yg,Aw,lr,Cs,Cw,Sg,Rw,Pw,Wu,tl,Ig,Lg,Mg,Vd,Ud,el,Xu,Dd,Iw,Br,ja,kr,Dg,Lw,Dw,bg,Nw,Gd,Ng=Wn(()=>{Ld();fw=function(){return typeof window<"u"},Rs={},zr=180/Math.PI,Uo=Math.PI/180,Fo=Math.atan2,gg=1e8,zd=/([A-Z])/g,dw=/(left|right|width|margin|padding|x)/i,pw=/[\s,\(]\S/,ls={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Nd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},mw=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},gw=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},_w=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},xw=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},wg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Tg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},vw=function(t,e,n){return t.style[e]=n},yw=function(t,e,n){return t.style.setProperty(e,n)},Sw=function(t,e,n){return t._gsap[e]=n},Mw=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},bw=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},ww=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Ke="transform",li=Ke+"Origin",Tw=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Rs&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ls[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Cs(i,a)}):this.tfm[t]=o.x?o[t]:Cs(i,t),t===li&&(this.tfm.zOrigin=o.zOrigin);else return ls.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Ke)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(li,e,"")),t=Ke}(r||e)&&this.props.push(t,e,r[t])},Eg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Ew=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(zd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=kd(),(!r||!r.isStart)&&!n[Ke]&&(Eg(n),i.zOrigin&&n[li]&&(n[li]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Ag=function(t,e){var n={target:t,props:[],revert:Ew,save:Tw};return t._gsap||On.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Fd=function(t,e){var n=rr.createElementNS?rr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):rr.createElement(t);return n&&n.style?n:rr.createElement(t)},Mi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(zd,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Bo(e)||e,1)||""},_g="O,Moz,ms,Ms,Webkit".split(","),Bo=function(t,e,n){var i=e||Vr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(_g[o]+t in r););return o<0?null:(o===3?"ms":o>=0?_g[o]:"")+t},Od=function(){fw()&&window.document&&(pg=window,rr=pg.document,Oo=rr.documentElement,Vr=Fd("div")||{style:{}},hw=Fd("div"),Ke=Bo(Ke),li=Ke+"Origin",Vr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Cg=!!Bo("perspective"),kd=On.core.reverting,Bd=1)},xg=function(t){var e=t.ownerSVGElement,n=Fd("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Oo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Oo.removeChild(n),r},vg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Rg=function(t){var e,n;try{e=t.getBBox()}catch{e=xg(t),n=1}return e&&(e.width||e.height)||n||(e=xg(t)),e&&!e.width&&!e.x&&!e.y?{x:+vg(t,["x","cx","x1"])||0,y:+vg(t,["y","cy","y1"])||0,width:0,height:0}:e},Pg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Rg(t))},ar=function(t,e){if(e){var n=t.style,i;e in Rs&&e!==li&&(e=Ke),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(zd,"-$1").toLowerCase())):n.removeAttribute(e)}},or=function(t,e,n,i,r,o){var a=new Kn(t._pt,e,n,0,1,o?Tg:wg);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},yg={deg:1,rad:1,turn:1},Aw={grid:1,flex:1},lr=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Vr.style,l=dw.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",m,g,p,_;if(i===o||!r||yg[i]||yg[o])return r;if(o!=="px"&&!h&&(r=s(t,e,n,"px")),_=t.getCTM&&Pg(t),(f||o==="%")&&(Rs[e]||~e.indexOf("adius")))return m=_?t.getBBox()[l?"width":"height"]:t[u],Qe(f?r/m*d:r/100*m);if(a[l?"width":"height"]=d+(h?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===rr||!g.appendChild)&&(g=rr.body),p=g._gsap,p&&f&&p.width&&l&&p.time===ri.time&&!p.uncache)return Qe(r/p.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,m=t[u],v?t.style[e]=v:ar(t,e)}else(f||o==="%")&&!Aw[Mi(g,"display")]&&(a.position=Mi(t,"position")),g===t&&(a.position="static"),g.appendChild(Vr),m=Vr[u],g.removeChild(Vr),a.position="absolute";return l&&f&&(p=nr(g),p.time=ri.time,p.width=g[u]),Qe(h?m*r/d:m&&r?d/m*r:0)},Cs=function(t,e,n,i){var r;return Bd||Od(),e in ls&&e!=="transform"&&(e=ls[e],~e.indexOf(",")&&(e=e.split(",")[0])),Rs[e]&&e!=="transform"?(r=el(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Xu(Mi(t,li))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Wu[e]&&Wu[e](t,e,n)||Mi(t,e)||Sd(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?lr(t,e,r,n)+n:r},Cw=function(t,e,n,i){if(!n||n==="none"){var r=Bo(e,t,1),o=r&&Mi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=Mi(t,"borderTopColor"))}var a=new Kn(this._pt,t.style,e,0,1,Rd),l=0,c=0,u,d,h,f,m,g,p,_,v,w,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Mi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Mi(t,e)||i,g?t.style[e]=g:ar(t,e)),u=[n,i],bd(u),n=u[0],i=u[1],h=n.match(Fr)||[],M=i.match(Fr)||[],M.length){for(;d=Fr.exec(i);)p=d[0],v=i.substring(l,d.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(g=h[c++]||"")&&(f=parseFloat(g)||0,y=g.substr((f+"").length),p.charAt(1)==="="&&(p=Or(f,p)+y),_=parseFloat(p),w=p.substr((_+"").length),l=Fr.lastIndex-w.length,w||(w=w||ai.units[e]||y,l===i.length&&(i+=w,a.e+=w)),y!==w&&(f=lr(t,e,g,w)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Tg:wg;return gd.test(i)&&(a.e=0),this._pt=a,a},Sg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Rw=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Sg[n]||n,e[1]=Sg[i]||i,e.join(" ")},Pw=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Rs[a]&&(l=1,a=a==="transformOrigin"?li:Ke),ar(n,a);l&&(ar(n,Ke),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",el(n,1),o.uncache=1,Eg(i)))}},Wu={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Kn(t._pt,e,n,0,0,Pw);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},tl=[1,0,0,1,0,0],Ig={},Lg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Mg=function(t){var e=Mi(t,Ke);return Lg(e)?tl:e.substr(7).match(md).map(Qe)},Vd=function(t,e){var n=t._gsap||nr(t),i=t.style,r=Mg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?tl:r):(r===tl&&!t.offsetParent&&t!==Oo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Oo.appendChild(t)),r=Mg(t),l?i.display=l:ar(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Oo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Ud=function(t,e,n,i,r,o){var a=t._gsap,l=r||Vd(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],m=l[1],g=l[2],p=l[3],_=l[4],v=l[5],w=e.split(" "),y=parseFloat(w[0])||0,M=parseFloat(w[1])||0,E,x,b,I;n?l!==tl&&(x=f*p-m*g)&&(b=y*(p/x)+M*(-g/x)+(g*v-p*_)/x,I=y*(-m/x)+M*(f/x)-(f*v-m*_)/x,y=b,M=I):(E=Rg(t),y=E.x+(~w[0].indexOf("%")?y/100*E.width:y),M=E.y+(~(w[1]||w[0]).indexOf("%")?M/100*E.height:M)),i||i!==!1&&a.smooth?(_=y-c,v=M-u,a.xOffset=d+(_*f+v*g)-_,a.yOffset=h+(_*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[li]="0px 0px",o&&(or(o,a,"xOrigin",c,y),or(o,a,"yOrigin",u,M),or(o,a,"xOffset",d,a.xOffset),or(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+M)},el=function(t,e){var n=t._gsap||new wd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Mi(t,li)||"0",u,d,h,f,m,g,p,_,v,w,y,M,E,x,b,I,R,U,z,K,D,Z,Y,H,ot,j,L,rt,It,kt,et,yt;return u=d=h=g=p=_=v=w=y=0,f=m=1,n.svg=!!(t.getCTM&&Pg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ke]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ke]!=="none"?l[Ke]:"")),i.scale=i.rotate=i.translate="none"),x=Vd(t,n.svg),n.svg&&(n.uncache?(ot=t.getBBox(),c=n.xOrigin-ot.x+"px "+(n.yOrigin-ot.y)+"px",H=""):H=!e&&t.getAttribute("data-svg-origin"),Ud(t,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,E=n.yOrigin||0,x!==tl&&(U=x[0],z=x[1],K=x[2],D=x[3],u=Z=x[4],d=Y=x[5],x.length===6?(f=Math.sqrt(U*U+z*z),m=Math.sqrt(D*D+K*K),g=U||z?Fo(z,U)*zr:0,v=K||D?Fo(K,D)*zr+g:0,v&&(m*=Math.abs(Math.cos(v*Uo))),n.svg&&(u-=M-(M*U+E*K),d-=E-(M*z+E*D))):(yt=x[6],kt=x[7],L=x[8],rt=x[9],It=x[10],et=x[11],u=x[12],d=x[13],h=x[14],b=Fo(yt,It),p=b*zr,b&&(I=Math.cos(-b),R=Math.sin(-b),H=Z*I+L*R,ot=Y*I+rt*R,j=yt*I+It*R,L=Z*-R+L*I,rt=Y*-R+rt*I,It=yt*-R+It*I,et=kt*-R+et*I,Z=H,Y=ot,yt=j),b=Fo(-K,It),_=b*zr,b&&(I=Math.cos(-b),R=Math.sin(-b),H=U*I-L*R,ot=z*I-rt*R,j=K*I-It*R,et=D*R+et*I,U=H,z=ot,K=j),b=Fo(z,U),g=b*zr,b&&(I=Math.cos(b),R=Math.sin(b),H=U*I+z*R,ot=Z*I+Y*R,z=z*I-U*R,Y=Y*I-Z*R,U=H,Z=ot),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,_=180-_),f=Qe(Math.sqrt(U*U+z*z+K*K)),m=Qe(Math.sqrt(Y*Y+yt*yt)),b=Fo(Z,Y),v=Math.abs(b)>2e-4?b*zr:0,y=et?1/(et<0?-et:et):0),n.svg&&(H=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Lg(Mi(t,Ke)),H&&t.setAttribute("transform",H))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Qe(f),n.scaleY=Qe(m),n.rotation=Qe(g)+a,n.rotationX=Qe(p)+a,n.rotationY=Qe(_)+a,n.skewX=v+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[li]=Xu(c)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?Lw:Cg?Dg:Iw,n.uncache=0,n},Xu=function(t){return(t=t.split(" "))[0]+" "+t[1]},Dd=function(t,e,n){var i=Tn(e);return Qe(parseFloat(e)+parseFloat(lr(t,"x",n+"px",i)))+i},Iw=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Dg(t,e)},Br="0deg",ja="0px",kr=") ",Dg=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,_=n.force3D,v=n.target,w=n.zOrigin,y="",M=_==="auto"&&t&&t!==1||_===!0;if(w&&(d!==Br||u!==Br)){var E=parseFloat(u)*Uo,x=Math.sin(E),b=Math.cos(E),I;E=parseFloat(d)*Uo,I=Math.cos(E),o=Dd(v,o,x*I*-w),a=Dd(v,a,-Math.sin(E)*-w),l=Dd(v,l,b*I*-w+w)}p!==ja&&(y+="perspective("+p+kr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(M||o!==ja||a!==ja||l!==ja)&&(y+=l!==ja||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+kr),c!==Br&&(y+="rotate("+c+kr),u!==Br&&(y+="rotateY("+u+kr),d!==Br&&(y+="rotateX("+d+kr),(h!==Br||f!==Br)&&(y+="skew("+h+", "+f+kr),(m!==1||g!==1)&&(y+="scale("+m+", "+g+kr),v.style[Ke]=y||"translate(0, 0)"},Lw=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,_=n.yOffset,v=n.forceCSS,w=parseFloat(o),y=parseFloat(a),M,E,x,b,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Uo,c*=Uo,M=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=Uo,I=Math.tan(c-u),I=Math.sqrt(1+I*I),x*=I,b*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),M*=I,E*=I)),M=Qe(M),E=Qe(E),x=Qe(x),b=Qe(b)):(M=d,b=h,E=x=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=lr(f,"x",o,"px"),y=lr(f,"y",a,"px")),(m||g||p||_)&&(w=Qe(w+m-(m*M+g*x)+p),y=Qe(y+g-(m*E+g*b)+_)),(i||r)&&(I=f.getBBox(),w=Qe(w+i/100*I.width),y=Qe(y+r/100*I.height)),I="matrix("+M+","+E+","+x+","+b+","+w+","+y+")",f.setAttribute("transform",I),v&&(f.style[Ke]=I)},Dw=function(t,e,n,i,r){var o=360,a=dn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?zr:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*gg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*gg)%o-~~(c/o)*o)),t._pt=h=new Kn(t._pt,e,n,i,c,mw),h.e=u,h.u="deg",t._props.push(n),h},bg=function(t,e){for(var n in e)t[n]=e[n];return t},Nw=function(t,e,n){var i=bg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ke]=e,a=el(n,1),ar(n,Ke),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ke],o[Ke]=e,a=el(n,1),o[Ke]=c);for(l in Rs)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(f=Tn(c),m=Tn(u),d=f!==m?lr(n,l,c,m):parseFloat(c),h=parseFloat(u),t._pt=new Kn(t._pt,a,l,d,h-d,Nd),t._pt.u=m||0,t._props.push(l));bg(a,i)};$n("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Wu[t>1?"border"+s:s]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(m){return Cs(a,m,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(m,g){return f[m]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,f,d)}});Gd={name:"css",register:Od,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,m,g,p,_,v,w,y,M,E,x,b,I;Bd||Od(),this.styles=this.styles||Ag(t),b=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(si[g]&&Ed(g,e,n,i,t,r)))){if(f=typeof u,m=Wu[g],f==="function"&&(u=u.call(n,i,t,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=No(u)),m)m(this,t,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",Es.lastIndex=0,Es.test(c)||(p=Tn(c),_=Tn(u),_?p!==_&&(c=lr(t,g,c,_)+_):p&&(u+=p)),this.add(a,"setProperty",c,u,i,r,0,0,g),o.push(g),b.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,r):l[g],dn(c)&&~c.indexOf("random(")&&(c=No(c)),Tn(c+"")||c==="auto"||(c+=ai.units[g]||Tn(Cs(t,g))||""),(c+"").charAt(1)==="="&&(c=Cs(t,g))):c=Cs(t,g),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in ls&&(g==="autoAlpha"&&(h===1&&Cs(t,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,a.visibility),or(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=ls[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in Rs,w){if(this.styles.save(g),I=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Mi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=u,u=Mi(t,"perspective"),R?t.style.perspective=R:ar(t,"perspective")}d=parseFloat(u)}if(y||(M=t._gsap,M.renderTransform&&!e.parseTransform||el(t,e.parseTransform),E=e.smoothOrigin!==!1&&M.smooth,y=this._pt=new Kn(this._pt,a,Ke,0,1,M.renderTransform,M,0,-1),y.dep=1),g==="scale")this._pt=new Kn(this._pt,M,"scaleY",M.scaleY,(v?Or(M.scaleY,v+d):d)-M.scaleY||0,Nd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){b.push(li,0,a[li]),u=Rw(u),M.svg?Ud(t,u,0,E,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==M.zOrigin&&or(this,M,"zOrigin",M.zOrigin,_),or(this,a,g,Xu(c),Xu(u)));continue}else if(g==="svgOrigin"){Ud(t,u,1,E,0,this);continue}else if(g in Ig){Dw(this,M,g,h,v?Or(h,v+u):u);continue}else if(g==="smoothOrigin"){or(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){Nw(this,u,t);continue}}else g in a||(g=Bo(g)||g);if(w||(d||d===0)&&(h||h===0)&&!pw.test(u)&&g in a)p=(c+"").substr((h+"").length),d||(d=0),_=Tn(u)||(g in ai.units?ai.units[g]:p),p!==_&&(h=lr(t,g,c,_)),this._pt=new Kn(this._pt,w?M:a,g,h,(v?Or(h,v+d):d)-h,!w&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?xw:Nd),this._pt.u=_||0,w&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=_w):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=gw);else if(g in a)Cw.call(this,t,g,c,v?v+u:u);else if(g in t)this.add(t,g,c||t[g],v?v+u:u,i,r);else if(g!=="parseTransform"){ku(g,u);continue}w||(g in a?b.push(g,0,a[g]):typeof t[g]=="function"?b.push(g,2,t[g]()):b.push(g,1,c||t[g])),o.push(g)}}x&&Id(this)},render:function(t,e){if(e.tween._time||!kd())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Cs,aliases:ls,getSetter:function(t,e,n){var i=ls[e];return i&&i.indexOf(",")<0&&(e=i),e in Rs&&e!==li&&(t._gsap.x||Cs(t,"x"))?n&&mg===n?e==="scale"?Mw:Sw:(mg=n||{})&&(e==="scale"?bw:ww):t.style&&!Bu(t.style[e])?vw:~e.indexOf("-")?yw:Hu(t,e)},core:{_removeProperty:ar,_getMatrix:Vd}};On.utils.checkPrefix=Bo;On.core.getStyleSaver=Ag;(function(s,t,e,n){var i=$n(s+","+t+","+e,function(r){Rs[r]=1});$n(t,function(r){ai.units[r]="deg",Ig[r]=1}),ls[i[13]]=s+","+t,$n(n,function(r){var o=r.split(":");ls[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");$n("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ai.units[s]="px"});On.registerPlugin(Gd)});var qu,VR,Fg=Wn(()=>{Ld();Ng();qu=On.registerPlugin(Gd)||On,VR=qu.core.Tween});function Og(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Fw(s,t,e){return t&&Og(s.prototype,t),e&&Og(s,e),s}var En,Ku,Ow,ci,cr,ur,zo,Bg,Gr,Vo,kg,Ps,$i,zg,Vg,Gg,ko,ge,Ki,il,Hd,Uw,Ls,sl,Jn,Zn,Yu,$u,Wd,Zu,Un,an,Qn,Bw,Is,Ju,nl,Ug,Hg,Wg,je,Xg=Wn(()=>{Vg=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},Gg=1,ko=[],ge=[],Ki=[],il=Date.now,Hd=function(t,e){return e},Uw=function(){var t=Vo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ge),i.push.apply(i,Ki),ge=n,Ki=i,Hd=function(o,a){return e[o](a)}},Ls=function(t,e){return~Ki.indexOf(t)&&Ki[Ki.indexOf(t)+1][e]},sl=function(t){return!!~kg.indexOf(t)},Jn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Zn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Yu="scrollLeft",$u="scrollTop",Wd=function(){return Ps&&Ps.isPressed||ge.cache++},Zu=function(t,e){var n=function i(r){if(r||r===0){Gg&&ci.history.scrollRestoration!=="manual"&&(ci.history.scrollRestoration="manual");var o=Ps&&Ps.isPressed;r=i.v=Math.round(r)||(Ps&&Ps.iOS?1:0),t(r),i.cacheID=ge.cache,o&&Hd("ss",r)}else(e||ge.cache!==i.cacheID||Hd("ref"))&&(i.cacheID=ge.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Un={s:Yu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Zu(function(s){return arguments.length?ci.scrollTo(s,an.sc()):ci.pageXOffset||cr[Yu]||ur[Yu]||zo[Yu]||0})},an={s:$u,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Un,sc:Zu(function(s){return arguments.length?ci.scrollTo(Un.sc(),s):ci.pageYOffset||cr[$u]||ur[$u]||zo[$u]||0})},Qn=function(t,e){return(e&&e._ctx&&e._ctx.selector||En.utils.toArray)(t)[0]||(typeof t=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Bw=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Is=function(t,e){var n=e.s,i=e.sc;sl(t)&&(t=cr.scrollingElement||ur);var r=ge.indexOf(t),o=i===an.sc?1:2;!~r&&(r=ge.push(t)-1),ge[r+o]||Jn(t,"scroll",Wd);var a=ge[r+o],l=a||(ge[r+o]=Zu(Ls(t,n),!0)||(sl(t)?i:Zu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=En.getProperty(t,"scrollBehavior")==="smooth"),l},Ju=function(t,e,n){var i=t,r=t,o=il(),a=o,l=e||50,c=Math.max(500,l*3),u=function(m,g){var p=il();g||p-o>l?(r=i,i=m,a=o,o=p):n?i+=m:i=r+(m-r)/(p-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},h=function(m){var g=a,p=r,_=il();return(m||m===0)&&m!==i&&u(m),o===a||_-a>c?0:(i+(n?p:-p))/((n?_:o)-g)*1e3};return{update:u,reset:d,getVelocity:h}},nl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Ug=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Hg=function(){Vo=En.core.globals().ScrollTrigger,Vo&&Vo.core&&Uw()},Wg=function(t){return En=t||Vg(),!Ku&&En&&typeof document<"u"&&document.body&&(ci=window,cr=document,ur=cr.documentElement,zo=cr.body,kg=[ci,cr,ur,zo],Ow=En.utils.clamp,zg=En.core.context||function(){},Gr="onpointerenter"in zo?"pointer":"mouse",Bg=je.isTouch=ci.matchMedia&&ci.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ci||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,$i=je.eventTypes=("ontouchstart"in ur?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ur?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Gg=0},500),Ku=1),Vo||Hg(),Ku};Un.op=an;ge.cache=0;je=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Ku||Wg(En)||console.warn("Please gsap.registerPlugin(Observer)"),Vo||Hg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,m=n.wheelSpeed,g=n.event,p=n.onDragStart,_=n.onDragEnd,v=n.onDrag,w=n.onPress,y=n.onRelease,M=n.onRight,E=n.onLeft,x=n.onUp,b=n.onDown,I=n.onChangeX,R=n.onChangeY,U=n.onChange,z=n.onToggleX,K=n.onToggleY,D=n.onHover,Z=n.onHoverEnd,Y=n.onMove,H=n.ignoreCheck,ot=n.isNormalizer,j=n.onGestureStart,L=n.onGestureEnd,rt=n.onWheel,It=n.onEnable,kt=n.onDisable,et=n.onClick,yt=n.scrollSpeed,Tt=n.capture,Ct=n.allowClicks,St=n.lockAxis,Ft=n.onLockAxis;this.target=a=Qn(a)||ur,this.vars=n,f&&(f=En.utils.toArray(f)),i=i||1e-9,r=r||0,m=m||1,yt=yt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ci.getComputedStyle(zo).lineHeight)||22);var ve,Nt,Kt,Ut,zt,ue,he,N=this,gt=0,Lt=0,Bt=n.passive||!u&&n.passive!==!1,At=Is(a,Un),Qt=Is(a,an),qt=At(),k=Qt(),Yt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&$i[0]==="pointerdown",te=sl(a),Ht=a.ownerDocument||cr,vt=[0,0,0],Jt=[0,0,0],Dt=0,Vt=function(){return Dt=il()},P=function(S,W){return(N.event=S)&&f&&Bw(S.target,f)||W&&Yt&&S.pointerType!=="touch"||H&&H(S,W)},T=function(){N._vx.reset(),N._vy.reset(),Nt.pause(),d&&d(N)},q=function(){var S=N.deltaX=Ug(vt),W=N.deltaY=Ug(Jt),B=Math.abs(S)>=i,tt=Math.abs(W)>=i;U&&(B||tt)&&U(N,S,W,vt,Jt),B&&(M&&N.deltaX>0&&M(N),E&&N.deltaX<0&&E(N),I&&I(N),z&&N.deltaX<0!=gt<0&&z(N),gt=N.deltaX,vt[0]=vt[1]=vt[2]=0),tt&&(b&&N.deltaY>0&&b(N),x&&N.deltaY<0&&x(N),R&&R(N),K&&N.deltaY<0!=Lt<0&&K(N),Lt=N.deltaY,Jt[0]=Jt[1]=Jt[2]=0),(Ut||Kt)&&(Y&&Y(N),Kt&&(p&&Kt===1&&p(N),v&&v(N),Kt=0),Ut=!1),ue&&!(ue=!1)&&Ft&&Ft(N),zt&&(rt(N),zt=!1),ve=0},ft=function(S,W,B){vt[B]+=S,Jt[B]+=W,N._vx.update(S),N._vy.update(W),c?ve||(ve=requestAnimationFrame(q)):q()},ut=function(S,W){St&&!he&&(N.axis=he=Math.abs(S)>Math.abs(W)?"x":"y",ue=!0),he!=="y"&&(vt[2]+=S,N._vx.update(S,!0)),he!=="x"&&(Jt[2]+=W,N._vy.update(W,!0)),c?ve||(ve=requestAnimationFrame(q)):q()},Mt=function(S){if(!P(S,1)){S=nl(S,u);var W=S.clientX,B=S.clientY,tt=W-N.x,F=B-N.y,ct=N.isDragging;N.x=W,N.y=B,(ct||(tt||F)&&(Math.abs(N.startX-W)>=r||Math.abs(N.startY-B)>=r))&&(Kt||(Kt=ct?2:1),ct||(N.isDragging=!0),ut(tt,F))}},bt=N.onPress=function(mt){P(mt,1)||mt&&mt.button||(N.axis=he=null,Nt.pause(),N.isPressed=!0,mt=nl(mt),gt=Lt=0,N.startX=N.x=mt.clientX,N.startY=N.y=mt.clientY,N._vx.reset(),N._vy.reset(),Jn(ot?a:Ht,$i[1],Mt,Bt,!0),N.deltaX=N.deltaY=0,w&&w(N))},J=N.onRelease=function(mt){if(!P(mt,1)){Zn(ot?a:Ht,$i[1],Mt,!0);var S=!isNaN(N.y-N.startY),W=N.isDragging,B=W&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),tt=nl(mt);!B&&S&&(N._vx.reset(),N._vy.reset(),u&&Ct&&En.delayedCall(.08,function(){if(il()-Dt>300&&!mt.defaultPrevented){if(mt.target.click)mt.target.click();else if(Ht.createEvent){var F=Ht.createEvent("MouseEvents");F.initMouseEvent("click",!0,!0,ci,1,tt.screenX,tt.screenY,tt.clientX,tt.clientY,!1,!1,!1,!1,0,null),mt.target.dispatchEvent(F)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,d&&W&&!ot&&Nt.restart(!0),Kt&&q(),_&&W&&_(N),y&&y(N,B)}},st=function(S){return S.touches&&S.touches.length>1&&(N.isGesturing=!0)&&j(S,N.isDragging)},_t=function(){return(N.isGesturing=!1)||L(N)},O=function(S){if(!P(S)){var W=At(),B=Qt();ft((W-qt)*yt,(B-k)*yt,1),qt=W,k=B,d&&Nt.restart(!0)}},at=function(S){if(!P(S)){S=nl(S,u),rt&&(zt=!0);var W=(S.deltaMode===1?l:S.deltaMode===2?ci.innerHeight:1)*m;ft(S.deltaX*W,S.deltaY*W,0),d&&!ot&&Nt.restart(!0)}},nt=function(S){if(!P(S)){var W=S.clientX,B=S.clientY,tt=W-N.x,F=B-N.y;N.x=W,N.y=B,Ut=!0,d&&Nt.restart(!0),(tt||F)&&ut(tt,F)}},Et=function(S){N.event=S,D(N)},pt=function(S){N.event=S,Z(N)},wt=function(S){return P(S)||nl(S,u)&&et(N)};Nt=N._dc=En.delayedCall(h||.25,T).pause(),N.deltaX=N.deltaY=0,N._vx=Ju(0,50,!0),N._vy=Ju(0,50,!0),N.scrollX=At,N.scrollY=Qt,N.isDragging=N.isGesturing=N.isPressed=!1,zg(this),N.enable=function(mt){return N.isEnabled||(Jn(te?Ht:a,"scroll",Wd),o.indexOf("scroll")>=0&&Jn(te?Ht:a,"scroll",O,Bt,Tt),o.indexOf("wheel")>=0&&Jn(a,"wheel",at,Bt,Tt),(o.indexOf("touch")>=0&&Bg||o.indexOf("pointer")>=0)&&(Jn(a,$i[0],bt,Bt,Tt),Jn(Ht,$i[2],J),Jn(Ht,$i[3],J),Ct&&Jn(a,"click",Vt,!0,!0),et&&Jn(a,"click",wt),j&&Jn(Ht,"gesturestart",st),L&&Jn(Ht,"gestureend",_t),D&&Jn(a,Gr+"enter",Et),Z&&Jn(a,Gr+"leave",pt),Y&&Jn(a,Gr+"move",nt)),N.isEnabled=!0,N.isDragging=N.isGesturing=N.isPressed=Ut=Kt=!1,N._vx.reset(),N._vy.reset(),qt=At(),k=Qt(),mt&&mt.type&&bt(mt),It&&It(N)),N},N.disable=function(){N.isEnabled&&(ko.filter(function(mt){return mt!==N&&sl(mt.target)}).length||Zn(te?Ht:a,"scroll",Wd),N.isPressed&&(N._vx.reset(),N._vy.reset(),Zn(ot?a:Ht,$i[1],Mt,!0)),Zn(te?Ht:a,"scroll",O,Tt),Zn(a,"wheel",at,Tt),Zn(a,$i[0],bt,Tt),Zn(Ht,$i[2],J),Zn(Ht,$i[3],J),Zn(a,"click",Vt,!0),Zn(a,"click",wt),Zn(Ht,"gesturestart",st),Zn(Ht,"gestureend",_t),Zn(a,Gr+"enter",Et),Zn(a,Gr+"leave",pt),Zn(a,Gr+"move",nt),N.isEnabled=N.isPressed=N.isDragging=!1,kt&&kt(N))},N.kill=N.revert=function(){N.disable();var mt=ko.indexOf(N);mt>=0&&ko.splice(mt,1),Ps===N&&(Ps=0)},ko.push(N),ot&&sl(a)&&(Ps=N),N.enable(g)},Fw(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();je.version="3.15.1";je.create=function(s){return new je(s)};je.register=Wg;je.getAll=function(){return ko.slice()};je.getById=function(s){return ko.filter(function(t){return t.vars.id===s})[0]};Vg()&&En.registerPlugin(je)});var Gt,Xo,xe,Ie,Ti,Pe,sp,dh,_l,hl,ol,Qu,Bn,gh,Jd,ti,qg,Yg,qo,c_,Xd,u_,jn,Qd,h_,f_,hr,jd,rp,Yo,op,fr,tp,qd,ju,kn,Yd,Fi,al,$g,Kg,kw,Zg,Jg,cs,ll,d_,p_,$r,m_,g_,zw,Vw,us,th,wi,zn,cl,Hr,rl,Go,Ho,__,x_,ap,lp,Xr,qr,fl,dl,pl,ml,ln,Di,Ko,cp,pn,Ni,Gw,Qg,Ds,ph,v_,Hw,up,Ww,eh,Sn,yn,nh,jg,ih,mh,lh,sh,ch,_e,ep,xl,t_,Wo,$d,ul,Kr,Xw,y_,Zr,bi,S_,M_,hp,b_,ei,Yr,e_,qw,w_,n_,Wr,np,uh,gl,Ns,ip,hh,Yw,Kd,$w,$o,rh,Kw,fh,i_,Zw,s_,T_,oh,r_,de,o_,Zd,ah,Jw,E_,Qw,a_,l_,jw,A_=Wn(()=>{Xg();ju=1,kn=Date.now,Yd=kn(),Fi=0,al=0,$g=function(t,e,n){var i=wi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Kg=function(t,e){return e&&(!wi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},kw=function s(){return al&&requestAnimationFrame(s)},Zg=function(){return gh=1},Jg=function(){return gh=0},cs=function(t){return t},ll=function(t){return Math.round(t*1e5)/1e5||0},d_=function(){return typeof window<"u"},p_=function(){return Gt||d_()&&(Gt=window.gsap)&&Gt.registerPlugin&&Gt},$r=function(t){return!!~sp.indexOf(t)},m_=function(t){return(t==="Height"?op:xe["inner"+t])||Ti["client"+t]||Pe["client"+t]},g_=function(t){return Ls(t,"getBoundingClientRect")||($r(t)?function(){return fh.width=xe.innerWidth,fh.height=op,fh}:function(){return Ds(t)})},zw=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Ls(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?m_(r):t["client"+r])||0}},Vw=function(t,e){return!e||~Ki.indexOf(t)?g_(t):function(){return fh}},us=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Ls(t,n))?o()-g_(t)()[r]:$r(t)?(Ti[n]||Pe[n])-m_(i):t[n]-t["offset"+i])},th=function(t,e){for(var n=0;n<qo.length;n+=3)(!e||~e.indexOf(qo[n+1]))&&t(qo[n],qo[n+1],qo[n+2])},wi=function(t){return typeof t=="string"},zn=function(t){return typeof t=="function"},cl=function(t){return typeof t=="number"},Hr=function(t){return typeof t=="object"},rl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Go=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Ho=Math.abs,__="left",x_="top",ap="right",lp="bottom",Xr="width",qr="height",fl="Right",dl="Left",pl="Top",ml="Bottom",ln="padding",Di="margin",Ko="Width",cp="Height",pn="px",Ni=function(t){return xe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Gw=function(t){var e=Ni(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Qg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ds=function(t,e){var n=e&&Ni(t)[Jd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Gt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},ph=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},v_=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},Hw=function(t){return function(e){return Gt.utils.snap(v_(t),e)}},up=function(t){var e=Gt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},Ww=function(t){return function(e,n){return up(v_(t))(e,n.direction)}},eh=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},Sn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},nh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},jg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ih={toggleActions:"play",anticipatePin:0},mh={top:0,left:0,center:.5,bottom:1,right:1},lh=function(t,e){if(wi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in mh?mh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},sh=function(t,e,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,d=r.fontSize,h=r.indent,f=r.fontWeight,m=Ie.createElement("div"),g=$r(n)||Ls(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,_=g?Pe:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,w=v?c:u,y="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(y+=(i===an?ap:lp)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=y,m.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],ch(m,0,i,v),m},ch=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Ko]=1,r["border"+a+Ko]=0,r[n.p]=e+"px",Gt.set(t,r)},_e=[],ep={},t_=function(){return kn()-Fi>34&&(xl||(xl=requestAnimationFrame(Ns)))},Wo=function(){(!jn||!jn.isPressed||jn.startX>Pe.clientWidth)&&(ge.cache++,jn?xl||(xl=requestAnimationFrame(Ns)):Ns(),Fi||Zr("scrollStart"),Fi=kn())},$d=function(){f_=xe.innerWidth,h_=xe.innerHeight},ul=function(t){ge.cache++,(t===!0||!Bn&&!u_&&!Ie.fullscreenElement&&!Ie.webkitFullscreenElement&&(!Qd||f_!==xe.innerWidth||Math.abs(xe.innerHeight-h_)>xe.innerHeight*.25))&&dh.restart(!0)},Kr={},Xw=[],y_=function s(){return yn(de,"scrollEnd",s)||Wr(!0)},Zr=function(t){return Kr[t]&&Kr[t].map(function(e){return e()})||Xw},bi=[],S_=function(t){for(var e=0;e<bi.length;e+=5)(!t||bi[e+4]&&bi[e+4].query===t)&&(bi[e].style.cssText=bi[e+1],bi[e].getBBox&&bi[e].setAttribute("transform",bi[e+2]||""),bi[e+3].uncache=1)},M_=function(){ge.cache++,ge.forEach(function(t){return zn(t)&&(t.rec=t())})},hp=function(t,e){var n;for(ti=0;ti<_e.length;ti++)n=_e[ti],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));fr=!0,e&&S_(e),e||Zr("revert")},b_=function(t,e){ge.cache++,(e||!ei)&&ge.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),wi(t)&&(rp=t,xe.history.scrollRestoration!==t&&(xe.history.scrollRestoration=t))},Yr=0,qw=function(){if(e_!==Yr){var t=e_=Yr;requestAnimationFrame(function(){return t===Yr&&Wr(!0)})}},w_=function(){Pe.appendChild(Yo),op=!jn&&Yo.offsetHeight||xe.innerHeight,Pe.removeChild(Yo)},n_=function(t){return _l(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Wr=function(t,e){if(Ti=Ie.documentElement,Pe=Ie.body,sp=[xe,Ie,Ti,Pe],Fi&&!t&&!fr){Sn(de,"scrollEnd",y_);return}w_(),ei=de.isRefreshing=!0,fr||M_();var n=Zr("refreshInit");c_&&de.sort(),e||hp(),ge.forEach(function(i){zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),_e.slice(0).forEach(function(i){return i.refresh()}),fr=!1,_e.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),tp=1,n_(!0),_e.forEach(function(i){var r=us(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),n_(!1),tp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ge.forEach(function(i){zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),b_(rp,1),dh.pause(),Yr++,ei=2,Ns(2),_e.forEach(function(i){return zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ei=de.isRefreshing=!1,Zr("refresh")},np=0,uh=1,Ns=function(t){if(t===2||!ei&&!fr){de.isUpdating=!0,gl&&gl.update(0);var e=_e.length,n=kn(),i=n-Yd>=50,r=e&&_e[0].scroll();if(uh=np>r?-1:1,ei||(np=r),i&&(Fi&&!gh&&n-Fi>200&&(Fi=0,Zr("scrollEnd")),ol=Yd,Yd=n),uh<0){for(ti=e;ti-- >0;)_e[ti]&&_e[ti].update(0,i);uh=1}else for(ti=0;ti<e;ti++)_e[ti]&&_e[ti].update(0,i);de.isUpdating=!1}xl=0},ip=[__,x_,lp,ap,Di+ml,Di+fl,Di+pl,Di+dl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],hh=ip.concat([Xr,qr,"boxSizing","max"+Ko,"max"+cp,"position",Di,ln,ln+pl,ln+fl,ln+ml,ln+dl]),Yw=function(t,e,n){$o(n);var i=t._gsap;if(i.spacerIsNative)$o(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Kd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=ip.length,o=e.style,a=t.style,l;r--;)l=ip[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[lp]=a[ap]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Xr]=ph(t,Un)+pn,o[qr]=ph(t,an)+pn,o[ln]=a[Di]=a[x_]=a[__]="0",$o(i),a[Xr]=a["max"+Ko]=n[Xr],a[qr]=a["max"+cp]=n[qr],a[ln]=n[ln],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},$w=/([A-Z])/g,$o=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Gt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace($w,"-$1").toLowerCase())}},rh=function(t){for(var e=hh.length,n=t.style,i=[],r=0;r<e;r++)i.push(hh[r],n[hh[r]]);return i.t=t,i},Kw=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},fh={left:0,top:0},i_=function(t,e,n,i,r,o,a,l,c,u,d,h,f,m){zn(t)&&(t=t(l)),wi(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?lh("0"+t.substr(3),n):0));var g=f?f.time():0,p,_,v;if(f&&f.seek(0),isNaN(t)||(t=+t),cl(t))f&&(t=Gt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&ch(a,n,i,!0);else{zn(e)&&(e=e(l));var w=(t||"0").split(" "),y,M,E,x;v=Qn(e,l)||Pe,y=Ds(v)||{},(!y||!y.left&&!y.top)&&Ni(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Ds(v),x?v.style.display=x:v.style.removeProperty("display")),M=lh(w[0],y[i.d]),E=lh(w[1]||"0",n),t=y[i.p]-c[i.p]-u+M+r-E,a&&ch(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(m&&(l[m]=t||-.001,t<0&&(t=0)),o){var b=t+n,I=o._isStart;p="scroll"+i.d2,ch(o,b,i,I&&b>20||!I&&(d?Math.max(Pe[p],Ti[p]):o.parentNode[p])<=b+1),d&&(c=Ds(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+pn))}return f&&v&&(p=Ds(v),f.seek(h),_=Ds(v),f._caScrollDist=p[i.p]-_[i.p],t=t/f._caScrollDist*h),f&&f.seek(g),f?t:Math.round(t)},Zw=/(webkit|moz|length|cssText|inset)/i,s_=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===Pe){t._stOrig=r.cssText,a=Ni(t);for(o in a)!+o&&!Zw.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Gt.core.getCache(t).uncache=1,e.appendChild(t)}},T_=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},oh=function(t,e,n){var i={};i[e.p]="+="+n,Gt.set(t,i)},r_=function(t,e){var n=Is(t,e),i="_scroll"+e.p2,r=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,m={};c=c||n();var g=T_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return g(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){ge.cache++,o.tween&&Ns()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Gt.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Sn(t,"wheel",n.wheelHandler),de.isTouch&&Sn(t,"touchmove",n.wheelHandler),r},de=(function(){function s(e,n){Xo||s.register(Gt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),jd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!al){this.update=this.refresh=this.kill=cs;return}n=Qg(wi(n)||cl(n)||n.nodeType?{trigger:n}:n,ih);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,h=r.trigger,f=r.pin,m=r.pinSpacing,g=r.invalidateOnRefresh,p=r.anticipatePin,_=r.onScrubComplete,v=r.onSnapComplete,w=r.once,y=r.snap,M=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,b=r.fastScrollEnd,I=r.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Un:an,U=!d&&d!==0,z=Qn(n.scroller||xe),K=Gt.core.getCache(z),D=$r(z),Z=("pinType"in n?n.pinType:Ls(z,"pinType")||D&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=U&&n.toggleActions.split(" "),ot="markers"in n?n.markers:ih.markers,j=D?0:parseFloat(Ni(z)["border"+R.p2+Ko])||0,L=this,rt=n.onRefreshInit&&function(){return n.onRefreshInit(L)},It=zw(z,D,R),kt=Vw(z,D),et=0,yt=0,Tt=0,Ct=Is(z,R),St,Ft,ve,Nt,Kt,Ut,zt,ue,he,N,gt,Lt,Bt,At,Qt,qt,k,Yt,te,Ht,vt,Jt,Dt,Vt,P,T,q,ft,ut,Mt,bt,J,st,_t,O,at,nt,Et,pt;if(L._startClamp=L._endClamp=!1,L._dir=R,p*=45,L.scroller=z,L.scroll=x?x.time.bind(x):Ct,Nt=Ct(),fr&&Ct.rec==null&&(Ct.rec=Nt),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(c_=1,n.refreshPriority===-9999&&(gl=L)),K.tweenScroll=K.tweenScroll||{top:r_(z,an),left:r_(z,Un)},L.tweenTo=St=K.tweenScroll[R.p],L.scrubDuration=function(B){st=cl(B)&&B,st?J?J.duration(B):J=Gt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:st,paused:!0,onComplete:function(){return _&&_(L)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(d),Mt=0,l||(l=i.vars.id)),y&&((!Hr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Pe.style&&Gt.set(D?[Pe,Ti]:z,{scrollBehavior:"auto"}),ge.forEach(function(B){return zn(B)&&B.target===(D?Ie.scrollingElement||Ti:z)&&(B.smooth=!1)}),ve=zn(y.snapTo)?y.snapTo:y.snapTo==="labels"?Hw(i):y.snapTo==="labelsDirectional"?Ww(i):y.directional!==!1?function(B,tt){return up(y.snapTo)(B,kn()-yt<500?0:tt.direction)}:Gt.utils.snap(y.snapTo),_t=y.duration||{min:.1,max:2},_t=Hr(_t)?hl(_t.min,_t.max):hl(_t,_t),O=Gt.delayedCall(y.delay||st/2||.1,function(){var B=Ct(),tt=kn()-yt<500,F=St.tween;if((tt||Math.abs(L.getVelocity())<10)&&!F&&!gh&&et!==B){var ct=(B-Ut)/At,xt=i&&!U?i.totalProgress():ct,Pt=tt?0:(xt-bt)/(kn()-ol)*1e3||0,ne=Gt.utils.clamp(-ct,1-ct,Ho(Pt/2)*Pt/.185),$t=ct+(y.inertia===!1?0:ne),jt,Zt,dt=y,pe=dt.onStart,ce=dt.onInterrupt,ze=dt.onComplete;if(jt=ve($t,L),cl(jt)||(jt=$t),Zt=Math.max(0,Math.round(Ut+jt*At)),B<=zt&&B>=Ut&&Zt!==B){if(F&&!F._initted&&F.data<=Ho(Zt-B))return;y.inertia===!1&&(ne=jt-ct),St(Zt,{duration:_t(Ho(Math.max(Ho($t-xt),Ho(jt-xt))*.185/Pt/.05||0)),ease:y.ease||"power3",data:Ho(Zt-B),onInterrupt:function(){return O.restart(!0)&&ce&&Go(L,ce)},onComplete:function(){L.update(),et=Ct(),i&&!U&&(J?J.resetTo("totalProgress",jt,i._tTime/i._tDur):i.progress(jt)),Mt=bt=i&&!U?i.totalProgress():L.progress,v&&v(L),ze&&Go(L,ze)}},B,ne*At,Zt-B-ne*At),pe&&Go(L,pe,St.tween)}}else L.isActive&&et!==B&&O.restart(!0)}).pause()),l&&(ep[l]=L),h=L.trigger=Qn(h||f!==!0&&f),pt=h&&h._gsap&&h._gsap.stRevert,pt&&(pt=pt(L)),f=f===!0?h:Qn(f),wi(a)&&(a={targets:h,className:a}),f&&(m===!1||m===Di||(m=!m&&f.parentNode&&f.parentNode.style&&Ni(f.parentNode).display==="flex"?!1:ln),L.pin=f,Ft=Gt.core.getCache(f),Ft.spacer?Qt=Ft.pinState:(E&&(E=Qn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Ft.spacerIsNative=!!E,E&&(Ft.spacerState=rh(E))),Ft.spacer=Yt=E||Ie.createElement("div"),Yt.classList.add("pin-spacer"),l&&Yt.classList.add("pin-spacer-"+l),Ft.pinState=Qt=rh(f)),n.force3D!==!1&&Gt.set(f,{force3D:!0}),L.spacer=Yt=Ft.spacer,ut=Ni(f),Vt=ut[m+R.os2],Ht=Gt.getProperty(f),vt=Gt.quickSetter(f,R.a,pn),Kd(f,Yt,ut),k=rh(f)),ot){Lt=Hr(ot)?Qg(ot,jg):jg,N=sh("scroller-start",l,z,R,Lt,0),gt=sh("scroller-end",l,z,R,Lt,0,N),te=N["offset"+R.op.d2];var wt=Qn(Ls(z,"content")||z);ue=this.markerStart=sh("start",l,wt,R,Lt,te,0,x),he=this.markerEnd=sh("end",l,wt,R,Lt,te,0,x),x&&(Et=Gt.quickSetter([ue,he],R.a,pn)),!Z&&!(Ki.length&&Ls(z,"fixedMarkers")===!0)&&(Gw(D?Pe:z),Gt.set([N,gt],{force3D:!0}),T=Gt.quickSetter(N,R.a,pn),ft=Gt.quickSetter(gt,R.a,pn))}if(x){var mt=x.vars.onUpdate,S=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){L.update(0,0,1),mt&&mt.apply(x,S||[])})}if(L.previous=function(){return _e[_e.indexOf(L)-1]},L.next=function(){return _e[_e.indexOf(L)+1]},L.revert=function(B,tt){if(!tt)return L.kill(!0);var F=B!==!1||!L.enabled,ct=Bn;F!==L.isReverted&&(F&&(at=Math.max(Ct(),L.scroll.rec||0),Tt=L.progress,nt=i&&i.progress()),ue&&[ue,he,N,gt].forEach(function(xt){return xt.style.display=F?"none":"block"}),F&&(Bn=L,L.update(F)),f&&(!M||!L.isActive)&&(F?Yw(f,Yt,Qt):Kd(f,Yt,Ni(f),P)),F||L.update(F),Bn=ct,L.isReverted=F)},L.refresh=function(B,tt,F,ct){if(!((Bn||!L.enabled)&&!tt)){if(f&&B&&Fi){Sn(s,"scrollEnd",y_);return}!ei&&rt&&rt(L),Bn=L,St.tween&&!F&&(St.tween.kill(),St.tween=0),J&&J.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function($){return $.vars.immediateRender&&$.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var xt=It(),Pt=kt(),ne=x?x.duration():us(z,R),$t=At<=.01||!At,jt=0,Zt=ct||0,dt=Hr(F)?F.end:n.end,pe=n.endTrigger||h,ce=Hr(F)?F.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),ze=L.pinnedContainer=n.pinnedContainer&&Qn(n.pinnedContainer,L),Le=h&&Math.max(0,_e.indexOf(L))||0,Ae=Le,De,Ne,Ze,Ai,tn,Ve,ni,Fs,Os,Ji,A,V,it;for(ot&&Hr(F)&&(V=Gt.getProperty(N,R.p),it=Gt.getProperty(gt,R.p));Ae-- >0;)Ve=_e[Ae],Ve.end||Ve.refresh(0,1)||(Bn=L),ni=Ve.pin,ni&&(ni===h||ni===f||ni===ze)&&!Ve.isReverted&&(Ji||(Ji=[]),Ji.unshift(Ve),Ve.revert(!0,!0)),Ve!==_e[Ae]&&(Le--,Ae--);for(zn(ce)&&(ce=ce(L)),ce=$g(ce,"start",L),Ut=i_(ce,h,xt,R,Ct(),ue,N,L,Pt,j,Z,ne,x,L._startClamp&&"_startClamp")||(f?-.001:0),zn(dt)&&(dt=dt(L)),wi(dt)&&!dt.indexOf("+=")&&(~dt.indexOf(" ")?dt=(wi(ce)?ce.split(" ")[0]:"")+dt:(jt=lh(dt.substr(2),xt),dt=wi(ce)?ce:(x?Gt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ut):Ut)+jt,pe=h)),dt=$g(dt,"end",L),zt=Math.max(Ut,i_(dt||(pe?"100% 0":ne),pe,xt,R,Ct()+jt,he,gt,L,Pt,j,Z,ne,x,L._endClamp&&"_endClamp"))||-.001,jt=0,Ae=Le;Ae--;)Ve=_e[Ae]||{},ni=Ve.pin,ni&&Ve.start-Ve._pinPush<=Ut&&!x&&Ve.end>0&&(De=Ve.end-(L._startClamp?Math.max(0,Ve.start):Ve.start),(ni===h&&Ve.start-Ve._pinPush<Ut||ni===ze)&&isNaN(ce)&&(jt+=De*(1-Ve.progress)),ni===f&&(Zt+=De));if(Ut+=jt,zt+=jt,L._startClamp&&(L._startClamp+=jt),L._endClamp&&!ei&&(L._endClamp=zt||-.001,zt=Math.min(zt,us(z,R))),At=zt-Ut||(Ut-=.01)&&.001,$t&&(Tt=Gt.utils.clamp(0,1,Gt.utils.normalize(Ut,zt,at))),L._pinPush=Zt,ue&&jt&&(De={},De[R.a]="+="+jt,ze&&(De[R.p]="-="+Ct()),Gt.set([ue,he],De)),f&&!(tp&&L.end>=us(z,R)))De=Ni(f),Ai=R===an,Ze=Ct(),Jt=parseFloat(Ht(R.a))+Zt,!ne&&zt>1&&(A=(D?Ie.scrollingElement||Ti:z).style,A={style:A,value:A["overflow"+R.a.toUpperCase()]},D&&Ni(Pe)["overflow"+R.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+R.a.toUpperCase()]="scroll")),Kd(f,Yt,De),k=rh(f),Ne=Ds(f,!0),Fs=Z&&Is(z,Ai?Un:an)(),m?(P=[m+R.os2,At+Zt+pn],P.t=Yt,Ae=m===ln?ph(f,R)+At+Zt:0,Ae&&(P.push(R.d,Ae+pn),Yt.style.flexBasis!=="auto"&&(Yt.style.flexBasis=Ae+pn)),$o(P),ze&&_e.forEach(function($){$.pin===ze&&$.vars.pinSpacing!==!1&&($._subPinOffset=!0)}),Z&&Ct(at)):(Ae=ph(f,R),Ae&&Yt.style.flexBasis!=="auto"&&(Yt.style.flexBasis=Ae+pn)),Z&&(tn={top:Ne.top+(Ai?Ze-Ut:Fs)+pn,left:Ne.left+(Ai?Fs:Ze-Ut)+pn,boxSizing:"border-box",position:"fixed"},tn[Xr]=tn["max"+Ko]=Math.ceil(Ne.width)+pn,tn[qr]=tn["max"+cp]=Math.ceil(Ne.height)+pn,tn[Di]=tn[Di+pl]=tn[Di+fl]=tn[Di+ml]=tn[Di+dl]="0",tn[ln]=De[ln],tn[ln+pl]=De[ln+pl],tn[ln+fl]=De[ln+fl],tn[ln+ml]=De[ln+ml],tn[ln+dl]=De[ln+dl],qt=Kw(Qt,tn,M),ei&&Ct(0)),i?(Os=i._initted,Xd(1),i.render(i.duration(),!0,!0),Dt=Ht(R.a)-Jt+At+Zt,q=Math.abs(At-Dt)>1,Z&&q&&qt.splice(qt.length-2,2),i.render(0,!0,!0),Os||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Xd(0)):Dt=At,A&&(A.value?A.style["overflow"+R.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+R.a));else if(h&&Ct()&&!x)for(Ne=h.parentNode;Ne&&Ne!==Pe;)Ne._pinOffset&&(Ut-=Ne._pinOffset,zt-=Ne._pinOffset),Ne=Ne.parentNode;Ji&&Ji.forEach(function($){return $.revert(!1,!0)}),L.start=Ut,L.end=zt,Nt=Kt=ei?at:Ct(),!x&&!ei&&!fr&&(Nt<at&&Ct(at),L.scroll.rec=0),L.revert(!1,!0),yt=kn(),O&&(et=-1,O.restart(!0)),Bn=0,i&&U&&(i._initted||nt)&&i.progress()!==nt&&i.progress(nt||0,!0).render(i.time(),!0,!0),($t||Tt!==L.progress||x||g||i&&!i._initted)&&(i&&!U&&(i._initted||Tt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ut<-.001&&!Tt?Gt.utils.normalize(Ut,zt,0):Tt,!0),L.progress=$t||(Nt-Ut)/At===Tt?0:Tt),f&&m&&(Yt._pinOffset=Math.round(L.progress*Dt)),J&&J.invalidate(),isNaN(V)||(V-=Gt.getProperty(N,R.p),it-=Gt.getProperty(gt,R.p),oh(N,R,V),oh(ue,R,V-(ct||0)),oh(gt,R,it),oh(he,R,it-(ct||0))),$t&&!ei&&L.update(),u&&!ei&&!Bt&&(Bt=!0,u(L),Bt=!1)}},L.getVelocity=function(){return(Ct()-Kt)/(kn()-ol)*1e3||0},L.endAnimation=function(){rl(L.callbackAnimation),i&&(J?J.progress(1):i.paused()?U||rl(i,L.direction<0,1):rl(i,i.reversed()))},L.labelToScroll=function(B){return i&&i.labels&&(Ut||L.refresh()||Ut)+i.labels[B]/i.duration()*At||0},L.getTrailing=function(B){var tt=_e.indexOf(L),F=L.direction>0?_e.slice(0,tt).reverse():_e.slice(tt+1);return(wi(B)?F.filter(function(ct){return ct.vars.preventOverlaps===B}):F).filter(function(ct){return L.direction>0?ct.end<=Ut:ct.start>=zt})},L.update=function(B,tt,F){if(!(x&&!F&&!B)){var ct=ei===!0?at:L.scroll(),xt=B?0:(ct-Ut)/At,Pt=xt<0?0:xt>1?1:xt||0,ne=L.progress,$t,jt,Zt,dt,pe,ce,ze,Le;if(tt&&(Kt=Nt,Nt=x?Ct():ct,y&&(bt=Mt,Mt=i&&!U?i.totalProgress():Pt)),p&&f&&!Bn&&!ju&&Fi&&(!Pt&&Ut<ct+(ct-Kt)/(kn()-ol)*p?Pt=1e-4:Pt===1&&zt>ct+(ct-Kt)/(kn()-ol)*p&&(Pt=.9999)),Pt!==ne&&L.enabled){if($t=L.isActive=!!Pt&&Pt<1,jt=!!ne&&ne<1,ce=$t!==jt,pe=ce||!!Pt!=!!ne,L.direction=Pt>ne?1:-1,L.progress=Pt,pe&&!Bn&&(Zt=Pt&&!ne?0:Pt===1?1:ne===1?2:3,U&&(dt=!ce&&H[Zt+1]!=="none"&&H[Zt+1]||H[Zt],Le=i&&(dt==="complete"||dt==="reset"||dt in i))),I&&(ce||Le)&&(Le||d||!i)&&(zn(I)?I(L):L.getTrailing(I).forEach(function(Ze){return Ze.endAnimation()})),U||(J&&!Bn&&!ju?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",Pt,i._tTime/i._tDur):(J.vars.totalProgress=Pt,J.invalidate().restart())):i&&i.totalProgress(Pt,!!(Bn&&(yt||B)))),f){if(B&&m&&(Yt.style[m+R.os2]=Vt),!Z)vt(ll(Jt+Dt*Pt));else if(pe){if(ze=!B&&Pt>ne&&zt+1>ct&&ct+1>=us(z,R),M)if(!B&&($t||ze)){var Ae=Ds(f,!0),De=ct-Ut;s_(f,Pe,Ae.top+(R===an?De:0)+pn,Ae.left+(R===an?0:De)+pn)}else s_(f,Yt);$o($t||ze?qt:k),q&&Pt<1&&$t||vt(Jt+(Pt===1&&!ze?Dt:0))}}y&&!St.tween&&!Bn&&!ju&&O.restart(!0),a&&(ce||w&&Pt&&(Pt<1||!qd))&&_l(a.targets).forEach(function(Ze){return Ze.classList[$t||w?"add":"remove"](a.className)}),o&&!U&&!B&&o(L),pe&&!Bn?(U&&(Le&&(dt==="complete"?i.pause().totalProgress(1):dt==="reset"?i.restart(!0).pause():dt==="restart"?i.restart(!0):i[dt]()),o&&o(L)),(ce||!qd)&&(c&&ce&&Go(L,c),Y[Zt]&&Go(L,Y[Zt]),w&&(Pt===1?L.kill(!1,1):Y[Zt]=0),ce||(Zt=Pt===1?1:3,Y[Zt]&&Go(L,Y[Zt]))),b&&!$t&&Math.abs(L.getVelocity())>(cl(b)?b:2500)&&(rl(L.callbackAnimation),J?J.progress(1):rl(i,dt==="reverse"?1:!Pt,1))):U&&o&&!Bn&&o(L)}if(ft){var Ne=x?ct/x.duration()*(x._caScrollDist||0):ct;T(Ne+(N._isFlipped?1:0)),ft(Ne)}Et&&Et(-ct/x.duration()*(x._caScrollDist||0))}},L.enable=function(B,tt){L.enabled||(L.enabled=!0,Sn(z,"resize",ul),D||Sn(z,"scroll",Wo),rt&&Sn(s,"refreshInit",rt),B!==!1&&(L.progress=Tt=0,Nt=Kt=et=Ct()),tt!==!1&&L.refresh())},L.getTween=function(B){return B&&St?St.tween:J},L.setPositions=function(B,tt,F,ct){if(x){var xt=x.scrollTrigger,Pt=x.duration(),ne=xt.end-xt.start;B=xt.start+ne*B/Pt,tt=xt.start+ne*tt/Pt}L.refresh(!1,!1,{start:Kg(B,F&&!!L._startClamp),end:Kg(tt,F&&!!L._endClamp)},ct),L.update()},L.adjustPinSpacing=function(B){if(P&&B){var tt=P.indexOf(R.d)+1;P[tt]=parseFloat(P[tt])+B+pn,P[1]=parseFloat(P[1])+B+pn,$o(P)}},L.disable=function(B,tt){if(B!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,tt||J&&J.pause(),at=0,Ft&&(Ft.uncache=1),rt&&yn(s,"refreshInit",rt),O&&(O.pause(),St.tween&&St.tween.kill()&&(St.tween=0)),!D)){for(var F=_e.length;F--;)if(_e[F].scroller===z&&_e[F]!==L)return;yn(z,"resize",ul),D||yn(z,"scroll",Wo)}},L.kill=function(B,tt){L.disable(B,tt),J&&!tt&&J.kill(),l&&delete ep[l];var F=_e.indexOf(L);F>=0&&_e.splice(F,1),F===ti&&uh>0&&ti--,F=0,_e.forEach(function(ct){return ct.scroller===L.scroller&&(F=1)}),F||ei||fr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,B&&i.revert({kill:!1}),tt||i.kill()),ue&&[ue,he,N,gt].forEach(function(ct){return ct.parentNode&&ct.parentNode.removeChild(ct)}),gl===L&&(gl=0),f&&(Ft&&(Ft.uncache=1),F=0,_e.forEach(function(ct){return ct.pin===f&&F++}),F||(Ft.spacer=0)),n.onKill&&n.onKill(L)},_e.push(L),L.enable(!1,!1),pt&&pt(L),i&&i.add&&!At){var W=L.update;L.update=function(){L.update=W,ge.cache++,Ut||zt||L.refresh()},Gt.delayedCall(.01,L.update),At=.01,Ut=zt=0}else L.refresh();f&&qw()},s.register=function(n){return Xo||(Gt=n||p_(),d_()&&window.document&&s.enable(),Xo=al),Xo},s.defaults=function(n){if(n)for(var i in n)ih[i]=n[i];return ih},s.disable=function(n,i){al=0,_e.forEach(function(o){return o[i?"kill":"disable"](n)}),yn(xe,"wheel",Wo),yn(Ie,"scroll",Wo),clearInterval(Qu),yn(Ie,"touchcancel",cs),yn(Pe,"touchstart",cs),eh(yn,Ie,"pointerdown,touchstart,mousedown",Zg),eh(yn,Ie,"pointerup,touchend,mouseup",Jg),dh.kill(),th(yn);for(var r=0;r<ge.length;r+=3)nh(yn,ge[r],ge[r+1]),nh(yn,ge[r],ge[r+2])},s.enable=function(){if(xe=window,Ie=document,Ti=Ie.documentElement,Pe=Ie.body,Gt){if(_l=Gt.utils.toArray,hl=Gt.utils.clamp,jd=Gt.core.context||cs,Xd=Gt.core.suppressOverwrites||cs,rp=xe.history.scrollRestoration||"auto",np=xe.pageYOffset||0,Gt.core.globals("ScrollTrigger",s),Pe){al=1,Yo=document.createElement("div"),Yo.style.height="100vh",Yo.style.position="absolute",w_(),kw(),je.register(Gt),s.isTouch=je.isTouch,hr=je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Qd=je.isTouch===1,Sn(xe,"wheel",Wo),sp=[xe,Ie,Ti,Pe],Gt.matchMedia?(s.matchMedia=function(u){var d=Gt.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Gt.addEventListener("matchMediaInit",function(){M_(),hp()}),Gt.addEventListener("matchMediaRevert",function(){return S_()}),Gt.addEventListener("matchMedia",function(){Wr(0,1),Zr("matchMedia")}),Gt.matchMedia().add("(orientation: portrait)",function(){return $d(),$d})):console.warn("Requires GSAP 3.11.0 or later"),$d(),Sn(Ie,"scroll",Wo);var n=Pe.hasAttribute("style"),i=Pe.style,r=i.borderTopStyle,o=Gt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ds(Pe),an.m=Math.round(a.top+an.sc())||0,Un.m=Math.round(a.left+Un.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Pe.setAttribute("style",""),Pe.removeAttribute("style")),Qu=setInterval(t_,250),Gt.delayedCall(.5,function(){return ju=0}),Sn(Ie,"touchcancel",cs),Sn(Pe,"touchstart",cs),eh(Sn,Ie,"pointerdown,touchstart,mousedown",Zg),eh(Sn,Ie,"pointerup,touchend,mouseup",Jg),Jd=Gt.utils.checkPrefix("transform"),hh.push(Jd),Xo=kn(),dh=Gt.delayedCall(.2,Wr).pause(),qo=[Ie,"visibilitychange",function(){var u=xe.innerWidth,d=xe.innerHeight;Ie.hidden?(qg=u,Yg=d):(qg!==u||Yg!==d)&&ul()},Ie,"DOMContentLoaded",Wr,xe,"load",Wr,xe,"resize",ul],th(Sn),_e.forEach(function(u){return u.enable(0,1)}),l=0;l<ge.length;l+=3)nh(yn,ge[l],ge[l+1]),nh(yn,ge[l],ge[l+2])}else if(Ie){var c=function u(){s.enable(),Ie.removeEventListener("DOMContentLoaded",u)};Ie.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(qd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Qu)||(Qu=i)&&setInterval(t_,i),"ignoreMobileResize"in n&&(Qd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(th(yn)||th(Sn,n.autoRefreshEvents||"none"),u_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Qn(n),o=ge.indexOf(r),a=$r(r);~o&&ge.splice(o,a?6:2),i&&(a?Ki.unshift(xe,i,Pe,i,Ti,i):Ki.unshift(r,i))},s.clearMatchMedia=function(n){_e.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(wi(n)?Qn(n):n).getBoundingClientRect(),a=o[r?Xr:qr]*i||0;return r?o.right-a>0&&o.left+a<xe.innerWidth:o.bottom-a>0&&o.top+a<xe.innerHeight},s.positionInViewport=function(n,i,r){wi(n)&&(n=Qn(n));var o=n.getBoundingClientRect(),a=o[r?Xr:qr],l=i==null?a/2:i in mh?mh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/xe.innerWidth:(o.top+l)/xe.innerHeight},s.killAll=function(n){if(_e.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Kr.killAll||[];Kr={},i.forEach(function(r){return r()})}},s})();de.version="3.15.1";de.saveStyles=function(s){return s?_l(s).forEach(function(t){if(t&&t.style){var e=bi.indexOf(t);e>=0&&bi.splice(e,5),bi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Gt.core.getCache(t),jd())}}):bi};de.revert=function(s,t){return hp(!s,t)};de.create=function(s,t){return new de(s,t)};de.refresh=function(s){return s?ul(!0):(Xo||de.register())&&Wr(!0)};de.update=function(s){return++ge.cache&&Ns(s===!0?2:0)};de.clearScrollMemory=b_;de.maxScroll=function(s,t){return us(s,t?Un:an)};de.getScrollFunc=function(s,t){return Is(Qn(s),t?Un:an)};de.getById=function(s){return ep[s]};de.getAll=function(){return _e.filter(function(s){return s.vars.id!=="ScrollSmoother"})};de.isScrolling=function(){return!!Fi};de.snapDirectional=up;de.addEventListener=function(s,t){var e=Kr[s]||(Kr[s]=[]);~e.indexOf(t)||e.push(t)};de.removeEventListener=function(s,t){var e=Kr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};de.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Gt.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(m){d.length||f.restart(!0),d.push(m.trigger),h.push(m),r<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&zn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return zn(r)&&(r=r(),Sn(de,"refresh",function(){return r=t.batchMax()})),_l(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(de.create(c))}),e};o_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Zd=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(je.isTouch?" pinch-zoom":""):"none",t===Ti&&s(Pe,e)},ah={auto:1,scroll:1},Jw=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Gt.core.getCache(r),a=kn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Pe&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(ah[(l=Ni(r)).overflowY]||ah[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!$r(r)&&(ah[(l=Ni(r)).overflowY]||ah[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},E_=function(t,e,n,i){return je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Jw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Sn(Ie,je.eventTypes[0],l_,!1,!0)},onDisable:function(){return yn(Ie,je.eventTypes[0],l_,!0)}})},Qw=/(input|label|select|textarea)/i,l_=function(t){var e=Qw.test(t.target.tagName);(e||a_)&&(t._gsapAllow=!0,a_=e)},jw=function(t){Hr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=Qn(t.target)||Ti,u=Gt.core.globals().ScrollSmoother,d=u&&u.get(),h=hr&&(t.content&&Qn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=Is(c,an),m=Is(c,Un),g=1,p=(je.isTouch&&xe.visualViewport?xe.visualViewport.scale*xe.visualViewport.width:xe.outerWidth)/xe.innerWidth,_=0,v=zn(i)?function(){return i(a)}:function(){return i||2.8},w,y,M=E_(c,t.type,!0,r),E=function(){return y=!1},x=cs,b=cs,I=function(){l=us(c,an),b=hl(hr?1:0,l),n&&(x=hl(0,us(c,Un))),w=Yr},R=function(){h._gsap.y=ll(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},U=function(){if(y){requestAnimationFrame(E);var ot=ll(a.deltaY/2),j=b(f.v-ot);if(h&&j!==f.v+f.offset){f.offset=j-f.v;var L=ll((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",h._gsap.y=L+"px",f.cacheID=ge.cache,Ns()}return!0}f.offset&&R(),y=!0},z,K,D,Z,Y=function(){I(),z.isActive()&&z.vars.scrollY>l&&(f()>l?z.progress(1)&&f(l):z.resetTo("scrollY",l))};return h&&Gt.set(h,{y:"+=0"}),t.ignoreCheck=function(H){return hr&&H.type==="touchmove"&&U(H)||g>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},t.onPress=function(){y=!1;var H=g;g=ll((xe.visualViewport&&xe.visualViewport.scale||1)/p),z.pause(),H!==g&&Zd(c,g>1.01?!0:n?!1:"x"),K=m(),D=f(),I(),w=Yr},t.onRelease=t.onGestureStart=function(H,ot){if(f.offset&&R(),!ot)Z.restart(!0);else{ge.cache++;var j=v(),L,rt;n&&(L=m(),rt=L+j*.05*-H.velocityX/.227,j*=o_(m,L,rt,us(c,Un)),z.vars.scrollX=x(rt)),L=f(),rt=L+j*.05*-H.velocityY/.227,j*=o_(f,L,rt,us(c,an)),z.vars.scrollY=b(rt),z.invalidate().duration(j).play(.01),(hr&&z.vars.scrollY>=l||L>=l-1)&&Gt.to({},{onUpdate:Y,duration:j})}o&&o(H)},t.onWheel=function(){z._ts&&z.pause(),kn()-_>1e3&&(w=0,_=kn())},t.onChange=function(H,ot,j,L,rt){if(Yr!==w&&I(),ot&&n&&m(x(L[2]===ot?K+(H.startX-H.x):m()+ot-L[1])),j){f.offset&&R();var It=rt[2]===j,kt=It?D+H.startY-H.y:f()+j-rt[1],et=b(kt);It&&kt!==et&&(D+=et-kt),f(et)}(j||ot)&&Ns()},t.onEnable=function(){Zd(c,n?!1:"x"),de.addEventListener("refresh",Y),Sn(xe,"resize",Y),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=m.smooth=!1),M.enable()},t.onDisable=function(){Zd(c,!0),yn(xe,"resize",Y),de.removeEventListener("refresh",Y),M.kill()},t.lockAxis=t.lockAxis!==!1,a=new je(t),a.iOS=hr,hr&&!f()&&f(1),hr&&Gt.ticker.add(cs),Z=a._dc,z=Gt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:T_(f,f(),function(){return z.pause()})},onUpdate:Ns,onComplete:Z.vars.onComplete}),a};de.sort=function(s){if(zn(s))return _e.sort(s);var t=xe.pageYOffset||0;return de.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+xe.innerHeight}),_e.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};de.observe=function(s){return new je(s)};de.normalizeScroll=function(s){if(typeof s>"u")return jn;if(s===!0&&jn)return jn.enable();if(s===!1){jn&&jn.kill(),jn=s;return}var t=s instanceof je?s:jw(s);return jn&&jn.target===t.target&&jn.kill(),$r(t.target)&&(jn=t),t};de.core={_getVelocityProp:Ju,_inputObserver:E_,_scrollers:ge,_proxies:Ki,bridge:{ss:function(){Fi||Zr("scrollStart"),Fi=kn()},ref:function(){return Bn}}};p_()&&Gt.registerPlugin(de)});function tT(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function eT(s,t,e,n,i){let r={move:s,variations:i};return t&&(r.suffix=t),e&&(r.nag=e),n!==null&&(r.comment=n),r}function nT(...s){let[t,...e]=s,n=t;for(let i of e)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return t}function iT(s,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:s,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function sT(s,t){function e(){this.constructor=s}e.prototype=t.prototype,s.prototype=new e}function Jo(s,t,e,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Jo.prototype),i.expected=t,i.found=e,i.location=n,i.name="SyntaxError",i}function fp(s,t,e){return e=e||" ",s.length>t?s:(t-=s.length,e+=e.repeat(t),s+e.slice(0,t))}function rT(s,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,i={pgn:ce},r=ce,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",m="$",g="{",p="}",_=";",v="(",w=")",y="1-0",M="0-1",E="1/2-1/2",x="*",b=/^[a-zA-Z]/,I=/^[^"]/,R=/^[0-9]/,U=/^[.]/,z=/^[a-zA-Z1-8\-=]/,K=/^[+#]/,D=/^[!?]/,Z=/^[^}]/,Y=/^[^\r\n]/,H=/^[ \t\r\n]/,ot=$t("tag pair"),j=xt("[",!1),L=xt('"',!1),rt=xt("]",!1),It=$t("tag name"),kt=Pt([["a","z"],["A","Z"]],!1,!1),et=$t("tag value"),yt=Pt(['"'],!0,!1),Tt=$t("move number"),Ct=Pt([["0","9"]],!1,!1),St=xt(".",!1),Ft=Pt(["."],!1,!1),ve=$t("standard algebraic notation"),Nt=xt("O-O-O",!1),Kt=xt("O-O",!1),Ut=xt("0-0-0",!1),zt=xt("0-0",!1),ue=Pt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),he=Pt(["+","#"],!1,!1),N=$t("suffix annotation"),gt=Pt(["!","?"],!1,!1),Lt=$t("NAG"),Bt=xt("$",!1),At=$t("brace comment"),Qt=xt("{",!1),qt=Pt(["}"],!0,!1),k=xt("}",!1),Yt=$t("rest of line comment"),te=xt(";",!1),Ht=Pt(["\r",`
`],!0,!1),vt=$t("variation"),Jt=xt("(",!1),Dt=xt(")",!1),Vt=$t("game termination marker"),P=xt("1-0",!1),T=xt("0-1",!1),q=xt("1/2-1/2",!1),ft=xt("*",!1),ut=$t("whitespace"),Mt=Pt([" ","	","\r",`
`],!1,!1),bt=function(C,G){return iT(C,G)},J=function(C){return Object.fromEntries(C)},st=function(C,G){return[C,G]},_t=function(C,G){return{root:C,marker:G}},O=function(C,G){return nT(tT(C),...G.flat())},at=function(C,G,X,lt,ht){return eT(C,G,X,lt,ht)},nt=function(C){return C},Et=function(C){return C.replace(/[\r\n]+/g," ")},pt=function(C){return C.trim()},wt=function(C){return C},mt=function(C,G){return{result:C,comment:G}},S=t.peg$currPos|0,W=[{line:1,column:1}],B=S,tt=t.peg$maxFailExpected||[],F=t.peg$silentFails|0,ct;if(t.startRule){if(!(t.startRule in i))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=i[t.startRule]}function xt(C,G){return{type:"literal",text:C,ignoreCase:G}}function Pt(C,G,X){return{type:"class",parts:C,inverted:G,ignoreCase:X}}function ne(){return{type:"end"}}function $t(C){return{type:"other",description:C}}function jt(C){var G=W[C],X;if(G)return G;if(C>=W.length)X=W.length-1;else for(X=C;!W[--X];);for(G=W[X],G={line:G.line,column:G.column};X<C;)s.charCodeAt(X)===10?(G.line++,G.column=1):G.column++,X++;return W[C]=G,G}function Zt(C,G,X){var lt=jt(C),ht=jt(G),Rt={source:n,start:{offset:C,line:lt.line,column:lt.column},end:{offset:G,line:ht.line,column:ht.column}};return Rt}function dt(C){S<B||(S>B&&(B=S,tt=[]),tt.push(C))}function pe(C,G,X){return new Jo(Jo.buildMessage(C,G),C,G,X)}function ce(){var C,G,X;return C=S,G=ze(),X=Ne(),C=bt(G,X),C}function ze(){var C,G,X;for(C=S,G=[],X=Le();X!==e;)G.push(X),X=Le();return X=$(),C=J(G),C}function Le(){var C,G,X,lt,ht,Rt,ee;return F++,C=S,$(),s.charCodeAt(S)===91?(G=o,S++):(G=e,F===0&&dt(j)),G!==e?($(),X=Ae(),X!==e?($(),s.charCodeAt(S)===34?(lt=a,S++):(lt=e,F===0&&dt(L)),lt!==e?(ht=De(),s.charCodeAt(S)===34?(Rt=a,S++):(Rt=e,F===0&&dt(L)),Rt!==e?($(),s.charCodeAt(S)===93?(ee=l,S++):(ee=e,F===0&&dt(rt)),ee!==e?C=st(X,ht):(S=C,C=e)):(S=C,C=e)):(S=C,C=e)):(S=C,C=e)):(S=C,C=e),F--,C===e&&F===0&&dt(ot),C}function Ae(){var C,G,X;if(F++,C=S,G=[],X=s.charAt(S),b.test(X)?S++:(X=e,F===0&&dt(kt)),X!==e)for(;X!==e;)G.push(X),X=s.charAt(S),b.test(X)?S++:(X=e,F===0&&dt(kt));else G=e;return G!==e?C=s.substring(C,S):C=G,F--,C===e&&(G=e,F===0&&dt(It)),C}function De(){var C,G,X;for(F++,C=S,G=[],X=s.charAt(S),I.test(X)?S++:(X=e,F===0&&dt(yt));X!==e;)G.push(X),X=s.charAt(S),I.test(X)?S++:(X=e,F===0&&dt(yt));return C=s.substring(C,S),F--,G=e,F===0&&dt(et),C}function Ne(){var C,G,X;return C=S,G=Ze(),$(),X=it(),X===e&&(X=null),$(),C=_t(G,X),C}function Ze(){var C,G,X,lt;for(C=S,G=Os(),G===e&&(G=null),X=[],lt=Ai();lt!==e;)X.push(lt),lt=Ai();return C=O(G,X),C}function Ai(){var C,G,X,lt,ht,Rt,ee,fe;if(C=S,$(),tn(),$(),G=Ve(),G!==e){for(X=ni(),X===e&&(X=null),lt=[],ht=Fs();ht!==e;)lt.push(ht),ht=Fs();for(ht=$(),Rt=Os(),Rt===e&&(Rt=null),ee=[],fe=V();fe!==e;)ee.push(fe),fe=V();C=at(G,X,lt,Rt,ee)}else S=C,C=e;return C}function tn(){var C,G,X,lt,ht,Rt;for(F++,C=S,G=[],X=s.charAt(S),R.test(X)?S++:(X=e,F===0&&dt(Ct));X!==e;)G.push(X),X=s.charAt(S),R.test(X)?S++:(X=e,F===0&&dt(Ct));if(s.charCodeAt(S)===46?(X=c,S++):(X=e,F===0&&dt(St)),X!==e){for(lt=$(),ht=[],Rt=s.charAt(S),U.test(Rt)?S++:(Rt=e,F===0&&dt(Ft));Rt!==e;)ht.push(Rt),Rt=s.charAt(S),U.test(Rt)?S++:(Rt=e,F===0&&dt(Ft));G=[G,X,lt,ht],C=G}else S=C,C=e;return F--,C===e&&(G=e,F===0&&dt(Tt)),C}function Ve(){var C,G,X,lt,ht,Rt;if(F++,C=S,G=S,s.substr(S,5)===u?(X=u,S+=5):(X=e,F===0&&dt(Nt)),X===e&&(s.substr(S,3)===d?(X=d,S+=3):(X=e,F===0&&dt(Kt)),X===e&&(s.substr(S,5)===h?(X=h,S+=5):(X=e,F===0&&dt(Ut)),X===e&&(s.substr(S,3)===f?(X=f,S+=3):(X=e,F===0&&dt(zt)),X===e))))if(X=S,lt=s.charAt(S),b.test(lt)?S++:(lt=e,F===0&&dt(kt)),lt!==e){if(ht=[],Rt=s.charAt(S),z.test(Rt)?S++:(Rt=e,F===0&&dt(ue)),Rt!==e)for(;Rt!==e;)ht.push(Rt),Rt=s.charAt(S),z.test(Rt)?S++:(Rt=e,F===0&&dt(ue));else ht=e;ht!==e?(lt=[lt,ht],X=lt):(S=X,X=e)}else S=X,X=e;return X!==e?(lt=s.charAt(S),K.test(lt)?S++:(lt=e,F===0&&dt(he)),lt===e&&(lt=null),X=[X,lt],G=X):(S=G,G=e),G!==e?C=s.substring(C,S):C=G,F--,C===e&&(G=e,F===0&&dt(ve)),C}function ni(){var C,G,X;for(F++,C=S,G=[],X=s.charAt(S),D.test(X)?S++:(X=e,F===0&&dt(gt));X!==e;)G.push(X),G.length>=2?X=e:(X=s.charAt(S),D.test(X)?S++:(X=e,F===0&&dt(gt)));return G.length<1?(S=C,C=e):C=G,F--,C===e&&(G=e,F===0&&dt(N)),C}function Fs(){var C,G,X,lt,ht;if(F++,C=S,$(),s.charCodeAt(S)===36?(G=m,S++):(G=e,F===0&&dt(Bt)),G!==e){if(X=S,lt=[],ht=s.charAt(S),R.test(ht)?S++:(ht=e,F===0&&dt(Ct)),ht!==e)for(;ht!==e;)lt.push(ht),ht=s.charAt(S),R.test(ht)?S++:(ht=e,F===0&&dt(Ct));else lt=e;lt!==e?X=s.substring(X,S):X=lt,X!==e?C=nt(X):(S=C,C=e)}else S=C,C=e;return F--,C===e&&F===0&&dt(Lt),C}function Os(){var C;return C=Ji(),C===e&&(C=A()),C}function Ji(){var C,G,X,lt,ht;if(F++,C=S,s.charCodeAt(S)===123?(G=g,S++):(G=e,F===0&&dt(Qt)),G!==e){for(X=S,lt=[],ht=s.charAt(S),Z.test(ht)?S++:(ht=e,F===0&&dt(qt));ht!==e;)lt.push(ht),ht=s.charAt(S),Z.test(ht)?S++:(ht=e,F===0&&dt(qt));X=s.substring(X,S),s.charCodeAt(S)===125?(lt=p,S++):(lt=e,F===0&&dt(k)),lt!==e?C=Et(X):(S=C,C=e)}else S=C,C=e;return F--,C===e&&(G=e,F===0&&dt(At)),C}function A(){var C,G,X,lt,ht;if(F++,C=S,s.charCodeAt(S)===59?(G=_,S++):(G=e,F===0&&dt(te)),G!==e){for(X=S,lt=[],ht=s.charAt(S),Y.test(ht)?S++:(ht=e,F===0&&dt(Ht));ht!==e;)lt.push(ht),ht=s.charAt(S),Y.test(ht)?S++:(ht=e,F===0&&dt(Ht));X=s.substring(X,S),C=pt(X)}else S=C,C=e;return F--,C===e&&(G=e,F===0&&dt(Yt)),C}function V(){var C,G,X,lt;return F++,C=S,$(),s.charCodeAt(S)===40?(G=v,S++):(G=e,F===0&&dt(Jt)),G!==e?(X=Ze(),X!==e?($(),s.charCodeAt(S)===41?(lt=w,S++):(lt=e,F===0&&dt(Dt)),lt!==e?C=wt(X):(S=C,C=e)):(S=C,C=e)):(S=C,C=e),F--,C===e&&F===0&&dt(vt),C}function it(){var C,G,X;return F++,C=S,s.substr(S,3)===y?(G=y,S+=3):(G=e,F===0&&dt(P)),G===e&&(s.substr(S,3)===M?(G=M,S+=3):(G=e,F===0&&dt(T)),G===e&&(s.substr(S,7)===E?(G=E,S+=7):(G=e,F===0&&dt(q)),G===e&&(s.charCodeAt(S)===42?(G=x,S++):(G=e,F===0&&dt(ft))))),G!==e?($(),X=Os(),X===e&&(X=null),C=mt(G,X)):(S=C,C=e),F--,C===e&&(G=e,F===0&&dt(Vt)),C}function $(){var C,G;for(F++,C=[],G=s.charAt(S),H.test(G)?S++:(G=e,F===0&&dt(Mt));G!==e;)C.push(G),G=s.charAt(S),H.test(G)?S++:(G=e,F===0&&dt(Mt));return F--,G=e,F===0&&dt(ut),C}if(ct=r(),t.peg$library)return{peg$result:ct,peg$currPos:S,peg$FAILED:e,peg$maxFailExpected:tt,peg$maxFailPos:B};if(ct!==e&&S===s.length)return ct;throw ct!==e&&S<s.length&&dt(ne()),pe(tt,B<s.length?s.charAt(B):null,B<s.length?Zt(B,B+1):Zt(B,B))}function dp(s,t){return(s<<t|s>>64n-t)&0xffffffffffffffffn}function C_(s,t){return s*t&xh}function oT(s){return function(){let t=BigInt(s&xh),e=BigInt(s>>64n&xh),n=C_(dp(C_(t,5n),7n),9n);return e^=t,t=(dp(t,24n)^e^e<<16n)&xh,e=dp(e,37n),s=e<<64n|t,n}}function Qr(s){return s>>4}function Sl(s){return s&15}function L_(s){return"0123456789".indexOf(s)!==-1}function Mn(s){let t=Sl(s),e=Qr(s);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function vl(s){return s===Vn?Ei:Vn}function ST(s){let t=s.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=t[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(L_(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((t[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function MT(s,t){let e=s.from,n=s.to,i=s.piece,r=0,o=0,a=0;for(let l=0,c=t.length;l<c;l++){let u=t[l].from,d=t[l].to,h=t[l].piece;i===h&&e!==u&&n===d&&(r++,Qr(e)===Qr(u)&&o++,Sl(e)===Sl(u)&&a++)}return r>0?o>0&&a>0?Mn(e):a>0?Mn(e).charAt(1):Mn(e).charAt(0):""}function pr(s,t,e,n,i,r=void 0,o=le.NORMAL){let a=Qr(n);if(i===cn&&(a===gT||a===vT))for(let l=0;l<P_.length;l++){let c=P_[l];s.push({color:t,from:e,to:n,piece:i,captured:r,promotion:c,flags:o|le.PROMOTION})}else s.push({color:t,from:e,to:n,piece:i,captured:r,flags:o})}function I_(s){let t=s.charAt(0);return t>="a"&&t<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:cn:(t=t.toLowerCase(),t==="o"?mn:t)}function xp(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var xh,Sh,aT,lT,cT,pp,Vn,Ei,cn,vp,vh,yl,mr,mn,mp,Zo,An,Jr,le,yp,uT,hT,re,gp,R_,fT,dT,pT,mT,P_,gT,_T,xT,vT,_h,dr,yT,_p,yh,D_=Wn(()=>{sT(Jo,Error);Jo.prototype.format=function(s){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){e=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(e){var a=this.location.end,l=fp("",r.line.toString().length," "),c=e[i.line-1],u=i.line===a.line?a.column:c.length+1,d=u-i.column||1;t+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+fp("",i.column-1," ")+fp("",d,"^")}else t+=`
 at `+o}return t};Jo.buildMessage=function(s,t){var e={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return e[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(s)+" but "+l(t)+" found."};xh=0xffffffffffffffffn;Sh=oT(0xa187eb39cdcaed8f31c4b365b102e01en),aT=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Sh()))),lT=Array.from({length:8},()=>Sh()),cT=Array.from({length:16},()=>Sh()),pp=Sh(),Vn="w",Ei="b",cn="p",vp="n",vh="b",yl="r",mr="q",mn="k",mp="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Zo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:n,piece:i,from:r,to:o,flags:a,captured:l,promotion:c}=e,u=Mn(r),d=Mn(o);this.color=n,this.piece=i,this.from=u,this.to=d,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=u+d,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let h in le)le[h]&a&&(this.flags+=Jr[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Jr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Jr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Jr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Jr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Jr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Jr.BIG_PAWN)>-1}},An=-1,Jr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},le={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},yp={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},uT={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},hT={...yp,...uT},re={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},gp={b:[16,32,17,15],w:[-16,-32,-17,-15]},R_={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},fT=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],dT=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],pT={p:1,n:2,b:4,r:8,q:16,k:32},mT="pnbrqkPNBRQK",P_=[vp,vh,yl,mr],gT=7,_T=6,xT=1,vT=0,_h={[mn]:le.KSIDE_CASTLE,[mr]:le.QSIDE_CASTLE},dr={w:[{square:re.a1,flag:le.QSIDE_CASTLE},{square:re.h1,flag:le.KSIDE_CASTLE}],b:[{square:re.a8,flag:le.QSIDE_CASTLE},{square:re.h8,flag:le.KSIDE_CASTLE}]},yT={b:xT,w:_T},_p="--";yh=class{_board=new Array(128);_turn=Vn;_header={};_kings={w:An,b:An};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=mp,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:An,b:An},this._turn=Vn,this._castling={w:0,b:0},this._epSquare=An,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...hT},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let i=t.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];t=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=t.split(/\s+/),!e){let{ok:a,error:l}=ST(t);if(!a)throw new Error(l)}let r=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(L_(l))o+=parseInt(l,10);else{let c=l<"a"?Vn:Ei;this._put({type:l.toLowerCase(),color:c},Mn(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=le.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=le.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=le.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=le.QSIDE_CASTLE),this._epSquare=i[3]==="-"?An:re[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let o=re.a8;o<=re.h1;o++){if(this._board[o]){e>0&&(n+=e,e=0);let{color:a,type:l}=this._board[o];n+=a===Vn?l.toUpperCase():l.toLowerCase()}else e++;o+1&136&&(e>0&&(n+=e),o!==re.h1&&(n+="/"),e=0,o+=8)}let i="";this._castling[Vn]&le.KSIDE_CASTLE&&(i+="K"),this._castling[Vn]&le.QSIDE_CASTLE&&(i+="Q"),this._castling[Ei]&le.KSIDE_CASTLE&&(i+="k"),this._castling[Ei]&le.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==An)if(t)r=Mn(this._epSquare);else{let o=this._epSquare+(this._turn===Vn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===cn){this._makeMove({color:c,from:l,to:this._epSquare,piece:cn,captured:cn,flags:le.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=Mn(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],i={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return aT[i][r][t]}_epKey(){return this._epSquare===An?0n:lT[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return cT[t]}_computeHash(){let t=0n;for(let e=re.a8;e<=re.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=pp),t}_updateSetup(t){this._history.length>0||(t!==mp?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(mp)}get(t){return this._board[re[t]]}findPiece(t){let e=[];for(let n=re.a8;n<=re.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(Mn(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(mT.indexOf(t.toLowerCase())===-1||!(n in re))return!1;let i=re[n];if(t==mn&&!(this._kings[e]==An||this._kings[e]==i))return!1;let r=this._board[i];return r&&r.type===mn&&(this._kings[r.color]=An),this._set(i,{type:t,color:e}),t===mn&&(this._kings[e]=i),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(re[t]),e&&e.type===mn&&(this._kings[e.color]=An),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[re.e1]?.type===mn&&this._board[re.e1]?.color===Vn,e=this._board[re.e8]?.type===mn&&this._board[re.e8]?.color===Ei;(!t||this._board[re.a1]?.type!==yl||this._board[re.a1]?.color!==Vn)&&(this._castling.w&=-65),(!t||this._board[re.h1]?.type!==yl||this._board[re.h1]?.color!==Vn)&&(this._castling.w&=-33),(!e||this._board[re.a8]?.type!==yl||this._board[re.a8]?.color!==Ei)&&(this._castling.b&=-65),(!e||this._board[re.h8]?.type!==yl||this._board[re.h8]?.color!==Ei)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===An)return;let t=this._epSquare+(this._turn===Vn?-16:16),e=this._epSquare+(this._turn===Vn?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==vl(this._turn)||this._board[e]?.type!==cn){this._hash^=this._epKey(),this._epSquare=An;return}let i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===cn;n.some(i)||(this._hash^=this._epKey(),this._epSquare=An)}_attacked(t,e,n){let i=[];for(let r=re.a8;r<=re.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let o=this._board[r],a=r-e;if(a===0)continue;let l=a+119;if(fT[l]&pT[o.type]){if(o.type===cn){if(a>0&&o.color===Vn||a<=0&&o.color===Ei)if(n)i.push(Mn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(Mn(r));continue}else return!0;let c=dT[l],u=r+c,d=!1;for(;u!==e;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){i.push(Mn(r));continue}else return!0}}return n?i:!1}attackers(t,e){return e?this._attacked(e,re[t],!0):this._attacked(this._turn,re[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(vl(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,re[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,i=0;for(let r=re.a8;r<=re.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(t[o.type]=o.type in t?t[o.type]+1:1,o.type===vh&&e.push(i),n++)}if(n===2)return!0;if(n===3&&(t[vh]===1||t[vp]===1))return!0;if(n===t[vh]+2){let r=0,o=e.length;for(let a=0;a<o;a++)r+=e[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let i=this._moves({square:e,piece:n});return t?i.map(r=>new Zo(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,r=e?.toLowerCase(),o=[],a=this._turn,l=vl(a),c=re.a8,u=re.h1,d=!1;if(i)if(i in re)c=u=re[i],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:m}=this._board[f],g;if(m===cn){if(r&&r!==m)continue;g=f+gp[a][0],this._board[g]||(pr(o,a,f,g,cn),g=f+gp[a][1],yT[a]===Qr(f)&&!this._board[g]&&pr(o,a,f,g,cn,void 0,le.BIG_PAWN));for(let p=2;p<4;p++)g=f+gp[a][p],!(g&136)&&(this._board[g]?.color===l?pr(o,a,f,g,cn,this._board[g].type,le.CAPTURE):g===this._epSquare&&pr(o,a,f,g,cn,cn,le.EP_CAPTURE))}else{if(r&&r!==m)continue;for(let p=0,_=R_[m].length;p<_;p++){let v=R_[m][p];for(g=f;g+=v,!(g&136);){if(!this._board[g])pr(o,a,f,g,m);else{if(this._board[g].color===a)break;pr(o,a,f,g,m,this._board[g].type,le.CAPTURE);break}if(m===vp||m===mn)break}}}}if((r===void 0||r===mn)&&(!d||u===this._kings[a])){if(this._castling[a]&le.KSIDE_CASTLE){let f=this._kings[a],m=f+2;!this._board[f+1]&&!this._board[m]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,m)&&pr(o,a,this._kings[a],m,mn,void 0,le.KSIDE_CASTLE)}if(this._castling[a]&le.QSIDE_CASTLE){let f=this._kings[a],m=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,m)&&pr(o,a,this._kings[a],m,mn,void 0,le.QSIDE_CASTLE)}}if(!t||this._kings[a]===-1)return o;let h=[];for(let f=0,m=o.length;f<m;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(_p,e);else if(typeof t=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(t.from===Mn(r[o].from)&&t.to===Mn(r[o].to)&&(!("promotion"in r[o])||t.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&le.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Zo(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=vl(e);if(this._push(t),t.flags&le.NULL_MOVE){e===Ei&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=An;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&le.EP_CAPTURE&&(this._turn===Ei?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===mn){if(this._kings[e]=t.to,t.flags&le.KSIDE_CASTLE){let i=t.to-1,r=t.to+1;this._movePiece(r,i)}else if(t.flags&le.QSIDE_CASTLE){let i=t.to+1,r=t.to-2;this._movePiece(r,i)}this._castling[e]=0}if(this._castling[e]){for(let i=0,r=dr[e].length;i<r;i++)if(t.from===dr[e][i].square&&this._castling[e]&dr[e][i].flag){this._castling[e]^=dr[e][i].flag;break}}if(this._castling[n]){for(let i=0,r=dr[n].length;i<r;i++)if(t.to===dr[n][i].square&&this._castling[n]&dr[n][i].flag){this._castling[n]^=dr[n][i].flag;break}}if(this._hash^=this._castlingKey(),t.flags&le.BIG_PAWN){let i;e===Ei?i=t.to-16:i=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===cn&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===cn&&this._board[t.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=An}else this._epSquare=An;t.piece===cn?this._halfMoves=0:t.flags&(le.CAPTURE|le.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===Ei&&this._moveNumber++,this._turn=n,this._hash^=pp}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new Zo(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=pp;let n=this._turn,i=vl(n);if(e.flags&le.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&le.EP_CAPTURE){let r;n===Ei?r=e.to-16:r=e.to+16,this._set(r,{type:cn,color:i})}else this._set(e.to,{type:e.captured,color:i});if(e.flags&(le.KSIDE_CASTLE|le.QSIDE_CASTLE)){let r,o;e.flags&le.KSIDE_CASTLE?(r=e.to+1,o=e.to-1):(r=e.to-2,o=e.to+1),this._movePiece(o,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],i=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+t),i=!0;i&&this._history.length&&n.push(t);let r=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let m=h.length>0?" ":"";h=`${h}${m}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),e===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let m of f.split(" "))if(m){if(h+m.length>e){for(;c();)h--;n.push(t),h=0}n.push(m),h+=m.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>e&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>e&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??yp[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=yp[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let i=rT(t);this.reset();let r=i.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!e)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let n="";if(t.flags&le.KSIDE_CASTLE)n="O-O";else if(t.flags&le.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&le.NULL_MOVE)return _p;if(t.piece!==cn){let i=MT(t,e);n+=t.piece.toUpperCase()+i}t.flags&(le.CAPTURE|le.EP_CAPTURE)&&(t.piece===cn&&(n+=Mn(t.from)[0]),n+="x"),n+=Mn(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=xp(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==_p)return{color:this._turn,from:0,to:0,piece:"k",flags:le.NULL_MOVE};let i=I_(n),r=this._moves({legal:!0,piece:i});for(let h=0,f=r.length;h<f;h++)if(n===xp(this._moveToSan(r[h],r)))return r[h];if(e)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),i=I_(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let h=0,f=r.length;h<f;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&re[l]==r[h].from&&re[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(d){let m=Mn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&re[c]==r[h].to&&(l==m[0]||l==m[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(n===xp(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let t=`   +------------------------+
`;for(let e=re.a8;e<=re.h1;e++){if(Sl(e)===0&&(t+=" "+"87654321"[Qr(e)]+" |"),this._board[e]){let n=this._board[e].type,r=this._board[e].color===Vn?n.toUpperCase():n.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,i=this._turn;for(let r=0,o=e.length;r<o;r++)this._makeMove(e[r]),this._isKingAttacked(i)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=re.a8;n<=re.h1;n++)this._board[n]==null?e.push(null):e.push({square:Mn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in re){let e=re[t];return(Qr(e)+Sl(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let i=e.pop();if(!i)break;t?n.push(new Zo(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=i=>{i in this._comments&&(e[i]=this._comments[i])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let i=t.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let i of[mn,mr])e[i]!==void 0&&(e[i]?this._castling[t]|=_h[i]:this._castling[t]&=~_h[i]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[mn]===void 0||e[mn]===n[mn])&&(e[mr]===void 0||e[mr]===n[mr])}getCastlingRights(t){return{[mn]:(this._castling[t]&_h[mn])!==0,[mr]:(this._castling[t]&_h[mr])!==0}}moveNumber(){return this._moveNumber}}});function N_(s=bT){let t=new yh,e=[],n={};for(let a of t.board())for(let l of a){if(!l)continue;let c=`${l.color}${l.type.toUpperCase()}-${l.square}`;e.push({id:c,type:l.type,color:l.color,start:l.square}),n[l.square]=c}let i=()=>{let a={};for(let l of e)a[l.id]=null;for(let[l,c]of Object.entries(n))a[c]=l;return a},r=[i()],o=[];for(let a of s){let l;try{l=t.move(a)}catch{throw new Error(`[blitz-chess] Illegal move "${a}" at ply ${o.length+1}`)}let c=[],u=null;if(l.captured){let h=l.flags.includes("e")?l.to[0]+l.from[1]:l.to;u=n[h],delete n[h]}let d=n[l.from];if(delete n[l.from],n[l.to]=d,c.push({id:d,from:l.from,to:l.to}),l.flags.includes("k")||l.flags.includes("q")){let h=l.from[1],[f,m]=l.flags.includes("k")?["h","f"]:["a","d"],g=n[f+h];delete n[f+h],n[m+h]=g,c.push({id:g,from:f+h,to:m+h})}l.promotion&&(c[0].promotion=l.promotion),o.push({san:l.san,piece:l.piece,color:l.color,movers:c,captured:u,check:t.inCheck(),mate:t.isCheckmate()}),r.push(i())}if(!t.isCheckmate())throw new Error("[blitz-chess] Game did not end in checkmate");return{pieces:e,states:r,plies:o}}function Oi(s){let t=wT.indexOf(s[0]),e=parseInt(s[1],10)-1;return[t-3.5,3.5-e]}var bT,wT,Mh=Wn(()=>{D_();bT=["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Be7","Nxd4","O-O","Nc3","Nxd4","Qxd4","d6","Bf4","Re8","Rad1","Nd7","Qd5","Nb6","Qxf7+","Kh8","Be5","dxe5","Rxd8","Rxd8","Qxe7","Bf5","exf5","Rd6","Be6","Rc6","f6","Rg8","fxg7+","Rxg7","Qe8+","Rg8","Qxg8#"],wT="abcdefgh"});function Th(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function B_(s,t=8,e=!1){let n=[],i=s.length,r=a=>e?s[(a+i)%i]:s[Math.max(0,Math.min(i-1,a))],o=e?i:i-1;for(let a=0;a<o;a++){let l=r(a-1),c=r(a),u=r(a+1),d=r(a+2);for(let h=0;h<t;h++){let f=h/t,m=f*f,g=m*f,p=_=>.5*(2*c[_]+(-l[_]+u[_])*f+(2*l[_]-5*c[_]+4*u[_]-d[_])*m+(-l[_]+3*c[_]-3*u[_]+d[_])*g);n.push([p(0),p(1)])}}return e||n.push(s[i-1]),n}function Ui(s,{sub:t=10,reject:e=null}={}){let n=B_(s,t),i=[],r=0;for(let o=0;o<n.length-1;o++){let[a,l]=n[o],[c,u]=n[o+1],d=c-a,h=u-l,f=Math.hypot(d,h)||1e-6,m=Math.PI*(l+u)*f+1e-7;r+=m,i.push({y0:a,r0:l,dy:d,dr:h,nR:d/f,nY:-h/f,acc:r})}return{kind:"lathe",prof:n,reject:e,area:()=>r,sample(o){let a=o()*r,l=0,c=i.length-1;for(;l<c;){let w=l+c>>1;i[w].acc<a?l=w+1:c=w}let u=i[l],d=o(),h=u.y0+u.dy*d,f=Math.max(0,u.r0+u.dr*d),m=o()*Math.PI*2,g=Math.cos(m),p=Math.sin(m),_=g*f,v=p*f;return e&&e(_,h,v)?null:[_,h,v,g*u.nR,u.nY,p*u.nR]}}}function TT(s,t,e,n=1){let i=Math.PI*(e*e-t*t);return{area:()=>i,sample(r){let o=Math.sqrt(t*t+r()*(e*e-t*t)),a=r()*Math.PI*2;return[Math.cos(a)*o,s,Math.sin(a)*o,0,n,0]}}}function Ml(s,t,e,n,i,r,o=null){let a=4*Math.PI*Math.pow((Math.pow(n*i,1.6)+Math.pow(n*r,1.6)+Math.pow(i*r,1.6))/3,.625);return{kind:"ellipsoid",c:[s,t,e],r:[n,i,r],reject:o,area:()=>a,sample(l){let c=l()*2-1,u=l()*Math.PI*2,d=Math.sqrt(1-c*c),h=Math.cos(u)*d,f=c,m=Math.sin(u)*d,g=s+h*n,p=t+f*i,_=e+m*r;if(o&&o(g,p,_))return null;let v=new Q(h/n,f/i,m/r).normalize();return[g,p,_,v.x,v.y,v.z]}}}function F_(s,t,e,n,i,r){let o=[i*r,i*r,n*r,n*r,n*i,n*i],a=o.reduce((l,c)=>l+c,0);return{area:()=>2*a,sample(l){let c=l()*a,u=0;for(;c>o[u];)c-=o[u],u++;let d=l()-.5,h=l()-.5,f=u%2?.5:-.5;return u<2?[s+f*n,t+d*i,e+h*r,Math.sign(f),0,0]:u<4?[s+d*n,t+f*i,e+h*r,0,Math.sign(f),0]:[s+d*n,t+h*i,e+f*r,0,0,Math.sign(f)]}}}function ET(s,t,e,n,i,r=5,o=.3){let a=h=>{let f=Math.PI*2/r;return(h%f+f)%f<o},l=2*Math.PI*(e+n)*(t-s),c=Math.PI*(n*n-e*e),u=r*2*(n-e)*(t-i),d=l+c+u;return{area:()=>d,sample(h){let f=h()*d;if(f<l){let M=h()<n/(e+n),E=M?n:e,x=h()*Math.PI*2,b=s+h()*(t-s);if(b>i&&a(x))return null;let I=M?1:-1;return[Math.cos(x)*E,b,Math.sin(x)*E,Math.cos(x)*I,0,Math.sin(x)*I]}if(f<l+c){let M=Math.sqrt(e*e+h()*(n*n-e*e)),E=h()*Math.PI*2,x=!a(E);return[Math.cos(E)*M,x?t:i,Math.sin(E)*M,0,1,0]}let m=Math.PI*2/r,g=Math.floor(h()*r),p=h()<.5?0:o,_=g*m+p,v=e+h()*(n-e),w=i+h()*(t-i),y=p===0?1:-1;return[Math.cos(_)*v,w,Math.sin(_)*v,-Math.sin(_)*y,0,Math.cos(_)*y]}}}function AT(s,t,{bevel:e=.1,reject:n=null,gradBias:i=!0}={}){let r=1/0,o=-1/0,a=1/0,l=-1/0;for(let[m,g]of s)r=Math.min(r,m),o=Math.max(o,m),a=Math.min(a,g),l=Math.max(l,g);let c=(m,g)=>{let p=!1;for(let _=0,v=s.length-1;_<s.length;v=_++){let[w,y]=s[_],[M,E]=s[v];y>g!=E>g&&m<(M-w)*(g-y)/(E-y)+w&&(p=!p)}return p},u=(m,g)=>{let p=1/0;for(let _=0,v=s.length-1;_<s.length;v=_++){let[w,y]=s[v],[M,E]=s[_],x=M-w,b=E-y,I=Math.max(0,Math.min(1,((m-w)*x+(g-y)*b)/(x*x+b*b)));p=Math.min(p,Math.hypot(m-w-x*I,g-y-b*I))}return p},d=(m,g)=>{let p=Math.min(1,u(m,g)/e);return t(m,g)*Math.sqrt(1-(1-p)*(1-p))},h=0;for(let m=0,g=s.length-1;m<s.length;g=m++)h+=(s[g][0]+s[m][0])*(s[g][1]-s[m][1]);h=Math.abs(h/2)*2.6;let f=.004;return{area:()=>h,h:d,inside:c,sample(m){for(let g=0;g<30;g++){let p=r+m()*(o-r),_=a+m()*(l-a);if(!c(p,_))continue;let v=d(p,_),w=(d(p+f,_)-d(p-f,_))/(2*f),y=(d(p,_+f)-d(p,_-f))/(2*f);if(i){let b=Math.sqrt(1+w*w+y*y);if(m()*4>b)continue}let M=m()<.5?1:-1,E=M*v;if(n&&n(p,_,E))continue;let x=new Q(-w*M,-y*M,1*M).normalize();return[p,_,E,x.x*M*M,x.y,x.z]}return null}}}function wh(s,t,e=1,n=.002){return{area:()=>e,sample(i){let r=i(),[o,a]=s(r);if(!t.inside(o,a))return null;let l=i()<.5?1:-1,c=l*Math.max(0,t.h(o,a)-n);return[o+(i()-.5)*.004,a+(i()-.5)*.004,c,0,0,l]}}}function O_(s,t,e,n,i,r=0){return{area:()=>i,sample(o){let a=o()*Math.PI*2,l=s+Math.cos(a)*e,c=t+Math.sin(a)*e,u=r||(o()<.5?1:-1);return[l,c,u*n.h(l,c),0,0,u]}}}function CT(s){let t=s();return t<.7?0:t<.9?1:t<.955?2:3}function k_(s,t,e){let n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*4),o=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Q;for(let d=0;d<t;d++){let h=s[d],f=(e()-.5)*.006;n.set([h[0]+h[3]*f,h[1]+h[4]*f,h[2]+h[5]*f],d*3),i.set([h[3],h[4],h[5]],d*3),c.set(e()-.5,e()*.9+.1,e()-.5).normalize(),r.set([c.x,c.y,c.z,e()],d*4),o[d]=CT(e),a[d]=Math.min(1.7,.55+Math.pow(e(),2.2)*1.1),l[d]=e()}let u=new rn;return u.setAttribute("position",new Ee(n,3)),u.setAttribute("normal",new Ee(i,3)),u.setAttribute("aRand",new Ee(r,4)),u.setAttribute("aKind",new Ee(o,1)),u.setAttribute("aSize",new Ee(a,1)),u.setAttribute("aTone",new Ee(l,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1.5,u}function PT(s,t,e,n){let i=s.prof,r=[0];for(let c=1;c<i.length;c++)r.push(r[c-1]+Math.hypot(i[c][0]-i[c-1][0],i[c][1]-i[c-1][1]));let o=r[r.length-1],a=Math.max(1,Math.round(o/(t*.88))),l=0;for(let c=0;c<=a;c++){let u=c/a*o;for(;l<i.length-2&&r[l+1]<u;)l++;let d=(u-r[l])/Math.max(1e-9,r[l+1]-r[l]),[h,f]=i[l],[m,g]=i[l+1],p=h+(m-h)*d,_=f+(g-f)*d,v=m-h,w=g-f,y=Math.hypot(v,w)||1,M=v/y,E=-w/y,x=Math.max(1,Math.round(2*Math.PI*_/t));if(_<t*.3){e.push([0,p,0,0,Math.sign(E)||1,0,0,1]);continue}let b=c%2*.5,I=Math.abs(w/Math.max(1e-6,Math.abs(v)+Math.abs(w)))>.55&&_>.15;for(let R=0;R<x;R++){let U=(R+b)/x*Math.PI*2+(n()-.5)*.08/x,z=Math.cos(U),K=Math.sin(U),D=z*_,Z=K*_;if(s.reject&&s.reject(D,p,Z))continue;let Y=0;Math.abs(E)<.55&&R%4===0&&c%2===0?Y=1:I&&R%6===0&&(Y=2),e.push([D,p,Z,z*M,E,K*M,Y,1])}}}function IT(s,t,e){let[n,i,r]=s.c,[o,a,l]=s.r,c=Math.max(12,Math.round(s.area()/(t*t*.92)));for(let u=0;u<c;u++){let d=1-2*(u+.5)/c,h=Math.sqrt(1-d*d),f=RT*u,m=Math.cos(f)*h,g=Math.sin(f)*h,p=n+m*o,_=i+d*a,v=r+g*l;if(s.reject&&s.reject(p,_,v))continue;let w=new Q(m/o,d/a,g/l).normalize();e.push([p,_,v,w.x,w.y,w.z,u%11===0?2:0,1])}}function LT(s,t,e){let n=Math.round(2*Math.PI*s.r/(t*.45));for(let i=0;i<n;i++){let r=i/n*Math.PI*2,o=Math.cos(r),a=Math.sin(r);e.push([o*s.r,s.y,a*s.r,o,0,a,0,.9])}}function DT(s,t,e){let n=Math.hypot(s.y1-s.y0,s.r1-s.r0),i=Math.round(n/(t*.5));for(let r=0;r<s.flutes;r++){let o=r/s.flutes*Math.PI*2,a=Math.cos(o),l=Math.sin(o);for(let c=0;c<=i;c++){let u=c/i,d=s.y0+(s.y1-s.y0)*u,h=s.r0+(s.r1-s.r0)*u+.003;e.push([a*h,d,l*h,a,.4,l,c%3===0?1:0,.9])}}}function NT(s,t){let e=Sp.q(!0),n=g=>{let p=[];for(let _ of e)_.kind==="lathe"?PT(_,g,p,t):_.kind==="ellipsoid"?IT(_,g,p):_.kind==="ring"?LT(_,g,p):_.kind==="flutes"&&DT(_,g,p);return p},i=.012,r=n(i);i*=Math.sqrt(r.length/s),r=n(i);let o=r.length,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Float32Array(o),d=new Float32Array(o),h=new Float32Array(o),f=new Q;for(let g=0;g<o;g++){let p=r[g],_=(t()-.5)*i*.12;a.set([p[0]+p[3]*_,p[1]+p[4]*_,p[2]+p[5]*_],g*3),l.set([p[3],p[4],p[5]],g*3),f.set(t()-.5,t()*.9+.1,t()-.5).normalize(),c.set([f.x,f.y,f.z,t()],g*4),u[g]=p[6],d[g]=p[6]===1?.95:.9+t()*.14,h[g]=.7+.3*p[7]*t()}let m=new rn;return m.setAttribute("position",new Ee(a,3)),m.setAttribute("normal",new Ee(l,3)),m.setAttribute("aRand",new Ee(c,4)),m.setAttribute("aKind",new Ee(u,1)),m.setAttribute("aSize",new Ee(d,1)),m.setAttribute("aTone",new Ee(h,1)),m.computeBoundingSphere(),m.boundingSphere.radius+=1.5,m}function z_(s=1,t=1858){let e={},n=t;for(let i of["p","r","n","b","q","k","Q"]){let r=Th(n++*7919);if(i==="Q"){e.Q=NT(Math.round(U_.Q*s),r);continue}let o=Sp[i](),a=o.map(h=>h.area()),l=a.reduce((h,f)=>h+f,0),c=Math.max(400,Math.round(U_[i]*s)),u=[],d=0;for(;u.length<c&&d++<c*40;){let h=r()*l,f=0;for(;h>a[f]&&f<o.length-1;)h-=a[f],f++;let m=o[f].sample(r);m&&u.push(m)}e[i]=k_(u,u.length,r)}return e}function V_(s,t=26e3,e=4242){let n=Th(e),i=Sp[s](!0),r=i.map(d=>d.area()),o=r.reduce((d,h)=>d+h,0),a=[],l=0;for(;a.length<t&&l++<t*40;){let d=n()*o,h=0;for(;d>r[h]&&h<i.length-1;)d-=r[h],h++;let f=i[h].sample(n);f&&a.push(f)}let c=k_(a,a.length,n),u=c.getAttribute("aSize");for(let d=0;d<u.count;d++)u.array[d]=.85+n()*.2;return c}var bh,Qo,Sp,U_,RT,Mp=Wn(()=>{za();bh=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};Qo=[[0,0],[0,.36],[.02,.385],[.045,.39],[.07,.375],[.09,.345],[.11,.33],[.13,.345],[.15,.345],[.17,.32],[.2,.28]],Sp={p(){return[Ui([...Qo,[.25,.22],[.32,.165],[.4,.125],[.46,.115],[.475,.17],[.495,.205],[.515,.2],[.53,.15],[.545,.1],[.56,.09]]),Ml(0,.685,0,.148,.148,.148)]},r(){return[Ui([...Qo,[.24,.27],[.32,.245],[.5,.228],[.66,.225],[.72,.24],[.76,.28],[.79,.305],[.81,.31]],{sub:12}),ET(.81,1,.235,.31,.91,5,.32),TT(.9,0,.235,1)]},b(){let s=new Q(.75,.66,0).normalize(),t=(e,n)=>Math.abs((e-.02)*s.x+(n-1.02)*s.y)<.016&&e>-.03&&n>.86;return[Ui([...Qo,[.25,.23],[.33,.18],[.45,.14],[.58,.115],[.66,.105],[.675,.17],[.7,.195],[.72,.19],[.74,.14],[.76,.1]],{sub:12}),Ui([[.76,.1],[.8,.14],[.87,.172],[.95,.176],[1.03,.15],[1.1,.105],[1.15,.06],[1.175,.02],[1.18,0]],{sub:14,reject:t}),Ui([[1.17,0],[1.18,.022],[1.19,.018],[1.2,0]],{sub:4}),Ml(0,1.235,0,.038,.038,.038)]},q(s=!1){let t=[Ui([...Qo,[.22,.265],[.28,.226],[.36,.19],[.48,.158],[.62,.136],[.76,.123],[.84,.122],[.858,.165],[.875,.205],[.895,.216],[.915,.205],[.93,.158],[.945,.198],[.96,.206],[.977,.19],[.995,.134]],{sub:s?16:10}),Ui([[.995,.134],[1.06,.152],[1.13,.192],[1.2,.232],[1.25,.258],[1.275,.268],[1.285,.256],[1.29,.238]],{sub:s?14:8}),Ui([[1.27,.222],[1.31,.185],[1.345,.125],[1.37,.065],[1.378,.03],[1.39,.032],[1.4,0]],{sub:s?10:6}),Ml(0,1.452,0,.056,.056,.056)],e=9;for(let n=0;n<e;n++){let i=n/e*Math.PI*2+.17;t.push(Ml(Math.cos(i)*.262,1.318,Math.sin(i)*.262,.03,.058,.03)),t.push(Ml(Math.cos(i)*.272,1.39,Math.sin(i)*.272,.024,.024,.024))}if(s){let n=(r,o,a)=>({kind:"ring",y:r,r:o,area:()=>a,sample(l){let c=l()*Math.PI*2;return[Math.cos(c)*o,r,Math.sin(c)*o,Math.cos(c),0,Math.sin(c)]}});t.push(n(.858,.166,.01),n(.93,.16,.01),n(1.276,.27,.016),n(.22,.266,.014),n(.045,.392,.014),n(.995,.136,.01));let i=18;t.push({kind:"flutes",flutes:i,y0:1.005,y1:1.265,r0:.139,r1:.267,area:()=>.05,sample(r){let o=Math.floor(r()*i),a=o/i*Math.PI*2,l=r(),c=1.005+l*.26,u=.136+l*.128+.003;return[Math.cos(a)*u,c,Math.sin(a)*u,Math.cos(a),.4,Math.sin(a)]}})}return t},k(){return[Ui([...Qo,[.26,.24],[.38,.185],[.58,.148],[.8,.128],[.9,.13],[.93,.2],[.96,.218],[.985,.212],[1.005,.155],[1.03,.14],[1.12,.18],[1.2,.225],[1.26,.25],[1.285,.252]],{sub:12}),Ui([[1.285,.252],[1.3,.215],[1.335,.17],[1.365,.105],[1.38,.05],[1.385,0]],{sub:8}),Ui([[1.38,0],[1.385,.04],[1.41,.034],[1.42,0]],{sub:4}),F_(0,1.55,0,.052,.26,.052),F_(0,1.585,0,.19,.052,.052)]},n(s=!1){let e=B_([[.27,.22],[.255,.33],[.2,.45],[.17,.55],[.2,.625],[.3,.665],[.44,.69],[.555,.722],[.6,.77],[.607,.83],[.578,.882],[.5,.918],[.4,.962],[.3,1.022],[.22,1.09],[.17,1.17],[.14,1.295],[.08,1.225],[.02,1.205],[-.03,1.285],[-.085,1.2],[-.16,1.1],[-.24,.96],[-.29,.8],[-.31,.62],[-.305,.45],[-.29,.31],[-.29,.22]],s?7:5,!0),n=(u,d)=>{let h=bh(.14,.6,u)*bh(.6,.8,d),f=bh(1.17,1.3,d);return .172-.08*h-.1*f+.01*bh(.9,.3,d)},i=[.29,.99],r=[.545,.865],a=AT(e,n,{bevel:.105,reject:(u,d)=>Math.hypot(u-i[0],d-i[1])<.024||Math.hypot(u-r[0],d-r[1])<.014||u>.42&&u<.61&&Math.abs(d-(.765+(u-.42)*.13))<.006}),l=(u,d,h)=>f=>[(1-f)*(1-f)*u[0]+2*(1-f)*f*d[0]+f*f*h[0],(1-f)*(1-f)*u[1]+2*(1-f)*f*d[1]+f*f*h[1]],c=[Ui([...Qo,[.22,.27],[.24,.255]],{sub:10}),a,O_(i[0],i[1],.03,a,.012),O_(r[0],r[1],.019,a,.006),wh(l([.21,.64],[.27,.84],[.43,.9]),a,.014),wh(l([.2,1.07],[.27,1.03],[.36,1.035]),a,.008),wh(l([.21,.66],[.13,.75],[.07,.9]),a,.008)];for(let u=0;u<13;u++){let d=u/12,h=1.17-d*.78,f=-.1-.2*Math.sin(Math.PI*Math.min(1,d*1.3))-.02;c.push(wh(l([f,h],[f+.05,h-.02],[f+.1,h-.07]),a,.006))}return c}},U_={p:3300,r:4800,n:7600,b:4800,q:6200,k:6200,Q:4e4};RT=Math.PI*(3-Math.sqrt(5))});function G_(s=1,t=64){let e=Th(t),n=[],i=[],r=[],o=[],a=(h,f,m,g,p,_)=>{n.push(h,f,m),i.push(g),r.push(p),o.push(_)},l=Math.round(170*Math.sqrt(s));for(let h=0;h<l;h++)for(let f=0;f<l;f++){let m=-4+(h+e())/l*8,g=-4+(f+e())/l*8,p=Math.floor(m+4),_=Math.floor(4-g),v=(p+_)%2===0;!v&&e()<.78||a(m,0,g,0,v?.42:.16,.8+e()*.5)}let c=Math.round(5200*s);for(let h=0;h<c;h++){let f=Math.floor(e()*4),m=e()<.65?4:4.16,g=-m+e()*2*m,[p,_]=f===0?[g,m]:f===1?[g,-m]:f===2?[m,g]:[-m,g];a(p,0,_,0,m===4?.8:.42,.9)}for(let h=0;h<8;h++){let f=h-3.5;for(let m=0;m<40*s+10;m++){let g=4.24+e()*.14;a(f,0,g,0,.42,.7),a(f,0,-g,0,.42,.7),a(g,0,f,0,.42,.7),a(-g,0,f,0,.42,.7)}}let u=Math.round(42e3*s);for(let h=0;h<u;h++){let f=4.4+Math.pow(e(),1.6)*34,m=e()*Math.PI*2,g=Math.cos(m)*f,p=Math.sin(m)*f*.85;if(Math.abs(g)<4.35&&Math.abs(p)<4.35)continue;let _=.26*Math.exp(-(f-4.4)/13);a(g,(e()-.5)*.01,p,e()<.08?1:0,_,.6+e()*.6)}for(let h=-22;h<=22;h+=2)for(let f=-22;f<=22;f+=2){if(Math.abs(h)<=5&&Math.abs(f)<=5)continue;let m=Math.hypot(h,f);m>23||e()<.35||a(h,0,f,3,.4*Math.exp(-(m-5)/8),1.1)}let d=new rn;return d.setAttribute("position",new Xe(n,3)),d.setAttribute("aKind",new Xe(i,1)),d.setAttribute("aAlpha",new Xe(r,1)),d.setAttribute("aSize",new Xe(o,1)),d.computeBoundingSphere(),d}function H_(s=30){let t=[],e=[],n=[],i=[],r=(a,l)=>{if(Math.abs(a)<=4.001&&Math.abs(l)<=4.001)return .26;let u=Math.max(Math.abs(a),Math.abs(l))-4;return .17*Math.exp(-u/18)};for(let a=-s;a<=s;a++)for(let l=-s;l<s;l++){let c=Math.abs(a)<=4&&l>=-4&&l<4,u=c;t.push(a,.002,l,a,.002,l+1);let d=Math.abs(a)===4&&c?2.2:1;e.push(r(a,l)*d,r(a,l+1)*d),n.push(u?1:0,u?1:0),i.push(1,1);let h=Math.abs(a)<=4&&l>=-4&&l<4;t.push(l,.002,a,l+1,.002,a);let f=Math.abs(a)===4&&h?2.2:1;e.push(r(l,a)*f,r(l+1,a)*f),n.push(h?1:0,h?1:0),i.push(0,0)}let o=new rn;return o.setAttribute("position",new Xe(t,3)),o.setAttribute("aAlpha",new Xe(e,1)),o.setAttribute("aSolid",new Xe(n,1)),o.setAttribute("aDir",new Xe(i,1)),o}function W_(s){let n=document.createElement("canvas");n.width=128,n.height=80;let i=n.getContext("2d"),r=new Ma(n);r.minFilter=vn,r.magFilter=vn,r.generateMipmaps=!1;let o=[],a="",l="filter"in i;return{texture:r,collect(){o=s?Array.from(document.querySelectorAll(s)):[],a=""},update(){let c=window.innerWidth,u=window.innerHeight,d=[];for(let m of o){let g=m.getBoundingClientRect();g.bottom<-40||g.top>u+40||g.width===0||d.push(g)}let h=d.map(m=>`${m.left|0},${m.top|0},${m.width|0},${m.height|0}`).join("|")+c+"x"+u;if(h===a)return!1;a=h,i.clearRect(0,0,128,80),i.fillStyle="#fff",l&&(i.filter="blur(2.5px)");let f=10;for(let m of d)i.fillRect((m.left-f)/c*128,(m.top-f)/u*80,(m.width+f*2)/c*128,(m.height+f*2)/u*80);return l&&(i.filter="none"),r.needsUpdate=!0,!0}}}var X_=Wn(()=>{za();Mp()});var Gn,gr,bp,q_,Y_,$_,K_,Z_,J_,Q_,j_,tx,ex,nx,ix,sx,rx,ox,ax,wp=Wn(()=>{Gn=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform sampler2D uMask;   // soft screen-space mask of text blocks
  uniform vec2 uRes;
  uniform float uMaskAmt;
  float depthFade(float d) { return 1.0 - smoothstep(uFogNear, uFogFar, d); }
`,gr=`
  float textClear() {
    vec2 uv = gl_FragCoord.xy / uRes;
    return 1.0 - uMaskAmt * texture2D(uMask, uv).r;
  }
`,bp=`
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
`,q_=`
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
  ${Gn}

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
`,Y_=`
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
  ${Gn}
  ${gr}
  ${bp}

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
`,$_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Gn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,K_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  varying float vDepth;
  ${Gn}
  ${gr}
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = uStrength * (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * depthFade(vDepth)) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,Z_=`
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
  ${Gn}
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
`,J_=`
  uniform vec3 uColor;
  varying float vAlpha;
  ${Gn}
  ${gr}
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.25, 0.5, d)) * textClear();
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,Q_=`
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
  ${Gn}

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
`,j_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Gn}
  ${gr}
  ${bp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    float r = clamp(vRing * 1.3, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, r);
    float a = s * uOpacity * clamp(vAlpha + vRing * 0.85, 0.0, 1.0) * textClear();
    if (a < 0.006) discard;
    gl_FragColor = vec4(col, a);
  }
`,tx=`
  attribute float aAlpha;
  attribute float aSolid;
  attribute float aDir;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Gn}
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = aAlpha * mix(0.35, 1.0, depthFade(-mv.z));
    vSolid = aSolid;
    vDir = aDir;
    vXZ = position.xz;
    gl_Position = projectionMatrix * mv;
  }
`,ex=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Gn}
  ${gr}
  void main() {
    // fine dotted rule (the board frame stays a solid hairline)
    float along = vDir > 0.5 ? vXZ.y : vXZ.x;
    float dots = step(fract(along * 16.0), 0.42);
    float a = vAlpha * uOpacity * mix(dots, 1.0, vSolid) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,nx=`
  varying vec2 vUv;
  varying float vDepth;
  ${Gn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ix=`
  uniform vec3 uAccent;
  uniform float uStrength;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  ${Gn}
  ${gr}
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
`,sx=`
  varying vec2 vXZ;
  varying float vDepth;
  ${Gn}
  void main() {
    vXZ = position.xz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,rx=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vXZ;
  varying float vDepth;
  ${Gn}
  ${gr}
  void main() {
    vec2 sq = floor(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float dark = 1.0 - mod(sq.x + sq.y, 2.0);
    vec2 f = fract(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float inset = step(0.035, f.x) * step(f.x, 0.965) * step(0.035, f.y) * step(f.y, 0.965);
    float a = (dark * 0.075 * inset + (1.0 - dark) * 0.012) * uOpacity * mix(0.5, 1.0, depthFade(vDepth)) * textClear();
    if (a < 0.002) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,ox=`
  attribute float aKind;
  attribute float aT;
  attribute float aW;
  uniform float uReveal;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vKind;
  ${Gn}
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
`,ax=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vAlpha;
  varying float vKind;
  ${Gn}
  ${gr}
  ${bp}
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
`});function lx(s,t){let e={};for(let m in s)s[m]&&(e[s[m]]=m);let n=s[t];if(!n)return[];let i=t[1].toLowerCase(),r=t[0],[o,a]=jo(n),l=[],c=(m,g)=>m>=0&&m<8&&g>=0&&g<8,u=(m,g)=>{let p=o+m,_=a+g;for(;c(p,_)&&(l.push(wl(p,_)),!e[wl(p,_)]);)p+=m,_+=g},d=(m,g)=>{c(o+m,a+g)&&l.push(wl(o+m,a+g))},h=[[1,0],[-1,0],[0,1],[0,-1]],f=[[1,1],[1,-1],[-1,1],[-1,-1]];if((i==="r"||i==="q")&&h.forEach(([m,g])=>u(m,g)),(i==="b"||i==="q")&&f.forEach(([m,g])=>u(m,g)),i==="n"&&[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([m,g])=>d(m,g)),i==="k"&&[...h,...f].forEach(([m,g])=>d(m,g)),i==="p"){let m=r==="w"?1:-1;d(1,m),d(-1,m)}return l}function hx(s,t){let e=new rn,n=new Float32Array(bl*3),i=new Float32Array(bl),r=new Float32Array(bl),o=new Float32Array(bl);e.setAttribute("position",new Ee(n,3)),e.setAttribute("aKind",new Ee(i,1)),e.setAttribute("aT",new Ee(r,1)),e.setAttribute("aW",new Ee(o,1)),e.setDrawRange(0,0);let a={...s,uReveal:{value:0},uStrength:{value:0},uColor:{value:new se},uSize:{value:2.9}},l=new ys(e,new on({uniforms:a,vertexShader:ox,fragmentShader:ax,transparent:!0,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=4;let c=0,u="",d=(p,_,v,w,y=1)=>{c>=bl||(n[c*3]=p,n[c*3+1]=.014,n[c*3+2]=_,i[c]=v,r[c]=w,o[c]=y,c++)},h=(p,_,v,w=0,y=.8,M=0,E=1)=>{let[x,b]=Oi(p),[I,R]=Oi(_),U=Math.hypot(I-x,R-b),z=Math.max(2,Math.round(U/v));for(let K=0;K<=z;K++){let D=K/z;d(x+(I-x)*D,b+(R-b)*D,w,M+(E-M)*D,y)}},f=(p,_,v=1)=>{let[w,y]=Oi(p);d(w,y,3,_,v)},m=(p,_,v=.55)=>{let[w,y]=Oi(p),M=.44;for(let E=0;E<=14;E++){let x=-M+2*M*E/14;d(w+x,y-M,0,_,v),d(w+x,y+M,0,_,v),d(w-M,y+x,0,_,v),d(w+M,y+x,0,_,v)}};function g(p,_){c=0;let v=_.states[p.state];if(p.type==="control"){let w=v[p.piece],y=jo(w),M={};for(let E of lx(v,p.piece)){let x=jo(E),b=Math.max(Math.abs(y[0]-x[0]),Math.abs(y[1]-x[1])),I=p.piece[1]==="N"?E:`${Math.sign(x[0]-y[0])},${Math.sign(x[1]-y[1])}`;(!M[I]||M[I].d<b)&&(M[I]={sq:E,d:b}),f(E,b/7,1),m(E,b/7+.05,.5)}for(let E in M)h(w,M[E].sq,.1,0,.75,0,M[E].d/7);a.uColor.value.set(p.piece[0]==="w"?t.blitz.mid:t.opponent.mid)}else if(p.type==="link"){let w=v[p.a],y=p.b.length===2?p.b:v[p.b];h(w,y,.06,0,1,0,1),p.also&&h(v[p.also],y,.06,0,1,0,1),m(y,1,.9),f(y,1,1),a.uColor.value.set(t.blitz.mid)}else if(p.type==="path"){let w=v[p.piece];h(w,p.to_,.07,0,.9,0,1);let[y,M]=jo(w),[E,x]=jo(p.to_),b=Math.max(Math.abs(E-y),Math.abs(x-M));for(let I=1;I<=b;I++){let R=wl(y+Math.sign(E-y)*I,M+Math.sign(x-M)*I);m(R,I/b,.45)}a.uColor.value.set(t.blitz.mid)}else if(p.type==="mate"){let w=v[p.queen],y=Object.keys(v).find(I=>I.startsWith("bK")&&v[I]),M=v[y],E=new Set(lx(v,p.queen)),[x,b]=jo(M);for(let I=-1;I<=1;I++)for(let R=-1;R<=1;R++){if(!I&&!R)continue;let U=x+I,z=b+R;if(U<0||U>7||z<0||z>7)continue;let K=wl(U,z);(E.has(K)||K===w)&&(h(w,K,.07,0,.8,0,.6),f(K,.6),m(K,.8,.6))}m(M,1,.9),v[p.support]&&h(v[p.support],w,.06,0,1,.2,1),a.uColor.value.set(t.queen.mid)}for(let w of["position","aKind","aT","aW"])e.getAttribute(w).needsUpdate=!0;e.setDrawRange(0,c)}return{points:l,update(p,_,v,w,y){let M=null,E=0,x=0;if(w.length&&_>.02&&p>=v.plies.length){M=FT;let I=_;E=Math.min(1,I/.15)*(1-Math.min(1,Math.max(0,(I-.7)/.28))),x=Math.min(1,I/.35),M.state=v.plies.length}else for(let I of w)if(p>I.from&&p<I.to){let R=I.to-I.from,U=(p-I.from)/R;M=I,E=Math.min(1,U/.25)*Math.min(1,(1-U)/.3),x=Math.min(1,U/.45);break}y&&(x=1);let b=M?JSON.stringify(M):"";b!==u&&(u=b,M?g(M,v):e.setDrawRange(0,0)),a.uStrength.value=M?E:0,a.uReveal.value=x,l.visible=!!M&&E>.005}}}var cx,wl,jo,ux,FT,bl,fx=Wn(()=>{za();Mh();wp();cx="abcdefgh",wl=(s,t)=>cx[s]+(t+1),jo=s=>[cx.indexOf(s[0]),+s[1]-1];ux=[{from:14.9,to:16.8,state:15,type:"control",piece:"wQ-d1"},{from:20.9,to:22.9,state:21,type:"link",a:"wB-f1",b:"f7",also:"wQ-d1"},{from:25.5,to:27,state:26,type:"path",piece:"wR-a1",to_:"d8"},{from:32.9,to:34.8,state:33,type:"control",piece:"wB-f1"},{from:38.9,to:40.4,state:39,type:"path",piece:"wQ-d1",to_:"h8"}],FT={type:"mate",queen:"wQ-d1",support:"wB-f1"},bl=6e3});function UT(s){let t={...dx,...s};return{cx:t.cam[0],cy:t.cam[1],cz:t.cam[2],tx:t.target[0],ty:t.target[1],tz:t.target[2],fov:t.fov,sx:t.sx,sy:t.sy,follow:t.follow,dim:t.dim,focus:t.focus,antic:t.antic,dof:t.dof}}function BT(s,t){let e={...dx,...s.shot},n=1+.42*t,i=e.cam.map((l,c)=>e.target[c]+(l-e.target[c])*n);i[1]+=.9*t;let r={...e,cam:i,fov:e.fov+5*t,sx:e.sx*(1-t),sy:e.sy*(1-t)-.16*t,dim:e.dim*(1-.1*t)};if(!s.mobile)return r;let o=Math.min(1,t*2),a={...r};for(let[l,c]of Object.entries(s.mobile)){let u=r[l];a[l]=Array.isArray(c)?c.map((d,h)=>u[h]+(d-u[h])*o):u+(c-u)*o}return a}function kT(s,t,e){if(t==="end")return 1;if(!s)return null;let n=s.getBoundingClientRect(),r=n.top+window.scrollY+t*n.height-window.innerHeight*.5;return Math.min(1,Math.max(0,r/e))}function zT(s,t,e){let n=document.querySelector(s);if(!n)return null;let i=n.getBoundingClientRect().top+window.scrollY;return Math.min(1,Math.max(0,(i+t*window.innerHeight)/e))}function px(s,t=.003,e=1){if(!s.length)return s;s[s.length-1].p=Math.min(s[s.length-1].p,e);for(let n=s.length-2;n>=0;n--)s[n].p=Math.min(s[n].p,s[n+1].p-t);for(let n=1;n<s.length;n++)s[n].p=Math.max(s[n].p,s[n-1].p+t);return s}function mx(s,t,e,n,i=null){let r=[];for(let o of s){let a=o.ply!=null?i?i(o.ply):null:o.track?zT(o.track,o.s,e):kT(t(o.section),o.at,e);a!==null&&r.push({p:a,v:UT(n>0?BT(o,n):o.shot)})}return r.sort((o,a)=>o.p-a.p),r[0].p=0,px(r,.004)}function gx(s,t,e,n=.05){let i=[{p:0,ply:0}],r=window.innerHeight,o=s.filter(a=>a.el).sort((a,l)=>a.from-l.from);for(let a of o){let l=a.el.getBoundingClientRect(),c=l.top+window.scrollY,u=a.window,d=Math.min(1,Math.max(0,(u?c-r*u[0]:c-r*.88)/t)),h=Math.min(1,Math.max(0,(u?c-r*u[1]:c+l.height*.5-r*.5)/t));i.push({p:d,ply:a.from},{p:Math.max(h,d+.002),ply:a.to})}return i[i.length-1].ply<e&&i.push({p:1-n,ply:e}),i.slice(1).forEach(a=>{a.p=Math.max(a.p,.001)}),px(i,.002,1-n)}function Tp(s,t){if(t<=s[0].p)return s[0].ply;for(let e=1;e<s.length;e++)if(t<=s[e].p){let n=s[e-1],i=s[e];return n.ply+(i.ply-n.ply)*((t-n.p)/(i.p-n.p))}return s[s.length-1].ply}function _x(s,t,e){let n=s.length;if(t<=s[0].p)return Object.assign(e,s[0].v),e;if(t>=s[n-1].p)return Object.assign(e,s[n-1].v),e;let i=0;for(;i<n-2&&t>s[i+1].p;)i++;let r=s[i],o=s[i+1],a=o.p-r.p,l=(t-r.p)/a,c=l*l,u=c*l,d=2*u-3*c+1,h=u-2*c+l,f=-2*u+3*c,m=u-c;for(let g of OT){let p=v=>{if(v<=0||v>=n-1)return 0;let w=s[v-1],y=s[v+1],M=s[v],E=M.p-w.p,x=y.p-M.p,b=(M.v[g]-w.v[g])/E,I=(y.v[g]-M.v[g])/x;if(b*I<=0)return 0;let R=2*x+E,U=x+2*E;return(R+U)/(R/b+U/I)},_=d*r.v[g]+h*a*p(i)+f*o.v[g]+m*a*p(i+1);e[g]=_}return e}function xx(s,t,e){let n=s[0];for(let i of s)Math.abs(i.p-t)<Math.abs(n.p-t)&&(n=i);return Object.assign(e,n.v)}function Ep(s,t){for(let e=1;e<s.length;e++){let n=s[e-1],i=s[e];if(t<=i.ply&&i.ply>n.ply)return n.p+(i.p-n.p)*Math.max(0,(t-n.ply)/(i.ply-n.ply))}return s[s.length-1].p}var OT,Eh,dx,Ap=Wn(()=>{OT=["cx","cy","cz","tx","ty","tz","fov","sx","sy","follow","dim","focus","antic","dof"],Eh=[{section:"hero",at:0,shot:{cam:[1.1,1.16,7.3],target:[-.5,.76,3.5],fov:27,sx:.21,sy:0,focus:1,dof:.3},mobile:{cam:[2,1.62,9.7],target:[-.5,.8,3.5],fov:30,sx:0,sy:.21}},{section:"hero",at:.85,shot:{cam:[-1.7,1.8,7.7],target:[-.2,.5,2.2],fov:31,sx:.2,focus:.15,dof:.22}},{section:"services",at:.25,shot:{cam:[-3.7,2.7,6.5],target:[.1,.35,.6],fov:33,sx:.2,follow:.35,dof:.18}},{section:"services",at:.9,shot:{cam:[2.4,3.6,7.6],target:[.8,.3,1.4],fov:33,sx:.24,follow:.3,dof:.18}},{section:"workflow",at:.14,shot:{cam:[8.8,7.2,1],target:[0,.2,.4],fov:33,sx:-.25,follow:.3,dof:.12}},{ply:15,shot:{cam:[4.9,2.2,2.1],target:[-.6,.6,.3],fov:31,sx:-.27,follow:.4,dof:.22}},{section:"portfolio",at:.04,shot:{cam:[2.2,5.8,8.2],target:[-.3,.2,0],fov:34,sx:.22,follow:.35,dim:.9,dof:.12}},{section:"portfolio",at:.45,shot:{cam:[.8,9.2,7.2],target:[.2,0,-.6],fov:36,sx:0,follow:.3,dim:.62,dof:.08}},{section:"portfolio",at:.88,shot:{cam:[3.8,8.2,5.2],target:[.9,0,-1.6],fov:36,sx:0,follow:.35,dim:.62,dof:.08}},{ply:22.6,shot:{cam:[4.6,3.8,3.4],target:[1.7,.45,-2.2],fov:33,sx:.13,sy:.12,follow:.4,dof:.18}},{section:"contact",at:.35,shot:{cam:[4,2.8,4.4],target:[.4,.35,-1.8],fov:33,sx:.2,follow:.4,dof:.18}},{section:"contact",at:.8,shot:{cam:[3.3,2.2,1.9],target:[1.3,.6,-2.9],fov:31,sx:.22,antic:1,follow:.25,dof:.22}},{ply:36.5,shot:{cam:[4.8,2.6,-.2],target:[2,.5,-3],fov:32,sx:.18,follow:.45,dof:.18},mobile:{sy:.18}},{ply:39.4,shot:{cam:[6,1.7,-1.6],target:[1.8,.6,-3.4],fov:30,sx:.22,follow:.35,dof:.2},mobile:{sy:.18}},{ply:40.97,shot:{cam:[5.2,1.75,-.7],target:[2.95,.65,-3.45],fov:30,sx:.25,follow:.2,dof:.12},mobile:{sy:.18}},{section:"footer",at:"end",shot:{cam:[5.4,3.5,1.9],target:[2.9,.5,-3.3],fov:31,sx:.2,sy:-.04,dof:.06},mobile:{sy:.2}}],dx={fov:34,sx:0,sy:0,follow:0,dim:1,focus:0,antic:0,dof:.18}});var yx={};Ex(yx,{createBlitzChess:()=>HT});function VT(s){if(s!=="auto")return s;let t=window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,n=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||8;return t||e?"low":n<=4||i<=4?"medium":"high"}function HT(s={}){let t={...Cp,...s,sections:{...Cp.sections,...s.sections},colors:{...Cp.colors,...s.colors}},e=window.matchMedia("(prefers-reduced-motion: reduce)"),n=e.matches,i=VT(t.quality),r=GT[i],o=i==="low",a=N_(t.moves),l=a.plies.length,c=a.plies[l-1],u=new bu({antialias:!1,alpha:!1,powerPreference:"high-performance"}),d=new se(t.colors.background);u.setClearColor(d,1);let h=Math.min(window.devicePixelRatio||1,t.maxPixelRatio,r.dpr),f=h;u.setPixelRatio(f);let m=u.domElement;m.setAttribute("aria-hidden","true"),m.setAttribute("role","presentation"),m.className="blitz-chess-canvas",Object.assign(m.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"block",zIndex:String(t.zIndex),pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.9s cubic-bezier(.2,.7,.2,1)"}),(t.container||document.body).prepend(m);let g=new _a,p=new Xn(30,1,.08,120),_=W_(t.clearText),v={uFogNear:{value:10},uFogFar:{value:30},uMask:{value:_.texture},uRes:{value:new be(1,1)},uMaskAmt:{value:t.textClearAmount},uTime:{value:0},uIdle:{value:n||!t.idle?0:1},uForm:{value:1},uPixelRatio:{value:f},uFocusDist:{value:5},uDof:{value:.2},uAccent:{value:new se(t.colors.accent)}},w={...v,uSize:{value:o?2:1.75},uRipple:{value:0},uOrigin:{value:new be(...Oi(c.movers[0].to))},uColor:{value:new se(t.colors.field)},uOpacity:{value:1}},y=new ys(G_(r.field),new on({uniforms:w,vertexShader:Q_,fragmentShader:j_,transparent:!0,depthWrite:!1}));y.frustumCulled=!1,g.add(y);let M={...v,uFogNear:{value:10},uFogFar:{value:80},uColor:{value:new se(t.colors.field)},uOpacity:{value:1}},E=new ya(H_(56),new on({uniforms:M,vertexShader:tx,fragmentShader:ex,transparent:!0,depthWrite:!1}));E.frustumCulled=!1,g.add(E);let x={...v,uColor:{value:new se(t.colors.field)},uOpacity:{value:1}},b=new ii(new $s(8,8),new on({uniforms:x,vertexShader:sx,fragmentShader:rx,transparent:!0,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.001,g.add(b);let I=new $s(1,1),R=[0,1,2,3].map(()=>{let S=new ii(I,new on({uniforms:{...v,uStrength:{value:0},uOpacity:{value:1}},vertexShader:nx,fragmentShader:ix,transparent:!0,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S.position.y=.006,S.visible=!1,S.renderOrder=1,g.add(S),S}),U=(S,W,B)=>{let tt=R[S];if(!W||B<.01){tt.visible=!1;return}let[F,ct]=Oi(W);tt.position.x=F,tt.position.z=ct,tt.material.uniforms.uStrength.value=B,tt.visible=!0},z=o?260:560,K=new rn,D=new Float32Array(z),Z=new Float32Array(z*3);for(let S=0;S<z;S++)D[S]=S/(z-1),Z.set([Math.random()-.5,Math.random()-.5,Math.random()-.5],S*3);K.setAttribute("position",new Ee(new Float32Array(z*3),3)),K.setAttribute("aT",new Ee(D,1)),K.setAttribute("aJ",new Ee(Z,3));let Y={...v,uFrom:{value:new Q},uTo:{value:new Q},uArc:{value:0},uProgress:{value:0},uStrength:{value:0},uSize:{value:2.2},uColor:{value:new se}},H=new ys(K,new on({uniforms:Y,vertexShader:Z_,fragmentShader:J_,transparent:!0,depthWrite:!1}));H.frustumCulled=!1,H.renderOrder=3,g.add(H);let ot=hx(v,t.colors);g.add(ot.points);let j=z_(r.density),L=new Q(-.62,.66,.42).normalize(),rt={},It={},kt=new Set([].concat(t.focusPiece||t.heroPiece||[])),et=new se("#231e1b");for(let S of a.pieces){let W=S.color==="w",B=S.id===t.heroPiece,tt=!!t.focusPiece&&kt.has(S.id)&&!B,F=B||tt?t.colors.queen:W?t.colors.blitz:t.colors.opponent,ct=new on({uniforms:{...v,uSize:{value:(B?2.45:2.3)*(o?1.15:1)},uLight:{value:L},uDissolve:{value:0},uEmph:{value:0},uOpacity:{value:1},uDark:{value:new se(F.dark)},uMid:{value:new se(F.mid)},uLightCol:{value:new se(F.light)}},vertexShader:q_,fragmentShader:Y_,transparent:!0,depthWrite:!1}),xt=B?j.Q:tt?V_(S.type,Math.round(26e3*r.density)):j[S.type];tt&&(ct.uniforms.uSize.value=1.9*(o?1.15:1));let Pt=new ys(xt,ct);Pt.userData={...S,hero:B,featured:tt,baseQ:new mi,palette:F},S.type==="n"&&Pt.userData.baseQ.setFromAxisAngle(Ln.DEFAULT_UP,W?Math.PI/2:-Math.PI/2),Pt.quaternion.copy(Pt.userData.baseQ),Pt.renderOrder=2,g.add(Pt),rt[S.id]=Pt;let ne=new ii(I,new on({uniforms:{...v,uColor:{value:et},uStrength:{value:.2}},vertexShader:$_,fragmentShader:K_,transparent:!0,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.y=.004,ne.scale.setScalar(S.type==="p"?.72:.86),ne.renderOrder=1,g.add(ne),It[S.id]=ne}let yt=rt[t.heroPiece],Tt=!0,Ct=0,St=[],Ft=0,ve=-1,Nt=[],Kt=[],Ut=0,zt=S=>{let W=t.sections[S];return typeof W=="string"?document.querySelector(W):W||null};function ue(){return t.sync?t.sync.map(S=>({el:S.el||document.querySelector(S.selector),from:S.from,to:S.to,window:S.window||null})):Array.from(document.querySelectorAll("[data-chess-plies]")).map(S=>{let[W,B]=S.dataset.chessPlies.split("-").map(Number),tt=S.dataset.chessWindow?S.dataset.chessWindow.split(",").map(Number):null;return{el:S,from:W,to:B,window:tt}})}function he(){let S=Math.max(1,de.maxScroll(window)),W=window.innerWidth/window.innerHeight;Ut=Zi((1-W)/.38),Kt=t.mode==="still"?[{p:0,ply:t.stillPly??l},{p:1,ply:t.stillPly??l}]:gx(ue(),S,l),Nt=mx(t.camera,zt,S,Ut,B=>Ep(Kt,B)),_.collect(),v.uMaskAmt.value=t.textClearAmount*(1-.25*Ut),Tt=!0}let N={p:0},gt=qu.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:n?!0:t.scrub,onRefresh:he,onUpdate:()=>{Tt=!0}}});gt.fromTo(N,{p:0},{p:1,ease:"none",duration:1});let Lt=gt.scrollTrigger;gt.progress(Lt.progress);let Bt=t.intro&&!n&&Lt.progress<.02?-1:null,At=new Q,Qt=new Q,qt=new Q,k=new Q,Yt=new mi,te=(S,W)=>{let[B,tt]=Oi(S);return W.set(B,0,tt)};function Ht(S,W){S=Math.min(l,Math.max(0,S)),n&&(S=Math.round(S));let B=Math.min(l,Math.floor(S)),tt=B>=l?0:S-B,F=a.states[B],ct=a.plies[B],xt=a.plies[B-1],Pt=Zi((tt-.08)/.84),ne=ta(Pt),$t=vx(ne);for(let jt in rt){let Zt=rt[jt],dt=Zt.material.uniforms,pe=F[jt];if(!pe){Zt.visible=!1,It[jt].visible=!1;continue}Zt.visible=!0,te(pe,Zt.position),Zt.quaternion.copy(Zt.userData.baseQ),dt.uDissolve.value=0,dt.uEmph.value=xt?.check&&xt.movers[0].id===jt?.6*(1-ne):0}if(Y.uStrength.value=0,B>=l){let jt=rt[c.movers[0].id];jt.material.uniforms.uEmph.value=1,U(0,null,0),U(1,c.movers[0].to,.9),U(2,null,0),qt.copy(jt.position)}else{if(ct.movers.forEach((dt,pe)=>{let ce=rt[dt.id],ze=pe===0?$t:vx(ta((Pt-.3)/.7)),Le=pe===0?ne:ta((Pt-.3)/.7);te(dt.from,At),te(dt.to,Qt);let Ae=ce.userData.type==="n",De=Math.sin(Math.PI*Le)*(Ae?.62:pe===1?.32:.04);if(ce.position.lerpVectors(At,Qt,ze),ce.position.y=De,k.set(Qt.z-At.z,0,-(Qt.x-At.x)),k.lengthSq()>0&&(k.normalize(),Yt.setFromAxisAngle(k,Math.sin(Math.PI*Le)*(Ae?.16:.05)*(1-2*Le)),ce.quaternion.copy(Yt).multiply(ce.userData.baseQ)),pe===0){let Ne=ce.material.uniforms;Ne.uEmph.value=ct.mate?Le:ct.check?Math.max(Math.sin(Math.PI*Le),.6*Le):Math.sin(Math.PI*Le);let Ze=ce.userData.hero||ce.userData.featured?1:ct.captured||ct.check?.45:0;Ze>0&&(Y.uFrom.value.copy(At),Y.uTo.value.copy(Qt),Y.uArc.value=Ae?.62:.05,Y.uProgress.value=Zi(ze),Y.uStrength.value=Ze*Math.pow(Math.sin(Math.PI*Math.min(1,Le*1.15)),.7)*(n?0:1),Y.uColor.value.set(ce.userData.palette.mid))}}),ct.captured){let dt=rt[ct.captured];dt.material.uniforms.uDissolve.value=n?0:ta((ne-.42)/.58),n&&tt>.5&&(dt.visible=!1,It[ct.captured].visible=!1)}let jt=ct.movers[0];U(0,jt.from,.85*(1-ne)*ta(tt/.12)),U(1,jt.to,.85*ne),U(2,xt?xt.movers[0].to:null,xt?.85*(1-ta(tt/.5)):0);let Zt=rt[jt.id].position;xt?qt.copy(rt[xt.movers[0].id].visible?rt[xt.movers[0].id].position:Zt).lerp(Zt,ne):qt.copy(Zt)}W>.01&&B<l-1&&yt?(U(3,c.movers[0].to,.7*W),yt.material.uniforms.uEmph.value=Math.max(yt.material.uniforms.uEmph.value,.45*W)):U(3,null,0);for(let jt in rt){let Zt=rt[jt],dt=It[jt];if(!Zt.visible){dt.visible=!1;continue}dt.visible=!0,dt.position.x=Zt.position.x,dt.position.z=Zt.position.z;let pe=Zi(Zt.position.y/.6);dt.material.uniforms.uStrength.value=.12*(1-.7*pe)*(1-Zt.material.uniforms.uDissolve.value)*Zt.material.uniforms.uOpacity.value}return qt.y=.6,B}let vt={},Jt={x:0,y:0,sx:0,sy:0},Dt=new Q,Vt=new Q,P=new Q,T=new Q(0,1,0),q=1,ft=1;function ut(S){if(Dt.set(S.tx,S.ty,S.tz).lerp(qt,Zi(S.follow)*.6),Vt.set(S.cx,S.cy,S.cz),!n){let xt=Vt.distanceTo(Dt);P.subVectors(Dt,Vt).cross(T).normalize(),Vt.addScaledVector(P,Jt.sx*.04*xt).addScaledVector(T,-Jt.sy*.025*xt)}p.position.copy(Vt),p.lookAt(Dt),p.fov=S.fov,p.aspect=q/ft;let W=q/ft,B=Math.abs(S.sx)>.1?S.sx+Math.sign(S.sx)*.08*Zi((1.65-W)/.45)*(1-Ut):S.sx;p.setViewOffset(q,ft,-B*q,-S.sy*ft,q,ft),p.updateProjectionMatrix();let tt=Vt.distanceTo(Dt),F=Zi(S.focus);v.uFocusDist.value=tt,v.uDof.value=S.dof,v.uFogNear.value=tt+4-2.4*F,v.uFogFar.value=tt+30-16*F;let ct=Zi(S.dim);w.uOpacity.value=(.6+.4*ct)*(1-.12*F),M.uOpacity.value=(.6+.4*ct)*(1-.12*F),x.uOpacity.value=.6+.4*ct,M.uFogNear.value=tt+6,M.uFogFar.value=tt+85;for(let xt of R)xt.material.uniforms.uOpacity.value=.5+.5*ct;for(let xt in rt){let Pt=rt[xt],ne=kt.has(xt)?1:1-.45*F;Pt.material.uniforms.uOpacity.value=(.68+.32*ct)*ne}}let Mt=performance.now(),bt=null;t.debug&&(bt=document.createElement("div"),Object.assign(bt.style,{position:"fixed",right:"16px",bottom:"14px",font:"11px/1 ui-monospace,monospace",color:"#777",zIndex:9999,pointerEvents:"none"}),document.body.appendChild(bt));function J(S){if(!t.adaptiveResolution||(Ft&&St.push(S-Ft),Ft=S,St.length<45))return;St.sort((tt,F)=>tt-F);let W=St[22];St=[];let B=f;W>22&&f>.75?B=Math.max(.75,f-.25):W<13&&f<h&&(B=Math.min(h,f+.25)),B!==f&&(f=B,u.setPixelRatio(f),u.setSize(q,ft,!1),v.uPixelRatio.value=f,v.uRes.value.set(q*f,ft*f))}let st=null;function _t(S){Ct=requestAnimationFrame(_t),st!==null&&(S=st);let W=Jt.x-Jt.sx,B=Jt.y-Jt.sy;if(Math.abs(W)+Math.abs(B)>4e-4&&(Jt.sx+=W*.05,Jt.sy+=B*.05,Tt=!0),_.update()&&(Tt=!0),Bt!==null){Bt<0&&(Bt=S);let Pt=Zi((S-Bt-250)/2600);v.uForm.value=N.p>.03?1:Pt,v.uForm.value>=1&&(v.uForm.value=1,Bt=null),Tt=!0}let tt=v.uIdle.value>0;if(!Tt&&!tt){Ft=0;return}Tt=!1,v.uTime.value=(S-Mt)/1e3;let F=N.p;n?xx(Nt,F,vt):_x(Nt,F,vt);let ct=Tp(Kt,F),xt=Kt[Kt.length-1];if(w.uRipple.value=n?0:Zi((F-xt.p)/Math.max(.001,1-xt.p-.01)),Ht(ct,vt.antic),ot.update(ct,w.uRipple.value,a,t.mode==="still"?[]:t.insights,n),ut(vt),u.render(g,p),bt&&F!==ve){let Pt=Math.round(ct);bt.textContent=`${i} \xB7 p ${F.toFixed(3)} \xB7 ply ${ct.toFixed(2)} \xB7 ${Pt?a.plies[Pt-1].san:"start"}`}ve=F,J(S)}function O(){q=window.innerWidth,ft=window.innerHeight,u.setSize(q,ft,!1),v.uRes.value.set(q*f,ft*f),Tt=!0}function at(S){n||!t.parallax||S.pointerType==="touch"||(Jt.x=S.clientX/q*2-1,Jt.y=S.clientY/ft*2-1)}function nt(S){n=S.matches,v.uIdle.value=n||!t.idle?0:1,n&&(Jt.x=Jt.y=Jt.sx=Jt.sy=0,v.uForm.value=1,Bt=null),Tt=!0}function Et(){document.hidden||(Ft=0,Tt=!0)}m.addEventListener("webglcontextlost",S=>{S.preventDefault(),cancelAnimationFrame(Ct),m.dispatchEvent(new CustomEvent("blitzchess:contextlost",{bubbles:!0}))});let pt=0,wt=0,mt=new ResizeObserver(()=>{clearTimeout(pt),pt=setTimeout(()=>{let S=document.documentElement.scrollHeight;S!==wt&&(wt=S,de.refresh())},180)});return O(),he(),Bt!==null&&(v.uForm.value=0),window.addEventListener("resize",O,{passive:!0}),window.addEventListener("pointermove",at,{passive:!0}),document.addEventListener("visibilitychange",Et),e.addEventListener?.("change",nt),wt=document.documentElement.scrollHeight,mt.observe(document.body),Ct=requestAnimationFrame(_t),requestAnimationFrame(()=>requestAnimationFrame(()=>{m.style.opacity="1"})),{canvas:m,game:a,quality:i,timeline:gt,get progress(){return N.p},get ply(){let S=Tp(Kt,N.p);return n?Math.round(S):S},boardSnapshot(){let S={};for(let W in rt){let B=rt[W];if(!B.visible||B.material.uniforms.uDissolve.value>=1)continue;let tt="abcdefgh"[Math.round(B.position.x+3.5)],F=Math.round(3.5-B.position.z)+1;S[tt+F]=W}return S},get _insightPoints(){return ot.points},get _camKeys(){return Nt},get _camera(){return p},_qaTime(S){st=S,Tt=!0},progressAtPly(S){return Ep(Kt,S)},projectSquare(S,W=.5){let[B,tt]=Oi(S),F=new Q(B,W,tt).project(p);return{x:(F.x*.5+.5)*q,y:(-F.y*.5+.5)*ft,behind:F.z>1}},projectPiece(S,W=.5){let B=rt[S];if(!B)return null;let tt=new Q(B.position.x,B.position.y+W,B.position.z).project(p);return{x:(tt.x*.5+.5)*q,y:(-tt.y*.5+.5)*ft,behind:tt.z>1,visible:B.visible&&B.material.uniforms.uDissolve.value<.98}},projectPoint(S,W,B){let tt=new Q(S,W,B).project(p);return{x:(tt.x*.5+.5)*q,y:(-tt.y*.5+.5)*ft,behind:tt.z>1}},snapshotAt(S){Ht(S,0);let W=this.boardSnapshot();return Tt=!0,W},refresh(){de.refresh()},destroy(){cancelAnimationFrame(Ct),mt.disconnect(),window.removeEventListener("resize",O),window.removeEventListener("pointermove",at),document.removeEventListener("visibilitychange",Et),e.removeEventListener?.("change",nt),Lt.kill(),gt.kill(),g.traverse(S=>{S.geometry?.dispose(),S.material?.dispose()}),_.texture.dispose(),u.dispose(),m.remove(),bt?.remove()}}}var Zi,ta,vx,Cp,GT,Sx=Wn(()=>{za();Fg();A_();Mh();Mp();X_();fx();Ap();wp();qu.registerPlugin(de);Zi=s=>Math.min(1,Math.max(0,s)),ta=s=>(s=Zi(s),s*s*(3-2*s)),vx=s=>{let n=1-s;return 3*n*n*s*-.05+3*n*s*s*1.07+s*s*s},Cp={sections:{hero:"#hero",services:"#services",workflow:"#workflow",portfolio:"#portfolio",contact:"#contact",footer:"footer"},sync:null,colors:{background:"#f4f2ee",blitz:{dark:"#A83C13",mid:"#E65D24",light:"#F58A52"},queen:{dark:"#8E2F0A",mid:"#EC5A1B",light:"#FF9A5E"},opponent:{dark:"#16181C",mid:"#30343A",light:"#6C727A"},field:"#2b2a28",accent:"#E65D24"},camera:Eh,insights:ux,heroPiece:"wQ-d1",focusPiece:null,clearText:"h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]",textClearAmount:.7,scrub:.35,intro:!0,mode:"game",stillPly:null,quality:"auto",zIndex:-1,maxPixelRatio:2,parallax:!0,idle:!0,adaptiveResolution:!0,debug:!1,container:null};GT={high:{density:1,dpr:2,field:1},medium:{density:.66,dpr:1.5,field:.75},low:{density:.42,dpr:1.75,field:.5}}});var Ax="abcdefgh",ia=s=>[Ax.indexOf(s[0])-3.5,3.5-(+s[1]-1)],Bs=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),un=s=>(s=Bs(s),s*s*(3-2*s)),yr=(s,t,e)=>s+(t-s)*e,ki=(s,t,e)=>({x:yr(s.x,t.x,e),y:yr(s.y,t.y,e)}),Ch=[24,-30,36,-28,-40,48,-34,36,16,-30,-24,40,-20],Rh=[52,54,46,54,47,50,46,52,38,52,46,46,42],Ph=[8.8,9.4,8,9.2,8.4,8.6,8.2,9,7.4,9.6,8.2,7.8,7.6];function Ih([s,t,e],n,i,r,o={}){let a=n*Math.PI/180,l=i*Math.PI/180;return{cam:[s+r*Math.sin(a)*Math.cos(l),t+r*Math.sin(l),e+r*Math.cos(a)*Math.cos(l)],target:[s,t,e],fov:30,sx:.05,sy:-.06,dof:.07,...o}}var Np=(s,t,e,n)=>Ih(s,t*.55,Math.min(66,e+14),n*1.95,{fov:50,sx:0,sy:-.07,dof:.03}),vr=(s,t,e,n,i,r)=>({track:"#ag-track",s,shot:Ih(t,e,n,i,r),mobile:Np(t,e,n,i)});function Fp(s,t,e){let n=s.plies,i=(a,l,c=.3)=>{let[u,d]=ia(n[a].from),[h,f]=ia(n[a].to);return[yr(u,h,l),c,yr(d,f,l)]},r=[.3,0,-.1],o=[t,{section:"hero",at:1,shot:Ih(r,-18,44,11.5,{sx:.18}),mobile:Np(r,-18,44,11.5)},vr(0,r,-20,46,10.6)];for(let a of s.segs){let l=a.o+a.len;if(a.type==="intro")o.push(vr(l-.05,[.4,.1,.4],-26,43,9.4));else if(a.type==="think")o.push(vr(l,i(a.k,.45),Ch[a.k],Rh[a.k],Ph[a.k]));else if(a.type==="move")o.push(vr(l,i(a.k,.85),Ch[a.k]+9,Rh[a.k]+2,Ph[a.k]*1.06));else if(a.type==="black")o.push(vr(l,i(a.k,a.k===9?.6:.7),Ch[a.k],Rh[a.k],Ph[a.k]));else if(a.type==="finale"){let c=[.25,.45,-1.75];[38,98,158,218,278].forEach((u,d)=>o.push(vr(a.o+a.len*(.14+d*.15),c,u,34,7.4))),o.push(vr(l,[.2,.3,-1.3],334,38,8.6))}}return o.push(e),o}function Op(s,t,{reduced:e=!1}={}){let n=document.querySelector("[data-chess-agents]"),i=document.getElementById("ag-track");if(!n||!i)return;let r=document.documentElement,o=t.plies,a=o.length-1,l=t.segs,c=t.total,u={p:.84,r:1,n:1.28,b:1.27,q:1.51,k:1.68},d={p:"Pawn",r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King"},h=N=>N[1].toLowerCase(),f={};for(let[N,gt]of Object.entries(t.white))f[+N]=gt[0];let m=()=>window.innerWidth<760,g=t.agents.map(N=>({...N,plies:Object.keys(f).map(Number).filter(gt=>f[gt]===N.key)})),p={key:"bw",name:"Busywork",color:"#8a857d",ink:"#fff",plies:o.map((N,gt)=>gt).filter(N=>N%2)},_={chat:[30,22],support:[34,26],docs:[-100,20],integrate:[-108,-8],auto:[-122,34],train:[40,-26],bw:[34,-24]},v=Object.fromEntries([...g,p].map(N=>[N.key,N])),w=document.createElement("div");w.className="agents-layer",w.setAttribute("aria-hidden","true");let y="http://www.w3.org/2000/svg",M=document.createElementNS(y,"svg");M.setAttribute("class","ag-svg"),w.appendChild(M);let E=(N,gt,Lt=M)=>{let Bt=document.createElementNS(y,N);return gt&&Bt.setAttribute("class",gt),Lt.appendChild(Bt),Bt},x=E("polygon","sq sq-from"),b=E("polygon","sq sq-to"),I=E("polygon","sq sq-hit"),R=E("ellipse","chk"),U=[0,1,2].map(()=>({path:E("path","arw"),head:E("path","arw-h")})),z='<svg viewBox="0 0 12 14"><path d="M1 1l9.5 6.2-4.3.8-2.2 4.4z"/></svg>',K=(N,gt="")=>{let Lt=document.createElement("div");return Lt.className=`ac ${gt}`,Lt.style.setProperty("--c",N.color),Lt.style.setProperty("--ci",N.ink),Lt.innerHTML=`${z}<span class="ac-label">${N.name}</span>`,w.appendChild(Lt),{el:Lt,label:Lt.querySelector(".ac-label"),pos:null,seed:Math.random()*6.28,text:N.name}};for(let N of[...g,p])Object.assign(N,K(N,N.key==="bw"?"ac-bw":"")),N.chip=document.querySelector(`.hud-roster [data-agent="${N.key}"]`),N.subs=N.key==="bw"?[]:[0,1,2].map(()=>K({...N,name:""},"ac-sub"));let D=document.createElement("div");D.className="sel",D.innerHTML='<i></i><i></i><i></i><i></i><span class="sel-tag"></span>',w.appendChild(D);let Z=D.querySelector(".sel-tag");document.body.appendChild(w);let Y={move:n.querySelector(".hud-move"),turn:n.querySelector(".hud-turn"),bar:n.querySelector(".ev-bar i"),val:n.querySelector(".ev-val"),ev:n.querySelector(".ev"),sans:[...n.querySelectorAll(".ev-moves [data-k]")],caps:Object.fromEntries([...n.querySelectorAll(".hud-cap .cap")].map(N=>[N.dataset.cap,N])),con:n.querySelector(".con-body")},H=null,ot=[],j=(N,gt)=>l.find(Lt=>Lt.type===N&&Lt.k===gt);for(let N of l)if(N.type==="think"){let gt=v[f[N.k]],Lt=t.cands[N.k]||[],Bt=o[N.k];(t.logs[N.k]||[]).forEach((qt,k)=>ot.push({s:N.o+N.len*(.02+k*.16),who:gt,text:qt})),ot.push({s:N.o+N.len*.36,who:gt,text:`testing ${Lt.map(qt=>`${qt.san} ${qt.ev}`).join(" \xB7 ")}`,mono:!0}),t.notes[N.k]&&ot.push({s:N.o+N.len*.72,who:gt,text:t.notes[N.k],note:!0});let Qt=j("move",N.k);ot.push({s:Qt.o+Qt.len*.12,who:gt,text:`playing ${Bt.san}: ${Bt.from} \u2192 ${Bt.to}`,ok:!0})}else if(N.type==="black"){let gt=o[N.k];ot.push({s:N.o+N.len*.15,who:p,text:`${gt.san}: ${t.replies[N.k]||""}`,bw:!0}),N.k===9&&ot.push({s:N.o+N.len*.8,who:v.train,text:"queen gone. mate in 2 found",ok:!0})}else N.type==="finale"&&(ot.push({s:N.o+.02,who:v.integrate,text:"checkmate. 1\u20130",ok:!0}),ot.push({s:N.o+N.len*.25,who:p,text:"Busywork has left the game",bw:!0}));ot.sort((N,gt)=>N.s-gt.s);let L="",rt=N=>N.replace(/[&<>]/g,gt=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[gt]),It=0,kt=1,et=160,yt=n.querySelector(".hud-top"),Tt=()=>{et=yt?yt.getBoundingClientRect().bottom+12:160,It=i.getBoundingClientRect().top+window.scrollY,kt=Math.max(1,document.documentElement.scrollHeight-window.innerHeight)};Tt(),window.addEventListener("resize",Tt),setInterval(Tt,1500);let Ct=(N,gt)=>s.projectPiece(N,gt),St=(N,gt,Lt)=>s.projectPoint(N,gt,Lt),Ft=(N,gt,Lt)=>{let Bt=Ct(N,u[h(N)]*.55);return Bt&&{x:Bt.x+gt[0]*Lt,y:Bt.y+gt[1]*Lt,ok:Bt.visible&&!Bt.behind}},ve=(N,gt,Lt)=>{if(!gt||Lt<=.01){N.style.opacity=0;return}let[Bt,At]=ia(gt),Qt=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([qt,k])=>St(Bt+qt,.012,At+k));N.setAttribute("points",Qt.map(qt=>`${qt.x.toFixed(1)},${qt.y.toFixed(1)}`).join(" ")),N.style.opacity=Lt},Nt=(N,gt)=>{let[Lt,Bt]=ia(N),[At,Qt]=ia(gt),qt=.18+.1*Math.hypot(At-Lt,Qt-Bt),k=[];for(let Yt=0;Yt<=18;Yt++){let te=Yt/18,Ht=.06+4*qt*te*(1-te);k.push(St(yr(Lt,At,te),Ht,yr(Bt,Qt,te)))}return k},Kt=(N,gt)=>{let Lt=N.length-1,Bt=Bs(gt)*Lt,At=Math.min(Lt-1,Math.floor(Bt));return ki(N[At],N[At+1],Bt-At)},Ut=(N,gt,Lt,Bt,At)=>{if(Bt<=.01||Lt<=.01){N.path.style.opacity=0,N.head.style.opacity=0;return}let Qt=Math.max(1,Math.round(Lt*(gt.length-1))),qt=Kt(gt,Lt),k=`M${gt[0].x.toFixed(1)} ${gt[0].y.toFixed(1)}`;for(let Dt=1;Dt<Qt;Dt++)k+=`L${gt[Dt].x.toFixed(1)} ${gt[Dt].y.toFixed(1)}`;k+=`L${qt.x.toFixed(1)} ${qt.y.toFixed(1)}`,N.path.setAttribute("d",k),N.path.setAttribute("class",`arw ${At}`),N.path.style.opacity=Bt;let Yt=Kt(gt,Math.max(0,Lt-.06)),te=Math.atan2(qt.y-Yt.y,qt.x-Yt.x),Ht=m()?7:10,vt={x:qt.x-Math.cos(te-.5)*Ht,y:qt.y-Math.sin(te-.5)*Ht},Jt={x:qt.x-Math.cos(te+.5)*Ht,y:qt.y-Math.sin(te+.5)*Ht};N.head.setAttribute("d",`M${vt.x.toFixed(1)} ${vt.y.toFixed(1)}L${qt.x.toFixed(1)} ${qt.y.toFixed(1)}L${Jt.x.toFixed(1)} ${Jt.y.toFixed(1)}`),N.head.setAttribute("class",`arw-h ${At}`),N.head.style.opacity=Bt},zt=(N,gt,Lt,Bt={})=>{if(!gt||Lt<=.01){N.el.style.opacity=0;return}let At=window.innerWidth,Qt=window.innerHeight,qt=m()?.62:1;gt={x:Bs(gt.x,8,At-(m()?90:300)),y:Bs(gt.y,et,Qt-30)},N.pos=N.pos&&!e&&!Bt.snap?ki(N.pos,gt,Bt.k??.18):{...gt},N.el.style.transform=`translate3d(${N.pos.x.toFixed(1)}px, ${N.pos.y.toFixed(1)}px, 0)`,N.el.style.opacity=Lt,N.el.classList.toggle("grab",!!Bt.grab)},ue=(N,gt,Lt="")=>{N.text!==gt+Lt&&(N.text=gt+Lt,N.label.innerHTML=gt,N.label.className=`ac-label ${Lt}`)};function he(N){requestAnimationFrame(he);let gt=window.innerHeight,Lt=(s.progress*kt-It)/gt,Bt=Lt>-.55&&Lt<c+.25&&!r.classList.contains("drop-open");if(w.classList.toggle("on",Bt),!Bt){for(let S of[...g,p])S.pos=null,S.subs.forEach(W=>{W.pos=null});return}let At=s.ply,Qt=m()?.62:1,qt=N/1e3,k=l.find(S=>Lt>=S.o&&Lt<S.o+S.len)||(Lt<0?l[0]:l[l.length-1]),Yt=Bs((Lt-k.o)/k.len),te=Math.min(a+1,Math.floor(At+.04)),Ht=Math.min(7,Math.floor(Math.min(te,a)/2)+1),vt=te>a?"Checkmate \xB7 1\u20130":te===11?"Black in check":te%2?"Busywork to move":"White to move";Y.moveNo!==Ht&&(Y.moveNo=Ht,Y.move.innerHTML=`Move ${Ht} <span>/ 7</span>`),Y.turn.textContent!==vt&&(Y.turn.textContent=vt);let Jt=Math.min(a,Math.floor(At)),Dt=un((At-Jt-.72)/.26),Vt=t.evals[Jt],P=t.evals[Math.min(a+1,Jt+1)],T=yr(Vt[1],P[1],Dt);Y.bar.style.transform=`scaleY(${(.5+.5*Math.tanh(T/3)).toFixed(4)})`;let q=(Dt>.5?P:Vt)[0];Y.val.textContent!==q&&(Y.val.textContent=q),Y.ev.classList.toggle("mate",(Dt>.5?P:Vt)[0].includes("M")||(Dt>.5?P:Vt)[0].includes("1\u20130")),Y.sans.forEach(S=>{let W=+S.dataset.k;S.classList.toggle("on",At>=W+.9),S.classList.toggle("cur",At>=W+.9&&At<W+1.9)}),k.cap!==H&&(H&&Y.caps[H]&&Y.caps[H].classList.remove("show"),H=k.cap,Y.caps[H]&&Y.caps[H].classList.add("show"));let ft=k.type==="think"||k.type==="move"?f[k.k]:k.type==="black"||k.type==="hold"?"bw":null;for(let S of[...g,p])S.chip&&S.chip.classList.toggle("busy",ft===S.key);if(!m()){let S=ot.filter(B=>Lt>=B.s).slice(-6),W=S.map((B,tt)=>{let F=tt===S.length-1&&!e?Math.ceil(Bs((Lt-B.s)/.07)*B.text.length):B.text.length;return`<div class="ln ${B.ok?"ok":B.note?"note":B.bw?"bw":B.mono?"cand":""}"><b style="color:${B.who.color==="#161616"?"#cfcac2":B.who.color}">${rt(B.who.name.replace(" agent",""))}</b><span>${rt(B.text.slice(0,F))}${F<B.text.length?'<i class="caret"></i>':""}</span></div>`}).join("");W!==L&&(L=W,Y.con.innerHTML=W||'<div class="ln cand"><span>waiting for the first move\u2026</span></div>')}let ut=Math.floor(At-.05),Mt=null,bt=null,J=0,st=k.type==="think"?k.k:-1;if(st>=0&&Yt>.74)Mt=o[st].from,bt=o[st].to,J=un((Yt-.74)/.16)*.9;else if(At>.06&&ut>=0){let S=At-Math.floor(At)<.06?Math.floor(At)-1:Math.floor(At);S>=0&&S<=a&&(Mt=o[S].from,bt=o[S].to,J=.75)}ve(x,Mt,J*.6),ve(b,bt,J),ve(I,"d1",At>9.55&&At<10.4?Math.sin(Math.PI*Bs((At-9.55)/.85)):0);let _t=st>=0?t.cands[st]||[]:[];U.forEach((S,W)=>{if(st>=0&&_t[W]){let B=_t[W],tt=B.san===o[st].san,F=un((Yt-(.42+W*.08))/.24),ct=(tt?1:1-.75*un((Yt-.8)/.12))*un((Yt-.4)/.06);Ut(S,Nt(B.from,B.to),F,ct,tt&&Yt>.8?"win":"")}else if(k.type==="move"&&W===0){let B=o[k.k];Ut(S,Nt(B.from,B.to),1,1-un((Yt-.2)/.5),"win")}else Ut(S,null,0,0)});let O=Ct("bK-e8",.02),at=At>10.86&&At<11.25?1-un((At-11.05)/.2):At>12.88?1:0;if(O&&at>.01){let S=Ct("bK-e8",.02),W=St(0,0,0),B=St(.5,0,0),tt=Math.max(16,Math.abs(B.x-W.x)*1.15);R.setAttribute("cx",S.x.toFixed(1)),R.setAttribute("cy",S.y.toFixed(1)),R.setAttribute("rx",tt.toFixed(1)),R.setAttribute("ry",(tt*.42).toFixed(1)),R.style.opacity=at*(.75+.25*Math.sin(qt*6))}else R.style.opacity=0;let nt=k.type==="finale"?un(Yt/.35):0,Et=(S,W,B,tt)=>{let F=Ct("bK-e8",1.1),ct=-Math.PI*.95+S/Math.max(1,W-1)*Math.PI*1.9,xt=e?0:Math.sin(qt*4+S)*4;return F&&{x:F.x+Math.cos(ct)*B*Qt-20*Qt,y:F.y+Math.sin(ct)*tt*Qt+xt}};g.forEach((S,W)=>{let B=S.plies.find($t=>$t+1>At),tt=[...S.plies].reverse().find($t=>$t<At),F=o[B!=null&&(tt==null||B-At<3)?B:tt??B].movers?.[0]?.id??o[B??tt].id,ct=Ft(F,_[S.key],Qt),xt=ct&&ct.ok?1:0,Pt=!1,ne=.16;if(ue(S,S.name),Lt<l[0].o+l[0].len&&S.chip){let $t=S.chip.getBoundingClientRect(),jt=$t.width?{x:$t.left+10,y:$t.top+$t.height/2}:{x:window.innerWidth*(.15+W*.14),y:et},Zt=un((Lt/l[0].len-W*.07)/.55);ct=ki(jt,ct||jt,Zt),xt=Lt<-.3?0:1,ne=1,S.chip.classList.toggle("out",Zt>.02)}else S.chip&&S.chip.classList.add("out");for(let $t of S.plies){let jt=o[$t],Zt=u[h(jt.id)],dt=Ct(jt.id,Zt*.62);if(k.type==="think"&&k.k===$t){let pe=dt&&{x:dt.x+6*Qt,y:dt.y-4*Qt+(e?0:Math.sin(qt*3)*3)};ct=ki(ct||pe,pe,un(Yt/.24)),xt=1}else At>=$t-.02&&At<=$t+1.3&&!(k.type==="think"&&k.k>$t)&&(At<$t+.06?ct=dt:At<=$t+.94?(ct=dt,Pt=!0,ne=1):ct=ki(dt,Ft(jt.id,_[S.key],Qt),un((At-$t-.94)/.36)),xt=1)}nt>0&&(ct=ki(ct||Et(W,6,150,70),Et(W,6,150,70),nt),xt=1,Pt=!1),ct&&!Pt&&!e&&k.type!=="think"&&(ct={x:ct.x+Math.sin(qt*.9+S.seed)*5,y:ct.y+Math.cos(qt*.7+S.seed)*4}),zt(S,ct,xt,{grab:Pt,k:ne}),S.el.classList.toggle("quiet",m()&&ft!==S.key&&!(nt>0&&S.key==="integrate")),S.subs.forEach(($t,jt)=>{let Zt=null,dt=0;if(st>=0&&f[st]===S.key&&_t[jt]){let pe=_t[jt],ce=pe.san===o[st].san,ze=S.pos||ct,Le=un((Yt-(.24+jt*.07))/.16),Ae=Nt(pe.from,pe.to),De=un((Yt-(.42+jt*.08))/.24),Ne=un((Yt-.86)/.14),Ze=Kt(Ae,De);Zt=Ne>0?ki(Ze,ze,Ne):De>0?Ze:ki(ze,Ae[0],Le),dt=Le*(1-Ne);let Ai=`${pe.san} <em>${pe.ev}</em>`;De>.9&&Ne<.5?ue($t,ce&&Yt>.8?`\u2713 ${Ai}`:Ai,ce&&Yt>.8?"win":"cand"):ue($t,"","none")}else nt>0&&(Zt=Et(jt*6+W,18,250,128),dt=nt*.9,!$t.pos&&S.pos&&($t.pos={...S.pos}),ue($t,"","none"));zt($t,Zt,dt,{k:.3,snap:!$t.pos}),dt<=.01&&($t.pos=null)})});{let W=p.plies.find(xt=>xt+1>At)??p.plies[p.plies.length-1],B=Ft(o[W].id,_.bw,Qt),tt=B&&B.ok?1:0,F=!1,ct=.16;for(let xt of p.plies)if(At>=xt-.55&&At<=xt+1.3){let Pt=o[xt],ne=Ct(Pt.id,u[h(Pt.id)]*.62);At<xt+.06?B=ki(Ft(Pt.id,_.bw,Qt),ne,un((At-(xt-.55))/.61)):At<=xt+.94?(B=ne,F=!0,ct=1):B=ki(ne,Ft(Pt.id,_.bw,Qt),un((At-xt-.94)/.36)),tt=1}if(Lt<0&&(tt=0),k.type==="finale"){let xt=Ct("bK-e8",1);xt&&(B=ki(B||xt,{x:xt.x+360*Qt,y:xt.y+220*Qt},un(Yt/.3))),tt=1-un(Yt/.3)}B&&!F&&!e&&(B={x:B.x+Math.sin(qt*.8+1)*5,y:B.y+Math.cos(qt*.6)*4}),zt(p,B,tt,{grab:F,k:ct}),p.el.classList.toggle("quiet",m()&&ft!=="bw")}let pt=-1,wt=0,mt="";if(st>=0)pt=st,wt=un((Yt-.14)/.12),mt=Yt>.8?"decided":"thinking";else for(let S=Math.max(0,Math.floor(At-1));S<=Math.min(a,Math.floor(At));S++)At>=S-.02&&At<=S+1&&(pt=S,wt=Math.pow(Math.sin(Math.PI*Bs((At-S+.02)/1)),.3),mt="decided");if(pt>=0&&wt>.01){let S=o[pt],W=pt%2?p:v[f[pt]],B=u[h(S.id)],tt=Ct(S.id,-.02),F=Ct(S.id,B+.06),ct=Math.max(12,tt.y-F.y),xt=ct*(h(S.id)==="n"?.78:h(S.id)==="p"?.8:.6);D.style.cssText=`--c:${W.color};--ci:${W.ink};opacity:${wt.toFixed(3)};transform:translate3d(${((tt.x+F.x)/2-xt/2).toFixed(1)}px, ${F.y.toFixed(1)}px, 0);width:${xt.toFixed(1)}px;height:${ct.toFixed(1)}px`;let Pt=mt==="thinking"?`${d[h(S.id)]} ${S.from} \xB7 ${(t.cands[pt]||[]).length} options`:`${d[h(S.id)]} ${S.from} \u2192 ${S.to}`;Z.textContent!==Pt&&(Z.textContent=Pt)}else D.style.opacity=0}requestAnimationFrame(he)}function WT(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}var XT=()=>new Promise(s=>{let t=()=>window.requestIdleCallback?requestIdleCallback(s,{timeout:1200}):setTimeout(s,150);document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})});function Rp({fallbackImage:s,colors:t={},zIndex:e=-1}={}){if(!s||document.querySelector(".blitz-chess-fallback"))return null;let n=document.createElement("div");return n.className="blitz-chess-fallback",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"fixed",inset:"0",zIndex:String(e),pointerEvents:"none",background:`${t.background||"#f4f2ee"} url("${s}") no-repeat right center / cover`}),document.body.prepend(n),n}async function Mx(s={}){if(typeof window>"u")return null;let t=navigator.connection?.saveData&&!s.ignoreSaveData;if(s.forceFallback||!WT()||t)return Rp(s),null;await XT();try{let{createBlitzChess:e}=await Promise.resolve().then(()=>(Sx(),yx)),n=e(s);return n.canvas.addEventListener("blitzchess:contextlost",()=>{n.canvas.style.opacity="0",Rp(s)}),n}catch(e){return console.warn("[blitz-chess] falling back to static image",e),Rp(s),null}}Ap();Mh();var hi=window.BLITZ_PAGE||{variant:"home",assets:"assets/"},ea=new URLSearchParams(location.search),to=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Lp=[{section:"hero",at:0,shot:{cam:[.7,1.35,.6],target:[2.85,.72,-3.45],fov:27,sx:.25,focus:.3,dof:.12},mobile:{cam:[-.4,2,2.9],target:[2.85,.8,-3.45],fov:32,sx:0,sy:.38}},{section:"hero",at:1,shot:{cam:[-.8,3.6,2.6],target:[2,.4,-2.8],fov:31,sx:.2,dof:.1}},{section:"footer",at:"end",shot:{cam:[-4.2,8.6,6.8],target:[.6,0,-1.2],fov:35,sx:0,dim:.6,dof:.06}}],qT=Eh.map((s,t,e)=>{let n={...s.shot};return s.section==="workflow"&&s.at<.5&&(n.cam=n.cam.map((i,r)=>n.target[r]+(i-n.target[r])*1.16)),s.ply===22.6&&(n.sx=.2),s.section==="contact"&&(n.sx=.28),s.ply===36.5&&(n.sx=.27),t===e.length-1&&(n.sy=.2),{...s,shot:n}});function bx({square:s,height:t,dir:e=[.3,.2,.93]}){let[n,i]=Oi(s),r=[n,t*.5,i],o=t*2.75+.95,a=Math.hypot(...e),l=r.map((u,d)=>u+e[d]/a*o),c=r.map((u,d)=>u+e[d]/a*o*1.9+(d===1?1.6:0));return[{section:"hero",at:0,shot:{cam:l,target:r,fov:27,sx:.25,focus:.9,dof:.1},mobile:{cam:l.map((u,d)=>u+e[d]/a*1.2),target:r,fov:32,sx:0,sy:.36}},{section:"hero",at:1,shot:{cam:c,target:[r[0],.3,r[2]],fov:31,sx:.2,focus:.2,dof:.1}},Lp[2]]}var YT=[{section:"hero",at:0,shot:{cam:[4.4,4.6,3.6],target:[2.4,.4,-2.9],fov:32,sx:0,dim:.55,dof:.06}},{section:"footer",at:"end",shot:{cam:[-4.2,9.2,7.2],target:[.6,0,-1.2],fov:35,sx:0,dim:.5,dof:.05}}],Pp=hi.variant==="home",na=hi.variant==="ai"&&hi.game;Mx({mode:Pp||na?"game":"still",camera:Pp?qT:na?Fp(hi.game,bx(hi.focus)[0],Lp[2]):hi.focus?bx(hi.focus):hi.variant==="legal"?YT:Lp,stillPly:hi.focus&&!na?0:null,focusPiece:na?["wN-g1","wN-b1"]:hi.focus?hi.focus.id:null,...na?{moves:hi.game.moves,insights:[]}:{},sections:Pp?void 0:{hero:"[data-chess-hero]",footer:"footer"},fallbackImage:hi.assets+"fallback.webp",debug:ea.has("debug"),adaptiveResolution:!ea.has("noadapt"),...ea.has("scrub")?{scrub:ea.get("scrub")==="0"?!0:+ea.get("scrub")}:{},forceFallback:ea.has("nowebgl"),ignoreSaveData:!0}).then(s=>{window.__blitzChess=s,document.documentElement.dataset.chess=s?"live":"fallback",s&&na&&Op(s,hi.game,{reduced:to})});var wx=document.querySelector("[data-rotator]");if(wx&&!to){let s=wx.querySelectorAll(".w"),t=0;setInterval(()=>{s[t].classList.remove("on"),t=(t+1)%s.length,s[t].classList.add("on")},2600)}var Ip=document.querySelector("[data-cal-inline]");if(Ip){let s=Ip.querySelector(".cal-inline"),t=()=>Ip.classList.add("cal-ready");new MutationObserver(()=>{let e=s.querySelector("iframe");e&&e.addEventListener("load",t,{once:!0})}).observe(s,{childList:!0,subtree:!0});try{(function(n,i,r){let o=(l,c)=>l.q.push(c),a=n.document;n.Cal=n.Cal||function(){let l=n.Cal,c=arguments;if(l.loaded||(l.ns={},l.q=l.q||[],a.head.appendChild(a.createElement("script")).src=i,l.loaded=!0),c[0]===r){let u=function(){o(u,arguments)},d=c[1];u.q=u.q||[],typeof d=="string"?(l.ns[d]=l.ns[d]||u,o(l.ns[d],c),o(l,["initNamespace",d])):o(l,c);return}o(l,c)}})(window,"https://app.cal.com/embed/embed.js","init");let e=window.Cal;e("init","30min",{origin:"https://app.cal.com"}),e.config=e.config||{},e.config.forwardQueryParams=!0,e.ns["30min"]("inline",{elementOrSelector:"#my-cal-inline-30min",config:{layout:"month_view",useSlotsViewOnSmallScreen:"true",theme:"light"},calLink:"blitz-creative/30min"}),e.ns["30min"]("ui",{hideEventTypeDetails:!1,layout:"month_view",theme:"light",styles:{branding:{brandColor:"#161616"}},cssVarsPerTheme:{light:{"cal-brand":"#161616","cal-brand-emphasis":"#E65D24","cal-brand-text":"#ffffff","cal-bg":"#faf9f6","cal-bg-emphasis":"#efece6","cal-bg-subtle":"#f4f2ee","cal-bg-muted":"#f4f2ee","cal-border":"rgba(22,22,22,0.12)","cal-border-subtle":"rgba(22,22,22,0.08)","cal-text":"#161616","cal-text-emphasis":"#161616","cal-text-subtle":"#66625c","cal-text-muted":"#8a857d"}}})}catch{}}var Ah=document.querySelector("[data-nav]"),jr=document.querySelector("[data-drop]"),ui=document.querySelector("[data-page]");if(Ah){let l=function(c,{focus:u=!0}={}){if(!(!jr||c===i)){if(i=c,clearTimeout(o),c){r=document.activeElement;let d=window.scrollY;ui&&(ui.style.transition="none",ui.style.transformOrigin=`50% ${d}px`,ui.style.clipPath=`inset(${d}px 0 0 0 round 0px)`,ui.offsetWidth,ui.style.transition="",ui.style.clipPath=`inset(${d}px 0 0 0 round 24px)`),jr.inert=!1,jr.scrollTop=0;let h=jr.querySelector(".drop-cards");h&&(h.scrollLeft=0),s.classList.add("drop-open"),u&&setTimeout(()=>{let f=jr.querySelector(".dcard");f&&f.focus({preventScroll:!0})},to?0:380)}else s.classList.remove("drop-open"),ui&&(ui.style.clipPath=`inset(${window.scrollY}px 0 0 0 round 0px)`),jr.inert=!0,o=setTimeout(()=>{ui&&!i&&(ui.style.clipPath="",ui.style.transformOrigin="")},a),u&&r&&document.contains(r)&&r.focus({preventScroll:!0});e.forEach(d=>d.setAttribute("aria-expanded",String(c)))}},s=document.documentElement,t=()=>Ah.classList.toggle("scrolled",window.scrollY>24);t(),window.addEventListener("scroll",t,{passive:!0});let e=[...document.querySelectorAll("[data-drop-btn]")],n=document.querySelector("[data-drop-scrim]"),i=!1,r=null,o=0,a=to?20:820;e.forEach(c=>c.addEventListener("click",()=>l(!i))),n&&(n.addEventListener("click",()=>l(!1)),n.addEventListener("touchmove",c=>c.preventDefault(),{passive:!1}),Ah.addEventListener("touchmove",c=>{i&&c.preventDefault()},{passive:!1})),document.addEventListener("keydown",c=>{if(i){if(c.key==="Escape"){c.preventDefault(),l(!1);return}if(c.key==="Tab"){let u=[...Ah.querySelectorAll("a,button"),...jr.querySelectorAll("a,button")].filter(h=>h.offsetParent!==null),d=u.indexOf(document.activeElement);c.shiftKey&&d<=0?(c.preventDefault(),u[u.length-1].focus()):!c.shiftKey&&d===u.length-1&&(c.preventDefault(),u[0].focus())}}}),document.querySelectorAll("[data-drop] a, [data-drop-close]").forEach(c=>c.addEventListener("click",u=>{if(!i)return;let d=new URL(c.href,location.href);d.pathname.replace(/index\.html$/,"")===location.pathname.replace(/index\.html$/,"")&&d.hash&&(u.preventDefault(),l(!1,{focus:!1}),setTimeout(()=>{let f=document.querySelector(d.hash);f&&f.scrollIntoView({behavior:to?"auto":"smooth",block:"start"}),history.pushState(null,"",d.hash)},to?0:a-120))})),window.addEventListener("pageshow",c=>{c.persisted&&i&&l(!1,{focus:!1})}),window.addEventListener("resize",()=>{i&&ui&&(ui.style.transformOrigin=`50% ${window.scrollY}px`)})}(function(){let t=navigator.modelContext;if(!t||typeof t.registerTool!="function"&&typeof t.provideContext!="function")return;let e=null,n=()=>e||=fetch("/agent/site.json").then(a=>a.json()),i=a=>({content:[{type:"text",text:JSON.stringify(a,null,2)}],structuredContent:a}),r=a=>({content:[{type:"text",text:a}],isError:!0}),o=[{name:"list_services",description:"List every service Blitz Creative offers, with summary, starting price, timeline and page URL.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({services:a.services.map(({slug:l,name:c,summary:u,price:d,timeline:h,url:f})=>({slug:l,name:c,summary:u,price:d,timeline:h,url:f}))})}},{name:"get_service",description:"Full details for one service (what's included, process, pricing, FAQs). Use a slug from list_services.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Service slug, e.g. ai-solutions"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.services.find(u=>u.slug===a);return c?i(c):r("Unknown slug. Valid: "+l.services.map(u=>u.slug).join(", "))}},{name:"list_case_studies",description:"List Blitz Creative's case studies. Optional service keyword filter (e.g. 'logo', 'web').",inputSchema:{type:"object",properties:{service:{type:"string",description:"Optional service keyword"}}},annotations:{readOnlyHint:!0},async execute({service:a=""}={}){let l=await n(),c=a.toLowerCase();return i({caseStudies:l.caseStudies.filter(u=>!c||u.services.join(" ").toLowerCase().includes(c)).map(({slug:u,title:d,client:h,year:f,services:m,summary:g,url:p})=>({slug:u,title:d,client:h,year:f,services:m,summary:g,url:p}))})}},{name:"get_case_study",description:"Brief, approach, services and live link for one case study. Use a slug from list_case_studies.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Case study slug"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.caseStudies.find(u=>u.slug===a);return c?i(c):r("Unknown slug. Valid: "+l.caseStudies.map(u=>u.slug).join(", "))}},{name:"get_contact",description:"Email, free 30-minute call booking link (MS Teams), response time and locations for Blitz Creative.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({email:a.email,bookCall:a.booking,responseTime:a.responseTime,locations:a.locations,website:a.url})}},{name:"open_booking_calendar",description:"Scroll this page to the booking calendar so the visitor can pick a time for a free 30-minute call. Doesn't book anything by itself.",inputSchema:{type:"object",properties:{}},async execute(){let a=document.getElementById("book");return a?(a.scrollIntoView({behavior:to?"auto":"smooth",block:"start"}),i({shown:!0,bookCall:"https://cal.com/blitz-creative/30min"})):i({shown:!1,bookCall:"https://cal.com/blitz-creative/30min"})}}];try{typeof t.registerTool=="function"?o.forEach(a=>t.registerTool(a)):t.provideContext({tools:o})}catch{}})();})();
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
