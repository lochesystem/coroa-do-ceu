(()=>{var V_=Object.defineProperty;var iv=(n,e)=>{for(var t in e)V_(n,t,{get:e[t],enumerable:!0})};var Xv=0,Gp=1,qv=2;var Hp=1,zu=2,Sr=3,nr=0,Sn=1,Rt=2,cs=0,ua=1,di=2,Wp=3,Xp=4,Yv=5,Fs=100,Zv=101,Kv=102,$v=103,jv=104,Jv=200,Qv=201,ex=202,tx=203,yu=204,_u=205,nx=206,ix=207,rx=208,sx=209,ax=210,ox=211,lx=212,cx=213,hx=214,ku=0,Vu=1,Gu=2,fa=3,Hu=4,Wu=5,Xu=6,qu=7,Yu=0,ux=1,fx=2,hs=0,dx=1,px=2,mx=3,gx=4,vx=5,xx=6,yx=7,Ip="attached",_x="detached",qp=300,Ia=301,Pa=302,ko=303,Zu=304,Sc=306,ui=1e3,vr=1001,Po=1002,Rn=1003,Ku=1004;var La=1005;var Zt=1006,Vo=1007;var ai=1008,Yp=1008,zi=1009,Zp=1010,Kp=1011,Go=1012,$u=1013,ks=1014,ki=1015,Tr=1016,ju=1017,Ju=1018,Da=1020,$p=35902,jp=1021,Jp=1022,pi=1023,Qp=1024,em=1025,ha=1026,da=1027,Qu=1028,ef=1029,tm=1030,tf=1031;var nf=1033,Tc=33776,Ac=33777,Ec=33778,Cc=33779,rf=35840,sf=35841,af=35842,of=35843,lf=36196,cf=37492,hf=37496,uf=37808,ff=37809,df=37810,pf=37811,mf=37812,gf=37813,vf=37814,xf=37815,yf=37816,_f=37817,Mf=37818,bf=37819,wf=37820,Sf=37821,Rc=36492,Tf=36494,Af=36495,nm=36283,Ef=36284,Cf=36285,Rf=36286;var pa=2300,ma=2301,xu=2302,Pp=2400,Lp=2401,Dp=2402,Mx=2500;var im=0,Ic=1,Ho=2,bx=3200,wx=3201;var If=0,Sx=1,us="",an="srgb",Xn="srgb-linear",jl="linear",kt="srgb";var ca=7680;var Up=519,Tx=512,Ax=513,Ex=514,rm=515,Cx=516,Rx=517,Ix=518,Px=519,Mu=35044,mi=35048;var sm="300 es",xr=2e3,Jl=2001;var es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rv=1234567,Ro=Math.PI/180,ga=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function am(n,e){return(n%e+e)%e}function G_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function H_(n,e,t){return n!==e?(t-n)/(e-n):0}function $l(n,e,t){return(1-t)*n+t*e}function W_(n,e,t,i){return $l(n,e,1-Math.exp(-t*i))}function X_(n,e=1){return e-Math.abs(am(n,e*2)-e)}function q_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Y_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Z_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function K_(n,e){return n+Math.random()*(e-n)}function $_(n){return n*(.5-Math.random())}function j_(n){n!==void 0&&(rv=n);let e=rv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J_(n){return n*Ro}function Q_(n){return n*ga}function eM(n){return(n&n-1)===0&&n!==0}function tM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iM(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function er(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qn={DEG2RAD:Ro,RAD2DEG:ga,generateUUID:tr,clamp:lt,euclideanModulo:am,mapLinear:G_,inverseLerp:H_,lerp:$l,damp:W_,pingpong:X_,smoothstep:q_,smootherstep:Y_,randInt:Z_,randFloat:K_,randFloatSpread:$_,seededRandom:j_,degToRad:J_,radToDeg:Q_,isPowerOfTwo:eM,ceilPowerOfTwo:tM,floorPowerOfTwo:nM,setQuaternionFromProperEuler:iM,normalize:zt,denormalize:er},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],b=r[1],x=r[4],y=r[7],S=r[2],w=r[5],A=r[8];return s[0]=a*v+o*b+l*S,s[3]=a*m+o*x+l*w,s[6]=a*p+o*y+l*A,s[1]=c*v+h*b+u*S,s[4]=c*m+h*x+u*w,s[7]=c*p+h*y+u*A,s[2]=f*v+d*b+g*S,s[5]=f*m+d*x+g*w,s[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ep.makeScale(e,t)),this}rotate(e){return this.premultiply(ep.makeRotation(-e)),this}translate(e,t){return this.premultiply(ep.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ep=new it;function om(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lx(){let n=Lo("canvas");return n.style.display="block",n}var sv={};function Vs(n){n in sv||(sv[n]=!0,console.warn(n))}function Dx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ux(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var av=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ov=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rM(){let n={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===kt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(r.r=Io(r.r),r.g=Io(r.g),r.b=Io(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===us?jl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xn]:{primaries:e,whitePoint:i,transfer:jl,toXYZ:av,fromXYZ:ov,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:av,fromXYZ:ov,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var gt=rM();function Qr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uo,bu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{uo===void 0&&(uo=Lo("canvas")),uo.width=e.width,uo.height=e.height;let i=uo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=uo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qr(t[i]/255)*255):t[i]=Qr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sM=0,Do=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(tp(r[a].image)):s.push(tp(r[a]))}else s=tp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function tp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var aM=0,bn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vr,r=vr,s=Zt,a=ai,o=pi,l=zi,c=n.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=tr(),this.name="",this.source=new Do(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=qp;bn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,S=(p+1)/2,w=(h+f)/4,A=(u+v)/4,C=(g+m)/4;return x>y&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=A/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=C/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=A/s,r=C/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wu=class extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new bn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Do(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ql=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Su=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,p*b);m=Math.sin(m*w)/S,o=Math.sin(o*w)/S}let y=o*b;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return np.copy(this).projectOnVector(e),this.sub(np)}reflect(e){return this.sub(np.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},np=new L,lv=new Wt,fi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ji):ji.fromBufferAttribute(s,a),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vh.copy(i.boundingBox)),Vh.applyMatrix4(e.matrixWorld),this.union(Vh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zl),Gh.subVectors(this.max,zl),fo.subVectors(e.a,zl),po.subVectors(e.b,zl),mo.subVectors(e.c,zl),Is.subVectors(po,fo),Ps.subVectors(mo,po),sa.subVectors(fo,mo);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-sa.z,sa.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,sa.z,0,-sa.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-sa.y,sa.x,0];return!ip(t,fo,po,mo,Gh)||(t=[1,0,0,0,1,0,0,0,1],!ip(t,fo,po,mo,Gh))?!1:(Hh.crossVectors(Is,Ps),t=[Hh.x,Hh.y,Hh.z],ip(t,fo,po,mo,Gh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xr=[new L,new L,new L,new L,new L,new L,new L,new L],ji=new L,Vh=new fi,fo=new L,po=new L,mo=new L,Is=new L,Ps=new L,sa=new L,zl=new L,Gh=new L,Hh=new L,aa=new L;function ip(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){aa.fromArray(n,s);let o=r.x*Math.abs(aa.x)+r.y*Math.abs(aa.y)+r.z*Math.abs(aa.z),l=e.dot(aa),c=t.dot(aa),h=i.dot(aa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var oM=new fi,kl=new L,rp=new L,ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):oM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kl.subVectors(e,this.center);let t=kl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(kl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kl.copy(e.center).add(rp)),this.expandByPoint(kl.copy(e.center).sub(rp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qr=new L,sp=new L,Wh=new L,Ls=new L,ap=new L,Xh=new L,op=new L,Os=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sp.copy(e).add(t).multiplyScalar(.5),Wh.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(sp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Wh),o=Ls.dot(this.direction),l=-Ls.dot(Wh),c=Ls.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sp).addScaledVector(Wh,f),d}intersectSphere(e,t){qr.subVectors(e.center,this.origin);let i=qr.dot(this.direction),r=qr.dot(qr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,i,r,s){ap.subVectors(t,e),Xh.subVectors(i,e),op.crossVectors(ap,Xh);let a=this.direction.dot(op),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ls.subVectors(this.origin,e);let l=o*this.direction.dot(Xh.crossVectors(Ls,Xh));if(l<0)return null;let c=o*this.direction.dot(ap.cross(Ls));if(c<0||l+c>a)return null;let h=-o*Ls.dot(op);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/go.setFromMatrixColumn(e,0).length(),s=1/go.setFromMatrixColumn(e,1).length(),a=1/go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lM,e,cM)}lookAt(e,t,i){let r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Ds.crossVectors(i,Ti),Ds.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Ds.crossVectors(i,Ti)),Ds.normalize(),qh.crossVectors(Ti,Ds),r[0]=Ds.x,r[4]=qh.x,r[8]=Ti.x,r[1]=Ds.y,r[5]=qh.y,r[9]=Ti.y,r[2]=Ds.z,r[6]=qh.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],x=i[7],y=i[11],S=i[15],w=r[0],A=r[4],C=r[8],_=r[12],M=r[1],R=r[5],z=r[9],D=r[13],N=r[2],G=r[6],V=r[10],H=r[14],W=r[3],Z=r[7],ne=r[11],$=r[15];return s[0]=a*w+o*M+l*N+c*W,s[4]=a*A+o*R+l*G+c*Z,s[8]=a*C+o*z+l*V+c*ne,s[12]=a*_+o*D+l*H+c*$,s[1]=h*w+u*M+f*N+d*W,s[5]=h*A+u*R+f*G+d*Z,s[9]=h*C+u*z+f*V+d*ne,s[13]=h*_+u*D+f*H+d*$,s[2]=g*w+v*M+m*N+p*W,s[6]=g*A+v*R+m*G+p*Z,s[10]=g*C+v*z+m*V+p*ne,s[14]=g*_+v*D+m*H+p*$,s[3]=b*w+x*M+y*N+S*W,s[7]=b*A+x*R+y*G+S*Z,s[11]=b*C+x*z+y*V+S*ne,s[15]=b*_+x*D+y*H+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*f+i*c*f+r*o*d-i*l*d)+v*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*h-s*l*h)+m*(+t*c*u-t*o*d-s*a*u+i*a*d+s*o*h-i*c*h)+p*(-r*o*h-t*l*u+t*o*f+r*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,S=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,w=t*b+i*x+r*y+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=b*A,e[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*A,e[2]=(o*m*s-v*l*s+v*r*c-i*m*c-o*r*p+i*l*p)*A,e[3]=(u*l*s-o*f*s-u*r*c+i*f*c+o*r*d-i*l*d)*A,e[4]=x*A,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*A,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*A,e[7]=(a*f*s-h*l*s+h*r*c-t*f*c-a*r*d+t*l*d)*A,e[8]=y*A,e[9]=(g*u*s-h*v*s-g*i*d+t*v*d+h*i*p-t*u*p)*A,e[10]=(a*v*s-g*o*s+g*i*c-t*v*c-a*i*p+t*o*p)*A,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*d-t*o*d)*A,e[12]=S*A,e[13]=(h*v*r-g*u*r+g*i*f-t*v*f-h*i*m+t*u*m)*A,e[14]=(g*o*r-a*v*r-g*i*l+t*v*l+a*i*m-t*o*m)*A,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*f+t*o*f)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,v=a*h,m=a*u,p=o*u,b=l*c,x=l*h,y=l*u,S=i.x,w=i.y,A=i.z;return r[0]=(1-(v+p))*S,r[1]=(d+y)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(f+p))*w,r[6]=(m+b)*w,r[7]=0,r[8]=(g+x)*A,r[9]=(m-b)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=go.set(r[0],r[1],r[2]).length(),a=go.set(r[4],r[5],r[6]).length(),o=go.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let c=1/s,h=1/a,u=1/o;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=xr){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(o===xr)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Jl)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=xr){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),f=(t+e)*c,d=(i+r)*h,g,v;if(o===xr)g=(a+s)*u,v=-2*u;else if(o===Jl)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},go=new L,Ji=new Be,lM=new L(0,0,0),cM=new L(1,1,1),Ds=new L,qh=new L,Ti=new L,cv=new Be,hv=new Wt,wn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hv.setFromEuler(this),this.setFromQuaternion(hv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hM=0,uv=new L,vo=new Wt,Yr=new Be,Yh=new L,Vl=new L,uM=new L,fM=new Wt,fv=new L(1,0,0),dv=new L(0,1,0),pv=new L(0,0,1),mv={type:"added"},dM={type:"removed"},xo={type:"childadded",child:null},lp={type:"childremoved",child:null},Pt=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new wn,i=new Wt,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new it}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vo.setFromAxisAngle(e,t),this.quaternion.multiply(vo),this}rotateOnWorldAxis(e,t){return vo.setFromAxisAngle(e,t),this.quaternion.premultiply(vo),this}rotateX(e){return this.rotateOnAxis(fv,e)}rotateY(e){return this.rotateOnAxis(dv,e)}rotateZ(e){return this.rotateOnAxis(pv,e)}translateOnAxis(e,t){return uv.copy(e).applyQuaternion(this.quaternion),this.position.add(uv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fv,e)}translateY(e){return this.translateOnAxis(dv,e)}translateZ(e){return this.translateOnAxis(pv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yh.copy(e):Yh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(Vl,Yh,this.up):Yr.lookAt(Yh,Vl,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),vo.setFromRotationMatrix(Yr),this.quaternion.premultiply(vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mv),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dM),lp.child=e,this.dispatchEvent(lp),lp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mv),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vl,e,uM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vl,fM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new L(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new L,Zr=new L,cp=new L,Kr=new L,yo=new L,_o=new L,gv=new L,hp=new L,up=new L,fp=new L,dp=new vt,pp=new vt,mp=new vt,gr=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qi.subVectors(e,t),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qi.subVectors(r,t),Zr.subVectors(i,t),cp.subVectors(e,t);let a=Qi.dot(Qi),o=Qi.dot(Zr),l=Qi.dot(cp),c=Zr.dot(Zr),h=Zr.dot(cp),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kr.x),l.addScaledVector(a,Kr.y),l.addScaledVector(o,Kr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return dp.setScalar(0),pp.setScalar(0),mp.setScalar(0),dp.fromBufferAttribute(e,t),pp.fromBufferAttribute(e,i),mp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dp,s.x),a.addScaledVector(pp,s.y),a.addScaledVector(mp,s.z),a}static isFrontFacing(e,t,i,r){return Qi.subVectors(i,t),Zr.subVectors(e,t),Qi.cross(Zr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),Qi.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;yo.subVectors(r,i),_o.subVectors(s,i),hp.subVectors(e,i);let l=yo.dot(hp),c=_o.dot(hp);if(l<=0&&c<=0)return t.copy(i);up.subVectors(e,r);let h=yo.dot(up),u=_o.dot(up);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(yo,a);fp.subVectors(e,s);let d=yo.dot(fp),g=_o.dot(fp);if(g>=0&&d<=g)return t.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(_o,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gv.subVectors(s,r),o=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(gv,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(yo,a).addScaledVector(_o,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Zh={h:0,s:0,l:0};function gp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=am(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=gp(a,s,e+1/3),this.g=gp(a,s,e),this.b=gp(a,s,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=an){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=Fx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return gt.fromWorkingColorSpace(ii.copy(this),e),Math.round(lt(ii.r*255,0,255))*65536+Math.round(lt(ii.g*255,0,255))*256+Math.round(lt(ii.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(ii.copy(this),t);let i=ii.r,r=ii.g,s=ii.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=an){gt.fromWorkingColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,r=ii.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Zh);let i=$l(Us.h,Zh.h,t),r=$l(Us.s,Zh.s,t),s=$l(Us.l,Zh.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ae;Ae.NAMES=Fx;var pM=0,si=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ua,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=_u,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ua&&(i.blending=this.blending),this.side!==nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yu&&(i.blendSrc=this.blendSrc),this.blendDst!==_u&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Up&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jr=mM();function mM(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function gM(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=lt(n,-65504,65504),jr.floatView[0]=n;let e=jr.uint32View[0],t=e>>23&511;return jr.baseTable[t]+((e&8388607)>>jr.shiftTable[t])}function vM(n){let e=n>>10;return jr.uint32View[0]=jr.mantissaTable[jr.offsetTable[e]+(n&1023)]+jr.exponentTable[e],jr.floatView[0]}var ec=class{static toHalfFloat(e){return gM(e)}static fromHalfFloat(e){return vM(e)}},Mn=new L,Kh=new Le,xM=0,xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mu,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kh.fromBufferAttribute(this,t),Kh.applyMatrix3(e),this.setXY(t,Kh.x,Kh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mu&&(e.usage=this.usage),e}};var tc=class extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nc=class extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},yM=0,Bi=new Be,vp=new Pt,Mo=new L,Ai=new fi,Gl=new fi,zn=new L,Lt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?nc:tc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return vp.lookAt(e),vp.updateMatrix(),this.applyMatrix4(vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Gl.setFromBufferAttribute(o),this.morphTargetsRelative?(zn.addVectors(Ai.min,Gl.min),Ai.expandByPoint(zn),zn.addVectors(Ai.max,Gl.max),Ai.expandByPoint(zn)):(Ai.expandByPoint(Gl.min),Ai.expandByPoint(Gl.max))}Ai.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)zn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(Mo.fromBufferAttribute(e,c),zn.add(Mo)),r=Math.max(r,i.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let c=new L,h=new L,u=new L,f=new Le,d=new Le,g=new Le,v=new L,m=new L;function p(C,_,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[_].add(v),o[M].add(v),l[C].add(m),l[_].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,_=b.length;C<_;++C){let M=b[C],R=M.start,z=M.count;for(let D=R,N=R+z;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new L,y=new L,S=new L,w=new L;function A(C){S.fromBufferAttribute(r,C),w.copy(S);let _=o[C];x.copy(_),x.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(w,_);let R=y.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,_=b.length;C<_;++C){let M=b[C],R=M.start,z=M.count;for(let D=R,N=R+z;D<N;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vv=new Be,oa=new Os,$h=new ri,xv=new L,jh=new L,Jh=new L,Qh=new L,xp=new L,eu=new L,yv=new L,tu=new L,st=class extends Pt{constructor(e=new Lt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){eu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(xp.fromBufferAttribute(u,e),a?eu.addScaledVector(xp,h):eu.addScaledVector(xp.sub(t),h))}t.add(eu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$h.copy(i.boundingSphere),$h.applyMatrix4(s),oa.copy(e.ray).recast(e.near),!($h.containsPoint(oa.origin)===!1&&(oa.intersectSphere($h,xv)===null||oa.origin.distanceToSquared(xv)>(e.far-e.near)**2))&&(vv.copy(s).invert(),oa.copy(e.ray).applyMatrix4(vv),!(i.boundingBox!==null&&oa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oa)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=x;y<S;y+=3){let w=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);r=nu(this,p,e,i,c,h,u,w,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);r=nu(this,a,e,i,c,h,u,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=x;y<S;y+=3){let w=y,A=y+1,C=y+2;r=nu(this,p,e,i,c,h,u,w,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,x=m+1,y=m+2;r=nu(this,a,e,i,c,h,u,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function _M(n,e,t,i,r,s,a,o){let l;if(e.side===Sn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===nr,o),l===null)return null;tu.copy(o),tu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tu);return c<t.near||c>t.far?null:{distance:c,point:tu.clone(),object:n}}function nu(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,jh),n.getVertexPosition(l,Jh),n.getVertexPosition(c,Qh);let h=_M(n,e,t,i,jh,Jh,Qh,yv);if(h){let u=new L;gr.getBarycoord(yv,jh,Jh,Qh,u),r&&(h.uv=gr.getInterpolatedAttribute(r,o,l,c,u,new Le)),s&&(h.uv1=gr.getInterpolatedAttribute(s,o,l,c,u,new Le)),a&&(h.normal=gr.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};gr.getNormal(jh,Jh,Qh,f.normal),h.face=f,h.barycoord=u}return h}var yr=class n extends Lt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function g(v,m,p,b,x,y,S,w,A,C,_){let M=y/A,R=S/C,z=y/2,D=S/2,N=w/2,G=A+1,V=C+1,H=0,W=0,Z=new L;for(let ne=0;ne<V;ne++){let $=ne*R-D;for(let ce=0;ce<G;ce++){let ue=ce*M-z;Z[v]=ue*b,Z[m]=$*x,Z[p]=N,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ce/A),u.push(1-ne/C),H+=1}}for(let ne=0;ne<C;ne++)for(let $=0;$<A;$++){let ce=f+$+G*ne,ue=f+$+G*(ne+1),X=f+($+1)+G*(ne+1),te=f+($+1)+G*ne;l.push(ce,ue,te),l.push(ue,X,te),W+=6}o.addGroup(d,W,_),d+=W,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ua(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=Ua(n[t]);for(let r in i)e[r]=i[r]}return e}function MM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Ox={clone:Ua,merge:oi},bM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bM,this.fragmentShader=wM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=MM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ic=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=xr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new L,_v=new Le,Mv=new Le,vn=class extends ic{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,_v,Mv),t.subVectors(Mv,_v)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bo=-90,wo=1,Tu=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(bo,wo,e,t);r.layers=this.layers,this.add(r);let s=new vn(bo,wo,e,t);s.layers=this.layers,this.add(s);let a=new vn(bo,wo,e,t);a.layers=this.layers,this.add(a);let o=new vn(bo,wo,e,t);o.layers=this.layers,this.add(o);let l=new vn(bo,wo,e,t);l.layers=this.layers,this.add(l);let c=new vn(bo,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===xr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rc=class extends bn{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ia,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Au=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:cs});s.uniforms.tEquirect.value=t;let a=new st(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Zt),new Tu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},hn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},SM={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new L,Bs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=er(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=er(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=er(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=er(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zs=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},So,Hl=new L,To=new L,Ao=new L,Eo=new Le,Wl=new Le,Bx=new Be,iu=new L,Xl=new L,ru=new L,bv=new Le,yp=new Le,wv=new Le,xa=class extends Pt{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(t,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new Bs(i,3,0,!1)),So.setAttribute("uv",new Bs(i,2,3,!1))}this.geometry=So,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),To.setFromMatrixScale(this.matrixWorld),Bx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&To.multiplyScalar(-Ao.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;su(iu.set(-.5,-.5,0),Ao,a,To,r,s),su(Xl.set(.5,-.5,0),Ao,a,To,r,s),su(ru.set(.5,.5,0),Ao,a,To,r,s),bv.set(0,0),yp.set(1,0),wv.set(1,1);let o=e.ray.intersectTriangle(iu,Xl,ru,!1,Hl);if(o===null&&(su(Xl.set(-.5,.5,0),Ao,a,To,r,s),yp.set(0,1),o=e.ray.intersectTriangle(iu,ru,Xl,!1,Hl),o===null))return;let l=e.ray.origin.distanceTo(Hl);l<e.near||l>e.far||t.push({distance:l,point:Hl.clone(),uv:gr.getInterpolation(Hl,iu,Xl,ru,bv,yp,wv,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function su(n,e,t,i,r,s){Eo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Wl.x=s*Eo.x-r*Eo.y,Wl.y=r*Eo.x+s*Eo.y):Wl.copy(Eo),n.copy(e),n.x+=Wl.x,n.y+=Wl.y,n.applyMatrix4(Bx)}var Sv=new L,Tv=new vt,Av=new vt,TM=new L,Ev=new Be,au=new L,_p=new ri,Cv=new Be,Mp=new Os,ac=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ip,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,au),this.boundingBox.expandByPoint(au)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,au),this.boundingSphere.expandByPoint(au)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_p.copy(this.boundingSphere),_p.applyMatrix4(r),e.ray.intersectsSphere(_p)!==!1&&(Cv.copy(r).invert(),Mp.copy(e.ray).applyMatrix4(Cv),!(this.boundingBox!==null&&Mp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ip?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_x?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Tv.fromBufferAttribute(r.attributes.skinIndex,e),Av.fromBufferAttribute(r.attributes.skinWeight,e),Sv.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Av.getComponent(s);if(a!==0){let o=Tv.getComponent(s);Ev.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(TM.copy(Sv).applyMatrix4(Ev),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fo=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xi=class extends bn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Rn,h=Rn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rv=new Be,AM=new Be,oc=class n{constructor(e=[],t=[]){this.uuid=tr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:AM;Rv.multiplyMatrices(o,t[s]),Rv.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new xi(t,e,e,pi,ki);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Fo),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},yi=class extends xt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Co=new Be,Iv=new Be,ou=[],Pv=new fi,EM=new Be,ql=new st,Yl=new ri,kn=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,EM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Pv.copy(e.boundingBox).applyMatrix4(Co),this.boundingBox.union(Pv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Yl.copy(e.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Yl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ql.geometry=this.geometry,ql.material=this.material,ql.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(i),e.ray.intersectsSphere(Yl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Co),Iv.multiplyMatrices(i,Co),ql.matrixWorld=Iv,ql.raycast(e,ou);for(let a=0,o=ou.length;a<o;a++){let l=ou[a];l.instanceId=s,l.object=this,t.push(l)}ou.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,Qu,ki));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bp=new L,CM=new L,RM=new it,mr=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=bp.subVectors(i,t).cross(CM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(bp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||RM.getNormalMatrix(e),r=this.coplanarPoint(bp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},la=new ri,lu=new L,Oo=class{constructor(e=new mr,t=new mr,i=new mr,r=new mr,s=new mr,a=new mr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xr){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],b=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,m-d,y-p).normalize(),i[1].setComponents(l+s,f+c,m+d,y+p).normalize(),i[2].setComponents(l+a,f+h,m+g,y+b).normalize(),i[3].setComponents(l-a,f-h,m-g,y-b).normalize(),i[4].setComponents(l-o,f-u,m-v,y-x).normalize(),t===xr)i[5].setComponents(l+o,f+u,m+v,y+x).normalize();else if(t===Jl)i[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),la.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),la.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(la)}intersectsSprite(e){return la.center.set(0,0,0),la.radius=.7071067811865476,la.applyMatrix4(e.matrixWorld),this.intersectsSphere(la)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(lu.x=r.normal.x>0?e.max.x:e.min.x,lu.y=r.normal.y>0?e.max.y:e.min.y,lu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ns=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eu=new L,Cu=new L,Lv=new Be,Zl=new Os,cu=new ri,wp=new L,Dv=new L,is=class extends Pt{constructor(e=new Lt,t=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Eu.fromBufferAttribute(t,r-1),Cu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eu.distanceTo(Cu);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cu.copy(i.boundingSphere),cu.applyMatrix4(r),cu.radius+=s,e.ray.intersectsSphere(cu)===!1)return;Lv.copy(r).invert(),Zl.copy(e.ray).applyMatrix4(Lv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),b=h.getX(v+1),x=hu(this,e,Zl,l,p,b,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=hu(this,e,Zl,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=hu(this,e,Zl,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=hu(this,e,Zl,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function hu(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(Eu.fromBufferAttribute(o,r),Cu.fromBufferAttribute(o,s),t.distanceSqToSegment(Eu,Cu,wp,Dv)>i)return;wp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wp);if(!(c<e.near||c>e.far))return{distance:c,point:Dv.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Uv=new L,Nv=new L,ya=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Uv.fromBufferAttribute(t,r),Nv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Uv.distanceTo(Nv);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lc=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bo=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fv=new Be,Np=new Os,uu=new ri,fu=new L,cc=class extends Pt{constructor(e=new Lt,t=new Bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uu.copy(i.boundingSphere),uu.applyMatrix4(r),uu.radius+=s,e.ray.intersectsSphere(uu)===!1)return;Fv.copy(r).invert(),Np.copy(e.ray).applyMatrix4(Fv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);fu.fromBufferAttribute(u,m),Ov(fu,m,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)fu.fromBufferAttribute(u,g),Ov(fu,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ov(n,e,t,i,r,s,a){let o=Np.distanceSqToPoint(n);if(o<t){let l=new L;Np.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var hc=class extends bn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Rn,this.minFilter=Rn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ei=class extends bn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class extends bn{constructor(e,t,i,r,s,a,o,l,c,h=ha){if(h!==ha&&h!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ha&&(i=ks),i===void 0&&h===da&&(i=Da),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Do(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ru=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Le:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],a=[],o=new L,l=new Be;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cm(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var du=new L,Sp=new cm,Tp=new cm,Ap=new cm,Ma=class extends Ru{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(du.subVectors(r[0],r[1]).add(r[0]),c=du);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(du.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Sp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Tp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ap.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Sp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Tp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ap.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Sp.calc(l),Tp.calc(l),Ap.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ci=class n extends Lt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function b(){let y=new L,S=new L,w=0,A=(t-e)/i;for(let C=0;C<=s;C++){let _=[],M=C/s,R=M*(t-e)+e;for(let z=0;z<=r;z++){let D=z/r,N=D*l+o,G=Math.sin(N),V=Math.cos(N);S.x=R*G,S.y=-M*i+m,S.z=R*V,u.push(S.x,S.y,S.z),y.set(G,A,V).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),_.push(g++)}v.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){let M=v[_][C],R=v[_+1][C],z=v[_+1][C+1],D=v[_][C+1];(e>0||_!==0)&&(h.push(M,R,D),w+=3),(t>0||_!==s-1)&&(h.push(R,z,D),w+=3)}c.addGroup(p,w,0),p+=w}function x(y){let S=g,w=new Le,A=new L,C=0,_=y===!0?e:t,M=y===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let z=0;z<=r;z++){let N=z/r*l+o,G=Math.cos(N),V=Math.sin(N);A.x=_*V,A.y=m*M,A.z=_*G,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=G*.5+.5,w.y=V*.5*M+.5,d.push(w.x,w.y),g++}for(let z=0;z<r;z++){let D=S+z,N=R+z;y===!0?h.push(N,N+1,D):h.push(N+1,N,D),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class n extends Ci{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uc=class n extends Lt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let x=new L,y=new L,S=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],y),d(t[w+2],S),l(x,y,S,b)}function l(b,x,y,S){let w=S+1,A=[];for(let C=0;C<=w;C++){A[C]=[];let _=b.clone().lerp(y,C/w),M=x.clone().lerp(y,C/w),R=w-C;for(let z=0;z<=R;z++)z===0&&C===w?A[C][z]=_:A[C][z]=_.clone().lerp(M,z/R)}for(let C=0;C<w;C++)for(let _=0;_<2*(w-C)-1;_++){let M=Math.floor(_/2);_%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function c(b){let x=new L;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(b),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){let b=new L;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];let y=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;a.push(y,1-S)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let x=a[b+0],y=a[b+2],S=a[b+4],w=Math.max(x,y,S),A=Math.min(x,y,S);w>.9&&A<.1&&(x<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,x){let y=b*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let b=new L,x=new L,y=new L,S=new L,w=new Le,A=new Le,C=new Le;for(let _=0,M=0;_<s.length;_+=9,M+=6){b.set(s[_+0],s[_+1],s[_+2]),x.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),w.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),S.copy(b).add(x).add(y).divideScalar(3);let R=m(S);v(w,M+0,b,R),v(A,M+2,x,R),v(C,M+4,y,R)}}function v(b,x,y,S){S<0&&b.x===1&&(a[x]=b.x-1),y.x===0&&y.z===0&&(a[x]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var pu=new L,mu=new L,Ep=new L,gu=new gr,fc=class extends Lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ro*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:p}=gu;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),gu.getNormal(Ep),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let x=(b+1)%3,y=u[b],S=u[x],w=gu[h[b]],A=gu[h[x]],C=`${y}_${S}`,_=`${S}_${y}`;_ in f&&f[_]?(Ep.dot(f[_].normal)<=s&&(d.push(w.x,w.y,w.z),d.push(A.x,A.y,A.z)),f[_]=null):C in f||(f[C]={index0:c[b],index1:c[x],normal:Ep.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];pu.fromBufferAttribute(o,v),mu.fromBufferAttribute(o,m),d.push(pu.x,pu.y,pu.z),d.push(mu.x,mu.y,mu.z)}this.setAttribute("position",new At(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var dc=class n extends uc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pc=class n extends uc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},en=class n extends Lt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let x=0;x<c;x++){let y=x*u-s;g.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let x=b+c*p,y=b+c*(p+1),S=b+1+c*(p+1),w=b+1+c*p;d.push(x,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wa=class n extends Lt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/r,d=new L,g=new Le;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let p=s+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,x=b,y=b+i+1,S=b+i+2,w=b+1;o.push(x,y,w),o.push(y,S,w)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var rs=class n extends Lt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],x=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-x),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let x=h[p][b+1],y=h[p][b],S=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&d.push(x,y,w),(p!==i-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sa=class n extends Lt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _i=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends _i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},mc=class extends si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Iu=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pu=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vu(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function IM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function PM(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Bv(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function zx(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}var ss=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lu=class extends ss{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pp,endingEnd:Pp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lp:s=e,o=2*t-i;break;case Dp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lp:a=e,l=2*i-t;break;case Dp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==o;++S)s[S]=p*a[h+S]+b*a[c+S]+x*a[l+S]+y*a[u+S];return s}},Du=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Uu=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vu(t,this.TimeBufferType),this.values=vu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vu(e.times,Array),values:vu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case xu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&IM(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=ma;var as=class extends Ri{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=pa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Ri{};gc.prototype.ValueTypeName="color";var _r=class extends Ri{};_r.prototype.ValueTypeName="number";var Nu=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Mr=class extends Ri{InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Ri{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=pa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Ri{};br.prototype.ValueTypeName="vector";var vc=class{constructor(e="",t=-1,i=[],r=Mx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=tr(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(DM(i[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Ri.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=PM(l);l=Bv(l,1,h),c=Bv(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new _r(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];zx(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new _r(".morphTargetInfluence["+v+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";i(br,d+".position",f,"pos",r),i(Mr,d+".quaternion",f,"rot",r),i(br,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function LM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return br;case"color":return gc;case"quaternion":return Mr;case"bool":case"boolean":return as;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function DM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=LM(n.type);if(n.times===void 0){let t=[],i=[];zx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Jr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},kx=new Fu,wr=class{constructor(e){this.manager=e!==void 0?e:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r={},Fp=class extends Error{constructor(e,t){super(e),this.response=t}},zo=class extends wr{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if($r[e]!==void 0){$r[e].push({onLoad:t,onProgress:i,onError:r});return}$r[e]=[],$r[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=$r[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,A=h.length;w<A;w++){let C=h[w];C.onProgress&&C.onProgress(S)}p.enqueue(y),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Fp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Jr.add(e,c);let h=$r[e];delete $r[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=$r[e];if(h===void 0)throw this.manager.itemError(e),c;delete $r[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ou=class extends wr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Lo("img");function l(){h(),Jr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ta=class extends wr{constructor(e){super(e)}load(e,t,i,r){let s=new bn,a=new Ou(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Aa=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xc=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cp=new Be,zv=new L,kv=new L,yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zv.setFromMatrixPosition(e.matrixWorld),t.position.copy(zv),kv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kv),t.updateMatrixWorld(),Cp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Op=class extends yc{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ga*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_c=class extends Aa{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vv=new Be,Kl=new L,Rp=new L,Bp=class extends yc{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Kl.setFromMatrixPosition(e.matrixWorld),i.position.copy(Kl),Rp.copy(i.position),Rp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rp),i.updateMatrixWorld(),r.makeTranslation(-Kl.x,-Kl.y,-Kl.z),Vv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vv)}},Ea=class extends Aa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ir=class extends ic{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zp=class extends yc{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new zp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ls=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ra=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mc=class extends wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jr.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Jr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Jr.add(e,l),s.manager.itemStart(e)}};var Bu=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},bc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Gv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Gv(){return performance.now()}var hm="\\[\\]\\.:\\/",UM=new RegExp("["+hm+"]","g"),um="[^"+hm+"]",NM="[^"+hm.replace("\\.","")+"]",FM=/((?:WC+[\/:])*)/.source.replace("WC",um),OM=/(WCOD+)?/.source.replace("WCOD",NM),BM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",um),zM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",um),kM=new RegExp("^"+FM+OM+BM+zM+"$"),VM=["material","materials","bones","map"],kp=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(UM,"")}static parseTrackName(e){let t=kM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);VM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=kp;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f3=new Float32Array(1);var Hv=new Be,wc=class{constructor(e,t,i=0,r=1/0){this.ray=new Os(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hv),this}intersectObject(e,t=!0,i=[]){return Vp(e,this,i,t),i.sort(Wv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Vp(e[r],this,i,t);return i.sort(Wv),i}};function Wv(n,e){return n.distance-e.distance}function Vp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Vp(s[a],e,t,!0)}}function fm(n,e,t,i){let r=GM(i);switch(t){case jp:return n*e;case Qp:return n*e;case em:return n*e*2;case Qu:return n*e/r.components*r.byteLength;case ef:return n*e/r.components*r.byteLength;case tm:return n*e*2/r.components*r.byteLength;case tf:return n*e*2/r.components*r.byteLength;case Jp:return n*e*3/r.components*r.byteLength;case pi:return n*e*4/r.components*r.byteLength;case nf:return n*e*4/r.components*r.byteLength;case Tc:case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sf:case of:return Math.max(n,16)*Math.max(e,8)/4;case rf:case af:return Math.max(n,8)*Math.max(e,8)/2;case lf:case cf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case df:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _f:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Tf:case Af:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nm:case Ef:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cf:case Rf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function GM(n){switch(n){case zi:case Zp:return{byteLength:1,components:1};case Go:case Kp:case Tr:return{byteLength:2,components:1};case ju:case Ju:return{byteLength:2,components:4};case ks:case $u:case ki:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function h1(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function WM(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var XM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qM=`#ifdef USE_ALPHAHASH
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
#endif`,YM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$M=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jM=`#ifdef USE_AOMAP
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
#endif`,JM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rb=`#ifdef USE_IRIDESCENCE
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
#endif`,sb=`#ifdef USE_BUMPMAP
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
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,db=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mb="gl_FragColor = linearToOutputTexel( gl_FragColor );",bb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lb=`#ifdef USE_GRADIENTMAP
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
}`,Db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ub=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ob=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$b=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ew=`#if defined( USE_POINTS_UV )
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
#endif`,tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`#ifdef USE_MORPHTARGETS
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
#endif`,ow=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dw=`#ifdef USE_NORMALMAP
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
#endif`,pw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ww=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Aw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ew=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Iw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pw=`#ifdef USE_SKINNING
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
#endif`,Lw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dw=`#ifdef USE_SKINNING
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
#endif`,Uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ow=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bw=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ww=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xw=`uniform sampler2D t2D;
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
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$w=`#include <common>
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
}`,jw=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jw=`#define DISTANCE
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
}`,Qw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`uniform float scale;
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
}`,iS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,sS=`uniform vec3 diffuse;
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
}`,aS=`#define LAMBERT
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
}`,oS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lS=`#define MATCAP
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
}`,cS=`#define MATCAP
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
}`,hS=`#define NORMAL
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
}`,uS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fS=`#define PHONG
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
}`,dS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pS=`#define STANDARD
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
}`,mS=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gS=`#define TOON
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
}`,vS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xS=`uniform float size;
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
}`,yS=`uniform vec3 diffuse;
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
}`,_S=`#include <common>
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
}`,MS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bS=`uniform float rotation;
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
}`,wS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:XM,alphahash_pars_fragment:qM,alphamap_fragment:YM,alphamap_pars_fragment:ZM,alphatest_fragment:KM,alphatest_pars_fragment:$M,aomap_fragment:jM,aomap_pars_fragment:JM,batching_pars_vertex:QM,batching_vertex:eb,begin_vertex:tb,beginnormal_vertex:nb,bsdfs:ib,iridescence_fragment:rb,bumpmap_pars_fragment:sb,clipping_planes_fragment:ab,clipping_planes_pars_fragment:ob,clipping_planes_pars_vertex:lb,clipping_planes_vertex:cb,color_fragment:hb,color_pars_fragment:ub,color_pars_vertex:fb,color_vertex:db,common:pb,cube_uv_reflection_fragment:mb,defaultnormal_vertex:gb,displacementmap_pars_vertex:vb,displacementmap_vertex:xb,emissivemap_fragment:yb,emissivemap_pars_fragment:_b,colorspace_fragment:Mb,colorspace_pars_fragment:bb,envmap_fragment:wb,envmap_common_pars_fragment:Sb,envmap_pars_fragment:Tb,envmap_pars_vertex:Ab,envmap_physical_pars_fragment:Ob,envmap_vertex:Eb,fog_vertex:Cb,fog_pars_vertex:Rb,fog_fragment:Ib,fog_pars_fragment:Pb,gradientmap_pars_fragment:Lb,lightmap_pars_fragment:Db,lights_lambert_fragment:Ub,lights_lambert_pars_fragment:Nb,lights_pars_begin:Fb,lights_toon_fragment:Bb,lights_toon_pars_fragment:zb,lights_phong_fragment:kb,lights_phong_pars_fragment:Vb,lights_physical_fragment:Gb,lights_physical_pars_fragment:Hb,lights_fragment_begin:Wb,lights_fragment_maps:Xb,lights_fragment_end:qb,logdepthbuf_fragment:Yb,logdepthbuf_pars_fragment:Zb,logdepthbuf_pars_vertex:Kb,logdepthbuf_vertex:$b,map_fragment:jb,map_pars_fragment:Jb,map_particle_fragment:Qb,map_particle_pars_fragment:ew,metalnessmap_fragment:tw,metalnessmap_pars_fragment:nw,morphinstance_vertex:iw,morphcolor_vertex:rw,morphnormal_vertex:sw,morphtarget_pars_vertex:aw,morphtarget_vertex:ow,normal_fragment_begin:lw,normal_fragment_maps:cw,normal_pars_fragment:hw,normal_pars_vertex:uw,normal_vertex:fw,normalmap_pars_fragment:dw,clearcoat_normal_fragment_begin:pw,clearcoat_normal_fragment_maps:mw,clearcoat_pars_fragment:gw,iridescence_pars_fragment:vw,opaque_fragment:xw,packing:yw,premultiplied_alpha_fragment:_w,project_vertex:Mw,dithering_fragment:bw,dithering_pars_fragment:ww,roughnessmap_fragment:Sw,roughnessmap_pars_fragment:Tw,shadowmap_pars_fragment:Aw,shadowmap_pars_vertex:Ew,shadowmap_vertex:Cw,shadowmask_pars_fragment:Rw,skinbase_vertex:Iw,skinning_pars_vertex:Pw,skinning_vertex:Lw,skinnormal_vertex:Dw,specularmap_fragment:Uw,specularmap_pars_fragment:Nw,tonemapping_fragment:Fw,tonemapping_pars_fragment:Ow,transmission_fragment:Bw,transmission_pars_fragment:zw,uv_pars_fragment:kw,uv_pars_vertex:Vw,uv_vertex:Gw,worldpos_vertex:Hw,background_vert:Ww,background_frag:Xw,backgroundCube_vert:qw,backgroundCube_frag:Yw,cube_vert:Zw,cube_frag:Kw,depth_vert:$w,depth_frag:jw,distanceRGBA_vert:Jw,distanceRGBA_frag:Qw,equirect_vert:eS,equirect_frag:tS,linedashed_vert:nS,linedashed_frag:iS,meshbasic_vert:rS,meshbasic_frag:sS,meshlambert_vert:aS,meshlambert_frag:oS,meshmatcap_vert:lS,meshmatcap_frag:cS,meshnormal_vert:hS,meshnormal_frag:uS,meshphong_vert:fS,meshphong_frag:dS,meshphysical_vert:pS,meshphysical_frag:mS,meshtoon_vert:gS,meshtoon_frag:vS,points_vert:xS,points_frag:yS,shadow_vert:_S,shadow_frag:MS,sprite_vert:bS,sprite_frag:wS},pe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ar={basic:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:oi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:oi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:oi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:oi([pe.points,pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:oi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:oi([pe.common,pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:oi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:oi([pe.sprite,pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:oi([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:oi([pe.lights,pe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ar.physical={uniforms:oi([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pf={r:0,b:0,g:0},Na=new wn,SS=new Be;function TS(n,e,t,i,r,s,a){let o=new Ae(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,S=g(x);S===null?p(o,l):S&&S.isColor&&(p(S,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Sc)?(h===void 0&&(h=new st(new yr(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Ua(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Na.copy(y.backgroundRotation),Na.x*=-1,Na.y*=-1,Na.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Na.y*=-1,Na.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(SS.makeRotationFromEuler(Na)),h.material.toneMapped=gt.getTransfer(S.colorSpace)!==kt,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new st(new en(2,2),new Xt({name:"BackgroundMaterial",uniforms:Ua(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=gt.getTransfer(S.colorSpace)!==kt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Pf,lm(n)),i.buffers.color.setClear(Pf.r,Pf.g,Pf.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m,dispose:b}}function AS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(M,R,z,D,N){let G=!1,V=u(D,z,R);s!==V&&(s=V,c(s.object)),G=d(M,D,z,N),G&&g(M,D,z,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(M,R,z,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,R,z){let D=z.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let G=N[R.id];G===void 0&&(G={},N[R.id]=G);let V=G[D];return V===void 0&&(V=f(l()),G[D]=V),V}function f(M){let R=[],z=[],D=[];for(let N=0;N<t;N++)R[N]=0,z[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,R,z,D){let N=s.attributes,G=R.attributes,V=0,H=z.getAttributes();for(let W in H)if(H[W].location>=0){let ne=N[W],$=G[W];if($===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),ne===void 0||ne.attribute!==$||$&&ne.data!==$.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function g(M,R,z,D){let N={},G=R.attributes,V=0,H=z.getAttributes();for(let W in H)if(H[W].location>=0){let ne=G[W];ne===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let $={};$.attribute=ne,ne&&ne.data&&($.data=ne.data),N[W]=$,V++}s.attributes=N,s.attributesNum=V,s.index=D}function v(){let M=s.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let z=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;z[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),N[M]!==R&&(n.vertexAttribDivisor(M,R),N[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let z=0,D=R.length;z<D;z++)R[z]!==M[z]&&(n.disableVertexAttribArray(z),R[z]=0)}function x(M,R,z,D,N,G,V){V===!0?n.vertexAttribIPointer(M,R,z,N,G):n.vertexAttribPointer(M,R,z,D,N,G)}function y(M,R,z,D){v();let N=D.attributes,G=z.getAttributes(),V=R.defaultAttributeValues;for(let H in G){let W=G[H];if(W.location>=0){let Z=N[H];if(Z===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let ne=Z.normalized,$=Z.itemSize,ce=e.get(Z);if(ce===void 0)continue;let ue=ce.buffer,X=ce.type,te=ce.bytesPerElement,se=X===n.INT||X===n.UNSIGNED_INT||Z.gpuType===$u;if(Z.isInterleavedBufferAttribute){let Q=Z.data,me=Q.stride,Ke=Z.offset;if(Q.isInstancedInterleavedBuffer){for(let Pe=0;Pe<W.locationSize;Pe++)p(W.location+Pe,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)m(W.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Pe=0;Pe<W.locationSize;Pe++)x(W.location+Pe,$/W.locationSize,X,ne,me*te,(Ke+$/W.locationSize*Pe)*te,se)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)p(W.location+Q,Z.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Q=0;Q<W.locationSize;Q++)x(W.location+Q,$/W.locationSize,X,ne,$*te,$/W.locationSize*Q*te,se)}}else if(V!==void 0){let ne=V[H];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(W.location,ne);break;case 3:n.vertexAttrib3fv(W.location,ne);break;case 4:n.vertexAttrib4fv(W.location,ne);break;default:n.vertexAttrib1fv(W.location,ne)}}}}b()}function S(){C();for(let M in i){let R=i[M];for(let z in R){let D=R[z];for(let N in D)h(D[N].object),delete D[N];delete R[z]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let z in R){let D=R[z];for(let N in D)h(D[N].object),delete D[N];delete R[z]}delete i[M.id]}function A(M){for(let R in i){let z=i[R];if(z[M.id]===void 0)continue;let D=z[M.id];for(let N in D)h(D[N].object),delete D[N];delete z[M.id]}}function C(){_(),a=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function ES(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function CS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ki&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function RS(n){let e=this,t=null,i=0,r=!1,s=!1,a=new mr,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:i,x=b*4,y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function IS(n){let e=new WeakMap;function t(a,o){return o===ko?a.mapping=Ia:o===Zu&&(a.mapping=Pa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ko||o===Zu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Au(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Xo=4,Vx=[.125,.215,.35,.446,.526,.582],Ba=20,dm=new ir,Gx=new Ae,pm=null,mm=0,gm=0,vm=!1,Oa=(1+Math.sqrt(5))/2,Wo=1/Oa,Hx=[new L(-Oa,Wo,0),new L(Oa,Wo,0),new L(-Wo,0,Oa),new L(Wo,0,Oa),new L(0,Oa,-Wo),new L(0,Oa,Wo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],PS=new L,Uf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=PS}=s;pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pm,mm,gm),this._renderer.xr.enabled=vm,e.scissorTest=!1,Lf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ia||e.mapping===Pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Tr,format:pi,colorSpace:Xn,depthBuffer:!1},r=Wx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wx(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LS(s)),this._blurMaterial=DS(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,dm)}_sceneToCubeUV(e,t,i,r,s){let l=new vn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Gx),u.toneMapping=hs,u.autoClear=!1;let g=new Mt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new st(new yr,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Gx),m=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let y=this._cubeSize;Lf(r,x*y,b>2?y:0,y,y),u.setRenderTarget(r),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ia||e.mapping===Pa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xx());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Lf(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,dm)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hx[(r-s-1)%Hx.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ba-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ba;m>Ba&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ba}`);let p=[],b=0;for(let A=0;A<Ba;++A){let C=A/v,_=Math.exp(-C*C/2);p.push(_),A===0?b+=_:A<m&&(b+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let y=this._sizeLods[r],S=3*y*(r>x-Xo?r-x+Xo:0),w=4*(this._cubeSize-y);Lf(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,dm)}};function LS(n){let e=[],t=[],i=[],r=n,s=n-Xo+1+Vx.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Xo?l=Vx[a-n+Xo-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,C=w>2?0:-1,_=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];b.set(_,v*g*w),x.set(f,m*g*w);let M=[w,w,w,w,w,w];y.set(M,p*g*w)}let S=new Lt;S.setAttribute("position",new xt(b,v)),S.setAttribute("uv",new xt(x,m)),S.setAttribute("faceIndex",new xt(y,p)),e.push(S),r>Xo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wx(n,e,t){let i=new vi(n,e,t);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lf(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function DS(n,e,t){let i=new Float32Array(Ba),r=new L(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Ba,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Xx(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function qx(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Em(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function US(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ko||l===Zu,h=l===Ia||l===Pa;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Uf(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Uf(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function NS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function FS(n,e,t,i){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,y=b.length;x<y;x+=3){let S=b[x+0],w=b[x+1],A=b[x+2];f.push(S,w,w,A,A,S)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let S=x+0,w=x+1,A=x+2;f.push(S,w,w,A,A,S)}}else return;let m=new(om(f)?nc:tc)(f,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function OS(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function BS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zS(n,e,t){let i=new WeakMap,r=new vt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let _=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),A=new Ql(w,y,S,u);A.type=ki,A.needsUpdate=!0;let C=x*4;for(let M=0;M<u;M++){let R=m[M],z=p[M],D=b[M],N=y*S*4*M;for(let G=0;G<R.count;G++){let V=G*C;d===!0&&(r.fromBufferAttribute(R,G),w[N+V+0]=r.x,w[N+V+1]=r.y,w[N+V+2]=r.z,w[N+V+3]=0),g===!0&&(r.fromBufferAttribute(z,G),w[N+V+4]=r.x,w[N+V+5]=r.y,w[N+V+6]=r.z,w[N+V+7]=0),v===!0&&(r.fromBufferAttribute(D,G),w[N+V+8]=r.x,w[N+V+9]=r.y,w[N+V+10]=r.z,w[N+V+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new Le(y,S)},i.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function kS(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var u1=new bn,Yx=new _a(1,1),f1=new Ql,d1=new Su,p1=new rc,Zx=[],Kx=[],$x=new Float32Array(16),jx=new Float32Array(9),Jx=new Float32Array(4);function Yo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Zx[r];if(s===void 0&&(s=new Float32Array(r),Zx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ff(n,e){let t=Kx[e];t===void 0&&(t=new Int32Array(e),Kx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function VS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Pn(t,e)}}function HS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Pn(t,e)}}function WS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Pn(t,e)}}function XS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;Jx.set(i),n.uniformMatrix2fv(this.addr,!1,Jx),Pn(t,i)}}function qS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;jx.set(i),n.uniformMatrix3fv(this.addr,!1,jx),Pn(t,i)}}function YS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,i))return;$x.set(i),n.uniformMatrix4fv(this.addr,!1,$x),Pn(t,i)}}function ZS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function KS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Pn(t,e)}}function $S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Pn(t,e)}}function jS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Pn(t,e)}}function JS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function QS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Pn(t,e)}}function eT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Pn(t,e)}}function tT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Pn(t,e)}}function nT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yx.compareFunction=rm,s=Yx):s=u1,t.setTexture2D(e||s,r)}function iT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||d1,r)}function rT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||p1,r)}function sT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||f1,r)}function aT(n){switch(n){case 5126:return VS;case 35664:return GS;case 35665:return HS;case 35666:return WS;case 35674:return XS;case 35675:return qS;case 35676:return YS;case 5124:case 35670:return ZS;case 35667:case 35671:return KS;case 35668:case 35672:return $S;case 35669:case 35673:return jS;case 5125:return JS;case 36294:return QS;case 36295:return eT;case 36296:return tT;case 35678:case 36198:case 36298:case 36306:case 35682:return nT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return sT}}function oT(n,e){n.uniform1fv(this.addr,e)}function lT(n,e){let t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function cT(n,e){let t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function hT(n,e){let t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function uT(n,e){let t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fT(n,e){let t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dT(n,e){let t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pT(n,e){n.uniform1iv(this.addr,e)}function mT(n,e){n.uniform2iv(this.addr,e)}function gT(n,e){n.uniform3iv(this.addr,e)}function vT(n,e){n.uniform4iv(this.addr,e)}function xT(n,e){n.uniform1uiv(this.addr,e)}function yT(n,e){n.uniform2uiv(this.addr,e)}function _T(n,e){n.uniform3uiv(this.addr,e)}function MT(n,e){n.uniform4uiv(this.addr,e)}function bT(n,e,t){let i=this.cache,r=e.length,s=Ff(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||u1,s[a])}function wT(n,e,t){let i=this.cache,r=e.length,s=Ff(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||d1,s[a])}function ST(n,e,t){let i=this.cache,r=e.length,s=Ff(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||p1,s[a])}function TT(n,e,t){let i=this.cache,r=e.length,s=Ff(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Pn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||f1,s[a])}function AT(n){switch(n){case 5126:return oT;case 35664:return lT;case 35665:return cT;case 35666:return hT;case 35674:return uT;case 35675:return fT;case 35676:return dT;case 5124:case 35670:return pT;case 35667:case 35671:return mT;case 35668:case 35672:return gT;case 35669:case 35673:return vT;case 5125:return xT;case 36294:return yT;case 36295:return _T;case 36296:return MT;case 35678:case 36198:case 36298:case 36306:case 35682:return bT;case 35679:case 36299:case 36307:return wT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return TT}}var ym=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=aT(t.type)}},_m=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AT(t.type)}},Mm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},xm=/(\w+)(\])?(\[|\.)?/g;function Qx(n,e){n.seq.push(e),n.map[e.id]=e}function ET(n,e,t){let i=n.name,r=i.length;for(xm.lastIndex=0;;){let s=xm.exec(i),a=xm.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Qx(t,c===void 0?new ym(o,n,e):new _m(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Mm(o),Qx(t,u)),t=u}}}var qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ET(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function e1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var CT=37297,RT=0;function IT(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var t1=new it;function PT(n){gt._getMatrix(t1,gt.workingColorSpace,n);let e=`mat3( ${t1.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case jl:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function n1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+IT(n.getShaderSource(e),a)}else return r}function LT(n,e){let t=PT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function DT(n,e){let t;switch(e){case dx:t="Linear";break;case px:t="Reinhard";break;case mx:t="Cineon";break;case gx:t="ACESFilmic";break;case xx:t="AgX";break;case yx:t="Neutral";break;case vx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Df=new L;function UT(){gt.getLuminanceCoefficients(Df);let n=Df.x.toFixed(4),e=Df.y.toFixed(4),t=Df.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pc).join(`
`)}function FT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function OT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pc(n){return n!==""}function i1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BT=/^[ \t]*#include +<([\w\d./]+)>/gm;function bm(n){return n.replace(BT,kT)}var zT=new Map;function kT(n,e){let t=ct[e];if(t===void 0){let i=zT.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bm(t)}var VT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s1(n){return n.replace(VT,GT)}function GT(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function a1(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function WT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ia:case Pa:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XT(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pa&&(e="ENVMAP_MODE_REFRACTION"),e}function qT(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yu:e="ENVMAP_BLENDING_MULTIPLY";break;case ux:e="ENVMAP_BLENDING_MIX";break;case fx:e="ENVMAP_BLENDING_ADD";break}return e}function YT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ZT(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=HT(t),c=WT(t),h=XT(t),u=qT(t),f=YT(t),d=NT(t),g=FT(s),v=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pc).join(`
`),p.length>0&&(p+=`
`)):(m=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pc).join(`
`),p=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?ct.tonemapping_pars_fragment:"",t.toneMapping!==hs?DT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,LT("linearToOutputTexel",t.outputColorSpace),UT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pc).join(`
`)),a=bm(a),a=i1(a,t),a=r1(a,t),o=bm(o),o=i1(o,t),o=r1(o,t),a=s1(a),o=s1(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+a,y=b+p+o,S=e1(r,r.VERTEX_SHADER,x),w=e1(r,r.FRAGMENT_SHADER,y);r.attachShader(v,S),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let z=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(S).trim(),N=r.getShaderInfoLog(w).trim(),G=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,S,w);else{let H=n1(r,S,"vertex"),W=n1(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+H+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||N==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(S),r.deleteShader(w),C=new qo(r,v),_=OT(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,CT)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RT++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var KT=0,wm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sm(e),t.set(e,i)),i}},Sm=class{constructor(e){this.id=KT++,this.code=e,this.usedTimes=0}};function $T(n,e,t,i,r,s,a){let o=new Uo,l=new wm,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,R,z,D){let N=z.fog,G=D.geometry,V=_.isMeshStandardMaterial?z.environment:null,H=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),W=H&&H.mapping===Sc?H.image.height:null,Z=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=ne!==void 0?ne.length:0,ce=0;G.morphAttributes.position!==void 0&&(ce=1),G.morphAttributes.normal!==void 0&&(ce=2),G.morphAttributes.color!==void 0&&(ce=3);let ue,X,te,se;if(Z){let Bt=Ar[Z];ue=Bt.vertexShader,X=Bt.fragmentShader}else ue=_.vertexShader,X=_.fragmentShader,l.update(_),te=l.getVertexShaderID(_),se=l.getFragmentShaderID(_);let Q=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ke=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,qt=!!_.map,Ot=!!_.matcap,nt=!!H,U=!!_.aoMap,ei=!!_.lightMap,ut=!!_.bumpMap,mt=!!_.normalMap,Ne=!!_.displacementMap,Qt=!!_.emissiveMap,Oe=!!_.metalnessMap,P=!!_.roughnessMap,T=_.anisotropy>0,Y=_.clearcoat>0,ie=_.dispersion>0,ae=_.iridescence>0,ee=_.sheen>0,Ue=_.transmission>0,xe=T&&!!_.anisotropyMap,Ee=Y&&!!_.clearcoatMap,St=Y&&!!_.clearcoatNormalMap,fe=Y&&!!_.clearcoatRoughnessMap,Ce=ae&&!!_.iridescenceMap,qe=ae&&!!_.iridescenceThicknessMap,je=ee&&!!_.sheenColorMap,Re=ee&&!!_.sheenRoughnessMap,bt=!!_.specularMap,ot=!!_.specularColorMap,$t=!!_.specularIntensityMap,O=Ue&&!!_.transmissionMap,ge=Ue&&!!_.thicknessMap,J=!!_.gradientMap,re=!!_.alphaMap,_e=_.alphaTest>0,ye=!!_.alphaHash,rt=!!_.extensions,ln=hs;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ln=n.toneMapping);let ti={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:X,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&D.instanceColor!==null,instancingMorph:Ke&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xn,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:Ot,envMap:nt,envMapMode:nt&&H.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:ei,bumpMap:ut,normalMap:mt,displacementMap:f&&Ne,emissiveMap:Qt,normalMapObjectSpace:mt&&_.normalMapType===Sx,normalMapTangentSpace:mt&&_.normalMapType===If,metalnessMap:Oe,roughnessMap:P,anisotropy:T,anisotropyMap:xe,clearcoat:Y,clearcoatMap:Ee,clearcoatNormalMap:St,clearcoatRoughnessMap:fe,dispersion:ie,iridescence:ae,iridescenceMap:Ce,iridescenceThicknessMap:qe,sheen:ee,sheenColorMap:je,sheenRoughnessMap:Re,specularMap:bt,specularColorMap:ot,specularIntensityMap:$t,transmission:Ue,transmissionMap:O,thicknessMap:ge,gradientMap:J,opaque:_.transparent===!1&&_.blending===ua&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:_e,alphaHash:ye,combine:_.combine,mapUv:qt&&v(_.map.channel),aoMapUv:U&&v(_.aoMap.channel),lightMapUv:ei&&v(_.lightMap.channel),bumpMapUv:ut&&v(_.bumpMap.channel),normalMapUv:mt&&v(_.normalMap.channel),displacementMapUv:Ne&&v(_.displacementMap.channel),emissiveMapUv:Qt&&v(_.emissiveMap.channel),metalnessMapUv:Oe&&v(_.metalnessMap.channel),roughnessMapUv:P&&v(_.roughnessMap.channel),anisotropyMapUv:xe&&v(_.anisotropyMap.channel),clearcoatMapUv:Ee&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:St&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(_.sheenRoughnessMap.channel),specularMapUv:bt&&v(_.specularMap.channel),specularColorMapUv:ot&&v(_.specularColorMap.channel),specularIntensityMapUv:$t&&v(_.specularIntensityMap.channel),transmissionMapUv:O&&v(_.transmissionMap.channel),thicknessMapUv:ge&&v(_.thicknessMap.channel),alphaMapUv:re&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(mt||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(qt||re),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:me,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:Qt&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ti.vertexUv1s=c.has(1),ti.vertexUv2s=c.has(2),ti.vertexUv3s=c.has(3),c.clear(),ti}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(b(M,_),x(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let M=g[_.type],R;if(M){let z=Ar[M];R=Ox.clone(z.uniforms)}else R=_.uniforms;return R}function S(_,M){let R;for(let z=0,D=h.length;z<D;z++){let N=h[z];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new ZT(n,M,_,s),h.push(R)),R}function w(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function jT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function JT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function o1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function l1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||JT),i.length>1&&i.sort(f||o1),r.length>1&&r.sort(f||o1)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function QT(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new l1,n.set(i,[a])):r>=s.length?(a=new l1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function e2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ae};break;case"SpotLight":t={position:new L,direction:new L,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function t2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n2=0;function i2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r2(n){let e=new e2,t=t2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let r=new L,s=new Be,a=new Be;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,x=0,y=0,S=0,w=0,A=0;c.sort(i2);for(let _=0,M=c.length;_<M;_++){let R=c[_],z=R.color,D=R.intensity,N=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*D,u+=z.g*D,f+=z.b*D;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],D);A++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,b++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(z).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[v]=V;let H=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,H.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=H.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,y++}v++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(z).multiplyScalar(D),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let H=R.shadow,W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(D),V.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=A,i.version=n2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function c1(n){let e=new r2(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function s2(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new c1(n),e.set(r,[o])):s>=a.length?(o=new c1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l2(n,e,t){let i=new Oo,r=new Le,s=new Le,a=new vt,o=new Iu({depthPacking:wx}),l=new Pu,c={},h=t.maxTextureSize,u={[nr]:Sn,[Sn]:nr,[Rt]:Rt},f=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:a2,fragmentShader:o2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),z=n.state;z.setBlending(cs),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=p!==Sr&&this.type===Sr,N=p===Sr&&this.type!==Sr;for(let G=0,V=w.length;G<V;G++){let H=w[G],W=H.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let Z=W.getFrameExtents();if(r.multiply(Z),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,W.mapSize.y=s.y)),W.map===null||D===!0||N===!0){let $=this.type!==Sr?{minFilter:Rn,magFilter:Rn}:{};W.map!==null&&W.map.dispose(),W.map=new vi(r.x,r.y,$),W.map.texture.name=H.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ne=W.getViewportCount();for(let $=0;$<ne;$++){let ce=W.getViewport($);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),z.viewport(a),W.updateMatrices(H,$),i=W.getFrustum(),y(A,C,W.camera,H,this.type)}W.isPointLightShadow!==!0&&this.type===Sr&&b(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,M,R)};function b(w,A){let C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,C,d,v,null)}function x(w,A,C,_){let M=null,R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=M.uuid,D=A.uuid,N=c[z];N===void 0&&(N={},c[z]=N);let G=N[D];G===void 0&&(G=M.clone(),N[D]=G,A.addEventListener("dispose",S)),M=G}if(M.visible=A.visible,M.wireframe=A.wireframe,_===Sr?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=C}return M}function y(w,A,C,_,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Sr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let G=D.groups;for(let V=0,H=G.length;V<H;V++){let W=G[V],Z=N[W.materialIndex];if(Z&&Z.visible){let ne=x(w,Z,_,M);w.onBeforeShadow(n,w,A,C,D,ne,W),n.renderBufferDirect(C,null,D,ne,w,W),w.onAfterShadow(n,w,A,C,D,ne,W)}}}else if(N.visible){let G=x(w,N,_,M);w.onBeforeShadow(n,w,A,C,D,G,null),n.renderBufferDirect(C,null,D,G,w,null),w.onAfterShadow(n,w,A,C,D,G,null)}}let z=w.children;for(let D=0,N=z.length;D<N;D++)y(z[D],A,C,_,M)}function S(w){w.target.removeEventListener("dispose",S);for(let C in c){let _=c[C],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var c2={[ku]:Vu,[Gu]:Xu,[Hu]:qu,[fa]:Wu,[Vu]:ku,[Xu]:Gu,[qu]:Hu,[Wu]:fa};function h2(n,e){function t(){let O=!1,ge=new vt,J=null,re=new vt(0,0,0,0);return{setMask:function(_e){J!==_e&&!O&&(n.colorMask(_e,_e,_e,_e),J=_e)},setLocked:function(_e){O=_e},setClear:function(_e,ye,rt,ln,ti){ti===!0&&(_e*=ln,ye*=ln,rt*=ln),ge.set(_e,ye,rt,ln),re.equals(ge)===!1&&(n.clearColor(_e,ye,rt,ln),re.copy(ge))},reset:function(){O=!1,J=null,re.set(-1,0,0,0)}}}function i(){let O=!1,ge=!1,J=null,re=null,_e=null;return{setReversed:function(ye){if(ge!==ye){let rt=e.get("EXT_clip_control");ge?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);let ln=_e;_e=null,this.setClear(ln)}ge=ye},getReversed:function(){return ge},setTest:function(ye){ye?Q(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ye){J!==ye&&!O&&(n.depthMask(ye),J=ye)},setFunc:function(ye){if(ge&&(ye=c2[ye]),re!==ye){switch(ye){case ku:n.depthFunc(n.NEVER);break;case Vu:n.depthFunc(n.ALWAYS);break;case Gu:n.depthFunc(n.LESS);break;case fa:n.depthFunc(n.LEQUAL);break;case Hu:n.depthFunc(n.EQUAL);break;case Wu:n.depthFunc(n.GEQUAL);break;case Xu:n.depthFunc(n.GREATER);break;case qu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=ye}},setLocked:function(ye){O=ye},setClear:function(ye){_e!==ye&&(ge&&(ye=1-ye),n.clearDepth(ye),_e=ye)},reset:function(){O=!1,J=null,re=null,_e=null,ge=!1}}}function r(){let O=!1,ge=null,J=null,re=null,_e=null,ye=null,rt=null,ln=null,ti=null;return{setTest:function(Bt){O||(Bt?Q(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Bt){ge!==Bt&&!O&&(n.stencilMask(Bt),ge=Bt)},setFunc:function(Bt,Ki,Wr){(J!==Bt||re!==Ki||_e!==Wr)&&(n.stencilFunc(Bt,Ki,Wr),J=Bt,re=Ki,_e=Wr)},setOp:function(Bt,Ki,Wr){(ye!==Bt||rt!==Ki||ln!==Wr)&&(n.stencilOp(Bt,Ki,Wr),ye=Bt,rt=Ki,ln=Wr)},setLocked:function(Bt){O=Bt},setClear:function(Bt){ti!==Bt&&(n.clearStencil(Bt),ti=Bt)},reset:function(){O=!1,ge=null,J=null,re=null,_e=null,ye=null,rt=null,ln=null,ti=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,S=null,w=null,A=new Ae(0,0,0),C=0,_=!1,M=null,R=null,z=null,D=null,N=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=H>=2);let Z=null,ne={},$=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),ue=new vt().fromArray($),X=new vt().fromArray(ce);function te(O,ge,J,re){let _e=new Uint8Array(4),ye=n.createTexture();n.bindTexture(O,ye),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<J;rt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ge+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ye}let se={};se[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(fa),ut(!1),mt(Gp),Q(n.CULL_FACE),U(cs);function Q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function me(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Ke(O,ge){return u[O]!==ge?(n.bindFramebuffer(O,ge),u[O]=ge,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Pe(O,ge){let J=d,re=!1;if(O){J=f.get(ge),J===void 0&&(J=[],f.set(ge,J));let _e=O.textures;if(J.length!==_e.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,rt=_e.length;ye<rt;ye++)J[ye]=n.COLOR_ATTACHMENT0+ye;J.length=_e.length,re=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,re=!0);re&&n.drawBuffers(J)}function qt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Ot={[Fs]:n.FUNC_ADD,[Zv]:n.FUNC_SUBTRACT,[Kv]:n.FUNC_REVERSE_SUBTRACT};Ot[$v]=n.MIN,Ot[jv]=n.MAX;let nt={[Jv]:n.ZERO,[Qv]:n.ONE,[ex]:n.SRC_COLOR,[yu]:n.SRC_ALPHA,[ax]:n.SRC_ALPHA_SATURATE,[rx]:n.DST_COLOR,[nx]:n.DST_ALPHA,[tx]:n.ONE_MINUS_SRC_COLOR,[_u]:n.ONE_MINUS_SRC_ALPHA,[sx]:n.ONE_MINUS_DST_COLOR,[ix]:n.ONE_MINUS_DST_ALPHA,[ox]:n.CONSTANT_COLOR,[lx]:n.ONE_MINUS_CONSTANT_COLOR,[cx]:n.CONSTANT_ALPHA,[hx]:n.ONE_MINUS_CONSTANT_ALPHA};function U(O,ge,J,re,_e,ye,rt,ln,ti,Bt){if(O===cs){v===!0&&(me(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),O!==Yv){if(O!==m||Bt!==_){if((p!==Fs||y!==Fs)&&(n.blendEquation(n.FUNC_ADD),p=Fs,y=Fs),Bt)switch(O){case ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case di:n.blendFunc(n.ONE,n.ONE);break;case Wp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case di:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,x=null,S=null,w=null,A.set(0,0,0),C=0,m=O,_=Bt}return}_e=_e||ge,ye=ye||J,rt=rt||re,(ge!==p||_e!==y)&&(n.blendEquationSeparate(Ot[ge],Ot[_e]),p=ge,y=_e),(J!==b||re!==x||ye!==S||rt!==w)&&(n.blendFuncSeparate(nt[J],nt[re],nt[ye],nt[rt]),b=J,x=re,S=ye,w=rt),(ln.equals(A)===!1||ti!==C)&&(n.blendColor(ln.r,ln.g,ln.b,ti),A.copy(ln),C=ti),m=O,_=!1}function ei(O,ge){O.side===Rt?me(n.CULL_FACE):Q(n.CULL_FACE);let J=O.side===Sn;ge&&(J=!J),ut(J),O.blending===ua&&O.transparent===!1?U(cs):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);let re=O.stencilWrite;o.setTest(re),re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function mt(O){O!==Xv?(Q(n.CULL_FACE),O!==R&&(O===Gp?n.cullFace(n.BACK):O===qv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),R=O}function Ne(O){O!==z&&(V&&n.lineWidth(O),z=O)}function Qt(O,ge,J){O?(Q(n.POLYGON_OFFSET_FILL),(D!==ge||N!==J)&&(n.polygonOffset(ge,J),D=ge,N=J)):me(n.POLYGON_OFFSET_FILL)}function Oe(O){O?Q(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function P(O){O===void 0&&(O=n.TEXTURE0+G-1),Z!==O&&(n.activeTexture(O),Z=O)}function T(O,ge,J){J===void 0&&(Z===null?J=n.TEXTURE0+G-1:J=Z);let re=ne[J];re===void 0&&(re={type:void 0,texture:void 0},ne[J]=re),(re.type!==O||re.texture!==ge)&&(Z!==J&&(n.activeTexture(J),Z=J),n.bindTexture(O,ge||se[O]),re.type=O,re.texture=ge)}function Y(){let O=ne[Z];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qe(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function je(O){ue.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ue.copy(O))}function Re(O){X.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function bt(O,ge){let J=c.get(ge);J===void 0&&(J=new WeakMap,c.set(ge,J));let re=J.get(O);re===void 0&&(re=n.getUniformBlockIndex(ge,O.name),J.set(O,re))}function ot(O,ge){let re=c.get(ge).get(O);l.get(ge)!==re&&(n.uniformBlockBinding(ge,re,O.__bindingPointIndex),l.set(ge,re))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,ne={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,S=null,w=null,A=new Ae(0,0,0),C=0,_=!1,M=null,R=null,z=null,D=null,N=null,ue.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:me,bindFramebuffer:Ke,drawBuffers:Pe,useProgram:qt,setBlending:U,setMaterial:ei,setFlipSided:ut,setCullFace:mt,setLineWidth:Ne,setPolygonOffset:Qt,setScissorTest:Oe,activeTexture:P,bindTexture:T,unbindTexture:Y,compressedTexImage2D:ie,compressedTexImage3D:ae,texImage2D:Ce,texImage3D:qe,updateUBOMapping:bt,uniformBlockBinding:ot,texStorage2D:St,texStorage3D:fe,texSubImage2D:ee,texSubImage3D:Ue,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:je,viewport:Re,reset:$t}}function u2(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):Lo("canvas")}function v(P,T,Y){let ie=1,ae=Oe(P);if((ae.width>Y||ae.height>Y)&&(ie=Y/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ee=Math.floor(ie*ae.width),Ue=Math.floor(ie*ae.height);u===void 0&&(u=g(ee,Ue));let xe=T?g(ee,Ue):u;return xe.width=ee,xe.height=Ue,xe.getContext("2d").drawImage(P,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ue+")."),xe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,T,Y,ie,ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=T;if(T===n.RED&&(Y===n.FLOAT&&(ee=n.R32F),Y===n.HALF_FLOAT&&(ee=n.R16F),Y===n.UNSIGNED_BYTE&&(ee=n.R8)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.R8UI),Y===n.UNSIGNED_SHORT&&(ee=n.R16UI),Y===n.UNSIGNED_INT&&(ee=n.R32UI),Y===n.BYTE&&(ee=n.R8I),Y===n.SHORT&&(ee=n.R16I),Y===n.INT&&(ee=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ee=n.RG32F),Y===n.HALF_FLOAT&&(ee=n.RG16F),Y===n.UNSIGNED_BYTE&&(ee=n.RG8)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RG16UI),Y===n.UNSIGNED_INT&&(ee=n.RG32UI),Y===n.BYTE&&(ee=n.RG8I),Y===n.SHORT&&(ee=n.RG16I),Y===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),Y===n.UNSIGNED_INT&&(ee=n.RGB32UI),Y===n.BYTE&&(ee=n.RGB8I),Y===n.SHORT&&(ee=n.RGB16I),Y===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ee=n.RGBA32UI),Y===n.BYTE&&(ee=n.RGBA8I),Y===n.SHORT&&(ee=n.RGBA16I),Y===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),T===n.RGBA){let Ue=ae?jl:gt.getTransfer(ie);Y===n.FLOAT&&(ee=n.RGBA32F),Y===n.HALF_FLOAT&&(ee=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ee=Ue===kt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(P,T){let Y;return P?T===null||T===ks||T===Da?Y=n.DEPTH24_STENCIL8:T===ki?Y=n.DEPTH32F_STENCIL8:T===Go&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ks||T===Da?Y=n.DEPTH_COMPONENT24:T===ki?Y=n.DEPTH_COMPONENT32F:T===Go&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==Zt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){let T=P.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),M(T)}function C(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Y=P.source,ie=f.get(Y);if(ie){let ae=ie[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&_(P),Object.keys(ie).length===0&&f.delete(Y)}i.remove(P)}function _(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Y=P.source,ie=f.get(Y);delete ie[T.__cacheKey],a.memory.textures--}function M(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let ae=0;ae<T.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=P.textures;for(let ie=0,ae=Y.length;ie<ae;ie++){let ee=i.get(Y[ie]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(Y[ie])}i.remove(P)}let R=0;function z(){R=0}function D(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){let Y=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let ie=P.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,P,T);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function V(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){X(Y,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function H(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){X(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function W(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){te(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let Z={[ui]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},ne={[Rn]:n.NEAREST,[Ku]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},$={[Tx]:n.NEVER,[Px]:n.ALWAYS,[Ax]:n.LESS,[rm]:n.LEQUAL,[Ex]:n.EQUAL,[Ix]:n.GEQUAL,[Cx]:n.GREATER,[Rx]:n.NOTEQUAL};function ce(P,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zt||T.magFilter===Vo||T.magFilter===La||T.magFilter===ai||T.minFilter===Zt||T.minFilter===Vo||T.minFilter===La||T.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Z[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Z[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Z[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ne[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==La&&T.minFilter!==ai||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ue(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));let ie=T.source,ae=f.get(ie);ae===void 0&&(ae={},f.set(ie,ae));let ee=N(T);if(ee!==P.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ae[ee].usedTimes++;let Ue=ae[P.__cacheKey];Ue!==void 0&&(ae[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(T)),P.__cacheKey=ee,P.__webglTexture=ae[ee].texture}return Y}function X(P,T,Y){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);let ae=ue(P,T),ee=T.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+Y);let Ue=i.get(ee);if(ee.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+Y);let xe=gt.getPrimaries(gt.workingColorSpace),Ee=T.colorSpace===us?null:gt.getPrimaries(T.colorSpace),St=T.colorSpace===us||xe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let fe=v(T.image,!1,r.maxTextureSize);fe=Qt(T,fe);let Ce=s.convert(T.format,T.colorSpace),qe=s.convert(T.type),je=x(T.internalFormat,Ce,qe,T.colorSpace,T.isVideoTexture);ce(ie,T);let Re,bt=T.mipmaps,ot=T.isVideoTexture!==!0,$t=Ue.__version===void 0||ae===!0,O=ee.dataReady,ge=S(T,fe);if(T.isDepthTexture)je=y(T.format===da,T.type),$t&&(ot?t.texStorage2D(n.TEXTURE_2D,1,je,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,Ce,qe,null));else if(T.isDataTexture)if(bt.length>0){ot&&$t&&t.texStorage2D(n.TEXTURE_2D,ge,je,bt[0].width,bt[0].height);for(let J=0,re=bt.length;J<re;J++)Re=bt[J],ot?O&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Re.width,Re.height,Ce,qe,Re.data):t.texImage2D(n.TEXTURE_2D,J,je,Re.width,Re.height,0,Ce,qe,Re.data);T.generateMipmaps=!1}else ot?($t&&t.texStorage2D(n.TEXTURE_2D,ge,je,fe.width,fe.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,Ce,qe,fe.data)):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,Ce,qe,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&$t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,je,bt[0].width,bt[0].height,fe.depth);for(let J=0,re=bt.length;J<re;J++)if(Re=bt[J],T.format!==pi)if(Ce!==null)if(ot){if(O)if(T.layerUpdates.size>0){let _e=fm(Re.width,Re.height,T.format,T.type);for(let ye of T.layerUpdates){let rt=Re.data.subarray(ye*_e/Re.data.BYTES_PER_ELEMENT,(ye+1)*_e/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ye,Re.width,Re.height,1,Ce,rt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,fe.depth,Ce,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,je,Re.width,Re.height,fe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,fe.depth,Ce,qe,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,je,Re.width,Re.height,fe.depth,0,Ce,qe,Re.data)}else{ot&&$t&&t.texStorage2D(n.TEXTURE_2D,ge,je,bt[0].width,bt[0].height);for(let J=0,re=bt.length;J<re;J++)Re=bt[J],T.format!==pi?Ce!==null?ot?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,J,je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?O&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Re.width,Re.height,Ce,qe,Re.data):t.texImage2D(n.TEXTURE_2D,J,je,Re.width,Re.height,0,Ce,qe,Re.data)}else if(T.isDataArrayTexture)if(ot){if($t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,je,fe.width,fe.height,fe.depth),O)if(T.layerUpdates.size>0){let J=fm(fe.width,fe.height,T.format,T.type);for(let re of T.layerUpdates){let _e=fe.data.subarray(re*J/fe.data.BYTES_PER_ELEMENT,(re+1)*J/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,Ce,qe,_e)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,qe,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,fe.width,fe.height,fe.depth,0,Ce,qe,fe.data);else if(T.isData3DTexture)ot?($t&&t.texStorage3D(n.TEXTURE_3D,ge,je,fe.width,fe.height,fe.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,qe,fe.data)):t.texImage3D(n.TEXTURE_3D,0,je,fe.width,fe.height,fe.depth,0,Ce,qe,fe.data);else if(T.isFramebufferTexture){if($t)if(ot)t.texStorage2D(n.TEXTURE_2D,ge,je,fe.width,fe.height);else{let J=fe.width,re=fe.height;for(let _e=0;_e<ge;_e++)t.texImage2D(n.TEXTURE_2D,_e,je,J,re,0,Ce,qe,null),J>>=1,re>>=1}}else if(bt.length>0){if(ot&&$t){let J=Oe(bt[0]);t.texStorage2D(n.TEXTURE_2D,ge,je,J.width,J.height)}for(let J=0,re=bt.length;J<re;J++)Re=bt[J],ot?O&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ce,qe,Re):t.texImage2D(n.TEXTURE_2D,J,je,Ce,qe,Re);T.generateMipmaps=!1}else if(ot){if($t){let J=Oe(fe);t.texStorage2D(n.TEXTURE_2D,ge,je,J.width,J.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,qe,fe)}else t.texImage2D(n.TEXTURE_2D,0,je,Ce,qe,fe);m(T)&&p(ie),Ue.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function te(P,T,Y){if(T.image.length!==6)return;let ie=ue(P,T),ae=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let ee=i.get(ae);if(ae.version!==ee.__version||ie===!0){t.activeTexture(n.TEXTURE0+Y);let Ue=gt.getPrimaries(gt.workingColorSpace),xe=T.colorSpace===us?null:gt.getPrimaries(T.colorSpace),Ee=T.colorSpace===us||Ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let St=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let re=0;re<6;re++)!St&&!fe?Ce[re]=v(T.image[re],!0,r.maxCubemapSize):Ce[re]=fe?T.image[re].image:T.image[re],Ce[re]=Qt(T,Ce[re]);let qe=Ce[0],je=s.convert(T.format,T.colorSpace),Re=s.convert(T.type),bt=x(T.internalFormat,je,Re,T.colorSpace),ot=T.isVideoTexture!==!0,$t=ee.__version===void 0||ie===!0,O=ae.dataReady,ge=S(T,qe);ce(n.TEXTURE_CUBE_MAP,T);let J;if(St){ot&&$t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,bt,qe.width,qe.height);for(let re=0;re<6;re++){J=Ce[re].mipmaps;for(let _e=0;_e<J.length;_e++){let ye=J[_e];T.format!==pi?je!==null?ot?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e,0,0,ye.width,ye.height,je,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e,bt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e,0,0,ye.width,ye.height,je,Re,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e,bt,ye.width,ye.height,0,je,Re,ye.data)}}}else{if(J=T.mipmaps,ot&&$t){J.length>0&&ge++;let re=Oe(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,bt,re.width,re.height)}for(let re=0;re<6;re++)if(fe){ot?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce[re].width,Ce[re].height,je,Re,Ce[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,Ce[re].width,Ce[re].height,0,je,Re,Ce[re].data);for(let _e=0;_e<J.length;_e++){let rt=J[_e].image[re].image;ot?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e+1,0,0,rt.width,rt.height,je,Re,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e+1,bt,rt.width,rt.height,0,je,Re,rt.data)}}else{ot?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,je,Re,Ce[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,je,Re,Ce[re]);for(let _e=0;_e<J.length;_e++){let ye=J[_e];ot?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e+1,0,0,je,Re,ye.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e+1,bt,je,Re,ye.image[re])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,Y,ie,ae,ee){let Ue=s.convert(Y.format,Y.colorSpace),xe=s.convert(Y.type),Ee=x(Y.internalFormat,Ue,xe,Y.colorSpace),St=i.get(T),fe=i.get(Y);if(fe.__renderTarget=T,!St.__hasExternalTextures){let Ce=Math.max(1,T.width>>ee),qe=Math.max(1,T.height>>ee);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Ee,Ce,qe,T.depth,0,Ue,xe,null):t.texImage2D(ae,ee,Ee,Ce,qe,0,Ue,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,0,ut(T)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ie=T.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,ee=y(T.stencilBuffer,ae),Ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=ut(T);mt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ee,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,P)}else{let ie=T.textures;for(let ae=0;ae<ie.length;ae++){let ee=ie[ae],Ue=s.convert(ee.format,ee.colorSpace),xe=s.convert(ee.type),Ee=x(ee.internalFormat,Ue,xe,ee.colorSpace),St=ut(T);Y&&mt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Ee,T.width,T.height):mt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let ae=ie.__webglTexture,ee=ut(T);if(T.depthTexture.format===ha)mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(T.depthTexture.format===da)mt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ke(P){let T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=ie}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");me(T.__webglFramebuffer,P)}else if(Y){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),Q(T.__webglDepthbuffer[ie],P,!1);else{let ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Q(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(P,T,Y){let ie=i.get(P);T!==void 0&&se(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Ke(P)}function qt(P){let T=P.texture,Y=i.get(P),ie=i.get(T);P.addEventListener("dispose",A);let ae=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,a.memory.textures++),ee){Y.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)Y.__webglFramebuffer[xe][Ee]=n.createFramebuffer()}else Y.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)Y.__webglFramebuffer[xe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let xe=0,Ee=ae.length;xe<Ee;xe++){let St=i.get(ae[xe]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&mt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Ee=ae[xe];Y.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[xe]);let St=s.convert(Ee.format,Ee.colorSpace),fe=s.convert(Ee.type),Ce=x(Ee.internalFormat,St,fe,Ee.colorSpace,P.isXRRenderTarget===!0),qe=ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Ce,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ce(n.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)se(Y.__webglFramebuffer[xe][Ee],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else se(Y.__webglFramebuffer[xe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,Ee=ae.length;xe<Ee;xe++){let St=ae[xe],fe=i.get(St);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),ce(n.TEXTURE_2D,St),se(Y.__webglFramebuffer,P,St,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),m(St)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ie.__webglTexture),ce(xe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)se(Y.__webglFramebuffer[Ee],P,T,n.COLOR_ATTACHMENT0,xe,Ee);else se(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,xe,0);m(T)&&p(xe),t.unbindTexture()}P.depthBuffer&&Ke(P)}function Ot(P){let T=P.textures;for(let Y=0,ie=T.length;Y<ie;Y++){let ae=T[Y];if(m(ae)){let ee=b(P),Ue=i.get(ae).__webglTexture;t.bindTexture(ee,Ue),p(ee),t.unbindTexture()}}}let nt=[],U=[];function ei(P){if(P.samples>0){if(mt(P)===!1){let T=P.textures,Y=P.width,ie=P.height,ae=n.COLOR_BUFFER_BIT,ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(P),xe=T.length>1;if(xe)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);let St=i.get(T[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,ae,n.NEAREST),l===!0&&(nt.length=0,U.length=0,nt.push(n.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nt.push(ee),U.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);let St=i.get(T[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,St,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ut(P){return Math.min(r.maxSamples,P.samples)}function mt(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Qt(P,T){let Y=P.colorSpace,ie=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Xn&&Y!==us&&(gt.getTransfer(Y)===kt?(ie!==pi||ae!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=Pe,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=ei,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=se,this.useMultisampledRTT=mt}function f2(n,e){function t(i,r=us){let s,a=gt.getTransfer(r);if(i===zi)return n.UNSIGNED_BYTE;if(i===ju)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zp)return n.BYTE;if(i===Kp)return n.SHORT;if(i===Go)return n.UNSIGNED_SHORT;if(i===$u)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===jp)return n.ALPHA;if(i===Jp)return n.RGB;if(i===pi)return n.RGBA;if(i===Qp)return n.LUMINANCE;if(i===em)return n.LUMINANCE_ALPHA;if(i===ha)return n.DEPTH_COMPONENT;if(i===da)return n.DEPTH_STENCIL;if(i===Qu)return n.RED;if(i===ef)return n.RED_INTEGER;if(i===tm)return n.RG;if(i===tf)return n.RG_INTEGER;if(i===nf)return n.RGBA_INTEGER;if(i===Tc||i===Ac||i===Ec||i===Cc)if(a===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rf||i===sf||i===af||i===of)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===af)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===of)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lf||i===cf||i===hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===lf||i===cf)return a===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===xf||i===yf||i===_f||i===Mf||i===bf||i===wf||i===Sf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===uf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ff)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===df)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_f)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sf)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Tf||i===Af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Rc)return a===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nm||i===Ef||i===Cf||i===Rf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ef)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`,Tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new bn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:d2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Am=class extends es{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new Tm,m=t.getContextAttributes(),p=null,b=null,x=[],y=[],S=new Le,w=null,A=new vn;A.viewport=new vt;let C=new vn;C.viewport=new vt;let _=[A,C],M=new Bu,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=x[X];return te===void 0&&(te=new No,x[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=x[X];return te===void 0&&(te=new No,x[X]=te),te.getGripSpace()},this.getHand=function(X){let te=x[X];return te===void 0&&(te=new No,x[X]=te),te.getHandSpace()};function D(X){let te=y.indexOf(X.inputSource);if(te===-1)return;let se=x[te];se!==void 0&&(se.update(X.inputSource,X.frame,c||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let X=0;X<x.length;X++){let te=y[X];te!==null&&(y[X]=null,x[X].disconnect(te))}R=null,z=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,b=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Q=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?da:ha,Q=m.stencil?Da:ks);let Ke={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new vi(f.textureWidth,f.textureHeight,{format:pi,type:zi,depthTexture:new _a(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vi(d.framebufferWidth,d.framebufferHeight,{format:pi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let te=0;te<X.removed.length;te++){let se=X.removed[te],Q=y.indexOf(se);Q>=0&&(y[Q]=null,x[Q].disconnect(se))}for(let te=0;te<X.added.length;te++){let se=X.added[te],Q=y.indexOf(se);if(Q===-1){for(let Ke=0;Ke<x.length;Ke++)if(Ke>=y.length){y.push(se),Q=Ke;break}else if(y[Ke]===null){y[Ke]=se,Q=Ke;break}if(Q===-1)break}let me=x[Q];me&&me.connect(se)}}let V=new L,H=new L;function W(X,te,se){V.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(se.matrixWorld);let Q=V.distanceTo(H),me=te.projectionMatrix.elements,Ke=se.projectionMatrix.elements,Pe=me[14]/(me[10]-1),qt=me[14]/(me[10]+1),Ot=(me[9]+1)/me[5],nt=(me[9]-1)/me[5],U=(me[8]-1)/me[0],ei=(Ke[8]+1)/Ke[0],ut=Pe*U,mt=Pe*ei,Ne=Q/(-U+ei),Qt=Ne*-U;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Qt),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),me[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Oe=Pe+Ne,P=qt+Ne,T=ut-Qt,Y=mt+(Q-Qt),ie=Ot*qt/P*Oe,ae=nt*qt/P*Oe;X.projectionMatrix.makePerspective(T,Y,ie,ae,Oe,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Z(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let te=X.near,se=X.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(se=v.depthFar)),M.near=C.near=A.near=te,M.far=C.far=A.far=se,(R!==M.near||z!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,z=M.far),A.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;let Q=X.parent,me=M.cameras;Z(M,Q);for(let Ke=0;Ke<me.length;Ke++)Z(me[Ke],Q);me.length===2?W(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),ne(X,M,Q)};function ne(X,te,se){se===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ga*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let $=null;function ce(X,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Q=!1;se.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let Pe=0;Pe<se.length;Pe++){let qt=se[Pe],Ot=null;if(d!==null)Ot=d.getViewport(qt);else{let U=u.getViewSubImage(f,qt);Ot=U.viewport,Pe===0&&(e.setRenderTargetTextures(b,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(b))}let nt=_[Pe];nt===void 0&&(nt=new vn,nt.layers.enable(Pe),nt.viewport=new vt,_[Pe]=nt),nt.matrix.fromArray(qt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(qt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Pe===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(nt)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Pe=u.getDepthInformation(se[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,r.renderState)}}for(let se=0;se<x.length;se++){let Q=y[se],me=x[se];Q!==null&&me!==void 0&&me.update(Q,te,c||a)}$&&$(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let ue=new h1;ue.setAnimationLoop(ce),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}},Fa=new wn,m2=new Be;function g2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(m.envMap.value=x,Fa.copy(y),Fa.x*=-1,Fa.y*=-1,Fa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fa.y*=-1,Fa.z*=-1),m.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(Fa)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function v2(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let y=x.program;i.uniformBlockBinding(b,y)}function c(b,x){let y=r[b.id];y===void 0&&(g(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",m));let S=x.program;i.updateUBOMapping(b,S);let w=e.render.frame;s[b.id]!==w&&(f(b),s[b.id]=w)}function h(b){let x=u();b.__bindingPointIndex=x;let y=n.createBuffer(),S=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=r[b.id],y=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,A=y.length;w<A;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,M=C.length;_<M;_++){let R=C[_];if(d(R,w,_,S)===!0){let z=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let G=0;G<D.length;G++){let V=D[G],H=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,z+N,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,x,y,S){let w=b.value,A=x+"_"+y;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let C=S[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(b){let x=b.uniforms,y=0,S=16;for(let A=0,C=x.length;A<C;A++){let _=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,R=_.length;M<R;M++){let z=_[M],D=Array.isArray(z.value)?z.value:[z.value];for(let N=0,G=D.length;N<G;N++){let V=D[N],H=v(V),W=y%S,Z=W%H.boundary,ne=W+Z;y+=Z,ne!==0&&S-ne<H.storage&&(y+=S-ne),z.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=H.storage}}}let w=y%S;return w>0&&(y+=S-w),b.__size=y,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Nf=class{constructor(e={}){let{canvas:t=Lx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=hs,this.toneMappingExposure=1;let y=this,S=!1,w=0,A=0,C=null,_=-1,M=null,R=new vt,z=new vt,D=null,N=new Ae(0),G=0,V=t.width,H=t.height,W=1,Z=null,ne=null,$=new vt(0,0,V,H),ce=new vt(0,0,V,H),ue=!1,X=new Oo,te=!1,se=!1;this.transmissionResolutionScale=1;let Q=new Be,me=new Be,Ke=new L,Pe=new vt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function nt(){return C===null?W:1}let U=i;function ei(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){let B="webgl2";if(U=ei(B,E),U===null)throw ei(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ut,mt,Ne,Qt,Oe,P,T,Y,ie,ae,ee,Ue,xe,Ee,St,fe,Ce,qe,je,Re,bt,ot,$t,O;function ge(){ut=new NS(U),ut.init(),ot=new f2(U,ut),mt=new CS(U,ut,e,ot),Ne=new h2(U,ut),mt.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),Qt=new BS(U),Oe=new jT,P=new u2(U,ut,Ne,Oe,mt,ot,Qt),T=new IS(y),Y=new US(y),ie=new WM(U),$t=new AS(U,ie),ae=new FS(U,ie,Qt,$t),ee=new kS(U,ae,ie,Qt),je=new zS(U,mt,P),fe=new RS(Oe),Ue=new $T(y,T,Y,ut,mt,$t,fe),xe=new g2(y,Oe),Ee=new QT,St=new s2(ut),qe=new TS(y,T,Y,Ne,ee,d,l),Ce=new l2(y,ee,mt),O=new v2(U,Qt,mt,Ne),Re=new ES(U,ut,Qt),bt=new OS(U,ut,Qt),Qt.programs=Ue.programs,y.capabilities=mt,y.extensions=ut,y.properties=Oe,y.renderLists=Ee,y.shadowMap=Ce,y.state=Ne,y.info=Qt}ge();let J=new Am(y,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(V,H,!1))},this.getSize=function(E){return E.set(V,H)},this.setSize=function(E,B,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,H=B,t.width=Math.floor(E*W),t.height=Math.floor(B*W),K===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(V*W,H*W).floor()},this.setDrawingBufferSize=function(E,B,K){V=E,H=B,W=K,t.width=Math.floor(E*K),t.height=Math.floor(B*K),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,B,K,j){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,B,K,j),Ne.viewport(R.copy($).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,B,K,j){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,B,K,j),Ne.scissor(z.copy(ce).multiplyScalar(W).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){Ne.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,K=!0){let j=0;if(E){let k=!1;if(C!==null){let he=C.texture.format;k=he===nf||he===tf||he===ef}if(k){let he=C.texture.type,ve=he===zi||he===ks||he===Go||he===Da||he===ju||he===Ju,Te=qe.getClearColor(),Ie=qe.getClearAlpha(),Je=Te.r,Qe=Te.g,Ve=Te.b;ve?(g[0]=Je,g[1]=Qe,g[2]=Ve,g[3]=Ie,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Je,v[1]=Qe,v[2]=Ve,v[3]=Ie,U.clearBufferiv(U.COLOR,0,v))}else j|=U.COLOR_BUFFER_BIT}B&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),qe.dispose(),Ee.dispose(),St.dispose(),Oe.dispose(),T.dispose(),Y.dispose(),ee.dispose(),$t.dispose(),O.dispose(),Ue.dispose(),J.dispose(),J.removeEventListener("sessionstart",$g),J.removeEventListener("sessionend",jg),ia.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Qt.autoReset,B=Ce.enabled,K=Ce.autoUpdate,j=Ce.needsUpdate,k=Ce.type;ge(),Qt.autoReset=E,Ce.enabled=B,Ce.autoUpdate=K,Ce.needsUpdate=j,Ce.type=k}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){let B=E.target;B.removeEventListener("dispose",rt),ln(B)}function ln(E){ti(E),Oe.remove(E)}function ti(E){let B=Oe.get(E).programs;B!==void 0&&(B.forEach(function(K){Ue.releaseProgram(K)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,K,j,k,he){B===null&&(B=qt);let ve=k.isMesh&&k.matrixWorld.determinant()<0,Te=N_(E,B,K,j,k);Ne.setMaterial(j,ve);let Ie=K.index,Je=1;if(j.wireframe===!0){if(Ie=ae.getWireframeAttribute(K),Ie===void 0)return;Je=2}let Qe=K.drawRange,Ve=K.attributes.position,Tt=Qe.start*Je,Nt=(Qe.start+Qe.count)*Je;he!==null&&(Tt=Math.max(Tt,he.start*Je),Nt=Math.min(Nt,(he.start+he.count)*Je)),Ie!==null?(Tt=Math.max(Tt,0),Nt=Math.min(Nt,Ie.count)):Ve!=null&&(Tt=Math.max(Tt,0),Nt=Math.min(Nt,Ve.count));let _n=Nt-Tt;if(_n<0||_n===1/0)return;$t.setup(k,j,Te,K,Ie);let cn,Ct=Re;if(Ie!==null&&(cn=ie.get(Ie),Ct=bt,Ct.setIndex(cn)),k.isMesh)j.wireframe===!0?(Ne.setLineWidth(j.wireframeLinewidth*nt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(k.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),Ne.setLineWidth(Ge*nt()),k.isLineSegments?Ct.setMode(U.LINES):k.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else k.isPoints?Ct.setMode(U.POINTS):k.isSprite&&Ct.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ge=k._multiDrawStarts,Wn=k._multiDrawCounts,Ft=k._multiDrawCount,$i=Ie?ie.get(Ie).bytesPerElement:1,ho=Oe.get(j).currentProgram.getUniforms();for(let Si=0;Si<Ft;Si++)ho.setValue(U,"_gl_DrawID",Si),Ct.render(Ge[Si]/$i,Wn[Si])}else if(k.isInstancedMesh)Ct.renderInstances(Tt,_n,k.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Wn=Math.min(K.instanceCount,Ge);Ct.renderInstances(Tt,_n,Wn)}else Ct.render(Tt,_n)};function Bt(E,B,K){E.transparent===!0&&E.side===Rt&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,kh(E,B,K),E.side=nr,E.needsUpdate=!0,kh(E,B,K),E.side=Rt):kh(E,B,K)}this.compile=function(E,B,K=null){K===null&&(K=E),p=St.get(K),p.init(B),x.push(p),K.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==K&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let j=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let Te=he[ve];Bt(Te,K,k),j.add(Te)}else Bt(he,K,k),j.add(he)}),p=x.pop(),j},this.compileAsync=function(E,B,K=null){let j=this.compile(E,B,K);return new Promise(k=>{function he(){if(j.forEach(function(ve){Oe.get(ve).currentProgram.isReady()&&j.delete(ve)}),j.size===0){k(E);return}setTimeout(he,10)}ut.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ki=null;function Wr(E){Ki&&Ki(E)}function $g(){ia.stop()}function jg(){ia.start()}let ia=new h1;ia.setAnimationLoop(Wr),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(E){Ki=E,J.setAnimationLoop(E),E===null?ia.stop():ia.start()},J.addEventListener("sessionstart",$g),J.addEventListener("sessionend",jg),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,C),p=St.get(E,x.length),p.init(B),x.push(p),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(me),se=this.localClippingEnabled,te=fe.init(this.clippingPlanes,se),m=Ee.get(E,b.length),m.init(),b.push(m),J.enabled===!0&&J.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Jd(he,B,-1/0,y.sortObjects)}Jd(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,ne),Ot=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ot&&qe.addToRenderList(m,E),this.info.render.frame++,te===!0&&fe.beginShadows();let K=p.state.shadowsArray;Ce.render(K,E,B),te===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let he=B.cameras;if(k.length>0)for(let ve=0,Te=he.length;ve<Te;ve++){let Ie=he[ve];Qg(j,k,E,Ie)}Ot&&qe.render(E);for(let ve=0,Te=he.length;ve<Te;ve++){let Ie=he[ve];Jg(m,E,Ie,Ie.viewport)}}else k.length>0&&Qg(j,k,E,B),Ot&&qe.render(E),Jg(m,E,B);C!==null&&A===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,B),$t.resetDefaultState(),_=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],te===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Jd(E,B,K,j){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){j&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);let ve=ee.update(E),Te=E.material;Te.visible&&m.push(E,ve,Te,K,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let ve=ee.update(E),Te=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Pe.copy(ve.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(Te)){let Ie=ve.groups;for(let Je=0,Qe=Ie.length;Je<Qe;Je++){let Ve=Ie[Je],Tt=Te[Ve.materialIndex];Tt&&Tt.visible&&m.push(E,ve,Tt,K,Pe.z,Ve)}}else Te.visible&&m.push(E,ve,Te,K,Pe.z,null)}}let he=E.children;for(let ve=0,Te=he.length;ve<Te;ve++)Jd(he[ve],B,K,j)}function Jg(E,B,K,j){let k=E.opaque,he=E.transmissive,ve=E.transparent;p.setupLightsView(K),te===!0&&fe.setGlobalState(y.clippingPlanes,K),j&&Ne.viewport(R.copy(j)),k.length>0&&zh(k,B,K),he.length>0&&zh(he,B,K),ve.length>0&&zh(ve,B,K),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Qg(E,B,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new vi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Tr:zi,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let he=p.state.transmissionRenderTarget[j.id],ve=j.viewport||R;he.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Te=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(N),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&qe.render(K);let Ie=y.toneMapping;y.toneMapping=hs;let Je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),te===!0&&fe.setGlobalState(y.clippingPlanes,j),zh(E,K,j),P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ve=0,Tt=B.length;Ve<Tt;Ve++){let Nt=B[Ve],_n=Nt.object,cn=Nt.geometry,Ct=Nt.material,Ge=Nt.group;if(Ct.side===Rt&&_n.layers.test(j.layers)){let Wn=Ct.side;Ct.side=Sn,Ct.needsUpdate=!0,ev(_n,K,j,cn,Ct,Ge),Ct.side=Wn,Ct.needsUpdate=!0,Qe=!0}}Qe===!0&&(P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he))}y.setRenderTarget(Te),y.setClearColor(N,G),Je!==void 0&&(j.viewport=Je),y.toneMapping=Ie}function zh(E,B,K){let j=B.isScene===!0?B.overrideMaterial:null;for(let k=0,he=E.length;k<he;k++){let ve=E[k],Te=ve.object,Ie=ve.geometry,Je=j===null?ve.material:j,Qe=ve.group;Te.layers.test(K.layers)&&ev(Te,B,K,Ie,Je,Qe)}}function ev(E,B,K,j,k,he){E.onBeforeRender(y,B,K,j,k,he),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,B,K,j,E,he),k.transparent===!0&&k.side===Rt&&k.forceSinglePass===!1?(k.side=Sn,k.needsUpdate=!0,y.renderBufferDirect(K,B,j,k,E,he),k.side=nr,k.needsUpdate=!0,y.renderBufferDirect(K,B,j,k,E,he),k.side=Rt):y.renderBufferDirect(K,B,j,k,E,he),E.onAfterRender(y,B,K,j,k,he)}function kh(E,B,K){B.isScene!==!0&&(B=qt);let j=Oe.get(E),k=p.state.lights,he=p.state.shadowsArray,ve=k.state.version,Te=Ue.getParameters(E,k.state,he,B,K),Ie=Ue.getProgramCacheKey(Te),Je=j.programs;j.environment=E.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(E.isMeshStandardMaterial?Y:T).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",rt),Je=new Map,j.programs=Je);let Qe=Je.get(Ie);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===ve)return nv(E,Te),Qe}else Te.uniforms=Ue.getUniforms(E),E.onBeforeCompile(Te,y),Qe=Ue.acquireProgram(Te,Ie),Je.set(Ie,Qe),j.uniforms=Te.uniforms;let Ve=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=fe.uniform),nv(E,Te),j.needsLights=O_(E),j.lightsStateVersion=ve,j.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=Qe,j.uniformsList=null,Qe}function tv(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=qo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function nv(E,B){let K=Oe.get(E);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function N_(E,B,K,j,k){B.isScene!==!0&&(B=qt),P.resetTextureUnits();let he=B.fog,ve=j.isMeshStandardMaterial?B.environment:null,Te=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xn,Ie=(j.isMeshStandardMaterial?Y:T).get(j.envMap||ve),Je=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!K.morphAttributes.position,Tt=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color,_n=hs;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_n=y.toneMapping);let cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=cn!==void 0?cn.length:0,Ge=Oe.get(j),Wn=p.state.lights;if(te===!0&&(se===!0||E!==M)){let ci=E===M&&j.id===_;fe.setState(j,E,ci)}let Ft=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Wn.state.version||Ge.outputColorSpace!==Te||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==Ie||j.fog===!0&&Ge.fog!==he||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==fe.numPlanes||Ge.numIntersection!==fe.numIntersection)||Ge.vertexAlphas!==Je||Ge.vertexTangents!==Qe||Ge.morphTargets!==Ve||Ge.morphNormals!==Tt||Ge.morphColors!==Nt||Ge.toneMapping!==_n||Ge.morphTargetsCount!==Ct)&&(Ft=!0):(Ft=!0,Ge.__version=j.version);let $i=Ge.currentProgram;Ft===!0&&($i=kh(j,B,k));let ho=!1,Si=!1,Bl=!1,rn=$i.getUniforms(),Fi=Ge.uniforms;if(Ne.useProgram($i.program)&&(ho=!0,Si=!0,Bl=!0),j.id!==_&&(_=j.id,Si=!0),ho||M!==E){Ne.buffers.depth.getReversed()?(Q.copy(E.projectionMatrix),Ux(Q),Nx(Q),rn.setValue(U,"projectionMatrix",Q)):rn.setValue(U,"projectionMatrix",E.projectionMatrix),rn.setValue(U,"viewMatrix",E.matrixWorldInverse);let gi=rn.map.cameraPosition;gi!==void 0&&gi.setValue(U,Ke.setFromMatrixPosition(E.matrixWorld)),mt.logarithmicDepthBuffer&&rn.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&rn.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Si=!0,Bl=!0)}if(k.isSkinnedMesh){rn.setOptional(U,k,"bindMatrix"),rn.setOptional(U,k,"bindMatrixInverse");let ci=k.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),rn.setValue(U,"boneTexture",ci.boneTexture,P))}k.isBatchedMesh&&(rn.setOptional(U,k,"batchingTexture"),rn.setValue(U,"batchingTexture",k._matricesTexture,P),rn.setOptional(U,k,"batchingIdTexture"),rn.setValue(U,"batchingIdTexture",k._indirectTexture,P),rn.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&rn.setValue(U,"batchingColorTexture",k._colorsTexture,P));let Oi=K.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&je.update(k,K,$i),(Si||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,rn.setValue(U,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Fi.envMap.value=Ie,Fi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Fi.envMapIntensity.value=B.environmentIntensity),Si&&(rn.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&F_(Fi,Bl),he&&j.fog===!0&&xe.refreshFogUniforms(Fi,he),xe.refreshMaterialUniforms(Fi,j,W,H,p.state.transmissionRenderTarget[E.id]),qo.upload(U,tv(Ge),Fi,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qo.upload(U,tv(Ge),Fi,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&rn.setValue(U,"center",k.center),rn.setValue(U,"modelViewMatrix",k.modelViewMatrix),rn.setValue(U,"normalMatrix",k.normalMatrix),rn.setValue(U,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ci=j.uniformsGroups;for(let gi=0,Qd=ci.length;gi<Qd;gi++){let ra=ci[gi];O.update(ra,$i),O.bind(ra,$i)}}return $i}function F_(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function O_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,K){Oe.get(E.texture).__webglTexture=B,Oe.get(E.depthTexture).__webglTexture=K;let j=Oe.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let K=Oe.get(E);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let B_=U.createFramebuffer();this.setRenderTarget=function(E,B=0,K=0){C=E,w=B,A=K;let j=!0,k=null,he=!1,ve=!1;if(E){let Ie=Oe.get(E);if(Ie.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ie.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Ie.__hasExternalTextures)P.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&Oe.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Je=E.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ve=!0);let Qe=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[B])?k=Qe[B][K]:k=Qe[B],he=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?k=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?k=Qe[K]:k=Qe,R.copy(E.viewport),z.copy(E.scissor),D=E.scissorTest}else R.copy($).multiplyScalar(W).floor(),z.copy(ce).multiplyScalar(W).floor(),D=ue;if(K!==0&&(k=B_),Ne.bindFramebuffer(U.FRAMEBUFFER,k)&&j&&Ne.drawBuffers(E,k),Ne.viewport(R),Ne.scissor(z),Ne.setScissorTest(D),he){let Ie=Oe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,K)}else if(ve){let Ie=Oe.get(E.texture),Je=B;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,K,Je)}else if(E!==null&&K!==0){let Ie=Oe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(E,B,K,j,k,he,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){Ne.bindFramebuffer(U.FRAMEBUFFER,Te);try{let Ie=E.texture,Je=Ie.format,Qe=Ie.type;if(!mt.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-j&&K>=0&&K<=E.height-k&&U.readPixels(B,K,j,k,ot.convert(Je),ot.convert(Qe),he)}finally{let Ie=C!==null?Oe.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,B,K,j,k,he,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){let Ie=E.texture,Je=Ie.format,Qe=Ie.type;if(!mt.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-j&&K>=0&&K<=E.height-k){Ne.bindFramebuffer(U.FRAMEBUFFER,Te);let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(B,K,j,k,ot.convert(Je),ot.convert(Qe),0);let Tt=C!==null?Oe.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Tt);let Nt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dx(U,Nt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.deleteBuffer(Ve),U.deleteSync(Nt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,K=0){E.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-K),k=Math.floor(E.image.width*j),he=Math.floor(E.image.height*j),ve=B!==null?B.x:0,Te=B!==null?B.y:0;P.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,ve,Te,k,he),Ne.unbindTexture()};let z_=U.createFramebuffer(),k_=U.createFramebuffer();this.copyTextureToTexture=function(E,B,K=null,j=null,k=0,he=null){E.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],B=arguments[2],he=arguments[3]||0,K=null),he===null&&(k!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let ve,Te,Ie,Je,Qe,Ve,Tt,Nt,_n,cn=E.isCompressedTexture?E.mipmaps[he]:E.image;if(K!==null)ve=K.max.x-K.min.x,Te=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,Qe=K.min.y,Ve=K.isBox3?K.min.z:0;else{let Oi=Math.pow(2,-k);ve=Math.floor(cn.width*Oi),Te=Math.floor(cn.height*Oi),E.isDataArrayTexture?Ie=cn.depth:E.isData3DTexture?Ie=Math.floor(cn.depth*Oi):Ie=1,Je=0,Qe=0,Ve=0}j!==null?(Tt=j.x,Nt=j.y,_n=j.z):(Tt=0,Nt=0,_n=0);let Ct=ot.convert(B.format),Ge=ot.convert(B.type),Wn;B.isData3DTexture?(P.setTexture3D(B,0),Wn=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Wn=U.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Wn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Ft=U.getParameter(U.UNPACK_ROW_LENGTH),$i=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ho=U.getParameter(U.UNPACK_SKIP_PIXELS),Si=U.getParameter(U.UNPACK_SKIP_ROWS),Bl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,cn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,cn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);let rn=E.isDataArrayTexture||E.isData3DTexture,Fi=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Oi=Oe.get(E),ci=Oe.get(B),gi=Oe.get(Oi.__renderTarget),Qd=Oe.get(ci.__renderTarget);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,gi.__webglFramebuffer),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qd.__webglFramebuffer);for(let ra=0;ra<Ie;ra++)rn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,k,Ve+ra),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,he,_n+ra)),U.blitFramebuffer(Je,Qe,ve,Te,Tt,Nt,ve,Te,U.DEPTH_BUFFER_BIT,U.NEAREST);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Oe.has(E)){let Oi=Oe.get(E),ci=Oe.get(B);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,z_),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,k_);for(let gi=0;gi<Ie;gi++)rn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oi.__webglTexture,k,Ve+gi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oi.__webglTexture,k),Fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ci.__webglTexture,he,_n+gi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ci.__webglTexture,he),k!==0?U.blitFramebuffer(Je,Qe,ve,Te,Tt,Nt,ve,Te,U.COLOR_BUFFER_BIT,U.NEAREST):Fi?U.copyTexSubImage3D(Wn,he,Tt,Nt,_n+gi,Je,Qe,ve,Te):U.copyTexSubImage2D(Wn,he,Tt,Nt,Je,Qe,ve,Te);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Wn,he,Tt,Nt,_n,ve,Te,Ie,Ct,Ge,cn.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Wn,he,Tt,Nt,_n,ve,Te,Ie,Ct,cn.data):U.texSubImage3D(Wn,he,Tt,Nt,_n,ve,Te,Ie,Ct,Ge,cn):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,Tt,Nt,ve,Te,Ct,Ge,cn.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,Tt,Nt,cn.width,cn.height,Ct,cn.data):U.texSubImage2D(U.TEXTURE_2D,he,Tt,Nt,ve,Te,Ct,Ge,cn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$i),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ho),U.pixelStorei(U.UNPACK_SKIP_ROWS,Si),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bl),he===0&&B.generateMipmaps&&U.generateMipmap(Wn),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,B,K=null,j=null,k=0){return E.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,E=arguments[2],B=arguments[3],k=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,K,j,k)},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,Ne.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var rr=["Ba\xEDa da Coroa","Fiordes da Aurora","Caldeira Rubra"],za=n=>Number.isInteger(n)&&n>0&&n<rr.length?n:0;var Cm=[],Vi=n=>n<0?0:n>1?1:n*n*(3-2*n),Zo=new Float32Array(65536),Rm=191;for(let n=0;n<Zo.length;n++)Rm=Math.imul(1664525,Rm)+1013904223>>>0,Zo[n]=Rm/2147483648-1;function Of(n,e){let t=Math.floor(n),i=Math.floor(e),r=t+i*256&65535,s=Vi(n-t),a=Vi(e-i);return(Zo[r]*(1-s)+Zo[r+1&65535]*s)*(1-a)+(Zo[r+256&65535]*(1-s)+Zo[r+257&65535]*s)*a}var Im=[[-1390,-1050,1140,1030],[1310,590,890,735],[990,-1700,650,490],[-1170,1500,710,470]];function x2(n,e,t){let i=Math.sqrt(e*e+t*t);if(i>2840||i<280)return-60;let r=Of(e/510,t/510),s=Of((e+t)/324,(t-e)/324),a=Of(e/106,t/106),o=Of(e/49,t/49),l=80*s+47*a+18*o,c=-120;if(n===1){let d=Math.abs(e-355*Math.sin(t/575)-130*r-68*a),g=Math.min(Math.abs(t+640+210*Math.cos(e/465)+105*s),Math.abs(t-1230-250*Math.sin(e/420)+80*a)),v=Vi((d-260)/580)*Vi((g-110)/490)*Vi((2680-d)/900);c=(590+355*r+195*s+178*(1-Math.abs(a))+l)*v-87,c=Math.max(c,136-1.45*Math.abs(d-326+56*s)+l*.74-90*Math.abs(r),260-Math.abs(d-2120+s*120)*1.3+l),c=Math.max(c,125-2.1*Math.abs(d-285+60*r)+l*.58-105*Vi((g-30)/450))}else{for(let[g,v,m,p]of Im){let b=e-g,x=t-v,y=Math.sqrt(b*b+x*x)/m+.055*s+.029*a,S=p*(1.18-1.34*y+.08*r)-p*.26*(1-Vi((y-.09)/.13));c=Math.max(c,S+l*.68)}let d=Math.abs(i-2220-238*r-96*s);c=Math.max(c,375-1.5*d+l+160*r-650*Vi((Math.cos(Math.atan2(e,t)*5+.65)+.12)*1.2))}let h=Math.round(Math.atan2(e,t)*4/Math.PI)*Math.PI/4,u=Math.abs(e*Math.cos(h)-t*Math.sin(h)),f=Vi((i-1630)/650)*(1-Vi((u-120)/450));return Math.max(-95,(c+65)*Vi((2840-i)/450)*Vi((i-280)/350)*(1-f)-65)}function Lc(n){if(!Cm[n]){let e=new Float32Array(90601);for(let t=0;t<e.length;t++)e[t]=x2(n,t%301*24-3600,Math.floor(t/301)*24-3600);Cm[n]=e}return Cm[n]}function m1(n,e,t){let i=Lc(n),r=(e+3600)/24,s=(t+3600)/24;if(r<0||s<0||r>=300||s>=300)return 0;let a=Math.floor(r)+301*Math.floor(s);r%=1,s%=1;let o=i[a],l=i[a+1],c=i[a+301],h=i[a+301+1];return Math.max(0,r+s<=1?o+(l-o)*r+(c-o)*s:h+(c-h)*(1-r)+(l-h)*(1-s))}function Pm(n,e){let t=new Ma(e.map(([i,r])=>new L(i,0,r)),!0);return t.arcLengthDivisions=e.length*384,{line:t,speed:n,period:t.getLength()/n}}var g1=[Pm(15,[[185,2100],[205,1630],[185,1100],[-35,781],[-270,1050],[-192,1610],[-174,2040],[-82,2340],[128,2350]]),Pm(11,[[534,2170],[814,2035],[1205,2170],[1440,2350],[1250,2540],[740,2510],[465,2400]]),Pm(13,[[-425,2580],[-989,2650],[-1520,2490],[-1750,2230],[-1890,2400],[-1540,2770],[-848,2900],[-278,2820],[-139,2640]])],Um=[.02,.44,.18,.67,.06,.58],HR=Um.map((n,e)=>g1[e>>1].period),Lm=new L,Dm=new L;function Nm(n,e){let{line:t,speed:i,period:r}=g1[n>>1],s=Um[n]+e/r,a=s-Math.floor(s);return t.getPointAt(a,Lm),t.getTangentAt(a,Dm),[Lm.x,Lm.z,Math.atan2(-Dm.x,-Dm.z),i]}var Er=n=>Um.map((e,t)=>Nm(t,n));var Rr=["Andorinha","Falc\xE3o","Condor","Arraia"],Fc=[85,95,130,105],Uc=[215,255,185,220],Gs=[155,115,85,125],Oc=["M\xEDssil","Escudo","Impulso","Reparo","Flares"];var Vf=["Vega","Fal\xE9sia","Brisa","\xCDcaro","Lua","Raio","Nimbo","Trov\xE3o"],we=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n)),yn=Math.PI*2,Ko=n=>Math.atan2(Math.sin(n),Math.cos(n)),Jt=n=>n.q?new Wt().fromArray(n.q).normalize():new Wt().setFromEuler(new wn(n.pitch,n.yaw,n.bank,"YXZ")),$e=n=>new L(n.x,n.y,n.z),Ln=n=>new L(0,0,-1).applyQuaternion(Jt(n)),jt=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Ir=n=>({x:3200*Math.sin(n*yn/8),z:3200*Math.cos(n*yn/8),y:124,yaw:n*yn/8});function ds(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var v1=ds(32),y2=[[-1400,-500,870,580],[-1550,450,700,600],[-2200,50,880,720],[-710,-1800,660,690],[680,-1700,580,520],[1180,1430,620,450],[-900,1980,600,350],[2350,-880,480,260],[1800,420,670,120],[-250,0,200,345],[250,0,200,345]],Om=450,sr=16,un=Om+1,xn=new Float32Array(un**2),x1=ds(4291),_2=Float32Array.from({length:65536},()=>x1()*2-1);function Dc(n,e){let t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i;r*=r*(3-2*r),s*=s*(3-2*s);let a=(o,l)=>_2[(o&255)+((l&255)<<8)];return(1-s)*(a(t,i)*(1-r)+a(t+1,i)*r)+s*(a(t,i+1)*(1-r)+a(t+1,i+1)*r)}function zf(n){return n=we(n,0,1),n*n*(3-2*n)}for(let n=0;n<xn.length;n++){let e=n%un*sr-3600,t=Math.floor(n/un)*sr-3600,i=-38,r=Dc(e/168,t/168),s=Dc(e/55,t/55),a=Math.abs(Dc(e/104+r*.45,t/192)),o=Dc(t/242,e/273),l=1-Math.abs(Dc(e/119+o*.71,t/142+r*.86));for(let[h,u,f,d]of y2){let g=((e-h)**2+(t-u)**2)/f**2;if(g<1.5){if(d>=350){let p=Math.sqrt(g)+.135*r+.074*o+.033*s,b=zf((1.05-p)/.48),x=zf((.86-p)/.83),y=1-l*l;i=Math.max(i,d*(b*(.42+.12*o+.068*r+.044*s-.17*y)+x*(.66-.22*a))-36+18*r);continue}let m=1-Math.max(0,g+.12*r+.05*s+(d===345?.24*o+.13*a:0))**1.72;i=Math.max(i,d*(m+.16*r-.19*a+.05*s)-12)}}t<-800&&(i=Math.min(i,(Math.abs(e-170*Math.sin(t/260))-115)*3));let c=Math.min(Math.abs(e),Math.abs(t),Math.abs(Math.abs(e)-Math.abs(t))*.707);if(e*e+t*t>42e4&&i>45){let h=45+Math.max(0,c-69)*2.65;e>1100&&t>0&&t<1e3&&e>t+450?i=Math.min(i,h):i=45+(i-45)*zf((c-54)/(260+r*85+o*42))}xn[n]=Math.max(-38,i)}for(let n=0;n<2;n++){let e=xn.slice();for(let t=un+1;t<e.length-un-1;t++){let i=zf((e[t]-90)/120);if(!i)continue;let r=(e[t-un]+e[t+un]+e[t-1]+e[t+1])*.25;xn[t]+=(r-e[t])*i*.72}}for(let n=0;n<35e3;n++){let e=Math.floor(x1()*xn.length),t=0;for(let i=0;i<32&&xn[e]>12;i++){let r=e;for(let a of[-1,1,un,-un,un+1,un-1,1-un,-un-1])xn[e+a]<xn[r]&&(r=e+a);let s=we(((xn[e]-xn[r])*.19-t)*.33,-2,2.8);if(xn[e]-=s,t+=s,r===e)break;e=r}}function Tn(n,e,t=0){if(t)return m1(t,n,e);let i=(n+3600)/sr,r=(e+3600)/sr;if(i<0||r<0||i>=Om||r>=Om)return 0;let s=Math.floor(i)+un*Math.floor(r);i%=1,r%=1;let a=xn[s],o=xn[s+1],l=xn[s+un],c=xn[s+un+1];return Math.max(0,i+r<=1?a+(o-a)*i+(l-a)*r:c+(l-c)*(1-i)+(o-c)*(1-r))}var Nc=[];for(let n=0;n<9;n++)for(let e=0;e<9;e++){let t=1370+n*104,i=24+e*112,r=Tn(t,i);r>35&&n!==4&&e!==4&&i>105&&Nc.push([t,i,25+v1()*14,r+60+v1()**2*420])}var wi=Array.from({length:6},(n,e)=>[(-1)**e*(230+173*e),1910+97*e,.21*e]),Gf=[],kf=new Map,Bf=ds(725);for(let n=0;n<xn.length;n++){let e=xn[n],t=n%un*sr-3600,i=Math.floor(n/un)*sr-3600;if(e>20&&e<520&&Math.abs(e-Tn(t+11,i+9))<9&&Math.abs(e-Tn(t-9,i+11))<10&&Bf()<.53&&!(t>1300&&i>80&&t<2360&&i<990)){let r=6+Bf()*9;for(let s=0;s<2;s++){let a=t+Bf()*18-9,o=i+Bf()*18-9,l=Tn(a,o);if(l<12||Math.abs(l-e)>10)continue;let c=[a,l+r*.44,o,r,n];Gf.push(c);for(let h=Math.floor((a-r)/32);h<=Math.floor((a+r)/32);h++)for(let u=Math.floor((o-r)/32);u<=Math.floor((o+r)/32);u++){let f=h*512+u;kf.has(f)||kf.set(f,[]),kf.get(f).push(c)}}}}var Fm=Array.from({length:49},(n,e)=>297+21*Math.cos(e*.287)+11*Math.sin(e*.64)+5*Math.sin(1.53*e)+27*Math.abs(e/24-1));function M2(n){let e=(n+252)/10.5,t=Math.floor(e);return Fm[t]+(Fm[t+1]-Fm[t])*(e-t)}function Hs(n,e=wi,t=0){let{x:i,y:r,z:s}=n,a=Math.abs(i),o=Math.abs(s-1650);if(t){if(r<=Tn(i,s,t))return!0;if(r>150)return!1}else{if(r>920)return!1;if(r<=Tn(i,s))return!0;if(r<560){let l=kf.get(Math.floor(i/32)*512+Math.floor(s/32));if(l)for(let[c,h,u,f]of l){let d=(r-h)/f,g=((i-c)**2+(s-u)**2)/(f*f),v=h-f*.44;if(!(d<-.8||d>1.34)){if(g<.014&&d<.65)return!0;if(v<50){if(d>.39&&d<1.1&&g<.8)return!0}else if(v>220){if(d>-.16&&g<(.84-.55*d)**2)return!0}else if(g+((d-.3)*.92)**2<.75)return!0}}}if(r<21)for(let[l,c,h]of e){if(Math.abs(i-l)>33||Math.abs(s-c)>33)continue;let u=Math.abs((i-l)*Math.cos(h)-(s-c)*Math.sin(h)),f=(s-c)*Math.cos(h)+(i-l)*Math.sin(h);if(u<9.5&&Math.abs(f)<30&&r<=6||u<7.5&&Math.abs(f-6)<12.5&&r<=13.5||u<4&&Math.abs(f-8)<3&&r<=19.5)return!0}if(r<206.5&&Math.abs(i-895)<39&&Math.abs(s-2214)<39){let l=r<10?35:r<15?29:r<164?24-r/16:r<180?22:r<195?15:r<199?18:18-(r-199)*2;if((i-895)**2+(s-2214)**2<l**2)return!0}if(a<252&&Math.abs(s)<50&&r<M2(i)&&r>220-a*a*.0024)return!0;if(i>1300&&i<2400&&s>-50&&s<1040)for(let l=0;l<Nc.length;l++){let[c,h,u,f]=Nc[l],d=Math.abs(c-i),g=Math.abs(h-s),v=l%4,m=v===1&&r>f*.66?u*.84:u;if(d<=m+1&&g<=m+1&&d+g<=m*(2-[.15,.2,.31,.49][v])+2&&r<f+4||Math.max(d,g)<u*.51&&r<f+17)return!0}if(o<41&&a<=801&&r<346){let l=Math.abs(a-404);if(o<=18&&r>=140&&r<=159||l<28&&o<40.5&&r<16||l<20&&o<32&&r<28||l<=13.5&&Math.abs(o-21)<=7.5&&r<=341)return!0;if(l<=11.5&&o<=16){if([66,126,268,311].some(c=>Math.abs(r-c)<6))return!0;if(l<=3.1){for(let[c,h]of[[32,60],[72,120],[274,305]])if(r>=c&&r<=h&&Math.abs(o-Math.abs((r-c)/(h-c)*30-15))<3.4)return!0}}if(Math.abs(o-17)<2.4&&r>156){let c=f=>178+153*(1-Math.abs(f-404)/404)**2,h=Math.floor(a/20)*20,u=c(h)+(c(h+20)-c(h))*(a-h)/20;if(Math.abs(r-u)<2.5||Math.abs(o-17)<1&&Math.abs(a-Math.round(a/20)*20)<1&&r<u)return!0}}}if(r<=150&&Math.hypot(i,s)>2870){let l=Math.round(Math.atan2(i,s)*8/yn)*yn/8,c=Math.abs(i*Math.cos(l)-s*Math.sin(l)),h=s*Math.cos(l)+i*Math.sin(l)-3200;if(c<49&&Math.abs(h)<82&&r<120.5||c<32.5&&h>-308&&h<72&&r>119&&r<121||c>24&&c<28&&h<-80&&h>-302&&r>106&&r<120||c>=29&&c<34&&h>-33&&h<37&&r>121&&r<145||c<36.5&&h>-37&&h<47&&r>=121&&(c>=33.5||h>=43.5||r>=146.5))return!0}return!1}function Cr(n,e,t=wi,i=0){let r=Math.ceil(jt(n,e)/4);for(let s=1;s<r;s++)if(Hs($e(n).lerp(e,s/r),t,i))return!1;return!0}var Bm=()=>({x:0,y:450,z:0});function y1(n=!1,e=!1,t=!0,i=0){i=za(i);let r={arena:i,time:-3,patrol:!0,king:-1,left:300,shared:n,training:e,win:-1,crown:Bm(),drop:0,planes:[],boxes:[],shots:[],events:[],seq:0};for(let s=0;s<8;s++){let a=Bc(s,s%4,Vf[s],!0);a.out=!t,r.planes.push(a)}for(let s=0;s<16;s++){let a=s*yn/16,o=s%2?960:2040,l=o*Math.sin(a),c=o*Math.cos(a);r.boxes.push({x:l,z:c,y:Math.max(Tn(l,c,i)+100,s%2?510:320),type:s%5,cd:0})}return r}function Bc(n,e,t,i=!1){return{i:n,j:e,name:t,bot:i,...Ir(n),q:null,acro:!1,pitch:0,bank:0,speed:0,hp:Fc[e],heat:0,cool:0,hot:!1,dead:0,age:0,miss:0,item:-1,shield:0,boost:0,nitro:1,turbo:!1,recharge:0,exhausted:!1,tookControl:!1,heal:0,lock:0,target:-1,kills:0,deaths:0,steals:0,hold:0,best:0,streak:0,hits:0,fired:0,assists:0}}function $o(n,e,t,i=-1,r=0){n.events.push({id:++n.seq,t:e,x:t.x,y:t.y,z:t.z,i:t.i,k:i,extra:r,time:n.time}),n.events.length>36&&n.events.shift()}function zm(n,e){n.king=e,n.shared||(n.left=300);for(let t of n.planes)t.streak=0;if(e>=0){let t=n.planes[e];t.steals++,$o(n,"crown",t)}}function b2(n,e){e.i===n.king&&(zm(n,-1),n.crown=$e(e),n.crown.y=Math.max(250,Tn(e.x,e.z,n.arena)+100,e.y),(Hs(n.crown,n.patrol?Er(n.time):wi,n.arena)||n.crown.length()>2950)&&(n.crown=Bm()),n.drop=n.time)}function _1(n,e,t,i){e.hp=0,e.dead=5,e.deaths++,e.protect=!1;let r=n.planes[t];r&&r.kills++;for(let[s,a]of Object.entries(e.damage||{}))+s!==t&&n.time-a<8&&n.planes[s].assists++;e.damage={},$o(n,"death",e,t,i),n.king===e.i&&(r&&!r.dead&&!r.out?zm(n,t):b2(n,e))}function w2(n,e,t,i,r){if(!(e.dead||e.protect)){if(e.shield>0){let s=Math.min(i,e.armor);e.armor-=s,i-=s,e.armor||(e.shield=0)}e.hp-=i,(e.damage??={})[t]=n.time,e.heal=0,n.planes[t].hits++,$o(n,"hit",e,t),e.hp<=0&&_1(n,e,t,r)}}function S2(n,e,t){let i=n.king===e.i,r=n.planes[n.king]||n.crown,s=n.time*.144+e.i,a=i?{x:2020*Math.sin(s),z:2e3*Math.cos(s),y:910+175*Math.cos(s*4)}:r;if(n.training&&(a={x:1450*Math.cos(s),z:1430*Math.sin(s),y:760}),!i&&n.king>=0&&!e.miss&&e.item<0&&e.i%2){let d=n.boxes.find(g=>!g.cd&&jt(e,g)<510&&Ln(e).dot($e(g).sub(e).normalize())>.76);d&&(a=d)}let o=jt(e,a),l=Ln(e),c=$e(a).sub(e);!i&&a.speed&&c.addScaledVector(Ln(a),a.speed*o/900);let h=Ko(Math.atan2(-c.x,-c.z)-e.yaw),u=Math.atan2(c.y,Math.hypot(c.x,c.z));for(let d=1;d<=5;d++){let g=$e(e).addScaledVector(l,85*d);(Hs(g,t,n.arena)||Tn(g.x,g.z,n.arena)>g.y-60)&&(u=Math.max(u,.83))}let f=!n.training&&!i&&n.king>=0&&o<950&&l.dot(c.normalize())>.982&&Math.sin(n.time*3+e.i*8)>.05;return{gas:i?.98:.84+.15*Math.cos(e.i*3),pitch:we((u-e.pitch)*3),roll:we(-h*1.4),yaw:we(-h*2),fire:f,use:e.hp<70||i,aim:e.lock<1&&o<830&&l.dot(c.normalize())>.952}}function fs(n,e){n.q=e.normalize().toArray();let t=new wn().setFromQuaternion(e,"YXZ");n.yaw=t.y,n.pitch=t.x,n.bank=t.z}var ar=[{tip:[5.57,.105,-.73],engine:[0,.06,4.98],nose:6.73,wing:[3.4,.15,-.45],fin:[1.37,2.19,3.9],gun:1.65},{tip:[5.12,.105,3.31],engine:[.815,.04,5.12],nose:8.56,wing:[3,.15,1.71],fin:[1.97,2.59,3.69],gun:1.78},{tip:[7.45,.105,.85],engine:[2.04,.86,3.39],nose:6.13,wing:[4.5,.15,-.4],fin:[3.23,1.93,4.22],gun:2.41},{tip:[6.92,.105,2.29],engine:[1.34,.11,3.63],nose:7.08,wing:[3.5,.15,.63],fin:[5.31,.93,2.47],gun:2.1}],T2=ar.map(({tip:n,engine:e,nose:t,wing:i,fin:r},s)=>[[0,-.8,0],[0,-.15,-t],[0,0,[4.98,4.6,4.2,3.28][s]],[0,[1.54,1.37,1.71,1.3][s],-1.7],...[-1,1].flatMap(a=>[n,i,r,e,...s===2?[[2.04,1.74,.1],[5.27,-.865,-.25]]:s===0?[[5.65,.91,-1]]:[]].map(([o,l,c])=>[o*a,l,c]))]);function A2(n,e,t,i,r){let s=Jt(n),a=Math.max(1,Math.ceil(jt(n,e)/1.8));for(let o=1;o<=a;o++){let l=o/a,c=t.clone().slerp(s,l),h=e.clone().lerp(n,l);for(let[u,f,d]of T2[n.j])if(Hs(new L(u,f,d).applyQuaternion(c).add(h),i,r))return Object.assign(n,h),n.bot||fs(n,c),!0}return!1}function km(n,e,t){let i=n.j,r=we(e.roll||0),s=we(e.pitch||0),a=!n.bot&&e.free!==!1;n.age+=t,n.bot&&(a?n.bank=Ko(n.bank-r*Gs[i]*t*.01745):n.bank+=we(Ko(-r*(e.soft?.72:1.13)-n.bank)*5)*Gs[i]*t*.01745),e.turbo||(n.exhausted=!1),n.turbo=!!(e.turbo&&!n.exhausted&&!n.boost&&n.nitro>0&&n.speed>=68),n.turbo?(n.nitro=Math.max(0,n.nitro-t/3),n.recharge=1,n.nitro<1e-6&&(n.nitro=0,n.exhausted=!0)):n.recharge>0?n.recharge=Math.max(0,n.recharge-t):n.nitro=Math.min(1,n.nitro+t/8);let o=n.turbo||n.boost>0,l=Gs[i]/135,c=o?Uc[i]+(n.boost?120:103):we(e.gas||0,0,1)*Uc[i];if(n.speed+=we((c-n.speed)*(o?2.4:1.35)-23*Math.sin(n.pitch)-8*Math.abs(Math.sin(n.bank)),-85,o?169:82)*t,n.speed<68&&n.age<6&&n.y<=124.01&&!n.q)n.pitch=0,n.bank=0,n.y=124;else{let g=(n.speed>45?1:.45)*l;if(n.bot)n.yaw=Ko(n.yaw+t*g*(Math.sin(n.bank)*1.22-(e.yaw||0)*.62+Math.sin(n.bank)*s*.62)),n.pitch=we(n.pitch+t*(g*s*1.14*Math.cos(n.bank)-(n.speed<46?.65:0)),-1.54,1.54),n.age<4.3&&!a&&!e.manual&&n.pitch<.105&&s>=0&&(n.pitch=Math.min(.105,n.pitch+t*.43));else{let v=Jt(n),m=Gs[i]*Math.PI/180;Math.abs(r)>.88&&(n.acro=!0),Math.abs(r)<.09&&(n.acro=!1);let p=a||n.acro,b=new L(1,0,0).applyQuaternion(v).y,x=p?-r*m:we((-r*(e.soft?.72:1.13)-b)*4)*m;!r&&Math.abs(b)<1e-4&&(x=0);let y=g*s*1.14;(r||s||e.yaw)&&(n.tookControl=!0),n.age<4.3&&!n.tookControl&&!e.manual&&n.pitch<.105&&(y+=Math.min(.43,(.105-n.pitch)/t)),v.multiply(new Wt().setFromEuler(new wn(y*t,-(e.yaw||0)*.75*g*t,x*t,"YXZ"))),p||v.premultiply(new Wt().setFromAxisAngle(new L(0,1,0),b*g*1.22*t)),n.speed<46&&v.premultiply(new Wt().setFromAxisAngle(new L(Math.cos(n.yaw),0,-Math.sin(n.yaw)),-.65*t)),fs(n,v)}}let h=$e(n).addScaledVector(Ln(n),n.speed*t),u=h.length(),f=h.clone().normalize(),d=f.dot(Ln(n));if(u>3550&&d>0){let g=we((u-3550)/430,0,1);n.yaw=Ko(n.yaw+we(Ko(Math.atan2(h.x,h.z)-n.yaw))*t*g*3),n.pitch+=we(-Math.asin(f.y)*.3-n.pitch)*t*g*2,n.q&&fs(n,Jt({...n,q:null})),h.addScaledVector(f,-d*g*n.speed*t)}u>3990&&h.clampLength(0,3990),Object.assign(n,{x:h.x,y:h.y,z:h.z})}function Hf(n,e,t=1/60){if(n.win>=0||(n.time+=t,n.time<0))return;let i=n.arena?[]:n.patrol?Er(n.time):wi,r=1e9,s=-1;n.king<0&&n.time-n.drop>15&&(n.crown=Bm());for(let a of n.boxes)a.cd=Math.max(0,a.cd-t);for(let a of n.planes){if(a.out)continue;if(a.dead){if(a.dead=Math.max(0,a.dead-t),!a.dead){let m={...a};a.aggressive=!1,Object.assign(a,Bc(a.i,a.j,a.name,a.bot));for(let p of["kills","deaths","steals","best","hold","hits","fired","assists"])a[p]=m[p]}continue}let o=a.bot?S2(n,a,i):e[a.i]||{},l=$e(a),c=Jt(a);if(km(a,o,t),A2(a,l,c,i,n.arena)){_1(n,a,-1,"Impacto");continue}a.protect=a.age<3&&!o.fire&&!a.aggressive,o.fire&&(a.aggressive=!0);for(let m of["boost","shield","cool","heal"])a[m]=Math.max(0,a[m]-t);if(a.heal&&(a.hp=Math.min(Fc[a.j],a.hp+6.25*t)),!a.protect){if(n.king<0){let m=$e(a).sub(l),p=l.sub(n.crown),b=m.lengthSq(),x=m.dot(p),y=x*x-b*(p.lengthSq()-625);if(b&&y>=0){let S=(-x-Math.sqrt(y))/b;(S>=0&&S<=1&&S<r||p.lengthSq()<625&&r>0)&&(r=Math.max(0,S),s=a.i)}}for(let m of n.boxes)if(!m.cd&&jt(m,a)<48){if(m.type===0){if(a.miss)continue;a.miss=1}else{if(a.item>=0&&!o.swap)continue;a.item=m.type}m.cd=25,$o(n,"item",a,m.type)}}if(o.use&&a.item>0&&!a.used){let m=a.item;if(a.item=-1,$o(n,"use",a,m),m===1&&(a.shield=5,a.armor=50),m===2&&(a.boost=3),m===3&&(a.heal=4),m===4)for(let p of n.shots)p.target===a.i&&(p.target=-1)}a.used=!!o.use;let h=Ln(a),u=-1,f=.94;if(o.aim&&a.miss&&!o.cancel){for(let m of n.planes)if((o.follow==null||m.i===o.follow)&&!m.dead&&!m.out&&a!==m&&!m.protect&&jt(a,m)<850){let p=h.dot($e(m).sub(a).normalize());p>f&&Cr(a,m,i,n.arena)&&(f=p,u=m.i)}}o.aim&&(a.lock=u<0?0:Math.min(1,a.target===u?a.lock+t/1.3:t),a.target=u);let d=n.planes[a.target],g=!o.aim&&a.lock>=1&&a.miss&&!o.cancel&&d&&(o.follow==null||o.follow===d.i)&&!d.out&&!d.dead&&!d.protect&&jt(a,d)<850&&h.dot($e(d).sub(a).normalize())>.94&&Cr(a,d,i,n.arena);a.heat<.28&&(a.hot=!1);let v=o.fire&&!a.hot&&!a.cool;if(g||v){let m=$e(a).addScaledVector(h,ar[a.j].nose+.35);g||m.add(new L((a.fired%2?1:-1)*ar[a.j].gun,-.25,0).applyQuaternion(Jt(a)));let p={...m,v:h,k:a.i,life:g?6:1.23,target:g?a.target:-1,m:!!g};n.shots.push(p),a.fired++,g?(a.miss=0,$o(n,"missile",a,a.target)):(a.cool=.065,a.heat+=1/60,a.heat>=.999&&(a.hot=!0))}o.aim||(a.lock=0,a.target=-1),(!o.fire||a.hot)&&(a.heat=Math.max(0,a.heat-t*.4))}if(s>=0&&n.king<0&&!n.planes[s].dead&&zm(n,s),n.shots=n.shots.filter(a=>{let o=n.planes[a.target];if(o&&!o.dead&&!o.out){let d=$e(o).sub(a).normalize();d.dot(a.v)<-.1||!Cr(a,o,i,n.arena)?a.target=-1:a.v.lerp(d,t*4).normalize()}let l=(a.m?430:900)*t,c=$e(a),h=c.clone().addScaledVector(a.v,l);if(Hs(h,i,n.arena)||!Cr(c,h,i,n.arena)||h.length()>4e3)return!1;let u,f=1/0;for(let d of n.planes)if(!d.dead&&!d.out&&!d.protect&&d.i!==a.k){let g=$e(d).sub(c),v=we(g.dot(a.v),0,l);v<f&&g.addScaledVector(a.v,-v).lengthSq()<(a.m?400:144)&&(u=d,f=v)}return u?(w2(n,u,a.k,a.m?55:6,a.m?"M\xEDssil":"Metralhadora"),!1):(Object.assign(a,h),(a.life-=t)>0)}),n.king>=0){let a=n.planes[n.king];a.hold+=t,a.streak+=t,a.best=Math.max(a.best,a.streak),!n.training&&(n.left-=t)<1e-7&&(n.left=0,n.win=n.king)}}var Vm=[["#176ee6","#56dcff","VELOCIDADE","A-01"],["#d32738","#ff7342","INTERCEPTA\xC7\xC3O","F-02"],["#e99512","#ffcf4c","CARGA PESADA","C-03"],["#00a599","#98ffbf","ASA DELTA","AR-04"]];function M1(n){let e=document.createElement("canvas"),t=n==="deck",i=n==="door",r=e.width=i?2048:1024,s=e.height=t?1536:i?1024:512,a=e.getContext("2d",{willReadFrequently:!0}),o=new Ei(e);o.colorSpace=an,o.anisotropy=4;let l=(v,m,p,b,x)=>{a.fillStyle=x,a.fillRect(v,m,p,b)};function c(v,m,p,b,x,y=r){a.fillStyle=x,a.font="italic 1000 "+b+"px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(v,m,p,y)}function h(v,...m){a.fillStyle=v,a.beginPath();for(let p=0;p<m.length;p+=2)a.lineTo(m[p],m[p+1]);a.closePath(),a.fill()}function u(v,m,p,b,x){a.save(),a.translate(v,m),a.scale(p,b);let y=a.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,x),y.addColorStop(1,"transparent"),l(-1,-1,2,2,y),a.restore()}function f(v,m,p,b){a.save(),a.translate(v,m),a.scale(b,b);for(let x=0;x<p;x++)h("#ffc045",x*38,0,x*38+21,0,x*38+4,28,x*38-17,28);a.restore()}function d(v,m,p,b){a.save(),a.translate(m,p);for(let x=0;x<2;x++){if(a.scale(-1,1),h(b,...[[0,-54,32,-24,184,-106,86,0,31,16,55,124,0,59],[0,-106,36,-68,116,-79,187,-38,90,-39,53,42,0,122],[0,-45,52,-28,80,-81,193,-62,159,2,80,12,54,73,0,115],[0,-86,190,65,58,35,18,64,0,145]][v]),v===1&&h("#0e1b31",14,-39,65,-25,22,-16),v===2)for(let S=0;S<3;S++)h("#0c2133",93+S*23,-39,105+S*23,-37,89+S*23,16,81+S*23,16);v===3&&h("#132634",17,-14,98,29,30,10)}a.restore()}function g(v){let[m,p,b,x]=Vm[v],y=492,S=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;l(0,0,r,s,"#243449");let w=i?128:t?96:64;for(let _=0;_<s;_+=w)for(let M=0;M<r;M+=w)l(M,_,w,w,"rgba(154,183,198,"+S()*.17+")");if(i){for(let _=0;_<2;_++){a.save(),_&&(a.translate(r,0),a.scale(-1,1)),h(m,0,0,446,0,202,s,0,s),h(p,459,0,482,0,238,s,215,s);for(let M=0;M<6;M++){let R=235+M*89;h("#051628ac",0,R,260-M*20,R-110,247-M*20,R-52,0,R+55)}l(45,0,40,s,"#172536"),l(55,50,13,s-100,p),l(102,800,760,8,p),_||f(320,846,14,.89),a.restore()}l(440,217,1168,23,"#09182a"),c("T W I N    T A I L S     /     A V I A \xC7 \xC3 O",1024,286,38,p),c(Rr[v].toUpperCase(),1024,427,176,"#f4f9fc",1130),c("0"+(v+1),565,655,300,"#e5f1fa"),d(v,1482,638,p),c(b,1464,858,35,"#eafaff"),l(0,938,r,86,"#0b1c2a");for(let _=0;_<23;_++)l(12+90*_,954,68,8,_%4?m:p);l(1019,0,10,s,"#091824")}else if(t){l(0,0,r,s,"#101c2780");for(let _ of[-1,1]){a.save(),a.translate(r/2,0),a.scale(_,1),l(177,0,4,s,"#f7eab8"),l(186,0,10,s,m);for(let M=0;M<15;M++)l(207,M*105,278,3,"#8fa6ad"),l(202,M*105+5,5,42,p),f(368,M*105+32,7,.42);for(let M=0;M<8;M++){l(315+M*22,0,13,s,"#0d1726");for(let R=0;R<s;R+=14)l(315+M*22,R,13,3,"#627479")}a.restore()}for(let _=30;_<s;_+=130)l(503,_,18,69,"#d2decf");for(let _ of[454,570])for(let M=0;M<53;M++)l(_+S()*27-14,S()*s,1+S()*4,80+S()*325,"#050a101b");for(let _=100;_<s;_+=216)for(let M of[168,856])u(M,_,203,150,m+"90"),u(M,_,130,100,"#b0e4ff54");for(let _ of[292,732])c(x,_,625,54,"#d4dfdb",145);for(let _=0;_<4;_++)h(p,465,248+37*_,512,219+37*_,559,248+37*_,559,259+37*_,512,230+37*_,465,259+37*_);u(512,700,215,249,"#000711f2")}else{l(0,48,r,194,m),l(0,247,r,8,p),c(Rr[v].toUpperCase(),513,141,111,"#edf5ff",777);for(let _=0;_<12;_++)l(50+_*81,276,54,32,"#0b1827");for(let _=0;_<4;_++){l(_*256+38,344,183,148,"#121c2d");for(let M=0;M<12;M++)l(_*256+44,350+M*11,171,4,"#425365");u(130+_*256,303,122,175,"#aadbff70")}}for(let _=0;_<s;_+=w)for(let M=0;M<r;M+=w){l(M,_,w,2,"#0007149a"),l(M,_+2,w,1,"#e0fcff48"),l(M,_,1,w,"#040d1760");for(let R of[5,w-6])for(let z of[6,w-5])l(M+R,_+z,3,4,"#bbdeed60"),l(M+R,_+z,3,3,"#000c1be0");t||l(M+S()*w,_+3,2+S()*9,S()*w*.75,"#07132529")}if(i){for(let _ of[372,1024,1676])u(_,135,397,670,"#c1edff72");for(let _ of[46,2002])u(_,528,230,613,p+"82")}let A=a.createImageData(256,256);for(let _=0;_<A.data.length;_+=4)A.data.fill(S()<.46?244:7,_,_+3),A.data[_+3]=S()*22;let C=document.createElement("canvas");C.width=C.height=256,C.getContext("2d").putImageData(A,0,0),l(0,0,r,s,a.createPattern(C,"repeat")),o.needsUpdate=!0}return{map:o,repaint:g}}var Gm=new Map;function Hm(n){if(Gm.has(n))return Gm.get(n);let e=256,t=new Float32Array(e*e),i=new Uint8Array(e*e*4),r=new Uint8Array(i.length),s=37491,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296-.5,o=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=a();for(let g=0;g<e;g++){let v=f*e+g,m=a(),p=0,b=.83;if(n==="weave"){let x=((g>>4)+(f>>4))%4<2,y=x?g:f,S=x?f:g,w=o((y%16+.5)/16),A=o(y/2),C=w*o((S%16+.5)/16);p=.85*w+.09*A,b=.39+.29*w+.19*C+.08*A+(x?.14:0)+.06*m}else if(n==="tread"){let x=(g+f)%64-32,y=(g-f+288)%64-32;p=Math.max(0,1-Math.hypot(x/23,y/7))*3+.12*m,b=.54+.13*p+.24*m}else if(n==="hide")p=.21*m+.12*Math.sin((g+3*o(f/8))*Math.PI/4)*o(f/4),b=.75+.35*m+.3*p;else if(n==="skin"){let x=Math.min(g,f),y=g===6&&f%32===6||f===6&&g%32===6;p=x===0?-1.15:y?-.6:.045*m,b=x===0?.51:y?.29:.91+.065*m+.028*d}else p=.13*d+.06*m,b=.81+.23*d+.15*m+.045*o(f/32);t[v]=p,i.fill(Math.round(255*qn.clamp(b,0,1)),4*v,4*v+3),i[4*v+3]=255}}let l=(f,d)=>t[(d&255)*e+(f&255)],c=new L;for(let f=0;f<e;f++)for(let d=0;d<e;d++){c.set(l(d-1,f)-l(d+1,f),l(d,f-1)-l(d,f+1),1).normalize();let g=(f*e+d)*4;r.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function h(f){let d=new xi(f,e,e);return d.wrapS=d.wrapT=ui,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=ai,d.magFilter=Zt,d.needsUpdate=!0,d}let u={map:h(i),normalMap:h(r)};return Gm.set(n,u),u}function b1(n,e){n.traverse(t=>{if(!t.isMesh)return;let i=t.material,r=e?{Carbon:"weave",Leather:"hide",Rubber:"hide",Gunmetal:"brushed",Nickel:"brushed",Tread:"tread"}[i.name]:{Enamel:"skin",Ceramic:"skin",Gunmetal:"brushed",Nickel:"brushed"}[i.name];if(!r)return;let s=t.geometry;if(!s.attributes.uv){let{position:o,normal:l}=s.attributes,c=new Float32Array(o.count*2);for(let h=0;h<o.count;h++){let u=Math.abs(l.getX(h)),f=Math.abs(l.getY(h)),d=Math.abs(l.getZ(h));c[2*h]=(u>Math.max(f,d)?o.getZ(h):o.getX(h))*.56,c[2*h+1]=(f>=Math.max(u,d)?o.getZ(h):o.getY(h))*.56}s.setAttribute("uv",new xt(c,2))}let a=Hm(r);if(Object.assign(i,a),i.roughnessMap=a.map,i.normalScale.setScalar({weave:.52,brushed:.55,hide:.57,skin:.24,tread:.85}[r]),i.roughness={weave:.54,brushed:.44,hide:.83,skin:.37,tread:.64}[r],e){let o={Carbon:4478312,Leather:3490899,Rubber:1647922,Gunmetal:6648962};o[i.name]&&i.color.setHex(o[i.name])}})}var ps=-2.762,Ws=Math.PI,w1=Array.from({length:8},(n,e)=>Ir(e));function E2(n){let e=-1,t=146**2;return w1.forEach((i,r)=>{let s=(n.x-i.x)**2+(n.z-i.z)**2+(n.y-i.y)**2;s<t&&(e=r,t=s)}),e}function C2(n){let e=["deck","door","wall"].map(M1),t=new en,i=e.map(({map:l},c)=>{let h=Hm(c===0?"tread":"brushed").normalMap.clone();return h.repeat.set(24,c?12:38),h.needsUpdate=!0,new _i({map:l,normalMap:h,normalScale:new Le(.19,.19),roughness:c?.58:.69,metalness:c?.24:.17,emissiveMap:l,emissive:16777215,emissiveIntensity:c?.37:.17})});function r(l,c,h,u,f,d,g,v){let m=new st(t,i[l]);return m.position.set(c,h,u),m.scale.set(f,d,1),m.rotation.set(g,v,0),n.add(m),m}r(0,0,ps,3,52,76,-Ws/2,0),r(2,0,9.5,41,59,25,0,Ws);for(let l of[-1,1])for(let c of[-15,22])r(2,28.38*l,9.8,c,37,25,0,-l*Ws/2);let s=r(1,0,10,-31.4,44.6,23,0,0),a=new Mt({color:529184}),o=new st(t,a);return o.position.z=-.03,s.add(o),o.scale.set(66/44.6,27/23,1),{shutter:s,paint:l=>e.forEach(c=>c.repaint(l))}}function S1(n,e){let t=new hn;n.add(t);let{paint:i,shutter:r}=C2(t);t.add(e.Gantry,e.Strips,e.Lift,e.LiftLight),e.LiftLight.material=e.LiftLight.material.clone(),e.Strips.material=e.Strips.material.clone(),e.Wand.material=e.Wand.material.clone();let s={};function a(D,N){let G=new kn(e[D].geometry,e[D].material,N);return G.frustumCulled=!1,t.add(G),s[D]=G,G}let o=new Pt,l=new Be,c=new Be,h=new Be,u=new Be;function f(D,N,G,V,H,W,Z=0,ne=0,$=0,ce=1){o.position.set(V,H,W),o.rotation.set(Z,ne,$,"YXZ"),o.scale.setScalar(ce),o.updateMatrix(),G&&o.matrix.premultiply(G);let ue=s[D];if(ue.setMatrixAt(N,o.matrix),ue.instanceMatrix.needsUpdate=!0,D==="Vest")return c.copy(o.matrix);if(D==="Thigh"||D==="Sleeve")return h.copy(o.matrix);if(D==="Glove")return u.copy(o.matrix)}let d=a("Fan",6);a("Cart",8);let g=document.createElement("canvas");g.width=g.height=128;let v=g.getContext("2d"),m=v.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"#000310ed"),m.addColorStop(.6,"#01061586"),m.addColorStop(1,"#01061500"),v.fillStyle=m,v.fillRect(0,0,128,128);let p=new kn(new en().rotateX(-Ws/2),new Mt({map:new Ei(g),transparent:!0,depthWrite:!1}),23);p.frustumCulled=!1,t.add(p);function b(D,N,G,V,H){l.makeScale(V,1,H).setPosition(N,ps+.016,G),p.setMatrixAt(D,l),p.instanceMatrix.needsUpdate=!0}let x=6;for(let D of["Vest","Helmet","Sleeve","Glove","Baton","Wand","Thigh","Boot"])a(D,["Vest","Helmet"].includes(D)?x:["Baton","Wand"].includes(D)?4:2*x).instanceMatrix.setUsage(mi);let y=p.material.map,S=new kn(new en,new Mt({map:y,blending:di,transparent:!0,depthWrite:!1}),10),w=g.cloneNode(),A=w.getContext("2d");A.fillStyle="white",A.fillRect(0,0,128,128),A.globalCompositeOperation="destination-in",A.drawImage(g,0,0),S.material.map=new Ei(w),S.frustumCulled=!1,t.add(S);let C=new Ae;function _(D){let N=Vm[D][1];e.LiftLight.material.emissive.set(N),e.Strips.material.emissive.set(N).multiplyScalar(.48);for(let G=0;G<10;G++){let V=G%2?1:-1,H=Math.floor(G/2);o.position.set(V*[22.18,15.95,15.95,18,18][H],[8,17.34,17.34,ps+.026,ps+.026][H],[-31.64,-30.6,-19.6,-25,-6][H]),o.scale.set([4,14,14,14,14][H],[28,2.6,2.6,12,12][H],1),o.rotation.set(H>=3?-Ws/2:0,0,0),o.updateMatrix(),S.setMatrixAt(G,o.matrix),S.setColorAt(G,C.set(H===1||H===2?"#ffe4ac":N).multiplyScalar(H>=3?.24:.34))}S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0}function M(D,N,G,V,H,W,Z){let ne=Math.sin(H),$=f("Vest",D,null,N,ps+(D<2?1.01:0)+.931+.036*W*Math.abs(ne),G,.03*W,V,.024*ne,1.06);b(D,N,G,D<2?4.2:1.42,D<2?2.74:1.05),f("Helmet",D,$,0,.558,0,.028*ne,.29*Math.sin(H*.48));for(let ce=0;ce<2;ce++){let ue=ce?1:-1,X=D*2+ce,te=ue*W*ne,se=f("Thigh",X,$,.099*ue,-.006,0,-.49*te-.075,0,ue*.087);f("Boot",X,se,0,-.424,0,.095+.57*W*Math.max(0,ue*Math.cos(H)));let Q=D<2,me=Z?1.27+Math.sin(H)*.5:2.52+.17*Math.sin(H),Ke=f("Sleeve",X,$,ue*.22,.43,0,Q?-.18:.51*te,0,ue*(Q?me:.15)),Pe=f("Glove",X,Ke,0,-.28,0,Q?-.11:-.29,0,Q?ue*(Z?.51:1.13):0);Q&&(f("Baton",X,Pe,0,0,0),f("Wand",X,Pe,0,0,0))}}function R(D){i(D),_(D);let N=0;for(let V of[-1,1])for(let H=0;H<4;H++){let W=V*[13.8,20.5,18.8,17][H],Z=[-10,-22,4,20][H];f("Cart",N,null,W,ps,Z,0,-V*(.24+H*.51)),b(6+N,W,Z,4.8,2.8),N++}let G=[[[-20,-15,1.13],[20,-15,1.13]],[[-19,-16,.98],[-14,-19,.93],[19,-16,.98],[14,-19,.93]],[[-17,-20,1.43],[17,-20,1.43],[-20,10,1.24],[20,10,1.24]],[[-20,-14,.85],[-15,-20,.85],[-20,10,.85],[20,-14,.85],[15,-20,.85],[20,10,.85]]];d.count=G[D].length;for(let V=0;V<6;V++){let[H,W,Z]=G[D][V]??[0,0,0];Z&&f("Fan",V,null,H,ps,W,0,-Math.sign(H)*(.35+D*.21),0,Z),b(14+V,H,W,7*Z,7*Z)}}let z=-1;return(D,N,G,V,H,W,Z,ne)=>{let $=E2(D);if(t.visible=$>=0,$<0)return 0;let ce=w1[$],ue=$===G?V:N?.[$]?.j??$%4;t.position.copy(ce),t.rotation.y=ce.yaw,z!==ue&&(R(ue),z=ue),e.Lift.visible=e.LiftLight.visible=Z;let X=Z?ne.position.x:0;if(Z)for(let Q of[e.Lift,e.LiftLight])Q.position.set(X,ps,0),Q.rotation.y=ne.rotation.y;if(b(20,X,0,Z?16:12,Z?14:9),p.count=Z?23:21,Z)for(let Q of[0,1])l.makeRotationY(ne.rotation.y),l.scale(o.scale.set(Q?10:3.8,1,Q?3.4:10)),l.setPosition(X,ps+.33,0),p.setMatrixAt(21+Q,l);let te=G===$?W:1;r.visible=te<1,r.position.y=8.65+te*28;let se=te>0||Z;s.Wand.material.color.set(se?1179647:16746835),s.Wand.material.emissive.set(se?3866554:16726292);for(let Q=0;Q<2;Q++){let me=Q?1:-1;M(Q,me*9.35,-18,-me*.48,H*4.3,0,se);let Ke=H*.44+Q*Ws;M(2+Q,me*(14.6+3.55*Math.sin(Ke)),-13.3,me*Ws/2*Math.tanh(Math.cos(Ke)*6),H*6.8+Q,Math.min(1,2*Math.abs(Math.cos(Ke))),!1);let Pe=H*.235+Q*2.3;M(4+Q,Z?Q?12.3:-4.65:me*15.8,Z?1+2.3*Math.sin(2*Pe):2+7*Math.sin(Pe),Ws*.5*(1-Math.tanh(Math.cos(Pe)*6)),H*6+Q,Math.min(1,2*Math.abs(Math.cos(Pe))),!1)}return qn.smoothstep(115-D.distanceTo(t.position),0,70)}}var f0={};iv(f0,{ArrayBufferTarget:()=>P1,FileSystemWritableFileStreamTarget:()=>L1,Muxer:()=>UA,StreamTarget:()=>i0});var e0=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},F=(n,e,t)=>(e0(n,e,"read from private field"),t?t.call(n):e.get(n)),ht=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Gn=(n,e,t,i)=>(e0(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),R2=(n,e,t,i)=>({set _(r){Gn(n,e,r,t)},get _(){return F(n,e,i)}}),yt=(n,e,t)=>(e0(n,e,"access private method"),t),wt=new Uint8Array(8),Ur=new DataView(wt.buffer),Dn=n=>[(n%256+256)%256],Dt=n=>(Ur.setUint16(0,n,!1),[wt[0],wt[1]]),I2=n=>(Ur.setInt16(0,n,!1),[wt[0],wt[1]]),A1=n=>(Ur.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),be=n=>(Ur.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),P2=n=>(Ur.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),Xa=n=>(Ur.setUint32(0,Math.floor(n/2**32),!1),Ur.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),t0=n=>(Ur.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),Lr=n=>(Ur.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Wm=n=>(Ur.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Gi=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},Kf=n=>n&&n[n.length-1],n0=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Dr=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},E1=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},C1=E1(0),R1=n=>[Lr(n[0]),Lr(n[1]),Wm(n[2]),Lr(n[3]),Lr(n[4]),Wm(n[5]),Lr(n[6]),Lr(n[7]),Wm(n[8])],Vc=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Vc):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Vc(t)])),el=n=>n>=0&&n<2**32,An=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),tn=(n,e,t,i,r)=>An(n,[Dn(e),A1(t),i??[]],r),L2=n=>{let e=512;return n.fragmented?An("ftyp",[Gi("iso5"),be(e),Gi("iso5"),Gi("iso6"),Gi("mp41")]):An("ftyp",[Gi("isom"),be(e),Gi("isom"),n.holdsAvc?Gi("avc1"):[],Gi("mp41")])},Xm=n=>({type:"mdat",largeSize:n}),D2=n=>({type:"free",size:n}),Wf=(n,e,t=!1)=>An("moov",null,[U2(e,n),...n.map(i=>N2(i,e)),t?fA(n):null]),U2=(n,e)=>{let t=Dr(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=n0(a.samples);return o.presentationTimestamp+o.duration})),Zm),i=Math.max(...e.map(a=>a.id))+1,r=!el(n)||!el(t),s=r?Xa:be;return tn("mvhd",+r,0,[s(n),s(n),be(Zm),s(t),Lr(1),t0(1),Array(10).fill(0),R1(C1),Array(24).fill(0),be(i)])},N2=(n,e)=>An("trak",null,[F2(n,e),O2(n,e)]),F2=(n,e)=>{let t=n0(n.samples),i=Dr(t?t.presentationTimestamp+t.duration:0,Zm),r=!el(e)||!el(i),s=r?Xa:be,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?E1(n.info.rotation):n.info.rotation:a=C1,tn("tkhd",+r,3,[s(e),s(e),be(n.id),be(0),s(i),Array(8).fill(0),Dt(0),Dt(0),t0(n.info.type==="audio"?1:0),Dt(0),R1(a),Lr(n.info.type==="video"?n.info.width:0),Lr(n.info.type==="video"?n.info.height:0)])},O2=(n,e)=>An("mdia",null,[B2(n,e),z2(n.info.type==="video"?"vide":"soun"),k2(n)]),B2=(n,e)=>{let t=n0(n.samples),i=Dr(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!el(e)||!el(i),s=r?Xa:be;return tn("mdhd",+r,0,[s(e),s(e),be(n.timescale),s(i),Dt(21956),Dt(0)])},z2=n=>tn("hdlr",0,0,[Gi("mhlr"),Gi(n),be(0),be(0),be(0),Gi("mp4-muxer-hdlr",!0)]),k2=n=>An("minf",null,[n.info.type==="video"?V2():G2(),H2(),q2(n)]),V2=()=>tn("vmhd",0,1,[Dt(0),Dt(0),Dt(0),Dt(0)]),G2=()=>tn("smhd",0,0,[Dt(0),Dt(0)]),H2=()=>An("dinf",null,[W2()]),W2=()=>tn("dref",0,0,[be(1)],[X2()]),X2=()=>tn("url ",0,1),q2=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return An("stbl",null,[Y2(n),aA(n),oA(n),lA(n),cA(n),hA(n),e?uA(n):null])},Y2=n=>tn("stsd",0,0,[be(1)],[n.info.type==="video"?Z2(bA[n.info.codec],n):iA(SA[n.info.codec],n)]),Z2=(n,e)=>An(n,[Array(6).fill(0),Dt(1),Dt(0),Dt(0),Array(12).fill(0),Dt(e.info.width),Dt(e.info.height),be(4718592),be(4718592),be(0),Dt(1),Array(32).fill(0),Dt(24),I2(65535)],[wA[e.info.codec](e),e.info.decoderConfig.colorSpace?J2(e):null]),K2={bt709:1,bt470bg:5,smpte170m:6},$2={bt709:1,smpte170m:6,"iec61966-2-1":13},j2={rgb:0,bt709:1,bt470bg:5,smpte170m:6},J2=n=>An("colr",[Gi("nclx"),Dt(K2[n.info.decoderConfig.colorSpace.primaries]),Dt($2[n.info.decoderConfig.colorSpace.transfer]),Dt(j2[n.info.decoderConfig.colorSpace.matrix]),Dn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Q2=n=>n.info.decoderConfig&&An("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),eA=n=>n.info.decoderConfig&&An("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),tA=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return tn("vpcC",1,0,[Dn(i),Dn(r),Dn(o),Dn(2),Dn(2),Dn(2),Dt(0)])},nA=()=>{let t=(1<<7)+1;return An("av1C",[t,0,0,0])},iA=(n,e)=>An(n,[Array(6).fill(0),Dt(1),Dt(0),Dt(0),be(0),Dt(e.info.numberOfChannels),Dt(16),Dt(0),Dt(0),Lr(e.info.sampleRate)],[TA[e.info.codec](e)]),rA=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return tn("esds",0,0,[be(58753152),Dn(32+e.byteLength),Dt(1),Dn(0),be(75530368),Dn(18+e.byteLength),Dn(64),Dn(21),A1(0),be(130071),be(130071),be(92307584),Dn(e.byteLength),...e,be(109084800),Dn(1),Dn(2)])},sA=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return An("dOps",[Dn(0),Dn(n.info.numberOfChannels),Dt(e),be(n.info.sampleRate),t0(t),Dn(0)])},aA=n=>tn("stts",0,0,[be(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[be(e.sampleCount),be(e.sampleDelta)])]),oA=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return tn("stss",0,0,[be(e.length),e.map(([t])=>be(t+1))])},lA=n=>tn("stsc",0,0,[be(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[be(e.firstChunk),be(e.samplesPerChunk),be(1)])]),cA=n=>tn("stsz",0,0,[be(0),be(n.samples.length),n.samples.map(e=>be(e.size))]),hA=n=>n.finalizedChunks.length>0&&Kf(n.finalizedChunks).offset>=2**32?tn("co64",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>Xa(e.offset))]):tn("stco",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>be(e.offset))]),uA=n=>tn("ctts",0,0,[be(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[be(e.sampleCount),be(e.sampleCompositionTimeOffset)])]),fA=n=>An("mvex",null,n.map(dA)),dA=n=>tn("trex",0,0,[be(n.id),be(1),be(0),be(0),be(0)]),T1=(n,e)=>An("moof",null,[pA(n),...e.map(mA)]),pA=n=>tn("mfhd",0,0,[be(n)]),I1=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},mA=n=>An("traf",null,[gA(n),vA(n),xA(n)]),gA=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:I1(t)};return tn("tfhd",0,e,[be(n.id),be(i.duration),be(i.size),be(i.flags)])},vA=n=>tn("tfdt",1,0,[Xa(Dr(n.currentChunk.startTimestamp,n.timescale))]),xA=n=>{let e=n.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(v=>v.size),i=n.currentChunk.samples.map(I1),r=n.currentChunk.samples.map(v=>Dr(v.presentationTimestamp-v.decodeTimestamp,n.timescale)),s=new Set(e),a=new Set(t),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],h=s.size>1,u=a.size>1,f=!c&&o.size>1,d=l.size>1||[...l].some(v=>v!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+d,tn("trun",1,g,[be(n.currentChunk.samples.length),be(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?be(i[0]):[],n.currentChunk.samples.map((v,m)=>[h?be(e[m]):[],u?be(t[m]):[],f?be(i[m]):[],d?P2(r[m]):[]])])},yA=n=>An("mfra",null,[...n.map(_A),MA()]),_A=(n,e)=>tn("tfra",1,0,[be(n.id),be(63),be(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Xa(Dr(i.startTimestamp,n.timescale)),Xa(i.moofOffset),be(e+1),be(1),be(1)])]),MA=()=>tn("mfro",0,0,[be(0)]),bA={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},wA={avc:Q2,hevc:eA,vp9:tA,av1:nA},SA={aac:"mp4a",opus:"Opus"},TA={aac:rA,opus:sA};var td=class{},P1=class extends td{constructor(){super(...arguments),this.buffer=null}},i0=class extends td{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},L1=class extends td{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ka,jo,D1=class{constructor(){this.pos=0,ht(this,ka,new Uint8Array(8)),ht(this,jo,new DataView(F(this,ka).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){F(this,jo).setUint32(0,n,!1),this.write(F(this,ka).subarray(0,4))}writeU64(n){F(this,jo).setUint32(0,Math.floor(n/2**32),!1),F(this,jo).setUint32(4,n,!1),this.write(F(this,ka).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)F(this,jo).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(F(this,ka));n.length%8!==0&&this.write(F(this,ka).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};ka=new WeakMap;jo=new WeakMap;var Xf,Wa,qc,zc,qf,qm,AA=class extends D1{constructor(n){super(),ht(this,qf),ht(this,Xf,void 0),ht(this,Wa,new ArrayBuffer(2**16)),ht(this,qc,new Uint8Array(F(this,Wa))),ht(this,zc,0),Gn(this,Xf,n)}write(n){yt(this,qf,qm).call(this,this.pos+n.byteLength),F(this,qc).set(n,this.pos),this.pos+=n.byteLength,Gn(this,zc,Math.max(F(this,zc),this.pos))}finalize(){yt(this,qf,qm).call(this,this.pos),F(this,Xf).buffer=F(this,Wa).slice(0,Math.max(F(this,zc),this.pos))}};Xf=new WeakMap;Wa=new WeakMap;qc=new WeakMap;zc=new WeakMap;qf=new WeakSet;qm=function(n){let e=F(this,Wa).byteLength;for(;e<n;)e*=2;if(e===F(this,Wa).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(F(this,qc),0),Gn(this,Wa,t),Gn(this,qc,i)};var EA=2**24,CA=2,Gc,Va,kc,gs,Pi,$f,Ym,r0,U1,s0,N1,Hc,jf,a0=class extends D1{constructor(n){super(),ht(this,$f),ht(this,r0),ht(this,s0),ht(this,Hc),ht(this,Gc,void 0),ht(this,Va,[]),ht(this,kc,void 0),ht(this,gs,void 0),ht(this,Pi,[]),Gn(this,Gc,n),Gn(this,kc,n.options?.chunked??!1),Gn(this,gs,n.options?.chunkSize??EA)}write(n){F(this,Va).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(F(this,Va).length===0)return;let n=[],e=[...F(this,Va)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of F(this,Va))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);F(this,kc)?(yt(this,$f,Ym).call(this,t.data,t.start),yt(this,Hc,jf).call(this)):F(this,Gc).options.onData?.(t.data,t.start)}F(this,Va).length=0}finalize(){F(this,kc)&&yt(this,Hc,jf).call(this,!0)}};Gc=new WeakMap;Va=new WeakMap;kc=new WeakMap;gs=new WeakMap;Pi=new WeakMap;$f=new WeakSet;Ym=function(n,e){let t=F(this,Pi).findIndex(o=>o.start<=e&&e<o.start+F(this,gs));t===-1&&(t=yt(this,s0,N1).call(this,e));let i=F(this,Pi)[t],r=e-i.start,s=n.subarray(0,Math.min(F(this,gs)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(yt(this,r0,U1).call(this,i,a),i.written[0].start===0&&i.written[0].end===F(this,gs)&&(i.shouldFlush=!0),F(this,Pi).length>CA){for(let o=0;o<F(this,Pi).length-1;o++)F(this,Pi)[o].shouldFlush=!0;yt(this,Hc,jf).call(this)}s.byteLength<n.byteLength&&yt(this,$f,Ym).call(this,n.subarray(s.byteLength),e+s.byteLength)};r0=new WeakSet;U1=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};s0=new WeakSet;N1=function(n){let t={start:Math.floor(n/F(this,gs))*F(this,gs),data:new Uint8Array(F(this,gs)),written:[],shouldFlush:!1};return F(this,Pi).push(t),F(this,Pi).sort((i,r)=>i.start-r.start),F(this,Pi).indexOf(t)};Hc=new WeakSet;jf=function(n=!1){for(let e=0;e<F(this,Pi).length;e++){let t=F(this,Pi)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)F(this,Gc).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);F(this,Pi).splice(e--,1)}}};var RA=class extends a0{constructor(n){super(new i0({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},Zm=1e3,IA=["avc","hevc","vp9","av1"],PA=["aac","opus"],LA=2082844800,DA=["strict","offset","cross-track-offset"],Fe,Xe,Jf,Ii,Yn,Vn,Jo,Qo,o0,Ga,Ha,Wc,Km,F1,$m,O1,l0,B1,jm,z1,c0,k1,Yf,Jm,Pr,ms,h0,V1,Xc,Qf,ed,u0,tl,Yc,Zf,Qm,UA=class{constructor(n){if(ht(this,Km),ht(this,$m),ht(this,l0),ht(this,jm),ht(this,c0),ht(this,Yf),ht(this,Pr),ht(this,h0),ht(this,Xc),ht(this,ed),ht(this,tl),ht(this,Zf),ht(this,Fe,void 0),ht(this,Xe,void 0),ht(this,Jf,void 0),ht(this,Ii,void 0),ht(this,Yn,null),ht(this,Vn,null),ht(this,Jo,Math.floor(Date.now()/1e3)+LA),ht(this,Qo,[]),ht(this,o0,1),ht(this,Ga,[]),ht(this,Ha,[]),ht(this,Wc,!1),yt(this,Km,F1).call(this,n),n.video=Vc(n.video),n.audio=Vc(n.audio),n.fastStart=Vc(n.fastStart),this.target=n.target,Gn(this,Fe,{firstTimestampBehavior:"strict",...n}),n.target instanceof P1)Gn(this,Xe,new AA(n.target));else if(n.target instanceof i0)Gn(this,Xe,new a0(n.target));else if(n.target instanceof L1)Gn(this,Xe,new RA(n.target));else throw new Error(`Invalid target: ${n.target}`);yt(this,jm,z1).call(this),yt(this,$m,O1).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,s){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(yt(this,Zf,Qm).call(this),!F(this,Fe).video)throw new Error("No video track declared.");if(typeof F(this,Fe).fastStart=="object"&&F(this,Yn).samples.length===F(this,Fe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${F(this,Fe).fastStart.expectedVideoChunks}).`);let a=yt(this,Yf,Jm).call(this,F(this,Yn),n,e,t,i,r,s);if(F(this,Fe).fastStart==="fragmented"&&F(this,Vn)){for(;F(this,Ha).length>0&&F(this,Ha)[0].decodeTimestamp<=a.decodeTimestamp;){let o=F(this,Ha).shift();yt(this,Pr,ms).call(this,F(this,Vn),o)}a.decodeTimestamp<=F(this,Vn).lastDecodeTimestamp?yt(this,Pr,ms).call(this,F(this,Yn),a):F(this,Ga).push(a)}else yt(this,Pr,ms).call(this,F(this,Yn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(yt(this,Zf,Qm).call(this),!F(this,Fe).audio)throw new Error("No audio track declared.");if(typeof F(this,Fe).fastStart=="object"&&F(this,Vn).samples.length===F(this,Fe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${F(this,Fe).fastStart.expectedAudioChunks}).`);let s=yt(this,Yf,Jm).call(this,F(this,Vn),n,e,t,i,r);if(F(this,Fe).fastStart==="fragmented"&&F(this,Yn)){for(;F(this,Ga).length>0&&F(this,Ga)[0].decodeTimestamp<=s.decodeTimestamp;){let a=F(this,Ga).shift();yt(this,Pr,ms).call(this,F(this,Yn),a)}s.decodeTimestamp<=F(this,Yn).lastDecodeTimestamp?yt(this,Pr,ms).call(this,F(this,Vn),s):F(this,Ha).push(s)}else yt(this,Pr,ms).call(this,F(this,Vn),s)}finalize(){if(F(this,Wc))throw new Error("Cannot finalize a muxer more than once.");if(F(this,Fe).fastStart==="fragmented"){for(let e of F(this,Ga))yt(this,Pr,ms).call(this,F(this,Yn),e);for(let e of F(this,Ha))yt(this,Pr,ms).call(this,F(this,Vn),e);yt(this,ed,u0).call(this,!1)}else F(this,Yn)&&yt(this,Xc,Qf).call(this,F(this,Yn)),F(this,Vn)&&yt(this,Xc,Qf).call(this,F(this,Vn));let n=[F(this,Yn),F(this,Vn)].filter(Boolean);if(F(this,Fe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Wf(n,F(this,Jo)),s=F(this,Xe).measureBox(r);e=F(this,Xe).measureBox(F(this,Ii));let a=F(this,Xe).pos+s+e;for(let o of F(this,Qo)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(F(this,Ii).largeSize=!0)}let t=Wf(n,F(this,Jo));F(this,Xe).writeBox(t),F(this,Ii).size=e,F(this,Xe).writeBox(F(this,Ii));for(let i of F(this,Qo))for(let r of i.samples)F(this,Xe).write(r.data),r.data=null}else if(F(this,Fe).fastStart==="fragmented"){let e=F(this,Xe).pos,t=yA(n);F(this,Xe).writeBox(t);let i=F(this,Xe).pos-e;F(this,Xe).seek(F(this,Xe).pos-4),F(this,Xe).writeU32(i)}else{let e=F(this,Xe).offsets.get(F(this,Ii)),t=F(this,Xe).pos-e;F(this,Ii).size=t,F(this,Ii).largeSize=t>=2**32,F(this,Xe).patchBox(F(this,Ii));let i=Wf(n,F(this,Jo));if(typeof F(this,Fe).fastStart=="object"){F(this,Xe).seek(F(this,Jf)),F(this,Xe).writeBox(i);let r=e-F(this,Xe).pos;F(this,Xe).writeBox(D2(r))}else F(this,Xe).writeBox(i)}yt(this,tl,Yc).call(this),F(this,Xe).finalize(),Gn(this,Wc,!0)}};Fe=new WeakMap;Xe=new WeakMap;Jf=new WeakMap;Ii=new WeakMap;Yn=new WeakMap;Vn=new WeakMap;Jo=new WeakMap;Qo=new WeakMap;o0=new WeakMap;Ga=new WeakMap;Ha=new WeakMap;Wc=new WeakMap;Km=new WeakSet;F1=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof td))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!IA.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!PA.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!DA.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};$m=new WeakSet;O1=function(){if(F(this,Xe).writeBox(L2({holdsAvc:F(this,Fe).video?.codec==="avc",fragmented:F(this,Fe).fastStart==="fragmented"})),Gn(this,Jf,F(this,Xe).pos),F(this,Fe).fastStart==="in-memory")Gn(this,Ii,Xm(!1));else if(F(this,Fe).fastStart!=="fragmented"){if(typeof F(this,Fe).fastStart=="object"){let n=yt(this,l0,B1).call(this);F(this,Xe).seek(F(this,Xe).pos+n)}Gn(this,Ii,Xm(!0)),F(this,Xe).writeBox(F(this,Ii))}yt(this,tl,Yc).call(this)};l0=new WeakSet;B1=function(){if(typeof F(this,Fe).fastStart!="object")return;let n=0,e=[F(this,Fe).fastStart.expectedVideoChunks,F(this,Fe).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};jm=new WeakSet;z1=function(){if(F(this,Fe).video&&Gn(this,Yn,{id:1,info:{type:"video",codec:F(this,Fe).video.codec,width:F(this,Fe).video.width,height:F(this,Fe).video.height,rotation:F(this,Fe).video.rotation??0,decoderConfig:null},timescale:F(this,Fe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,Fe).audio&&(Gn(this,Vn,{id:F(this,Fe).video?2:1,info:{type:"audio",codec:F(this,Fe).audio.codec,numberOfChannels:F(this,Fe).audio.numberOfChannels,sampleRate:F(this,Fe).audio.sampleRate,decoderConfig:null},timescale:F(this,Fe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,Fe).audio.codec==="aac")){let n=yt(this,c0,k1).call(this,2,F(this,Fe).audio.sampleRate,F(this,Fe).audio.numberOfChannels);F(this,Vn).info.decoderConfig={codec:F(this,Fe).audio.codec,description:n,numberOfChannels:F(this,Fe).audio.numberOfChannels,sampleRate:F(this,Fe).audio.sampleRate}}};c0=new WeakSet;k1=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=t,a="";a+=n.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Yf=new WeakSet;Jm=function(n,e,t,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,h=yt(this,h0,V1).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,s?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=s.decoderConfig:Object.assign(n.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Dr(c,n.timescale)}};Pr=new WeakSet;ms=function(n,e){F(this,Fe).fastStart!=="fragmented"&&n.samples.push(e);let t=Dr(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=Dr(e.decodeTimestamp,n.timescale,!1),s=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=s,n.lastSample.timescaleUnitsToNextSample=s,F(this,Fe).fastStart!=="fragmented"){let a=Kf(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=Kf(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,F(this,Fe).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Dr(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(F(this,Fe).fastStart==="fragmented"){let s=F(this,Yn)??F(this,Vn),a=F(this,Fe).minFragmentDuration??1;n===s&&e.type==="key"&&r>=a&&(i=!0,yt(this,ed,u0).call(this))}else i=r>=.5}i&&(n.currentChunk&&yt(this,Xc,Qf).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};h0=new WeakSet;V1=function(n,e,t){let i=F(this,Fe).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(F(this,Fe).firstTimestampBehavior==="offset"||F(this,Fe).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;F(this,Fe).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(F(this,Yn)?.firstDecodeTimestamp??1/0,F(this,Vn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Xc=new WeakSet;Qf=function(n){if(F(this,Fe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),F(this,Qo).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Kf(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),F(this,Fe).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=F(this,Xe).pos;for(let e of n.currentChunk.samples)F(this,Xe).write(e.data),e.data=null;yt(this,tl,Yc).call(this)}};ed=new WeakSet;u0=function(n=!0){if(F(this,Fe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[F(this,Yn),F(this,Vn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=R2(this,o0)._++;if(t===1){let o=Wf(e,F(this,Jo),!0);F(this,Xe).writeBox(o)}let i=F(this,Xe).pos,r=T1(t,e);F(this,Xe).writeBox(r);{let o=Xm(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=F(this,Xe).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=F(this,Xe).measureBox(o)+l),o.size=c,F(this,Xe).writeBox(o)}for(let o of e){o.currentChunk.offset=F(this,Xe).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)F(this,Xe).write(l.data),l.data=null}let s=F(this,Xe).pos;F(this,Xe).seek(F(this,Xe).offsets.get(r));let a=T1(t,e);F(this,Xe).writeBox(a),F(this,Xe).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),F(this,Qo).push(o.currentChunk),o.currentChunk=null;n&&yt(this,tl,Yc).call(this)};tl=new WeakSet;Yc=function(){F(this,Xe)instanceof a0&&F(this,Xe).flush()};Zf=new WeakSet;Qm=function(){if(F(this,Wc))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var H0={};iv(H0,{ArrayBufferTarget:()=>q1,FileSystemWritableFileStreamTarget:()=>Y1,Muxer:()=>qA,StreamTarget:()=>C0,SubtitleEncoder:()=>KA});var A0=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},I=(n,e,t)=>(A0(n,e,"read from private field"),t?t.call(n):e.get(n)),de=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},We=(n,e,t,i)=>(A0(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Se=(n,e,t)=>(A0(n,e,"access private method"),t),W1=class{constructor(n){this.value=n}},E0=class{constructor(n){this.value=n}},X1=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,NA=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},nl=(n,e,t)=>{let i=0;for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},FA=(n,e,t,i)=>{for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7);a&=~(1<<o),a|=(i&1<<t-r-1)>>t-r-1<<o,n[s]=a}};var yd=class{},q1=class extends yd{constructor(){super(...arguments),this.buffer=null}},C0=class extends yd{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Y1=class extends yd{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ys,It,p0,Z1,m0,K1,g0,$1,nd,v0,x0,j1,J1=class{constructor(){de(this,p0),de(this,m0),de(this,g0),de(this,nd),de(this,x0),this.pos=0,de(this,Ys,new Uint8Array(8)),de(this,It,new DataView(I(this,Ys).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,e=NA(n)){let t=0;switch(e){case 1:I(this,It).setUint8(t++,128|n);break;case 2:I(this,It).setUint8(t++,64|n>>8),I(this,It).setUint8(t++,n);break;case 3:I(this,It).setUint8(t++,32|n>>16),I(this,It).setUint8(t++,n>>8),I(this,It).setUint8(t++,n);break;case 4:I(this,It).setUint8(t++,16|n>>24),I(this,It).setUint8(t++,n>>16),I(this,It).setUint8(t++,n>>8),I(this,It).setUint8(t++,n);break;case 5:I(this,It).setUint8(t++,8|n/2**32&7),I(this,It).setUint8(t++,n>>24),I(this,It).setUint8(t++,n>>16),I(this,It).setUint8(t++,n>>8),I(this,It).setUint8(t++,n);break;case 6:I(this,It).setUint8(t++,4|n/2**40&3),I(this,It).setUint8(t++,n/2**32|0),I(this,It).setUint8(t++,n>>24),I(this,It).setUint8(t++,n>>16),I(this,It).setUint8(t++,n>>8),I(this,It).setUint8(t++,n);break;default:throw new Error("Bad EBML VINT size "+e)}this.write(I(this,Ys).subarray(0,t))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let e of n)this.writeEBML(e);else if(this.offsets.set(n,this.pos),Se(this,nd,v0).call(this,n.id),Array.isArray(n.data)){let e=this.pos,t=n.size===-1?1:n.size??4;n.size===-1?Se(this,p0,Z1).call(this,255):this.seek(this.pos+t);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let r=this.pos-i,s=this.pos;this.seek(e),this.writeEBMLVarInt(r,t),this.seek(s)}}else if(typeof n.data=="number"){let e=n.size??X1(n.data);this.writeEBMLVarInt(e),Se(this,nd,v0).call(this,n.data,e)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),Se(this,x0,j1).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof W1?(this.writeEBMLVarInt(4),Se(this,m0,K1).call(this,n.data.value)):n.data instanceof E0&&(this.writeEBMLVarInt(8),Se(this,g0,$1).call(this,n.data.value))}};Ys=new WeakMap;It=new WeakMap;p0=new WeakSet;Z1=function(n){I(this,It).setUint8(0,n),this.write(I(this,Ys).subarray(0,1))};m0=new WeakSet;K1=function(n){I(this,It).setFloat32(0,n,!1),this.write(I(this,Ys).subarray(0,4))};g0=new WeakSet;$1=function(n){I(this,It).setFloat64(0,n,!1),this.write(I(this,Ys))};nd=new WeakSet;v0=function(n,e=X1(n)){let t=0;switch(e){case 6:I(this,It).setUint8(t++,n/2**40|0);case 5:I(this,It).setUint8(t++,n/2**32|0);case 4:I(this,It).setUint8(t++,n>>24);case 3:I(this,It).setUint8(t++,n>>16);case 2:I(this,It).setUint8(t++,n>>8);case 1:I(this,It).setUint8(t++,n);break;default:throw new Error("Bad UINT size "+e)}this.write(I(this,Ys).subarray(0,t))};x0=new WeakSet;j1=function(n){this.write(new Uint8Array(n.split("").map(e=>e.charCodeAt(0))))};var id,ja,oh,rd,y0,OA=class extends J1{constructor(n){super(),de(this,rd),de(this,id,void 0),de(this,ja,new ArrayBuffer(2**16)),de(this,oh,new Uint8Array(I(this,ja))),We(this,id,n)}write(n){Se(this,rd,y0).call(this,this.pos+n.byteLength),I(this,oh).set(n,this.pos),this.pos+=n.byteLength}finalize(){Se(this,rd,y0).call(this,this.pos),I(this,id).buffer=I(this,ja).slice(0,this.pos)}};id=new WeakMap;ja=new WeakMap;oh=new WeakMap;rd=new WeakSet;y0=function(n){let e=I(this,ja).byteLength;for(;e<n;)e*=2;if(e===I(this,ja).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(I(this,oh),0),We(this,ja,t),We(this,oh,i)};var il,Nr,Fr,qa,dh=class extends J1{constructor(n){super(),this.target=n,de(this,il,!1),de(this,Nr,void 0),de(this,Fr,void 0),de(this,qa,void 0)}write(n){if(!I(this,il))return;let e=this.pos;if(e<I(this,Fr)){if(e+n.byteLength<=I(this,Fr))return;n=n.subarray(I(this,Fr)-e),e=0}let t=e+n.byteLength-I(this,Fr),i=I(this,Nr).byteLength;for(;i<t;)i*=2;if(i!==I(this,Nr).byteLength){let r=new Uint8Array(i);r.set(I(this,Nr),0),We(this,Nr,r)}I(this,Nr).set(n,e-I(this,Fr)),We(this,qa,Math.max(I(this,qa),e+n.byteLength))}startTrackingWrites(){We(this,il,!0),We(this,Nr,new Uint8Array(2**10)),We(this,Fr,this.pos),We(this,qa,this.pos)}getTrackedWrites(){if(!I(this,il))throw new Error("Can't get tracked writes since nothing was tracked.");let e={data:I(this,Nr).subarray(0,I(this,qa)-I(this,Fr)),start:I(this,Fr),end:I(this,qa)};return We(this,Nr,void 0),We(this,il,!1),e}};il=new WeakMap;Nr=new WeakMap;Fr=new WeakMap;qa=new WeakMap;var BA=2**24,zA=2,Ya,ll,eh,Kc,ys,Li,dd,_0,R0,Q1,I0,ey,th,pd,P0=class extends dh{constructor(n,e){super(n),de(this,dd),de(this,R0),de(this,I0),de(this,th),de(this,Ya,[]),de(this,ll,0),de(this,eh,void 0),de(this,Kc,void 0),de(this,ys,void 0),de(this,Li,[]),We(this,eh,e),We(this,Kc,n.options?.chunked??!1),We(this,ys,n.options?.chunkSize??BA)}write(n){super.write(n),I(this,Ya).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(I(this,Ya).length===0)return;let n=[],e=[...I(this,Ya)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of I(this,Ya))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);if(I(this,Kc))Se(this,dd,_0).call(this,t.data,t.start),Se(this,th,pd).call(this);else{if(I(this,eh)&&t.start<I(this,ll))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data,t.start),We(this,ll,t.start+t.data.byteLength)}}I(this,Ya).length=0}finalize(){I(this,Kc)&&Se(this,th,pd).call(this,!0)}};Ya=new WeakMap;ll=new WeakMap;eh=new WeakMap;Kc=new WeakMap;ys=new WeakMap;Li=new WeakMap;dd=new WeakSet;_0=function(n,e){let t=I(this,Li).findIndex(o=>o.start<=e&&e<o.start+I(this,ys));t===-1&&(t=Se(this,I0,ey).call(this,e));let i=I(this,Li)[t],r=e-i.start,s=n.subarray(0,Math.min(I(this,ys)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(Se(this,R0,Q1).call(this,i,a),i.written[0].start===0&&i.written[0].end===I(this,ys)&&(i.shouldFlush=!0),I(this,Li).length>zA){for(let o=0;o<I(this,Li).length-1;o++)I(this,Li)[o].shouldFlush=!0;Se(this,th,pd).call(this)}s.byteLength<n.byteLength&&Se(this,dd,_0).call(this,n.subarray(s.byteLength),e+s.byteLength)};R0=new WeakSet;Q1=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};I0=new WeakSet;ey=function(n){let t={start:Math.floor(n/I(this,ys))*I(this,ys),data:new Uint8Array(I(this,ys)),written:[],shouldFlush:!1};return I(this,Li).push(t),I(this,Li).sort((i,r)=>i.start-r.start),I(this,Li).indexOf(t)};th=new WeakSet;pd=function(n=!1){for(let e=0;e<I(this,Li).length;e++){let t=I(this,Li)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written){if(I(this,eh)&&t.start+i.start<I(this,ll))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start),We(this,ll,t.start+i.end)}I(this,Li).splice(e--,1)}}};var kA=class extends P0{constructor(n,e){super(new C0({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:n.options?.chunkSize}),e)}},ml=1,lh=2,md=3,VA=1,GA=2,HA=17,WA=2**15,nh=2**13,G1="https://github.com/Vanilagy/webm-muxer",ty=6,ny=5,XA=["strict","offset","permissive"],He,De,ch,hh,xs,gl,sl,Ja,vl,Zs,cl,hl,Br,ph,ul,Xs,qs,Za,ih,rh,fl,dl,gd,uh,sh,M0,iy,b0,ry,L0,sy,D0,ay,U0,oy,N0,ly,F0,cy,_d,O0,Md,B0,z0,hy,Ka,al,$a,ol,w0,uy,S0,fy,$c,sd,jc,ad,k0,dy,Or,vs,pl,fh,ah,vd,V0,py,xd,G0,Jc,od,qA=class{constructor(n){de(this,M0),de(this,b0),de(this,L0),de(this,D0),de(this,U0),de(this,N0),de(this,F0),de(this,_d),de(this,Md),de(this,z0),de(this,Ka),de(this,$a),de(this,w0),de(this,S0),de(this,$c),de(this,jc),de(this,k0),de(this,Or),de(this,pl),de(this,ah),de(this,V0),de(this,xd),de(this,Jc),de(this,He,void 0),de(this,De,void 0),de(this,ch,void 0),de(this,hh,void 0),de(this,xs,void 0),de(this,gl,void 0),de(this,sl,void 0),de(this,Ja,void 0),de(this,vl,void 0),de(this,Zs,void 0),de(this,cl,void 0),de(this,hl,void 0),de(this,Br,void 0),de(this,ph,void 0),de(this,ul,0),de(this,Xs,[]),de(this,qs,[]),de(this,Za,[]),de(this,ih,void 0),de(this,rh,void 0),de(this,fl,-1),de(this,dl,-1),de(this,gd,-1),de(this,uh,void 0),de(this,sh,!1),Se(this,M0,iy).call(this,n),We(this,He,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let e=!!I(this,He).streaming;if(n.target instanceof q1)We(this,De,new OA(n.target));else if(n.target instanceof C0)We(this,De,new P0(n.target,e));else if(n.target instanceof Y1)We(this,De,new kA(n.target,e));else throw new Error(`Invalid target: ${n.target}`);Se(this,b0,ry).call(this)}addVideoChunk(n,e,t){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,t??n.timestamp,e)}addVideoChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(Se(this,Jc,od).call(this),!I(this,He).video)throw new Error("No video track declared.");I(this,ih)===void 0&&We(this,ih,t),i&&Se(this,w0,uy).call(this,i);let r=Se(this,jc,ad).call(this,n,e,t,ml);for(I(this,He).video.codec==="V_VP9"&&Se(this,S0,fy).call(this,r),We(this,fl,r.timestamp);I(this,qs).length>0&&I(this,qs)[0].timestamp<=r.timestamp;){let s=I(this,qs).shift();Se(this,Or,vs).call(this,s,!1)}!I(this,He).audio||r.timestamp<=I(this,dl)?Se(this,Or,vs).call(this,r,!0):I(this,Xs).push(r),Se(this,$c,sd).call(this),Se(this,Ka,al).call(this)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,e)}addAudioChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(Se(this,Jc,od).call(this),!I(this,He).audio)throw new Error("No audio track declared.");I(this,rh)===void 0&&We(this,rh,t),i?.decoderConfig&&(I(this,He).streaming?We(this,Zs,Se(this,pl,fh).call(this,i.decoderConfig.description)):Se(this,ah,vd).call(this,I(this,Zs),i.decoderConfig.description));let r=Se(this,jc,ad).call(this,n,e,t,lh);for(We(this,dl,r.timestamp);I(this,Xs).length>0&&I(this,Xs)[0].timestamp<=r.timestamp;){let s=I(this,Xs).shift();Se(this,Or,vs).call(this,s,!0)}!I(this,He).video||r.timestamp<=I(this,fl)?Se(this,Or,vs).call(this,r,!I(this,He).video):I(this,qs).push(r),Se(this,$c,sd).call(this),Se(this,Ka,al).call(this)}addSubtitleChunk(n,e,t){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof e!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(Se(this,Jc,od).call(this),!I(this,He).subtitles)throw new Error("No subtitle track declared.");e?.decoderConfig&&(I(this,He).streaming?We(this,cl,Se(this,pl,fh).call(this,e.decoderConfig.description)):Se(this,ah,vd).call(this,I(this,cl),e.decoderConfig.description));let i=Se(this,jc,ad).call(this,n.body,"key",t??n.timestamp,md,n.duration,n.additions);We(this,gd,i.timestamp),I(this,Za).push(i),Se(this,$c,sd).call(this),Se(this,Ka,al).call(this)}finalize(){if(I(this,sh))throw new Error("Cannot finalize a muxer more than once.");for(;I(this,Xs).length>0;)Se(this,Or,vs).call(this,I(this,Xs).shift(),!0);for(;I(this,qs).length>0;)Se(this,Or,vs).call(this,I(this,qs).shift(),!0);for(;I(this,Za).length>0&&I(this,Za)[0].timestamp<=I(this,ul);)Se(this,Or,vs).call(this,I(this,Za).shift(),!1);if(I(this,Br)&&Se(this,xd,G0).call(this),I(this,De).writeEBML(I(this,hl)),!I(this,He).streaming){let n=I(this,De).pos,e=I(this,De).pos-I(this,$a,ol);I(this,De).seek(I(this,De).offsets.get(I(this,ch))+4),I(this,De).writeEBMLVarInt(e,ty),I(this,sl).data=new E0(I(this,ul)),I(this,De).seek(I(this,De).offsets.get(I(this,sl))),I(this,De).writeEBML(I(this,sl)),I(this,xs).data[0].data[1].data=I(this,De).offsets.get(I(this,hl))-I(this,$a,ol),I(this,xs).data[1].data[1].data=I(this,De).offsets.get(I(this,hh))-I(this,$a,ol),I(this,xs).data[2].data[1].data=I(this,De).offsets.get(I(this,gl))-I(this,$a,ol),I(this,De).seek(I(this,De).offsets.get(I(this,xs))),I(this,De).writeEBML(I(this,xs)),I(this,De).seek(n)}Se(this,Ka,al).call(this),I(this,De).finalize(),We(this,sh,!0)}};He=new WeakMap;De=new WeakMap;ch=new WeakMap;hh=new WeakMap;xs=new WeakMap;gl=new WeakMap;sl=new WeakMap;Ja=new WeakMap;vl=new WeakMap;Zs=new WeakMap;cl=new WeakMap;hl=new WeakMap;Br=new WeakMap;ph=new WeakMap;ul=new WeakMap;Xs=new WeakMap;qs=new WeakMap;Za=new WeakMap;ih=new WeakMap;rh=new WeakMap;fl=new WeakMap;dl=new WeakMap;gd=new WeakMap;uh=new WeakMap;sh=new WeakMap;M0=new WeakSet;iy=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof yd))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!XA.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};b0=new WeakSet;ry=function(){I(this,De)instanceof dh&&I(this,De).target.options.onHeader&&I(this,De).startTrackingWrites(),Se(this,L0,sy).call(this),I(this,He).streaming||Se(this,N0,ly).call(this),Se(this,F0,cy).call(this),Se(this,D0,ay).call(this),Se(this,U0,oy).call(this),I(this,He).streaming||(Se(this,_d,O0).call(this),Se(this,Md,B0).call(this)),Se(this,z0,hy).call(this),Se(this,Ka,al).call(this)};L0=new WeakSet;sy=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:I(this,He).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};I(this,De).writeEBML(n)};D0=new WeakSet;ay=function(){We(this,vl,{id:236,size:4,data:new Uint8Array(nh)}),We(this,Zs,{id:236,size:4,data:new Uint8Array(nh)}),We(this,cl,{id:236,size:4,data:new Uint8Array(nh)})};U0=new WeakSet;oy=function(){We(this,Ja,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};N0=new WeakSet;ly=function(){let n=new Uint8Array([28,83,187,107]),e=new Uint8Array([21,73,169,102]),t=new Uint8Array([22,84,174,107]);We(this,xs,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]}]})};F0=new WeakSet;cy=function(){let n={id:17545,data:new E0(0)};We(this,sl,n);let e={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:G1},{id:22337,data:G1},I(this,He).streaming?null:n]};We(this,hh,e)};_d=new WeakSet;O0=function(){let n={id:374648427,data:[]};We(this,gl,n),I(this,He).video&&n.data.push({id:174,data:[{id:215,data:ml},{id:29637,data:ml},{id:131,data:VA},{id:134,data:I(this,He).video.codec},I(this,vl),I(this,He).video.frameRate?{id:2352003,data:1e9/I(this,He).video.frameRate}:null,{id:224,data:[{id:176,data:I(this,He).video.width},{id:186,data:I(this,He).video.height},I(this,He).video.alpha?{id:21440,data:1}:null,I(this,Ja)]}]}),I(this,He).audio&&(We(this,Zs,I(this,He).streaming?I(this,Zs)||null:{id:236,size:4,data:new Uint8Array(nh)}),n.data.push({id:174,data:[{id:215,data:lh},{id:29637,data:lh},{id:131,data:GA},{id:134,data:I(this,He).audio.codec},I(this,Zs),{id:225,data:[{id:181,data:new W1(I(this,He).audio.sampleRate)},{id:159,data:I(this,He).audio.numberOfChannels},I(this,He).audio.bitDepth?{id:25188,data:I(this,He).audio.bitDepth}:null]}]})),I(this,He).subtitles&&n.data.push({id:174,data:[{id:215,data:md},{id:29637,data:md},{id:131,data:HA},{id:134,data:I(this,He).subtitles.codec},I(this,cl)]})};Md=new WeakSet;B0=function(){let n={id:408125543,size:I(this,He).streaming?-1:ty,data:[I(this,He).streaming?null:I(this,xs),I(this,hh),I(this,gl)]};if(We(this,ch,n),I(this,De).writeEBML(n),I(this,De)instanceof dh&&I(this,De).target.options.onHeader){let{data:e,start:t}=I(this,De).getTrackedWrites();I(this,De).target.options.onHeader(e,t)}};z0=new WeakSet;hy=function(){We(this,hl,{id:475249515,data:[]})};Ka=new WeakSet;al=function(){I(this,De)instanceof P0&&I(this,De).flush()};$a=new WeakSet;ol=function(){return I(this,De).dataOffsets.get(I(this,ch))};w0=new WeakSet;uy=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let e=n.decoderConfig.colorSpace;if(We(this,uh,e),I(this,Ja).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[e.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[e.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[e.primaries]},{id:21945,data:[1,2][Number(e.fullRange)]}],!I(this,He).streaming){let t=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(I(this,Ja))),I(this,De).writeEBML(I(this,Ja)),I(this,De).seek(t)}}n.decoderConfig.description&&(I(this,He).streaming?We(this,vl,Se(this,pl,fh).call(this,n.decoderConfig.description)):Se(this,ah,vd).call(this,I(this,vl),n.decoderConfig.description))}};S0=new WeakSet;fy=function(n){if(n.type!=="key"||!I(this,uh))return;let e=0;if(nl(n.data,0,2)!==2)return;e+=2;let t=(nl(n.data,e+1,e+2)<<1)+nl(n.data,e+0,e+1);e+=2,t===3&&e++;let i=nl(n.data,e+0,e+1);if(e++,i)return;let r=nl(n.data,e+0,e+1);if(e++,r!==0)return;e+=2;let s=nl(n.data,e+0,e+24);if(e+=24,s!==4817730)return;t>=2&&e++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[I(this,uh).matrix];FA(n.data,e+0,e+3,a)};$c=new WeakSet;sd=function(){let n=Math.min(I(this,He).video?I(this,fl):1/0,I(this,He).audio?I(this,dl):1/0),e=I(this,Za);for(;e.length>0&&e[0].timestamp<=n;)Se(this,Or,vs).call(this,e.shift(),!I(this,He).video&&!I(this,He).audio)};jc=new WeakSet;ad=function(n,e,t,i,r,s){let a=Se(this,k0,dy).call(this,t,i);return{data:n,additions:s,type:e,timestamp:a,duration:r,trackNumber:i}};k0=new WeakSet;dy=function(n,e){let t=e===ml?I(this,fl):e===lh?I(this,dl):I(this,gd);if(e!==md){let i=e===ml?I(this,ih):I(this,rh);if(I(this,He).firstTimestampBehavior==="strict"&&t===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);I(this,He).firstTimestampBehavior==="offset"&&(n-=i)}if(n<t)throw new Error(`Timestamps must be monotonically increasing (went from ${t} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};Or=new WeakSet;vs=function(n,e){I(this,He).streaming&&!I(this,gl)&&(Se(this,_d,O0).call(this),Se(this,Md,B0).call(this));let t=Math.floor(n.timestamp/1e3),i=t-I(this,ph),r=e&&n.type==="key"&&i>=1e3,s=i>=WA;if((!I(this,Br)||r||s)&&(Se(this,V0,py).call(this,t),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};I(this,De).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};I(this,De).writeEBML(c)}We(this,ul,Math.max(I(this,ul),t))};pl=new WeakSet;fh=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};ah=new WeakSet;vd=function(n,e){let t=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(n));let i=6+e.byteLength,r=nh-i;if(r<0){let s=e.byteLength+r;e instanceof ArrayBuffer?e=e.slice(0,s):e=e.buffer.slice(0,s),r=0}n=[Se(this,pl,fh).call(this,e),{id:236,size:4,data:new Uint8Array(r)}],I(this,De).writeEBML(n),I(this,De).seek(t)};V0=new WeakSet;py=function(n){I(this,Br)&&Se(this,xd,G0).call(this),I(this,De)instanceof dh&&I(this,De).target.options.onCluster&&I(this,De).startTrackingWrites(),We(this,Br,{id:524531317,size:I(this,He).streaming?-1:ny,data:[{id:231,data:n}]}),I(this,De).writeEBML(I(this,Br)),We(this,ph,n);let e=I(this,De).offsets.get(I(this,Br))-I(this,$a,ol);I(this,hl).data.push({id:187,data:[{id:179,data:n},I(this,He).video?{id:183,data:[{id:247,data:ml},{id:241,data:e}]}:null,I(this,He).audio?{id:183,data:[{id:247,data:lh},{id:241,data:e}]}:null]})};xd=new WeakSet;G0=function(){if(!I(this,He).streaming){let n=I(this,De).pos-I(this,De).dataOffsets.get(I(this,Br)),e=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(I(this,Br))+4),I(this,De).writeEBMLVarInt(n,ny),I(this,De).seek(e)}if(I(this,De)instanceof dh&&I(this,De).target.options.onCluster){let{data:n,start:e}=I(this,De).getTrackedWrites();I(this,De).target.options.onCluster(n,e,I(this,ph))}};Jc=new WeakSet;od=function(){if(I(this,sh))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Zc=/(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,YA=/^WEBVTT.*?\n{2}/,ZA=/(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,H1=/<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g,d0=new TextEncoder,rl,ld,cd,hd,ud,Qc,fd,T0,my,KA=class{constructor(n){de(this,Qc),de(this,T0),de(this,rl,void 0),de(this,ld,void 0),de(this,cd,!1),de(this,hd,void 0),de(this,ud,!1),We(this,rl,n)}configure(n){if(n.codec!=="webvtt")throw new Error("Codec must be 'webvtt'.");We(this,ld,n)}encode(n){if(!I(this,ld))throw new Error("Encoder not configured.");n=n.replace(`\r
`,`
`).replace("\r",`
`),Zc.lastIndex=0;let e;if(!I(this,cd)){if(!YA.test(n)){let i=new Error("WebVTT preamble incorrect.");throw I(this,rl).error(i),i}e=Zc.exec(n);let t=n.slice(0,e?.index??n.length).trimEnd();if(!t){let i=new Error("No WebVTT preamble provided.");throw I(this,rl).error(i),i}We(this,hd,d0.encode(t)),We(this,cd,!0),e&&(n=n.slice(e.index),Zc.lastIndex=0)}for(;e=Zc.exec(n);){let t=n.slice(0,e.index),i=e[1]||"",r=e.index+e[0].length,s=n.indexOf(`
`,r)+1,a=n.slice(r,s).trim(),o=n.indexOf(`

`,r);o===-1&&(o=n.length);let l=Se(this,Qc,fd).call(this,e[2]),h=Se(this,Qc,fd).call(this,e[3])-l,u=n.slice(s,o),f=`${a}
${i}
${t}`;H1.lastIndex=0,u=u.replace(H1,v=>{let p=Se(this,Qc,fd).call(this,v.slice(1,-1))-l;return`<${Se(this,T0,my).call(this,p)}>`}),n=n.slice(o).trimStart(),Zc.lastIndex=0;let d={body:d0.encode(u),additions:f.trim()===""?void 0:d0.encode(f),timestamp:l*1e3,duration:h*1e3},g={};I(this,ud)||(g.decoderConfig={description:I(this,hd)},We(this,ud,!0)),I(this,rl).output(d,g)}}};rl=new WeakMap;ld=new WeakMap;cd=new WeakMap;hd=new WeakMap;ud=new WeakMap;Qc=new WeakSet;fd=function(n){let e=ZA.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])};T0=new WeakSet;my=function(n){let e=Math.floor(n/36e5),t=Math.floor(n%(3600*1e3)/(60*1e3)),i=Math.floor(n%(60*1e3)/1e3),r=n%1e3;return e.toString().padStart(2,"0")+":"+t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+"."+r.toString().padStart(3,"0")};var gy=!1,Kt,mh,Qa,vh,yl,gh,W0,xl,bd,vy=0,X0="";function wd(){if(Kt){Kt.resume();return}Kt=new AudioContext,Kt.resume(),Qa=Kt.createGain(),Qa.connect(Kt.destination),vh=Kt.createGain(),vh.gain.value=.52,vh.connect(Qa);let n=Kt.createBuffer(1,Kt.sampleRate*2,Kt.sampleRate),e=n.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;W0=()=>{let r=Kt.createBufferSource();return r.buffer=n,r.loop=!0,r},xl=Kt.createGain(),xl.gain.value=0,yl=Kt.createGain(),yl.gain.value=0,yl.connect(Qa),xl.connect(yl),gh=Kt.createOscillator(),gh.type="triangle",gh.connect(xl),gh.start();let t=W0(),i=Kt.createBiquadFilter();i.frequency.value=1250,t.connect(i).connect(xl),t.start(),fetch("assets/sky.mp3").then(r=>r.arrayBuffer()).then(r=>Kt.decodeAudioData(r)).then(r=>{bd=r,X0=""})}function sn(n=540,e=880,t=.11,i=.2,r="sine",s=0,a=!1){if(!Kt)return;let o=Kt.currentTime,l=Kt.createGain(),c=r==="noise"?W0():Kt.createOscillator(),h=Kt.createBiquadFilter(),u=Kt.createStereoPanner();r!=="noise"?(c.type=r,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(e,o+t)):(h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(e,o+t)),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),u.pan.value=s,c.connect(h).connect(l).connect(u).connect(a?yl:vh),c.start(),c.stop(o+t)}function xy(n,e,t,i,r,s=.3){if(!Kt)return;let a=Kt.currentTime;yl.gain.setTargetAtTime(s*.48,a,.045),vh.gain.setTargetAtTime(r*.6,a,.08);let o=!!(n&&!n.dead&&(n.turbo||n.boost));if(o&&!gy&&(sn(300,3900,.92,.74,"noise",0,!0),sn(72,315,.61,.24,"triangle",0,!0)),gy=o,xl.gain.setTargetAtTime(n&&!n.dead?.08+n.speed/975:0,a,.1),n&&(gh.frequency.setTargetAtTime(47+n.j*13+n.speed*.73+(o?90:0),a,.09),t.fire&&!n.hot&&!n.dead&&a>vy&&e.time>0&&(vy=a+.065,sn(1800,170,.14,.68,"noise"),sn(155,38,.12,.42,"sawtooth"))),!bd)return;let l=!n||e.win>=0?0:n.i===e.king||e.left<60?2:1;if(X0!==l){mh&&(mh.g.gain.setTargetAtTime(0,a,.25),mh.o.stop(a+2));let c=Kt.createBufferSource(),h=Kt.createGain();c.buffer=bd,c.loop=!0,c.loopStart=[0,15,45][l],c.loopEnd=[15,45,59.97][l],c.connect(h).connect(Qa),h.gain.value=0,c.start(a,c.loopStart),mh={o:c,g:h},X0=l}mh.g.gain.setTargetAtTime(i*(n?.21:.32),a,.3)}function yy(){wd();let n=Kt.createMediaStreamDestination();return Qa.connect(n),{track:n.stream.getAudioTracks()[0],close(){Qa.disconnect(n),n.stream.getTracks().forEach(e=>e.stop())}}}var _y=()=>bd;var eo=48e3,xh=30;async function $A(n,e,t){let i=new OfflineAudioContext(1,Math.ceil(n.duration*eo),eo),{trial:r,planes:[s]}=n.state,a=_y();if(a&&t.volume){let u=i.createBufferSource(),f=i.createGain();u.buffer=a,u.loop=!0,u.loopStart=15,u.loopEnd=45,f.gain.value=.21*t.volume,u.connect(f).connect(i.destination),u.start(0,15)}let o=i.createOscillator(),l=i.createGain();o.type="triangle",o.connect(l).connect(i.destination),o.start();function c(u,f,d,g,v,m="sine"){let p=i.createOscillator(),b=i.createGain();p.type=m,p.frequency.setValueAtTime(f,u),p.frequency.exponentialRampToValueAtTime(d,u+g),b.gain.setValueAtTime(Math.max(1e-5,v),u),b.gain.exponentialRampToValueAtTime(1e-5,u+g),p.connect(b).connect(i.destination),p.start(u),p.stop(u+g)}let h=!1;for(let u=0;u<r.time;u+=.1){let{speed:f,turbo:d}=e.engine(u);o.frequency.linearRampToValueAtTime(47+s.j*13+f*.73+(d?90:0),u),l.gain.linearRampToValueAtTime((.08+f/975)*.48*t.engines,u),d&&!h&&c(u,72,315,.61,.12*t.engines,"triangle"),h=d}l.gain.linearRampToValueAtTime(0,r.time+.1);for(let u of e.splits)c(u.time,680,u.bonus===150?1450:950,.16,.1*t.effects);return r.done==="Impacto"?c(r.time,170,32,1.2,.25*t.effects,"sawtooth"):c(r.time,r.stars?650:380,r.stars?1400:115,.5,.16*t.effects),(await i.startRendering()).getChannelData(0)}async function My(n,e,t,i){if(!window.VideoEncoder||!window.AudioEncoder||!window.AudioData||!window.VideoFrame)return null;for(let r of[!0,!1]){let g=function(b){u||i(b)},p=function(){u=!0,v.state!=="closed"&&v.close(),m.state!=="closed"&&m.close()},s={codec:r?"avc1.42001f":"vp8",width:1280,height:720,bitrate:33e5,framerate:xh,latencyMode:"quality"},a={codec:r?"mp4a.40.2":"opus",sampleRate:eo,numberOfChannels:1,bitrate:96e3};if(!(await VideoEncoder.isConfigSupported(s)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)continue;let o=r?f0:H0,l=new o.ArrayBufferTarget,c=new o.Muxer({target:l,video:{codec:r?"avc":"V_VP8",width:1280,height:720,frameRate:xh},audio:{codec:r?"aac":"A_OPUS",numberOfChannels:1,sampleRate:eo},firstTimestampBehavior:"offset",...r?{fastStart:"in-memory"}:{}}),h=await $A(n,e,t),u=!1,f=0,d=0,v=new VideoEncoder({output:(b,x)=>{u||c.addVideoChunk(b,x)},error:g}),m=new AudioEncoder({output:(b,x)=>{u||c.addAudioChunk(b,x)},error:g});try{v.configure(s),m.configure(a)}catch{p();continue}return{get time(){return f/xh},get busy(){return v.encodeQueueSize>3||m.encodeQueueSize>8},type:r?"video/mp4":"video/webm",close:p,push(b){let x=S=>Math.round(S*1e6/xh),y=new VideoFrame(b,{timestamp:x(f),duration:x(f+1)-x(f)});try{v.encode(y,{keyFrame:f%60===0})}finally{y.close()}for(f++;d<Math.min(h.length,f*eo/xh);){let S=h.subarray(d,d+960),w=new AudioData({format:"f32",numberOfFrames:S.length,numberOfChannels:1,sampleRate:eo,timestamp:Math.round(d*1e6/eo),data:S});try{m.encode(w)}finally{w.close()}d+=S.length}},async finish(){if(await Promise.all([v.flush(),m.flush()]),!u)return c.finalize(),l.buffer}}}return null}var on=n=>document.getElementById(n),jA=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"];function by(n,e,t){let i=on("studio"),r=on("movie"),s=on("clipInfo"),a=on("shareClip"),o=on("downloadClip"),l,c,h,u=!1,f,d;function g(){r.pause(),r.removeAttribute("src"),r.load(),h&&URL.revokeObjectURL(h),h=c=null,r.hidden=a.hidden=o.hidden=!0,o.removeAttribute("href")}function v(){on("editor").hidden=!1,on("recordBar").hidden=!0,i.classList.remove("busy"),document.body.classList.remove("rendering")}function m(x){u=x,on("pilotView").setAttribute("aria-pressed",String(!x)),on("chaseView").setAttribute("aria-pressed",String(x)),on("encode").textContent="Gerar v\xEDdeo",s.textContent="V\xEDdeo em 720p com som do jogo. A gera\xE7\xE3o pode levar mais tempo que o voo. Mantenha a tela aberta."}function p(x,y){if(l!==x)return;if(l=null,x.rec?.state==="recording"&&x.rec.stop(),x.stream?.getTracks().forEach(C=>C.stop()),x.audio?.close(),x.encoder?.close(),x.started&&e(),v(),y){s.textContent=y;return}let S=x.encoder?.type||x.rec?.mimeType.split(";")[0]||x.parts[0]?.type.split(";")[0];if(!x.parts.length||!S){s.textContent="O navegador n\xE3o gerou v\xEDdeo. Tente novamente.";return}let w=S.includes("mp4")?"mp4":"webm";c=new File(x.parts,d+"-"+(u?"externa":"cabine")+"."+w,{type:S}),h=URL.createObjectURL(c),o.href=r.src=h,o.download=c.name,r.hidden=o.hidden=!1;let A=!!navigator.share&&!!navigator.canShare?.({files:[c]});a.hidden=!A,on("encode").textContent="Gerar novamente",s.textContent=w.toUpperCase()+"  \u2022  "+(c.size/1048576).toFixed(1)+" MB  \u2022  "+(A?"Toque em Compartilhar e escolha o WhatsApp.":"Baixe o v\xEDdeo e anexe no WhatsApp. Se necess\xE1rio, envie como documento.")}function b(x="Gera\xE7\xE3o cancelada. Seu voo continua dispon\xEDvel."){l&&p(l,x)}return on("abortClip").onclick=()=>b(),on("exitClip").onclick=()=>{g(),i.hidden=!0,f=null},on("pilotView").onclick=()=>{u&&(g(),m(!1))},on("chaseView").onclick=()=>{u||(g(),m(!0))},a.onclick=async()=>{try{await navigator.share({files:[c]})}catch(x){x.name!=="AbortError"&&(s.textContent="Compartilhamento indispon\xEDvel. Use Baixar e anexe o arquivo no WhatsApp.")}},document.addEventListener("visibilitychange",()=>{document.hidden&&l&&b("A grava\xE7\xE3o foi interrompida. Deixe o jogo vis\xEDvel e tente de novo.")}),on("encode").onclick=async()=>{if(l||!f)return;g();let x=l={parts:[],last:-1/0};try{x.output=document.createElement("canvas"),x.output.width=1280,x.output.height=720,x.g=x.output.getContext("2d",{alpha:!1}),on("editor").hidden=!0,on("recordBar").hidden=!1,on("elapsed").textContent="PREPARANDO V\xCDDEO",i.classList.add("busy"),document.body.classList.add("rendering"),x.started=!0;let y=n(u);x.pending=!0;let S=await My(y,f,t,()=>p(x,"O codificador parou. Tente gerar novamente.")).catch(()=>null);if(l!==x){S?.close();return}if(x.pending=!1,S){x.encoder=S;return}x.stream=x.output.captureStream(30),x.audio=yy(),x.stream.addTrack(x.audio.track);for(let w of jA)if(MediaRecorder.isTypeSupported(w))try{x.rec=new MediaRecorder(x.stream,{mimeType:w,videoBitsPerSecond:33e5,audioBitsPerSecond:128e3});break}catch{}if(!x.rec)throw Error("codec");x.rec.ondataavailable=w=>{w.data.size&&x.parts.push(w.data)},x.rec.onstop=()=>p(x,x.complete?null:"Grava\xE7\xE3o interrompida. Tente novamente."),x.rec.onerror=()=>p(x,"O navegador n\xE3o conseguiu codificar o v\xEDdeo. Tente outro navegador.")}catch{p(x,"Este navegador n\xE3o conseguiu gravar o v\xEDdeo. Verifique o suporte a MediaRecorder e captura de canvas.")}},{get waiting(){return l?.pending||l?.complete||l?.encoder?.busy},get time(){return l?.encoder?.time},get open(){return!i.hidden},close(){l?b():on("exitClip").click()},show(x,y,S){i.hidden=!1,f=x,d=S,on("clipTitle").textContent=y,on("pilotView").textContent=f.xr?"Vis\xE3o do \xF3culos":"Vis\xE3o do piloto",m(!1)},frame(x,y,S,w){let A=l;if(!(!A||A.complete)&&!(S-A.last<1/30-.001&&S<w))try{A.g.drawImage(x,0,0,1280,720),A.g.drawImage(y,0,0,1280,720),A.encoder?A.encoder.push(A.output):A.last===-1/0&&A.rec.start(1e3),A.last=S,on("elapsed").textContent="GRAVANDO  \u2022  "+Math.floor(Math.min(1,S/w)*100)+"%",S>=w&&(A.complete=!0,A.encoder?A.encoder.finish().then(C=>{l===A&&C&&(A.parts=[C],p(A))}).catch(()=>p(A,"Erro ao finalizar o v\xEDdeo.")):A.rec.stop())}catch{p(A,"Falha ao gerar v\xEDdeo. Tente de novo.")}}}}function wy(n){let i=new Float32Array((Math.ceil(n.targets[2]*30)+3)*22),r=new L,s=new Wt,a=new wn,o=new Wt,l=new Wt,c=0,h=!1,u=!1;function f(v,m,p,b,x,y){let S=Math.max(0,v.time),w=v.trial,A=v.planes[0];if(u||v.time<-1e-6||!w.done&&!A.dead&&S*30+1e-6<c)return;(A.dead||w.done)&&(u=!0),p?(h=!0,r.copy(p.position).applyQuaternion(b.quaternion).add(b.position),s.copy(p.orientation).premultiply(b.quaternion)):h||s.setFromEuler(a.set(y-.13,x,0,"YXZ"));let C=c++*22;i.set([A.x,A.y,A.z],C),Jt(A).toArray(i,C+3),r.toArray(i,C+7),s.toArray(i,C+10),i.set([A.speed,A.nitro,m.gas??A.gas??0,m.roll||0,m.pitch||0,+!!A.turbo,+!!A.boost,+!!A.protect],C+14)}function d(v,m,p){let b=v.planes[0],x=v.trial,y={...v,planes:[{...b,dead:0,out:!1}],trial:{...x,index:0,points:0,last:-10,delta:null}},S=y.planes[0],w=y.trial,A={},C=new L,_=new Wt,M=0;function R(z){M=z,y.time=Math.min(x.time,z);let D=we(y.time*30,0,c-1),N=Math.floor(D)*22,G=Math.min(N+22,(c-1)*22),V=D%1,H=Z=>i[N+Z]*(1-V)+i[G+Z]*V;S.x=H(0),S.y=H(1),S.z=H(2),fs(S,o.fromArray(i,N+3).slerp(l.fromArray(i,G+3),V)),C.set(H(7),H(8),H(9)),_.fromArray(i,N+10).slerp(l.fromArray(i,G+10),V),S.speed=H(14),S.nitro=H(15),A.gas=H(16),A.roll=H(17),A.pitch=H(18),S.turbo=i[N+19],S.boost=i[N+20],S.protect=i[N+21];let W=w.index;for(;w.index<m.length&&m[w.index].time<=y.time+1e-6;){let Z=m[w.index];w.last=Z.time,w.bonus=Z.bonus,w.points+=Z.bonus,p&&(w.delta=Z.time-p.splits[w.index]),w.index++}return z>=x.time&&(w.points=x.points),W!==w.index}return{state:y,cmd:A,position:C,rotation:_,seek:R,get elapsed(){return M},duration:x.time+1.65}}function g(v){let m=Math.min(c-1,Math.floor(v*30))*22;return{speed:i[m+14],turbo:i[m+19]||i[m+20]}}return{capture:f,player:d,engine:g,splits:[],get available(){return c>0},get xr(){return h}}}function Sy(n){let e=new wa(.72,1.32,128),t=new hn;n.add(t);let i=Array.from({length:4},(l,c)=>{let h=new Xt({side:Rt,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new Ae},isTarget:{value:c===0?1:0}},vertexShader:`varying vec2 v;
      void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      uniform float phase,alpha,isTarget;
      uniform vec3 tint;
      void main(){
       float radius=length(v);
       float angle=atan(v.y,v.x)/6.2831853;
       float d=abs(radius-1.035);
       float aa=max(fwidth(radius),.002);
       float glow=exp(-13.*d);
       float body=1.-smoothstep(.036,.036+aa,d);
       float core=1.-smoothstep(.009,.009+aa,d);
       float sector=fract(angle*12.+phase*.14);
       float arc=step(.18,sector)*(1.-smoothstep(.009,.009+aa,abs(radius-1.111)));
       float tick=1.-smoothstep(.018,.018+aa,abs(radius-1.078));
       float mark=step(.81,fract(angle*24.))*tick;
       float arrow=step(abs(fract(angle*4.+.5)-.5),.031)*(1.-smoothstep(.015,.015+aa,abs(radius-.88-abs(fract(angle*4.+.5)-.5)*2.7)));
       float light=max(max(core,mark),arrow*isTarget);
       vec3 color=mix(tint*.55,tint,glow+.15*arc)+vec3(light*.87);
       gl_FragColor=vec4(color,alpha*clamp(max(max(body,arc),light)+.86*glow,0.,1.));
       #include <colorspace_fragment>
      }`});h.forceSinglePass=!0;let u=new st(e,h);return t.add(u),u}),r=new L(0,0,1),s=new kn(new pc(5.5),new Mt({color:10289151,toneMapped:!1}),15);s.frustumCulled=!1,t.add(s);let a=new Be,o=new L;return(l,c)=>{if(t.visible=!!l,!l)return;let{course:h,index:u}=l,f=0;i.forEach((d,g)=>{let v=h.gates[u+g];if(d.visible=!!v,!v)return;d.position.copy(v),d.quaternion.setFromUnitVectors(r,v.normal),d.scale.setScalar(v.radius);let m=d.material.uniforms;if(m.phase.value=c,m.alpha.value=[1,.78,.47,.26][g],m.tint.value.setHex(g?1499135:u===h.gates.length-1?4259737:16751371),!!g)for(let p=1;p<6;p++)o.lerpVectors(h.gates[u+g-1],v,p/6),s.setMatrixAt(f++,a.makeTranslation(o.x,o.y,o.z))}),s.count=f,s.instanceMatrix.needsUpdate=!0}}var Sd=20,Ks=7;function Ry(n,e){let t=new Int16Array((Math.ceil(n.targets[2]*Sd)+2)*Ks),i=[],r=0;return{sample(s){let a=s.planes[0],o=s.trial;if(s.time<-1e-7||a.dead||o.crash!=null||(i.length<o.index&&i.push(o.split),s.time*Sd+1e-6<r))return;let l=r++*Ks;t[l]=Math.round(a.x*10),t[l+1]=Math.round(a.y*10),t[l+2]=Math.round(a.z*10);let c=Jt(a);t[l+3]=Math.round(c.x*32767),t[l+4]=Math.round(c.y*32767),t[l+5]=Math.round(c.z*32767),t[l+6]=Math.round(c.w*32767)},finish(s){let a=new Uint8Array(t.buffer,0,r*Ks*2),o="";for(let l=0;l<a.length;l+=8192)o+=String.fromCharCode(...a.subarray(l,l+8192));return{j:e,time:s,splits:i,poses:btoa(o)}}}}var Iy=n=>"coroa-ghost-v1-"+n.key,Py=new Map;function yh(n){try{let e=Py.get(n.key)??JSON.parse(localStorage.getItem(Iy(n)));if(!e||!ar[e.j]||!(e.time>0&&e.time<=n.targets[2]+1e-6)||e.splits.length!==n.gates.length||!e.splits.every(Number.isFinite))return null;let t=new Int16Array(Uint8Array.from(atob(e.poses),i=>i.charCodeAt(0)).buffer);return t.length%Ks||Math.abs(t.length/Ks-1-e.time*Sd)>1.01?null:{...e,data:t}}catch{return null}}function Ly(n,e){if(yh(n)?.time<=e.time)return!1;Py.set(n.key,e);try{return localStorage.setItem(Iy(n),JSON.stringify(e)),!0}catch{return"session"}}var Ty=new L,Ay=new Wt;function Ey(n,e,t,i){t.set(n[e],n[e+1],n[e+2]).multiplyScalar(.1),i.set(n[e+3],n[e+4],n[e+5],n[e+6]).normalize()}function Cy(n,e,t,i){let r=Math.max(0,Math.min(e*Sd,n.data.length/Ks-1)),s=Math.floor(r);Ey(n.data,s*Ks,t,i),r!==s&&(Ey(n.data,(s+1)*Ks,Ty,Ay),t.lerp(Ty,r-s),i.slerp(Ay,r-s))}function Dy(n){let e=new hn,t=new hn,i=new mc({color:7532287,emissive:1397647,transparent:!0,depthWrite:!1}),r=new Mt({color:6684671,transparent:!0,depthWrite:!1,wireframe:!0}),s=32,a=new Lt,o=new xt(new Float32Array(s*4*3),3);o.setUsage(mi);let l=[],c=[];for(let p=0;p<s;p++){for(let b=0;b<4;b++)l.push(.12,.91,1,(1-p/(s-1))**1.6);if(p)for(let b of[4*p,4*p+2])c.push(b-4,b-3,b,b,b-3,b+1)}a.setAttribute("position",o),a.setAttribute("color",new At(l,4)),a.setIndex(c);let h=new st(a,new Mt({vertexColors:!0,side:Rt,transparent:!0,depthWrite:!1,blending:di}));h.frustumCulled=!1,h.material.forceSinglePass=!0,n.add(e),e.add(t,h),e.visible=!1;let u=new L,f=new Wt,d=new L,g=new L,v=new L,m=-1;return(p,b,x,y)=>{if(e.visible=!!p&&b>=0&&b<=p.time,!e.visible)return;if(m!==p.j){m=p.j,t.clear();for(let C of[i,r]){let _=y[m].clone();_.traverse(M=>{M.isMesh&&(M.material=C)}),t.add(_)}}Cy(p,b,t.position,t.quaternion);let S=qn.smoothstep(t.position.distanceTo(x),6,24);i.opacity=.48*S,r.opacity=.22*S,t.visible=S>0;let w=ar[m].tip,A=Math.min(1.3,Math.max(0,(t.position.distanceTo(x)-13)/370));for(let C=0;C<s;C++){Cy(p,b-A*C/(s-1),u,f);let _=(1-C/s)*.92*S*qn.smoothstep(u.distanceTo(x),10,30);v.set(0,0,-1).applyQuaternion(f);for(let M=0;M<4;M++)d.set((M<2?-1:1)*w[0],w[1],w[2]).applyQuaternion(f).add(u),g.subVectors(d,x).cross(v).normalize(),d.addScaledVector(g,M%2?_:-_),o.setXYZ(C*4+M,d.x,d.y,d.z)}o.needsUpdate=!0}}var JA=[["Voo inaugural",[0,320,1620],[0,470,600],[0,540,-600],[0,490,-1700],[0,320,-2900]],["Curva do farol",[200,335,1640],[650,375,720],[1480,490,50],[2300,520,230],[2750,260,1100],[2270,330,1950],[1400,350,2420]],["Al\xE9m da ponte",[-170,340,1620],[-420,490,670],[0,570,-230],[1250,520,-680],[1930,440,-1480],[1450,510,-2240],[300,590,-2680],[-1e3,490,-2650]],["Vento oeste",[0,350,1570],[-330,675,630],[-1160,885,0],[-2130,915,-430],[-2700,740,-1290],[-2100,565,-2050],[-1200,530,-2620],[0,430,-2580]],["Volta da ba\xEDa",[110,370,1600],[800,665,1070],[1750,580,840],[2390,360,230],[2580,490,-860],[1880,585,-1900],[730,685,-2200],[-150,565,-1590],[0,520,-300],[0,340,1250]],["Rota das ilhas",[-130,355,1610],[-510,570,760],[-1040,840,-20],[-2010,875,-850],[-1840,650,-1830],[-1050,540,-2600],[220,470,-2730],[1230,635,-2070],[1740,440,-970],[2240,280,150],[2220,360,1320]],["Serra azul",[75,320,1640],[610,380,590],[1540,420,-100],[2120,525,-1230],[1440,645,-2140],[30,840,-1970],[-1170,890,-1650],[-2200,700,-1210],[-2770,800,-90],[-2200,855,1150],[-1030,590,2020],[200,335,2450]],["Mar\xE9 alta",[0,300,1610],[0,505,360],[-570,670,-660],[-1550,745,-1180],[-1850,530,-2130],[-820,410,-2670],[410,490,-2530],[1550,645,-1640],[1630,480,-420],[970,410,470],[430,630,1530],[1030,575,2350],[2110,380,1880],[2590,300,820]],["Duplo horizonte",[-120,350,1640],[-560,600,750],[-1590,900,330],[-2400,825,-600],[-2150,535,-1730],[-940,820,-1730],[260,750,-820],[1350,520,80],[2280,365,-150],[2440,550,-1320],[1430,570,-2300],[230,430,-2620],[-450,840,-1750],[-150,610,-400],[0,330,1620]],["Coroa dos c\xE9us",[0,305,1610],[360,485,420],[1420,350,-270],[2180,450,-1050],[1830,520,-2090],[520,635,-2430],[-660,880,-1780],[-1700,850,-410],[-2450,850,360],[-2220,600,1410],[-1150,540,2130],[0,650,1860],[1110,705,1170],[1770,540,140],[1230,430,-810],[110,585,-690],[-500,540,300],[-120,350,1630],[550,300,2640]]],QA=[["Canal de gelo",120,1600,310,850,60,50,-300,-830,0,-1720,270,-2570],["Porto branco",150,1610,980,1400,1870,920,2240,100,1900,-820,930,-1200,0,-920],["Ba\xEDa polar",-170,1600,-920,1080,-1830,850,-2460,110,-2050,-780,-980,-920,0,-840,1250,-390],["Luz do norte",90,1620,80,530,-340,-560,-1360,-970,-1640,-1810,-840,-2470,250,-2600,1270,-1950,1580,-880],["Vale da n\xE9voa",180,1650,850,980,1130,-20,610,-760,-520,-810,-1630,-420,-1900,580,-990,1150,130,970,1140,1430],["Mar de cristal",-120,1550,-480,620,-220,-580,660,-980,1680,-720,2350,60,2090,1120,1190,1990,0,2350,-1210,2150,-2090,1370],["Tr\xEAs geleiras",170,1660,1150,1360,2220,730,2350,-440,1410,-940,300,-720,-830,-930,-1890,-1460,-1900,-2100,-860,-2560,260,-2190,370,-1060],["Rota boreal",-110,1540,-810,830,-1840,810,-2410,-90,-1840,-930,-1460,-1940,-390,-2300,690,-2160,1700,-1600,2190,-610,1740,470,740,940,-210,560,-320,-490],["Grande degelo",180,1570,860,1270,1770,1500,2450,620,1900,-320,1050,-1150,550,-2200,-640,-2560,-1750,-1880,-2310,-810,-2060,310,-1400,1350,-450,1740,170,760,-320,-530,130,-1610],["Coroa polar",-150,1630,-980,1410,-1850,910,-2090,-170,-1290,-820,-320,-850,750,-570,1540,330,1590,1450,670,2100,-410,1960,-810,990,-90,-120,0,-1420,870,-2280,1970,-1730,2490,-550,2140,710,1260,1870,120,2350]],eE=[["Rio de cinzas",0,1620,-160,760,130,-120,40,-940,-240,-1910,0,-2670],["L\xEDngua de fogo",120,1670,940,1400,1880,1120,2390,250,1930,-680,930,-730,0,-1270,-280,-2380],["Ba\xEDa de enxofre",-120,1690,-370,670,-1240,190,-2220,240,-2570,-810,-1780,-1810,-650,-2200,420,-2370],["Duas crateras",180,1600,440,470,1130,-340,2100,-790,2240,-1570,1300,-2260,130,-2400,-970,-2140,-2040,-1320],["Fenda rubra",-200,1620,-1070,1160,-1990,570,-1970,-510,-1e3,-1030,-30,-520,490,560,1370,1320,2160,810,2430,-320],["Pedra negra",-380,1750,-1150,1540,-2040,1150,-2490,390,-2300,-810,-1560,-1790,-420,-2210,610,-1740,1130,-690,880,320,90,1330],["Arco de magma",110,1520,820,970,1590,210,1690,-910,990,-1800,-30,-2090,-750,-1290,-1160,-190,-2050,580,-2020,1500,-910,2150,150,2290],["Chuva de brasas",130,1570,1020,1420,1970,980,2440,-50,1830,-1130,730,-1070,-200,-420,-1340,190,-2140,-460,-1900,-1600,-870,-2380,310,-2620,1430,-2140,1990,-870],["Olho do vulc\xE3o",-190,1610,-920,890,-1900,630,-2380,-320,-1650,-1100,-500,-930,570,-300,1590,170,2180,1090,1400,1940,240,1840,-310,750,30,-390,90,-1590,-920,-2390,-2110,-1730],["Trono de fogo",130,1630,370,520,1150,-250,1920,-990,1690,-1910,760,-2450,-360,-2560,-1510,-1980,-2010,-870,-1270,-20,-170,80,790,820,1460,1640,950,2350,-80,2370,-1260,1760,-1500,650,-830,-480,190,-1180,1530,-650]],q0=[];function _h(n=0){return q0[n]||(q0[n]=[JA,QA,eE][n].map(([e,...t],i)=>{if(n){let c=t;t=[];for(let h=0;h<c.length;h+=2)t.push([c[h],320+90*Math.sin(h+i),c[h+1]])}let r=new Ma([$e(Ir(0)),new L(0,185,2450),...t.map(c=>new L(...c))]),s=r.getLength(),a=Math.round(s/(740-i*13)),o=Array.from({length:a},(c,h)=>{let u=(h+1)/a;return Object.assign(r.getPointAt(u),{normal:r.getTangentAt(u),radius:104-i*4})});if(n){let c=[$e(Ir(0)),...o];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];for(let d=0;d<=40;d++){let g=$e(u).lerp(f,d/40),v=Tn(g.x,g.z,n)+185;h>1&&(u.y=Math.max(u.y,v)),f.y=Math.max(f.y,v)}}for(let h=a-1;h>1;h--)c[h].y=Math.max(c[h].y,c[h+1].y-224);c[1].y=225,s=0;for(let h=1;h<=a;h++){let u=c[h];u.y=Math.max(u.y,c[h-1].y-224),u.normal.subVectors(c[Math.min(a,h+1)],c[h-1]).normalize(),s+=jt(u,c[h-1])}}let l=[Math.ceil(2.3+s/(191+4*i)),Math.ceil(3+s/(151+3*i)),Math.ceil(5+s/(109+3*i))];return{i,arena:n,key:n*10+i,name:e,gates:o,length:s,targets:l}})),q0[n]}var BI=_h();function tE(n,e){let t=n.targets.findIndex(i=>e<=i+1e-7);return t<0?0:3-t}function or(n){let e=Math.max(0,Math.round(n*100));return Math.floor(e/6e3)+":"+String(Math.floor(e/100)%60).padStart(2,"0")+"."+String(e%100).padStart(2,"0")}function Uy(n,e){n.boxes=[],n.crown={x:0,y:8e3,z:0},n.drop=1/0,n.trial={course:_h(n.arena)[e],index:0,points:0,stars:0,bonus:0,last:-10}}function nE(n,e,t){let i=$e(e).sub(n).dot(n.normal),r=$e(t).sub(n).dot(n.normal);if(i===r||i*r>0)return null;let s=i/(i-r),a=jt($e(e).lerp(t,s),n);return a<=n.radius?{t:s,distance:a}:null}function Ny(n,e){let t=n.trial,i=n.planes[0],r=$e(i),s=1/60;if(t.done||(Hf(n,[e],s),n.time<0))return;if(i.dead){t.crash??=n.time;return}if(t.crash!=null){t.done="Impacto",t.time=t.crash;return}let a=t.course.gates[t.index],o=nE(a,r,i),l=o?n.time-s*(1-o.t):n.time,c=t.course.targets[2];if(l>c+1e-7){t.time=c,t.done="Tempo esgotado";return}o&&(t.index++,t.split=l,t.last=n.time,t.bonus=o.distance<=a.radius*.35?150:100,t.points+=t.bonus,t.index===t.course.gates.length&&(t.time=l,t.stars=tE(t.course,l),t.points+=Math.round((c-l)*10),t.done="Percurso conclu\xEDdo"))}function Fy(){let n,e,t,i,r,s,a,o=[];function l(){n=e=t=i=r=s=void 0,o.length=0}function c(m,p){for(o.push({c:m,now:p});o.length&&o[0].now<p-.55;)o.shift()}function h(m,p){m.x=p.x,m.y=p.y,m.z=p.z,m.q=p.q,m.yaw=p.yaw,m.bank=p.bank,m.pitch=p.pitch}function u(m,p,b){m.x+=p.x*b,m.y+=p.y*b,m.z+=p.z*b}function f(m,p,b){for(;b>1e-6;){let x=Math.min(b,.016666666666666666);km(m,p,x),b-=x}}function d(m,p){if(!o.length||!Number.isFinite(m.ack))return;let b=Math.max(m.ack,p-.25,o[0].now);for(let x=0;x<o.length&&b<p;x++){let y=Math.min(p,o[x+1]?.now??p);y<=b||(f(m,o[x].c,y-b),b=y)}}function g(m,p,b,x){if((!p||m.time<p.time||x-t>.65||a!==b)&&l(),a=b,t=x,n=we((n??1/0)+6e-4,x-m.time-.2,x-m.time),i=x-n,r=m.planes.map(y=>({...y})),s=void 0,!(m.time<0||m.win>=0))for(let y of m.planes){if(y.out||y.dead)continue;let S=p?.planes[y.i];y.i===b&&(s={...y},S&&!S.dead&&S.deaths===y.deaths&&d(s,e??x)),!(e==null||!S||S.dead||S.out||S.deaths!==y.deaths||S.j!==y.j||jt(S,y)>130)&&h(y,S)}}function v(m,p,b,x){if(!r||m.time<0||m.win>=0)return;let y=Math.min(b,t+.25),S=we(y-(e??b-x),0,.1);e=y,i=we(y-n,m.time,m.time+.25);let w=i-m.time;if(!(S<=0)){for(let A of m.planes){if(A.dead||A.out)continue;let C=A.i===a,_=C?s:r[A.i];if(!_)continue;let M=1-Math.exp(-S*(C?8:18)),R=0,z;C?(f(_,p,S),f(A,p,S)):(z=Ln(_),u(A,z,_.speed*S),R=w*_.speed),A.x+=(_.x+(z?.x??0)*R-A.x)*M,A.y+=(_.y+(z?.y??0)*R-A.y)*M,A.z+=(_.z+(z?.z??0)*R-A.z)*M,(_.q||A.q||A.bot)&&fs(A,Jt(A).slerp(Jt(_),M))}for(let A of m.shots)u(A,A.v,(w-(A.drawAge||0))*(A.m?430:900)),A.drawAge=w}}return{reset:l,record:c,receive:g,frame:v,get time(){return i}}}function Oy(){let n=-1,e=0,t=0;function i(){n=-1,e=0}function r(s,a,o,l,c){if(a.dead||a.out||s.time<0||s.win>=0){i();return}let h=x=>(n>=0&&(o.aim||a.lock)&&(o.cancel=!0),i(),x);if(c&&n>=0)return h("Voo manual");if(!c&&n<0)return;if(Math.max(Math.abs(o.roll),Math.abs(o.pitch),Math.abs(o.yaw))>.24)return h(c?"Neutralize o manche":"Voo manual");if(a.speed<70)return h("Acelere para perseguir");let u=s.patrol?Er(s.time):wi,f=Ln(a),d=x=>x&&x!==a&&!x.out&&!x.dead&&!x.protect;if(c){let x=1200;for(let y of s.planes){if(!d(y))continue;let S=jt(y,a);S<48||S>=x||f.dot($e(y).sub(a).normalize())<.5||Cr(a,y,u,s.arena)&&(x=S,n=y.i,t=y.deaths)}if(n<0)return"Sem alvo \xE0 frente at\xE9 1.200 m"}let g=s.planes[n];if(!d(g)||g.deaths!==t||jt(a,g)>1500)return h("Alvo perdido");let v=$e(g).sub(a).applyQuaternion(Jt(a).invert());if(v.z>=0||v.length()<38)return h("Voo manual \u2022 alvo passou");if(!Cr(a,g,u,s.arena))return h("Alvo encoberto");let m=$e(a).addScaledVector(f,Math.max(85,a.speed*.86));if(m.y-=8,m.length()>3560||!Cr(a,m,u,s.arena))return h("Retome o controle \u2022 obst\xE1culo");e+=l;let p=Math.min(1,e/.36)*.48,b=Gs[a.j]/135;o.free=!0,o.roll=0,o.yaw=we(Math.atan2(v.x,-v.z)*3.2,-p,p)/(.75*b),o.pitch=we(Math.atan2(v.y,Math.hypot(v.x,v.z))*3.2,-p,p)/(1.14*b),o.yaw=we(o.yaw),o.pitch=we(o.pitch),o.follow=n}return{update:r,reset:i,get id(){return n}}}var By=new L(0,0,-1);function Mh(n,e,t,i){let r=new kn(e,t,i);return r.frustumCulled=!1,r.instanceMatrix.setUsage(mi),r.count=0,n.add(r),r}function zy(n,e,t){let i=new hn,r=new Pt;n.add(i);let s=C=>new Mt(C),a={transparent:!0,depthWrite:!1,blending:di},o=e.getObjectByProperty("isMesh",!0),l=Mh(i,o.geometry,new _i({vertexColors:!0,roughness:.37,metalness:.34,side:Rt}),16),c=new Ci(1,.045,1,7).rotateX(-Math.PI/2),h=Mh(i,c,s({color:16774853}),192),u=Mh(i,c,s({transparent:!0,depthWrite:!1,side:Sn,opacity:.82,color:16732177}),192),f=new en,d=Mh(i,f,s({...a,map:t,color:16744996,side:Rt}),200),g=Mh(i,f,s({transparent:!0,map:t,opacity:.35,depthWrite:!1,color:14870761,side:Rt}),384),v=[l,h,u,d,g],m=C=>{C.count>=C.instanceMatrix.count||(r.updateMatrix(),C.setMatrixAt(C.count++,r.matrix))};function p(C,_,M,R=d){C.distanceToSquared(M)<_*_*.86||(r.position.copy(C),r.lookAt(M),r.scale.setScalar(_),m(R))}function b(C,_,M,R){r.quaternion.setFromUnitVectors(By,_),r.position.copy(C).addScaledVector(_,-R*.5),r.scale.set(M,M,R),m(h),r.scale.set(M*2.18,M*2.18,R*1.06),m(u)}let x=new Map,y=new Map,S=-1,w=[];function A(C,_,M,R,z){if(i.visible=!!C,!((!C||M-S>.22)&&(x.clear(),w.length=0,y.clear(),!C))){S=M;for(let D of v)D.count=0;for(let D of C.shots){let N=$e(D.v).normalize(),G=$e(D),V=G.distanceTo(_);if(D.m){r.position.copy(G),r.quaternion.setFromUnitVectors(By,N),r.scale.setScalar(1),m(l);let H=G.clone().addScaledVector(N,-3.61),W=4+.48*Math.sin(M*93+D.k);b(H,N,.278,W),p(H,3.6,_),p(H.clone().addScaledVector(N,-1.5),2.6,_);let Z=x.get(D.k);Z||x.set(D.k,Z=[]);let ne=Z.at(-1);(!ne||ne.point.distanceToSquared(H)>17)&&(ne&&ne.point.distanceToSquared(H)>1e4&&(Z.length=0),Z.push({point:H,time:M}))}else{if(V<4)continue;let H=Math.min(19,Math.max(1,(1.23-D.life)*900),V*.64),W=Math.min(.27,.072+V*.00115);if(b(G,N,W,H),p(G,W*11,_),D.life>1.174){let Z=C.planes[D.k];if(!Z||Z.dead||Z.out)continue;let ne=G.clone().sub(Z).applyQuaternion(Jt(Z).invert()).x<0?-1:1,$=Z.i*2+(ne>0?1:0);y.has($)||y.set($,{side:ne,p:Z,life:D.life})}}}for(let{side:D,p:N,life:G}of y.values()){let V=ar[N.j],H=R&&N.i===z,W=new L(D*V.gun,-.25,-V.nose-.35).applyQuaternion(Jt(N)).add(N),Z=qn.smoothstep(G,1.174,1.23);p(W,(H?1.55:4.6)*Z,_);let ne=Ln(N);b(W.clone().addScaledVector(ne,2*Z),ne,.09*Z,2*Z)}y.clear();for(let[D,N]of x){for(;N.length&&M-N[0].time>.71;)N.shift();N.length||x.delete(D);for(let{point:G,time:V}of N){let H=M-V;if(H<.018)continue;let W=(3.4+H*13)*(1-qn.smoothstep(H,.37,.71));G.distanceToSquared(_)<225||p(G,W,_,g)}}for(let D=w.length-1;D>=0;D--){let N=w[D],G=M-N.time;if(G>N.life){w.splice(D,1);continue}let V=1-G/N.life,H=N.origin.clone().addScaledVector(N.d,G*N.speed);H.y-=G*G*20,H.distanceToSquared(_)>36&&b(H,N.d,.118*V,4.4*V)}for(let D of v)D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0)}}return A.impact=(C,_)=>{for(let M=0;M<11&&w.length<72;M++)w.push({origin:$e(C),time:_,d:new L().randomDirection(),speed:39+Math.random()*65,life:.12+.17*Math.random()})},A}function ky(n,e,t){let i=new ts,r=new ir(-1,1,1,-1,0,1),s=new Le,a=new L(.32,.23,-.89).normalize(),o=new L,l={style:{value:new Le},picture:{value:null},zbuf:{value:null},pixel:{value:new Le},light:{value:new L},toneMappingExposure:{value:.86},planes:{value:new Le}},c=new Xt({uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 #include <tonemapping_pars_fragment>
 varying vec2 p;
 uniform sampler2D picture,zbuf;
 uniform vec2 pixel,planes,style;
 uniform vec3 light;
 float depthAt(vec2 uv){
 float z=texture2D(zbuf,uv).r;
 return planes.x/(1.-z*(1.-planes.x/planes.y));
 }
 float blocked(float z,float nearZ,float farZ){
 // Opposite pairs reject planar slopes and far discontinuities.
 float a=1.-nearZ/z,b=1.-farZ/z;
 return smoothstep(.001,.023,a+b)*(1.-smoothstep(.035,.164,max(abs(a),abs(b))));
 }
 void main(){
 vec3 sceneRGB=texture2D(picture,p).rgb;
 float z=depthAt(p);
 vec3 bloom=vec3(0.),soft=vec3(0.);
 float occ=0.;
 vec2 ray=vec2(.927,.375);
 for(int i=0;i<6;i++){
 float radius=2.+float(i)*2.18;
 vec2 offset=ray*pixel*radius;
 if(z<2500.)occ+=blocked(z,depthAt(p+offset),depthAt(p-offset));
 vec3 a=texture2D(picture,p+offset).rgb,b=texture2D(picture,p-offset).rgb;
 soft+=a+b;
 bloom+=clamp(a-.78,0.,2.5)+clamp(b-.78,0.,2.5);
 ray=mat2(.362,.932,-.932,.362)*ray;
 }
 // Reuse samples for a light background defocus in the hangar only.
 sceneRGB=mix(sceneRGB,soft/12.,style.y*.24*smoothstep(24.,130.,z));
 sceneRGB*=1.-.035*occ;
 sceneRGB+=bloom*.016;
 vec2 delta=light.xy-p;
 float amount=(1.-smoothstep(.03,.51,length(delta)))*light.z*smoothstep(2.,80.,z);
 if(amount>.001){
 float scatter=0.;
 for(int i=1;i<=12;i++){
 vec2 at=p+delta*(float(i)*.075);
 scatter+=smoothstep(2500.,10500.,depthAt(at));
 }
 sceneRGB+=vec3(1.,.53,.19)*(.017*amount*scatter);
 }
 vec3 film=ACESFilmicToneMapping(sceneRGB);
 vec3 c=mix(min(sceneRGB,vec3(1.)),film,.73);
 c*=1.-style.x*.095*smoothstep(.12,.5,dot(p-.5,p-.5));
 gl_FragColor=linearToOutputTexel(vec4(c,1.));
 }`});i.add(new st(new en(2,2),c));let h=e.getObjectByName("Sun"),u,f,d=!1,g=n.extensions.has("EXT_color_buffer_float");return n.shadowMap.type=zu,n.shadowMap.autoUpdate=!1,(v,m,p,b)=>{if(v&&f!==h.userData.arena&&(n.shadowMap.needsUpdate=!0,f=h.userData.arena),v!==d&&(d=v,h.castShadow=n.shadowMap.enabled=d,n.shadowMap.needsUpdate=d,d||(u?.dispose(),u=null)),!d){n.render(e,t);return}l.style.value.set(p?1:0,b&&m?1:0),n.getDrawingBufferSize(s);let x=Math.min(1,Math.sqrt((m?415e4:235e4)/(s.x*s.y)));if(s.multiplyScalar(x).floor(),!u){let S=g?Tr:zi,w=n.getContext(),A=w.getInternalformatParameter(w.RENDERBUFFER,g?w.RGBA16F:w.RGBA8,w.SAMPLES);u=new vi(s.x,s.y,{type:S,depthTexture:new _a(s.x,s.y),samples:Math.min(4,A?.[0]||0)}),l.picture.value=u.texture,l.zbuf.value=u.depthTexture}u.setSize(s.x,s.y),l.pixel.value.set(1/s.x,1/s.y),l.planes.value.set(t.near,t.far),n.setRenderTarget(u);try{n.render(e,t)}finally{n.setRenderTarget(null)}o.copy(a).transformDirection(t.matrixWorldInverse);let y=qn.smoothstep(-o.z,.36,.82);o.applyMatrix4(t.projectionMatrix),l.light.value.set(.5+.5*o.x,.5+.5*o.y,y),n.render(i,r)}}var Vy=new Ci(.12,1,1,16,56,!0);Vy.translate(0,.5,0).rotateX(Math.PI/2);function Gy(n,e,t){let i=[.57,.483,.59,.43][t],r=new xa(new zs({map:e,color:16750912,blending:di,depthWrite:!1}));r.position.z=.22,r.scale.setScalar(i*8);let s=new st(new rs(i*.84,16,8),new Mt({color:16775629}));s.scale.z=.55;let a=new st(Vy,new Xt({transparent:!0,blending:di,depthWrite:!1,side:Rt,uniforms:{tick:{value:0},burn:{value:0}},vertexShader:`
  varying vec2 coord;
  uniform float tick;
  void main(){
    float z=position.z;
    vec3 pos=position;
    coord=vec2(z,uv.x);
    pos.xy*=.83+.17*cos(39.*z+.26*sin(tick*12.))+.068*sin(74.*z-tick*26.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,fragmentShader:`
   varying vec2 coord;
   uniform float tick,burn;
   void main(){
    float z=coord.x;
    float pulse=.5+.5*cos(39.*z+.28*sin(tick*12.));
    float flame=.86+.14*sin(71.*z-tick*32.+coord.y*12.56637);
    vec3 c=mix(vec3(.17,.38,1.),vec3(.43,.23,1.),burn);
    c=mix(c,vec3(.64,.84,1.),pulse*pulse*.8);
    c=mix(c,vec3(1.,.65,.22),exp(-z*11.));
    gl_FragColor=vec4(c,(.15+.32*pulse+.13*burn)*(1.-smoothstep(.05,1.,z))*flame);
   }`}));a.material.forceSinglePass=!0,a.scale.set(i,i,1),a.frustumCulled=!1,n.add(a,r,s),n.userData.thrust=(o,l,c)=>{let h=Math.min(1,l/205);a.material.uniforms.tick.value=o,a.material.uniforms.burn.value=c?1:0,a.scale.z=(c?9.4:1.6+4.3*h)*(.98+.025*Math.sin(o*42)),r.material.opacity=c?.84:.33+h*.29,r.scale.setScalar(i*(c?6.6:5))}}function Hy(n){let e=new ts,t=new ir(-1,1,1,-1,0,1),i={picture:{value:null},power:{value:0},inside:{value:0}},r=new Xt({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;uniform sampler2D picture;uniform float power,inside;
 void main(){
 vec2 delta=v-vec2(.5,.54);
 float k=smoothstep(.19,.62,length(delta))*power*mix(1.,smoothstep(.34,.62,v.y),inside);
 vec3 c=texture2D(picture,v).rgb;
 if(k>.005){
 vec3 streak=vec3(0.);
 for(int i=1;i<=8;i++)streak+=texture2D(picture,v-delta*(float(i)*.009*k)).rgb;
 c=mix(c,streak*.125,.88);
 }
 gl_FragColor=vec4(c,1.);
 }`});e.add(new st(new en(2,2),r));let s=new Le,a=null;return(o,l)=>{if(o<.01||n.xr.isPresenting)return;n.getDrawingBufferSize(s),(!a||s.x!==a.image.width||s.y!==a.image.height)&&(a?.dispose(),a=new hc(s.x,s.y),a.minFilter=a.magFilter=Zt,i.picture.value=a),i.power.value=o,i.inside.value=l?1:0,n.copyFramebufferToTexture(a);let c=n.autoClear;n.autoClear=!1;try{n.render(e,t)}finally{n.autoClear=c}}}function Y0(n,e){if(e===im)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ho||e===Ic){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ho)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Td=class extends wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eg(t)}),this.register(function(t){return new tg(t)}),this.register(function(t){return new hg(t)}),this.register(function(t){return new ug(t)}),this.register(function(t){return new fg(t)}),this.register(function(t){return new ig(t)}),this.register(function(t){return new rg(t)}),this.register(function(t){return new sg(t)}),this.register(function(t){return new ag(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new ng(t)}),this.register(function(t){return new cg(t)}),this.register(function(t){return new lg(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new dg(t)}),this.register(function(t){return new pg(t)})}load(e,t,i,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ls.extractUrlBase(e);a=ls.resolveURL(c,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new zo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Zy){try{a[ft.KHR_BINARY_GLTF]=new mg(e)}catch(u){r&&r(u);return}s=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new J0;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new gg(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new vg;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new xg;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function iE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},j0=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ca(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ea(h),c.distance=u;break;case"spot":c=new _c(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_s(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},J0=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,i){let r=[];e.color=new Ae(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,an))}return Promise.all(r)}},Q0=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},eg=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(o,o)}return Promise.all(s)}},tg=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ng=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},ig=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,an)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},rg=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},sg=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],Xn),Promise.all(s)}},ag=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},og=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],Xn),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,an)),Promise.all(s)}},lg=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},cg=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},hg=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},ug=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fg=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},dg=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},pg=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Hi.TRIANGLES&&c.mode!==Hi.TRIANGLE_STRIP&&c.mode!==Hi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new Be,m=new L,p=new Wt,b=new L(1,1,1),x=new kn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,p,b));for(let y in l)if(y==="_COLOR_0"){let S=l[y];x.instanceColor=new yi(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Zy="glTF",bh=12,Wy={JSON:1313821514,BIN:5130562},mg=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bh),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-bh,s=new DataView(e,bh),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Wy.JSON){let c=new Uint8Array(e,bh+a,o);this.content=i.decode(c)}else if(l===Wy.BIN){let c=bh+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=_g[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=_g[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=_l[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},o,c,Xn,f)})})}},vg=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xg=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Ad=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,b=1-m,x=p-f+u;for(let y=0;y!==o;y++){let S=a[v+y+o],w=a[v+y+l]*h,A=a[g+y+o],C=a[g+y]*h;s[y]=b*S+x*w+m*A+p*C}return s}},rE=new Wt,yg=class extends Ad{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return rE.fromArray(s).normalize().toArray(s),s}},Hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_l={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xy={9728:Rn,9729:Zt,9984:Ku,9985:Vo,9986:La,9987:ai},qy={33071:vr,33648:Po,10497:ui},Z0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_g={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sE={CUBICSPLINE:void 0,LINEAR:ma,STEP:pa},K0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new _i({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:nr})),n.DefaultMaterial}function to(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function _s(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oE(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function lE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cE(n){let e,t=n.extensions&&n.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$0(t.attributes):e=n.indices+":"+$0(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+$0(n.targets[i]);return e}function $0(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Mg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uE=new Be,bg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new Ta(this.options.manager):this.textureLoader=new Mc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return to(s,o,r),_s(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){i.load(ls.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Z0[r.type],o=_l[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new xt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Z0[r.type],c=_l[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(b);x||(v=new c(o,p*d,r.count*d/h),x=new va(v,d/h),t.cache.add(b,x)),m=new Bs(x,l,f%d/h,g)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),m=new xt(v,l,g);if(r.sparse!==void 0){let p=Z0.SCALAR,b=_l[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new b(a[1],x,r.sparse.count*p),w=new c(a[2],y,r.sparse.count*l);o!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=S.length;A<C;A++){let _=S[A];if(m.setX(_,w[A*l]),l>=2&&m.setY(_,w[A*l+1]),l>=3&&m.setZ(_,w[A*l+2]),l>=4&&m.setW(_,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Xy[f.magFilter]||Zt,h.minFilter=Xy[f.minFilter]||ai,h.wrapS=qy[f.wrapS]||ui,h.wrapT=qy[f.wrapT]||ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rn&&h.minFilter!==Zt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new bn(v);m.needsUpdate=!0,f(m)}),t.load(ls.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),_s(u,a),u.userData.mimeType=a.mimeType||hE(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Bo,si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ns,si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return _i}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=r[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Xn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,an)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Rt);let h=s.alphaMode||K0.OPAQUE;if(h===K0.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===K0.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Mt){let u=s.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],Xn)}return s.emissiveTexture!==void 0&&a!==Mt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,an)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),_s(u,s),t.associations.set(u,{materials:e}),s.extensions&&to(r,u,s),u})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Yy(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cE(c),u=r[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Yy(new Lt,c,t),r[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?aE(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=a[d],p,b=c[d];if(m.mode===Hi.TRIANGLES||m.mode===Hi.TRIANGLE_STRIP||m.mode===Hi.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ac(v,b):new st(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hi.TRIANGLE_STRIP?p.geometry=Y0(p.geometry,Ic):m.mode===Hi.TRIANGLE_FAN&&(p.geometry=Y0(p.geometry,Ho));else if(m.mode===Hi.LINES)p=new ya(v,b);else if(m.mode===Hi.LINE_STRIP)p=new is(v,b);else if(m.mode===Hi.LINE_LOOP)p=new lc(v,b);else if(m.mode===Hi.POINTS)p=new cc(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&lE(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),_s(p,s),m.extensions&&to(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&to(r,u[0],s),u[0];let f=new hn;s.extensions&&to(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new vn(qn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ir(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),_s(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Be;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oc(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],v=d.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,b=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let b=0,x=f.length;b<x;b++){let y=f[b],S=d[b],w=g[b],A=v[b],C=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let _=i._createAnimationTracks(y,S,w,A,C);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new vc(s,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uE)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Fo:c.length>1?h=new hn:c.length===1?h=c[0]:h=new Pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),_s(h,s),s.extensions&&to(i,h,s),s.matrix!==void 0){let u=new Be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new hn;i.name&&(s.name=r.createUniqueName(i.name)),_s(s,i),i.extensions&&to(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof si||f instanceof bn)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];$s[s.path]===$s.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch($s[s.path]){case $s.weights:c=_r;break;case $s.rotation:c=Mr;break;case $s.position:case $s.scale:c=br;break;default:i.itemSize===1?c=_r:c=br;break}let h=r.interpolation!==void 0?sE[r.interpolation]:ma,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+$s[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Mg(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Mr?yg:Ad;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fE(n,e,t){let i=e.attributes,r=new fi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=Mg(_l[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new L,l=new L;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Mg(_l[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let a=new ri;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function Yy(n,e,t){let i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=_g[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return gt.workingColorSpace!==Xn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),_s(n,e),fE(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?oE(n,e.targets,t):n})}function Ky(n,e){let t=Lc(n),i=new Float32Array(t.length*3),r=new Float32Array(i.length),s=[];for(let c=0;c<t.length;c++){let h=c%301,u=Math.floor(c/301),f=t[c];i[c*3]=h*24-3600,i[c*3+1]=f,i[c*3+2]=u*24-3600;let d=1;if(f>0)for(let g=1;g<56;g=Math.ceil(g*1.46)){let v=t[c+Math.round(g*.36)-g*301]-f-24*g*.25;v>0&&(d=Math.min(d,1-.65*Math.min(1,v/(15+g*2))))}r.set([d,.14+.86*d,.32+.68*d],3*c),h<300&&u<300&&Math.max(f,t[c+1],t[c+301],t[c+301+1])>-12&&s.push(c,c+301,c+1,c+1,c+301,c+301+1)}let a=new Lt;a.setAttribute("position",new xt(i,3)),a.setAttribute("color",new xt(r,3)),a.setIndex(s),a.computeVertexNormals();let o=e.clone();o.customProgramCacheKey=()=>"island-"+n,o.onBeforeCompile=c=>{e.onBeforeCompile(c),c.uniforms.vents={value:Im.map(h=>new vt(...h))},c.fragmentShader=`uniform vec4 vents[4];
`+c.fragmentShader.replace("diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;",n===1?`
    float snow=smoothstep(.34,.68,slopeY+.28*(seam-.5)+.36*grit+.00035*loc.y);
    vec3 cliff=mix(vec3(.012,.037,.087),vec3(.2,.37,.48),tint);
    vec3 ice=mix(vec3(.015,.29,.44),vec3(.36,.82,.97),seam+.08*band);
    cliff=mix(ice,cliff,smoothstep(68.,228.,loc.y+54.*moss.r));
    diffuseColor.rgb=vColor.rgb*mix(cliff,vec3(.77,.91,1.)*(.77+.34*moss.b+.12*grit),snow);
    green=snow;
   `:`
    vec3 basalt=mix(vec3(.021,.016,.032),vec3(.29,.106,.059),tint);
    basalt*=.68+.32*band+.26*grit;
    diffuseColor.rgb=vColor.rgb*mix(vec3(.09,.04,.048),basalt,smoothstep(2.,38.,loc.y));
    float fire=0.;
    for(int i=0;i<4;i++){
      vec2 qv=(loc.xz-vents[i].xy)/vents[i].z;
      float radius=length(qv);
      float angle=atan(qv.y,qv.x);
      float bend=.29*sin(radius*12.+sin(angle*4.))+.11*sin(radius*32.)+.04*sin(radius*72.);
      float river=abs(sin(angle*4.+bend+.29*macro.r+.14*hills.b+.065*seam+float(i)));
      float width=.018+.014/(radius+.06);
      float flow=(1.-smoothstep(width,width+.032+min(.08,fwidth(river)),river));
      float extent=.58+.22*sin(3.*angle+1.8)+.06*hills.x;
      flow*=1.-smoothstep(extent-.13,extent,radius);
      flow*=smoothstep(5.,76.,loc.y);
      fire=max(fire,max(1.-smoothstep(.11,.18,radius+.055*(seam-.5)),flow));
    }
    totalEmissiveRadiance+=vec3(2.8,.14,.008)*fire*(.65+.7*pebble.g)+vec3(1.4,.48,.03)*pow(fire,4.)*tint;
    green=0.;
   `)};let l=new st(a,o);return l.castShadow=l.receiveShadow=!0,l}function $y(n,e){let t=ds(426),i=[],r=[];for(let h=0;h<56;h++){let u=h<24?0:h<44?1:2,f=yn*(h+t()*.73)/[24,20,12][u],d=[5300,3050,1570][u]+t()*790,g=(.65+t()*.65)*[2250,1430,990][u];i.push(Math.cos(f)*d,[1250,880,1320][u]+t()*[640,470,360][u],Math.sin(f)*d),r.push(g,g*(.33+.19*t()),Math.floor(6*t()),t()*yn)}let s=new en(1,1),a=new Ra;a.index=s.index,a.attributes=s.attributes,a.setAttribute("base",new yi(new Float32Array(i),3)),a.setAttribute("sizeTile",new yi(new Float32Array(r),4)),a.instanceCount=i.length/3;let o={arena:{value:0},atlas:{value:e},time:{value:0},eye:{value:new L}},l=new Xt({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
 attribute vec3 base;attribute vec4 sizeTile;
 uniform float time;uniform vec3 eye;
 varying vec2 card;varying vec2 tex;varying vec3 dir;varying float opacity;
 void main(){
 vec3 p=base+vec3(205.,18.,91.)*sin(time*.022+sizeTile.w);
 vec3 toEye=eye-p;
 float d=length(toEye);
 vec3 right=normalize(vec3(toEye.z,0.,-toEye.x)+vec3(.0001,0.,0.));
 vec3 up=normalize(cross(toEye,right));
 vec3 v=p+right*position.x*sizeTile.x+up*position.y*sizeTile.y;
 dir=v-eye;
 opacity=smoothstep(.26,.82,d/sizeTile.x)*(1.-smoothstep(5800.,9800.,d));
 card=uv;tex=(uv*.99+.005+vec2(mod(sizeTile.z,2.),floor(sizeTile.z/2.)))/vec2(2.,3.);
 gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }`,fragmentShader:`
 uniform float arena;uniform sampler2D atlas;varying vec2 card;varying vec2 tex;varying vec3 dir;varying float opacity;
 void main(){
 vec4 c=texture2D(atlas,tex);
 vec2 border=min(card,1.-card);
 c.a*=smoothstep(.0,.092,min(border.x,border.y))*(1.-smoothstep(.79,.97,abs(normalize(dir).y)));
 vec3 d=normalize(dir);float sun=max(0.,dot(d,normalize(vec3(.32,.23,-.89))));
 c.rgb=mix(c.rgb,vec3(.93,.84,.83),.16)+vec3(.3,.12,-.06)*pow(sun,7.);
 if(arena>.5)c.rgb*=arena>1.5?vec3(.99,.64,.53):vec3(.73,.85,.99);
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c.rgb,c.a*opacity*.94*(1.-smoothstep(.972,1.,sun)))));
 }`}),c=new st(a,l);return c.frustumCulled=!1,c.renderOrder=-10,n.add(c),(h,u,f)=>{o.arena.value=f,o.time.value=h,o.eye.value.copy(u)}}var Ml=qn.smoothstep;function dE(n,e,t=0){if(n.dead||n.out||n.y>65||n.speed<85||Tn(n.x,n.z,t)>0)return 0;let i=Math.max(0,n.y-e);return(1-Ml(i,4,57))*Ml(n.speed,85,293)}function jy(n,e,t){let a=new Lt,o=new xt(new Float32Array(5888*3),3),l=new xt(new Float32Array(5888*2),2);a.setAttribute("position",o.setUsage(mi)),a.setAttribute("spray",l.setUsage(mi)),a.setIndex(new xt(new Uint16Array(5888*6),1).setUsage(mi));let c=new Xt({uniforms:e,transparent:!0,side:Rt,depthWrite:!1,defines:{WAKE:1},vertexShader:t,fragmentShader:`
      varying vec2 jet;
      varying vec3 worldPos;
      uniform sampler2D detail,coast;
      uniform float time;
      void main(){
        vec2 p=worldPos.xz;
        vec4 n=texture2D(detail,p*.042+vec2(.15,-.08)*time);
        vec4 f=texture2D(detail,p*.16-time*.12);
        float strength=jet.y;
        float v=jet.x+.065*(n.b-.5);
        float ridge=exp(-abs(v-.43)*8.);
        float body=smoothstep(.0,.22,v)*(1.-smoothstep(.45,1.,v));
        float mist=smoothstep(.55,.76,v)*(1.-smoothstep(.76,1.,v));
        float breakup=smoothstep(.20,.86,.5*n.b+.36*f.a+.25*f.b);
        float wet=smoothstep(.496,.55,texture2D(coast,(p+3600.)/7200.).r);
        float foam=(ridge*.54+body*(.1+.78*breakup)+mist*breakup*.39)*smoothstep(.0,.19,v)*(1.-smoothstep(.68,.97,v));
        vec3 color=mix(vec3(.22,.72,.79),vec3(.96,1.,1.),clamp(.68*breakup+ridge+.4*mist,0.,1.));
        gl_FragColor=vec4(color,clamp(foam*strength*wet,0.,.94));
        #include <colorspace_fragment>
      }`}),h=new st(a,c);h.frustumCulled=!1,h.visible=!1,n.add(h);let u=pE(n,e),f=Array.from({length:8},()=>[]),d=[0,.18,.33,.43,.53,.66,.81,1],g=-1;return(v,m,p)=>{if(!v||m<g||m-g>.2)for(let S of f)S.length=0;if(g=m,h.visible=!1,!v){u.flush();return}let b=0,x=0,y=a.index.array;for(let S of v){let w=f[S.i];for(;w.length&&m-w[0].t>1.45;)w.shift();let A=dE(S,S.y<65?p(S.x,S.z,m):0,e.arena?.value),C=w.at(-1);if(A>.005){let _=Ln(S).setY(0);if(_.lengthSq()>.12){_.normalize();let M={x:S.x+_.x*9,z:S.z+_.z*9,dx:-_.z,dz:_.x,t:m,s:A};C&&Math.hypot(M.x-C.x,M.z-C.z)>Math.max(65,S.speed*.18)&&(w.length=0),w.length<2||m-w.at(-2).t>=.035?w.push(M):w[w.length-1]=M,w.length>46&&w.shift()}}if(!(w.length<2))for(let _ of[-1,1]){let M;for(let R of w){let z=m-R.t,D=Math.sqrt(z),N=R.s,G=2.8+D*(8+14*N),V=2.4+D*(6+10*N),H=(1-Math.exp(-z*23))*Math.exp(-z*3.7)*N*12,W=Math.sqrt(N)*(1-Ml(z,.16,1.45))*Ml(z,0,.07);if(z<.67&&Math.hypot(R.x-e.centre.value.x,R.z-e.centre.value.y)<650){let Z=p(R.x,R.z,m),ne=Math.abs(Math.sin(Math.floor(R.t*23)*373+_*17)*9001);for(let $=0;$<15;$++){let ce=ne*($+1)*1.73%1,ue=ne*($+4)*7.31%1,X=_*(G+(ce-.25)*(3+D*10)),te=Z+H*(.23+ue)*(.5+.5*ce)+N*(.27+ce*.86),se=$<6?(2.35+ue*3.7+D*2)*(.4+.6*N):.12+.31*ue,Q=(ue-.5)*9;u.emit(R.x+R.dx*X+R.dz*Q,te,R.z+R.dz*X-R.dx*Q,se,Math.sqrt(N)*(1-Ml(z,.08,.56))*($<6?.24:.96),ce)}}if(M&&R.t-M.t<.16)for(let Z=0;Z<7;Z++){let ne=b-8+Z;y[x++]=ne,y[x++]=ne+8,y[x++]=ne+1,y[x++]=ne+1,y[x++]=ne+8,y[x++]=ne+8+1}for(let Z of d){let ne=(G+V*(Z-.43)*2)*_,$=.18+Math.exp(-Math.abs(Z-.43)*12)*N*.78+Ml(Z,.44,1)*H*(.38+.17*Math.cos(R.z*1.4+R.x));o.setXYZ(b,R.x+R.dx*ne,R.z+R.dz*ne,$),l.setXY(b++,Z,W)}M=R}}}u.flush(),x&&(a.setDrawRange(0,x),a.index.needsUpdate=o.needsUpdate=l.needsUpdate=!0,h.visible=!0)}}function pE(n,e){let t=new Ra;t.copy(new en(1,1));let i=4096,r=new yi(new Float32Array(i*4),4),s=new yi(new Float32Array(i*2),2);t.setAttribute("at",r.setUsage(mi)),t.setAttribute("style",s.setUsage(mi));let a=new st(t,new Xt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
      attribute vec4 at;
      attribute vec2 style;
      varying vec4 v;
      void main(){
        vec4 p=viewMatrix*vec4(at.xyz,1.);
        p.xy+=position.xy*at.w*vec2(1.4,1.);
        v=vec4(uv,style);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D detail;
      varying vec4 v;
      void main(){
        vec2 p=v.xy-.5;
        float fade=1.-smoothstep(.015,.25,dot(p,p));
        float grain=texture2D(detail,v.xy*.36+v.w).b;
        float a=fade*v.z*mix(.16,1.,smoothstep(.19,.86,grain));
        gl_FragColor=vec4(.81,.94,1.,a);
        #include <colorspace_fragment>
      }`}));a.frustumCulled=!1,a.renderOrder=1,n.add(a);let o=0;return{emit(l,c,h,u,f,d){o>=i||f<.012||(r.setXYZW(o,l,c,h,u),s.setXY(o++,f,d))},flush(){a.visible=o>0,t.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0),o=0}}}var e_=[[.41,148,1.18,.21],[1.02,83,.76,.19],[-.29,54,.49,.16],[1.83,32,.31,.15],[.64,19,.19,.13]].map(([n,e,t,i])=>{let r=yn/e;return{x:Math.cos(n),z:Math.sin(n),k:r,h:t,s:i,w:Math.sqrt(9.81*r)}});function Sh(n,e,t){let i=n,r=e,s;for(let a=0;a<4;a++){let o=0,l=0;s=0;for(let c of e_){let h=(i*c.x+r*c.z)*c.k-t*c.w,u=c.s/c.k*Math.cos(h);o+=c.x*u,l+=c.z*u,s+=c.h*Math.sin(h)}i=n-o,r=e-l}return s}function Jy(n,e,t){let i=Float32Array.from(n,a=>a>=0?0:450);for(let a of[1,-1])for(let o=a>0?0:i.length-1;o>=0&&o<i.length;o+=a)if(i[o])for(let l of[1,e,e-1,e+1]){let c=o-l*a;if(c<0||c>=i.length||Math.abs(c%e-o%e)>1)continue;let h=n[c]>0?n[o]/(n[o]-n[c]):1;i[o]=Math.min(i[o],i[c]+h*t*(l===1||l===e?1:Math.SQRT2))}let r=new Uint8Array(i.length*4);i.forEach((a,o)=>{r[4*o]=we(128-n[o]*3,0,255),r[4*o+1]=Math.min(255,a*.6),r[4*o+2]=Math.min(255,a*4)});let s=new xi(r,e,e);return s.magFilter=s.minFilter=Zt,s.needsUpdate=!0,s}function mE(){let e=ds(822),t=new Float32Array(256*256),i=new Uint8Array(256*256*4);for(let a=4;a<=128;a*=2){let o=Float32Array.from({length:a*a},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=c*a/256,u=l*a/256,f=Math.floor(h),d=Math.floor(u),g=h-f,v=u-d,m=g*g*(3-2*g),p=v*v*(3-2*v),b=(f+1)%a,x=(d+1)%a;t[l*256+c]+=((1-p)*((1-m)*o[d*a+f]+m*o[d*a+b])+p*((1-m)*o[x*a+f]+m*o[x*a+b]))*(4/a)**.62}}let r=(a,o)=>t[(a&255)+256*(o&255)];for(let a=0;a<256*256;a++){let o=a%256,l=a>>8;i[a*4]=we(128+820*(r(o+1,l)-r(o-1,l)),0,255),i[a*4+1]=we(128+820*(r(o,l+1)-r(o,l-1)),0,255),i[a*4+2]=we(128+t[a]*178,0,255),i[a*4+3]=we(128+550*(r(o,l)-r(o+4,l+3)),0,255)}let s=new xi(i,256,256);return s.wrapS=s.wrapT=ui,s.generateMipmaps=!0,s.magFilter=Zt,s.minFilter=Yp,s.needsUpdate=!0,s}var Qy=`
#ifdef WAKE
attribute vec2 spray;
varying vec2 jet;
#endif
uniform float time;
uniform vec2 centre;
varying vec3 worldPos,normalSea;
varying float compression;
void wave(vec2 dir,float k,float a,float s,float speed,vec2 p,inout vec3 v,inout vec3 dx,inout vec3 dz){
 float att=1.-smoothstep(42.+39./k,124.+79./k,length(p-centre));
 a*=att;s*=att;
 float phase=k*dot(dir,p)-speed*time;
 float c=cos(phase),h=sin(phase);
 v+=vec3(dir.x*s/k*c,a*h,dir.y*s/k*c);
 vec3 slope=vec3(-dir.x*s*h,a*k*c,-dir.y*s*h);
 dx+=slope*dir.x;dz+=slope*dir.y;
}
void main(){
 #ifdef WAKE
 vec2 p=position.xy;
 jet=spray;
 #else
 vec2 p=position.xy+centre;
 #endif
 vec3 v=vec3(p.x,0.,p.y),dx=vec3(1.,0.,0.),dz=vec3(0.,0.,1.);
 ${e_.map(({x:n,z:e,k:t,h:i,s:r,w:s})=>"wave(vec2("+n+","+e+"),"+[t,i,r,s].join(",")+",p,v,dx,dz);").join(`
`)}
 float fade=1.-smoothstep(320.,970.,length(p-centre));
 worldPos=mix(vec3(p.x,0.,p.y),v,fade);
 #ifdef WAKE
 worldPos.y+=position.z;
 #endif
 normalSea=mix(vec3(0.,1.,0.),cross(dz,dx),fade);
 compression=fade*(1.-(dx.x*dz.z-dx.z*dz.x));
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`,gE=`
uniform sampler2D coast,detail;uniform float arena;
uniform float time;
uniform vec4 vessels[6];
uniform vec2 washData[6];
varying vec3 worldPos,normalSea;
varying float compression;
void main(){
 vec2 p=worldPos.xz;
 vec3 E=cameraPosition-worldPos;
 float d=length(E);E=normalize(E);
 vec3 S=normalize(vec3(.32,.23,-.89));
 vec4 bank=texture2D(coast,p/(arena>.5?7224.:7216.)+.5);
 vec4 bed=texture2D(detail,p/931.);
 vec4 large=texture2D(detail,p/369.-time*vec2(.012,.005));
 vec4 mid=texture2D(detail,vec2(.81*p.x+.59*p.y,.81*p.y-.59*p.x)/119.-vec2(.021,-.009)*time);
 vec4 fine=texture2D(detail,p/39.+vec2(.008,-.028)*time);
 vec2 slope=(large.rg-.5)*.19+(mid.rg-.5)*.24+(fine.rg-.5)*.26;
 vec3 N=normalize(normalSea+vec3(slope.x,0.,slope.y));
 float breakup=mid.a*.42+fine.a*.36+large.b*.22;
 float grain=breakup-.5;
 float dist=bank.g*425.;
 float nearShore=bank.b*63.75;
 float depth=max(0.,(bank.r*255.-128.)/3.);
 float shelf=max(.25,dist*(.087+.09*bed.b)+depth*.108+worldPos.y*.47+4.*(large.b-.5));
 vec3 transmit=exp(-shelf*vec3(.164,.056,.039));
 vec3 deep=vec3(.015,.162,.296)+vec3(.01,.135,.153)*bed.b;
 vec3 water=mix(deep,vec3(.39,.94,.84),transmit);
 water+=vec3(.0,.12,.10)*transmit.g*(bed.a+mid.b-1.);
 water+=vec3(.01,.22,.18)*(compression+.6*large.b-.25)+vec3(.02,.145,.14)*dot(N.xz,S.xz);
 vec3 refl=reflect(-E,N);
 float facing=clamp(dot(N,E),0.,1.);
 float fresnel=.045+.84*pow(1.-facing,4.);
 float sun=max(0.,dot(refl,S));
 vec3 gold=vec3(1.,.714,.39);
 vec3 sky=mix(vec3(.67,.79,.93),vec3(.1,.43,.79),smoothstep(.0,.68,abs(refl.y)))+gold*.43*pow(sun,9.);
 float shadow=(1.-smoothstep(15.,31.,abs(p.y-1795.)))*(1.-smoothstep(740.,800.,abs(p.x+54.)));
 vec2 base=vec2(abs(p.x)-404.,p.y-1650.);
 shadow=max(shadow,(1.-smoothstep(15.,32.,abs(abs(p.x+.35*clamp(base.y,0.,340.))-404.)))*(1.-smoothstep(0.,340.,abs(base.y))));
 // Intersect reflected rays with the principal silhouettes instead of rendering a second scene.
 float rz=(1650.-p.y)/(abs(refl.z)<.001?.001:refl.z);
 float bridgeX=abs(p.x+rz*refl.x),bridgeY=rz*refl.y;
 float tower=1.-smoothstep(17.,28.,abs(bridgeX-404.));
 float deck=(1.-smoothstep(12.,25.,abs(bridgeY-148.)))*(1.-smoothstep(760.,800.,bridgeX));
 float iron=max(tower*(1.-smoothstep(310.,340.,bridgeY)),deck)*step(0.,rz)*step(0.,bridgeY);
 float contact=0.;
 float wall=min(length(base*vec2(1.33,1.))-42.,length(p-vec2(895.,2214.))-32.);
 float propWash=0.;
 if(arena<.5&&p.y>520.&&p.y<3200.&&abs(p.x)<2200.){
 for(int i=0;i<6;i++){
 vec4 ship=vessels[i];
 vec2 q=p-ship.xy;
 if(max(abs(q.x),abs(q.y))>194.)continue;
 vec2 local=vec2(dot(q,vec2(ship.w,-ship.z)),dot(q,ship.zw));
 vec2 edge=vec2(abs(local.x)-6.+.43*max(0.,-local.y-11.),abs(local.y)-25.);
 float hull=length(max(edge,0.))+min(0.,max(edge.x,edge.y))-2.;
 // Expanding bow wave and curved propeller tracks, broken up by the sea texture.
 vec2 washInfo=washData[i];
 if(washInfo.x>0. && local.y > -30.){
   float aft=max(0.,local.y-28.);
   float x=abs(local.x-washInfo.y*aft*aft+(mid.b-.5)*(1.+.04*aft));
   float spread=1.+.027*aft;
   float arm=abs(x-(5.+(local.y+25.)*.205));
   float bow=(1.-smoothstep(.3,3.3*spread,arm))*smoothstep(-30.,-12.,local.y);
   float screws=(1.-smoothstep(1.,5.5*spread,abs(x-3.2-.034*aft)))*smoothstep(23.,32.,local.y);
   float fan=(1.-smoothstep(5.,10.+.19*aft,x))*smoothstep(28.,40.,local.y);
   float fade=1.-smoothstep(10.,washInfo.x*9.5,aft);
   propWash=max(propWash,fade*(.76*bow+.84*screws+.32*fan));
 }
 contact=max(contact,1.-smoothstep(.0,5.5,hull));
 hull=hull*2.2+6.*mid.b;
 wall=min(wall,hull);
 shadow=max(shadow,1.-smoothstep(1.,13.,hull));
 }}
 if(arena>.5){
   wall=5000.;iron=0.;shadow=0.;
   if(arena>1.5){
     water=water*vec3(.69,.32,.45)+vec3(.09,.018,.026);
     sky=mix(vec3(.91,.39,.27),vec3(.122,.088,.244),smoothstep(0.,.73,abs(refl.y)));
     gold=vec3(1.,.43,.13);
   }else{
     water=water*vec3(.56,.83,.96);
     sky=mix(vec3(.53,.83,.95),vec3(.028,.155,.34),smoothstep(0.,.68,abs(refl.y)));
     gold=vec3(.93,.89,.82);
   }
 }
 sky=mix(sky,vec3(.39,.133,.09),iron*.85);
 float shore=min(nearShore,wall);
 float wash=shore+3.*(large.b-.5)+worldPos.y*1.25;
 float swash=1.-smoothstep(2.,10.,wash+sin(1.26*time+large.b*6.)*2.5);
 swash+=.48*(1.-smoothstep(.0,3.8,abs(wash-14.+3.*sin(time*.84+mid.b*4.))));
 float crest=smoothstep(.285,.485,compression+.18*(mid.b-.5)+grain*.49);
 float froth=max(crest,swash);
 float lace=texture2D(detail,p/13.-.023*time).a;
 float foam=clamp(.16*froth+smoothstep(.26,.84,froth+grain*1.92+(lace-.5)*.66)*.79,0.,1.)*(1.-contact*.84);
 foam=max(foam,min(.96,propWash*(.53+lace*.67+grain*1.8)));
 water+=vec3(.03,.25,.23)*propWash;
 vec3 color=mix(water,sky,fresnel);
 color+=(1.-iron*.89)*gold*(.24*pow(sun,24.)+.53*pow(sun,168.)+2.3*pow(sun,1080.));
 color=mix(color,vec3(.82,.975,1.)+grain*.18,foam);
 color=mix(color,vec3(.015,.066,.107),contact*.8);
 color*=1.-shadow*.41;
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(mix(color,arena>1.5?vec3(.84,.49,.38):arena>.5?vec3(.53,.76,.87):vec3(.65,.72,.82),smoothstep(530.,4680.,d)),1.)));
}`;function t_(n){let e=new en(2,2,192,192),t=e.attributes.position;function i(l){return l*242+l**7*1190+l**21*8500}for(let l=0;l<t.count;l++)t.setXY(l,i(t.getX(l)),i(t.getY(l)));let r=[Jy(xn,un,sr)],s={arena:{value:0},time:{value:0},centre:{value:new Le},coast:{value:r[0]},detail:{value:mE()},washData:{value:wi.map(()=>new Le)},vessels:{value:wi.map(([l,c,h])=>new vt(l,c,Math.sin(h),Math.cos(h)))}},a=new st(e,new Xt({uniforms:s,vertexShader:Qy,fragmentShader:gE,side:Rt}));a.frustumCulled=!1,n.add(a);let o=jy(n,s,Qy);return(l,c,h,u,f=Er(l),d=l,g=0)=>{s.arena.value=g,s.coast.value=r[g]??=Jy(Lc(g),301,24),u!==void 0&&o(u,l,Sh),s.time.value=l,s.centre.value.set(c.x,c.z),!g&&h.forEach((v,m)=>{let[p,b,x,y=0]=f[m],S=Math.sin(x),w=Math.cos(x);s.vessels.value[m].set(p,b,S,w);let A=s.washData.value[m];if(y){let[z,D,N]=Nm(m,d-6),G=(z+28*Math.sin(N)-p)*w-(D+28*Math.cos(N)-b)*S;A.set(y,we(G/(6*y)**2,-.005,.005))}else A.set(0,0);let C=Sh(p-23*S,b-23*w,l),_=Sh(p+23*S,b+23*w,l),M=Sh(p-8*w,b+8*S,l),R=Sh(p+8*w,b-8*S,l);v.position.set(p,(C+_+M+R)*.25,b),v.rotation.set(Math.atan((C-_)/46),x,Math.atan((R-M)/16),"YXZ")})}}var Di=Uint8Array,bl=Uint16Array,vE=Int32Array,n_=new Di([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i_=new Di([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xE=new Di([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),r_=function(n,e){for(var t=new bl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new vE(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},s_=r_(n_,2),a_=s_.b,yE=s_.r;a_[28]=258,yE[258]=28;var o_=r_(i_,0),_E=o_.b,uP=o_.r,Tg=new bl(32768);for(Ut=0;Ut<32768;++Ut)Ms=(Ut&43690)>>1|(Ut&21845)<<1,Ms=(Ms&52428)>>2|(Ms&13107)<<2,Ms=(Ms&61680)>>4|(Ms&3855)<<4,Tg[Ut]=((Ms&65280)>>8|(Ms&255)<<8)>>1;var Ms,Ut,Th=(function(n,e,t){for(var i=n.length,r=0,s=new bl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new bl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new bl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Tg[u]>>l]=c}else for(o=new bl(i),r=0;r<i;++r)n[r]&&(o[r]=Tg[a[n[r]-1]++]>>15-n[r]);return o}),Ah=new Di(288);for(Ut=0;Ut<144;++Ut)Ah[Ut]=8;var Ut;for(Ut=144;Ut<256;++Ut)Ah[Ut]=9;var Ut;for(Ut=256;Ut<280;++Ut)Ah[Ut]=7;var Ut;for(Ut=280;Ut<288;++Ut)Ah[Ut]=8;var Ut,l_=new Di(32);for(Ut=0;Ut<32;++Ut)l_[Ut]=5;var Ut;var ME=Th(Ah,9,1);var bE=Th(l_,5,1),wg=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},lr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Sg=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},wE=function(n){return(n+7)/8|0},SE=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Di(n.subarray(e,t))};var TE=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cr=function(n,e,t){var i=new Error(e||TE[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,cr),!t)throw i;return i},AE=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Di(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Di(r*3));var c=function(qt){var Ot=t.length;if(qt>Ot){var nt=new Di(Math.max(Ot*2,qt));nt.set(t),t=nt}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=r*8;do{if(!d){h=lr(n,u,1);var b=lr(n,u+1,3);if(u+=3,b)if(b==1)d=ME,g=bE,v=9,m=5;else if(b==2){var w=lr(n,u,31)+257,A=lr(n,u+10,15)+4,C=w+lr(n,u+5,31)+1;u+=14;for(var _=new Di(C),M=new Di(19),R=0;R<A;++R)M[xE[R]]=lr(n,u+R*3,7);u+=A*3;for(var z=wg(M),D=(1<<z)-1,N=Th(M,z,1),R=0;R<C;){var G=N[lr(n,u,D)];u+=G&15;var x=G>>4;if(x<16)_[R++]=x;else{var V=0,H=0;for(x==16?(H=3+lr(n,u,3),u+=2,V=_[R-1]):x==17?(H=3+lr(n,u,7),u+=3):x==18&&(H=11+lr(n,u,127),u+=7);H--;)_[R++]=V}}var W=_.subarray(0,w),Z=_.subarray(w);v=wg(W),m=wg(Z),d=Th(W,v,1),g=Th(Z,m,1)}else cr(1);else{var x=wE(u)+4,y=n[x-4]|n[x-3]<<8,S=x+y;if(S>r){l&&cr(0);break}o&&c(f+y),t.set(n.subarray(x,S),f),e.b=f+=y,e.p=u=S*8,e.f=h;continue}if(u>p){l&&cr(0);break}}o&&c(f+131072);for(var ne=(1<<v)-1,$=(1<<m)-1,ce=u;;ce=u){var V=d[Sg(n,u)&ne],ue=V>>4;if(u+=V&15,u>p){l&&cr(0);break}if(V||cr(2),ue<256)t[f++]=ue;else if(ue==256){ce=u,d=null;break}else{var X=ue-254;if(ue>264){var R=ue-257,te=n_[R];X=lr(n,u,(1<<te)-1)+a_[R],u+=te}var se=g[Sg(n,u)&$],Q=se>>4;se||cr(3),u+=se&15;var Z=_E[Q];if(Q>3){var te=i_[Q];Z+=Sg(n,u)&(1<<te)-1,u+=te}if(u>p){l&&cr(0);break}o&&c(f+131072);var me=f+X;if(f<Z){var Ke=s-Z,Pe=Math.min(Z,me);for(Ke+f<0&&cr(3);f<Pe;++f)t[f]=i[Ke+f]}for(;f<me;++f)t[f]=t[f-Z]}}e.l=d,e.p=ce,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return f!=t.length&&a?SE(t,0,f):t.subarray(0,f)};var EE=new Di(0);var CE=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&cr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},RE=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function c_(n,e){var t=CE(n);return t+8>n.length&&cr(6,"invalid gzip data"),AE(n.subarray(t,-8),{i:2},e&&e.out||new Di(RE(n)),e&&e.dictionary)}var IE=typeof TextDecoder<"u"&&new TextDecoder,PE=0;try{IE.decode(EE,{stream:!0}),PE=1}catch{}async function h_(n){let e={},t=new Ta().loadAsync("assets/bay/Cumulus.webp?v=060");return await Promise.all(["Baia","Ponte","Mata","Base","Workshop","Cidade","Relevo"].map(async i=>{let r=await fetch("assets/bay/"+i+".bin?v=060");if(!r.ok)throw Error("Ba\xEDa / "+i+" "+r.status);let s=new Uint8Array(await r.arrayBuffer()),a=s[0]===31?c_(s):s,o=a.buffer.slice(a.byteOffset,a.byteOffset+a.length);if(i==="Relevo"){e.relief=o;return}let{scene:l}=await n.parseAsync(o,"");l.traverse(c=>{c.isMesh&&(e[c.name]=c,["BridgeLights","Lamp","Taxi"].includes(c.name)&&(c.material=new Mt({vertexColors:!0})))})})),e.clouds=await t,e}function LE(n,e,t){let i=["Palm","Fir","Canopy","Grove","Distant0","Distant1"],r=Gf.map(([l,c,h,u,f],d)=>{let g=c-u*.44<50?0:c-u*.44>220?1:d%7===0?3:2,v=new Be().makeRotationY(d*2.39996).scale(new En(u,u,u)).setPosition(l,c,h),m=new Ae().setScalar((t[f]||1)*(.78+.42*(d*37%71)/71));return{x:l,y:c,z:h,m:v,tint:m,species:g}}),s=new Map;function a(l,c){let h=l<4?"near":Math.floor(c.x/1200)+","+Math.floor(c.z/1200),u=l+"/"+h,f=s.get(u);return f||(f={i:l,limit:0,bounds:new fi},s.set(u,f)),f.limit++,f.bounds.expandByPoint(new En(c.x,c.y,c.z)),f}for(let l of r)l.near=a(l.species,l),l.far=a(l.species===1?5:4,l);for(let l of s.values()){let c=e[i[l.i]];l.mesh=new kn(c.geometry,c.material,l.limit),l.mesh.boundingSphere=l.bounds.expandByScalar(40).getBoundingSphere(new ri),l.mesh.instanceMatrix.setUsage(mi),n.add(l.mesh)}let o=new En(1e6,0,0);return l=>{if(!(l.distanceToSquared(o)<42**2)){o.copy(l);for(let c of s.values())c.mesh.count=0;for(let c of r){let h=(l.x-c.x)**2+(l.z-c.z)**2+(l.y-c.y)**2;if(h>4750**2)continue;let u=(h<550**2?c.near:c.far).mesh;u.setMatrixAt(u.count,c.m),u.setColorAt(u.count++,c.tint)}for(let{mesh:c}of s.values())c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0)}}}var En=L,no=new yr,wl=new rs(1,16,10),DE=n=>new _i({color:n,roughness:.68}),zr=n=>new Mt({color:n}),fn=(n,e=0,t=0,i=0)=>{let r=new hn;return n.add(r),r.position.set(e,t,i),r};function nn(n,e,t,i=0,r=0,s=0,a=1,o=a,l=a){let c=new st(e,typeof t=="number"?DE(t):t);return n.add(c),c.position.set(i,r,s),c.scale.set(a,o,l),c}function u_(n,e){let t=new Ca(16767134,3.2);t.name="Sun",t.position.set(320,230,-890).multiplyScalar(5),Object.assign(t.shadow.camera,{left:-3220,right:3220,bottom:-2350,top:2350,near:40,far:10100}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(3072,3072),t.shadow.bias=-11e-5,t.shadow.normalBias=1.45;for(let[$,ce,ue]of[["Suspenders",.34,.53],["Road",.68,.22],["Pylons",.45,.42],["GlassCity",.22,.39],["Skyline",.58,.14],["Beacon",.49,.18],["Hangar",.51,.26],["Ship",.37,.31],["Taxi",.89,.02]]){let X=e[$];X.material=X.material.clone(),Object.assign(X.material,{roughness:ce,metalness:ue}),X.castShadow=$!=="Ship",X.receiveShadow=!0}let i=new xc(11063039,7891321,1.27),r=fn(n);n.add(t,i),n.background=new Ae(11193590),n.fog=new sc(12240097,31e-5);let s=[];function a($){let[ce,ue,X,te,se,Q]=[[16770756,4481909,4361702,599878,.72,.34],[15334143,9614793,3305129,4221058,.94,1.08],[16756343,9982016,5388136,2957365,.39,.13]][$],me=new Uint16Array(256*128*4);for(let Pe=0;Pe<me.length/4;Pe++){let qt=(Pe%256/256-.5)*yn,Ot=(Math.floor(Pe/256)/128-.5)*Math.PI,nt=Math.sin(Ot),U=Math.max(0,(Math.cos(Ot)*(Math.cos(qt)*.32-Math.sin(qt)*.89)+.23*nt)/.974),ei=new Ae(nt>0?ce:ue).lerp(new Ae(nt>0?X:te),Math.sqrt(Math.abs(nt))),ut=32*U**540+1.6*U**18;[ei.r+ut,ei.g+se*ut,ei.b+Q*ut,1].forEach((mt,Ne)=>me[Pe*4+Ne]=ec.toHalfFloat(mt))}let Ke=new xi(me,256,128,pi,Tr);return Ke.mapping=ko,Ke.needsUpdate=!0,Ke}n.environmentIntensity=.72;let o=ds(725),l=nn(n,new rs(11e3,48,32),new Xt({side:Sn,depthWrite:!1,uniforms:{arena:{value:0},time:{value:0}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float arena,time;
 float hash(vec2 p){return fract(sin(dot(p,vec2(37.13,85.21)))*2345.12);}
 float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 void main(){
 vec3 d=normalize(v),sun=normalize(vec3(.32,.23,-.89));float h=max(d.y,0.),l=max(dot(d,sun),0.);
 vec3 gold=vec3(1.,.66,.29);
 vec3 horizon=mix(vec3(.85,.83,.91),vec3(1.,.75,.51),pow(l,5.));
 vec3 c=mix(horizon,vec3(.075,.39,.77),1.-exp(-3.7*h));
 if(arena>1.5){
   horizon=mix(vec3(.91,.39,.27),vec3(1.,.81,.42),pow(l,6.));
   c=mix(horizon,vec3(.122,.088,.244),1.-exp(-4.4*h));
   gold=vec3(1.,.49,.16);
 }else if(arena>.5){
   horizon=mix(vec3(.35,.71,.86),vec3(1.,.81,.77),pow(l,8.));
   c=mix(horizon,vec3(.018,.045,.17),1.-exp(-4.8*h));
   float ribbon=d.z+.19*sin(5.*d.x+.09*time)+.065*sin(d.x*14.+.18*time);
   float aurora=exp(-6.*abs(ribbon+.34))*(.35+.65*n(vec2(d.x*75.,time*.075)));
   c+=vec3(.04,.83,.54)*aurora*smoothstep(.08,.56,h);
 }
 // Offset and rotate successive octaves so there is no common lattice corner overhead.
 vec2 p=d.xz/(h+.18)*3.7+vec2(27.61,9.72);
 mat2 turn=mat2(.8,.6,-.6,.8);
 p+=.39*vec2(n(p+1.7),n(p+7.5));
 float f=.5*n(p);p=turn*p*2.17+3.3;
 f+=.26*n(p);p=turn*p*2.21+7.4;
 f+=.15*n(p)+.09*n(turn*p*2.34);
 float cloud=smoothstep(.50,.79,f)*smoothstep(.025,.34,h)*.36;
 c=mix(c,mix(horizon,vec3(1.,.98,.9),smoothstep(.56,.74,f)),cloud);
 if(h<.16){
 for(int i=0;i<3;i++){
 float t=float(i);
 vec2 a=d.xz*4.+t*94.;
 float ridge=.035-t*.024+.054*n(a+2.)+.029*n(a*3.+1.)+.019*n(a*8.+1.)+.005*n(a*24.+1.);
 vec3 rock=mix(vec3(.29,.43,.63),horizon,clamp(.66-.15*t+(.085-h)*3.,.05,.92));
 c=mix(c,rock,1.-smoothstep(ridge-.003,ridge,d.y));
 }
 }
 vec3 off=d-sun;
 float ray=n(off.xy*16./max(.001,length(off.xy)));
 c+=gold*((.29+.1*ray)*pow(l,9.)+.38*pow(l,110.)+.9*pow(l,1800.))+smoothstep(.99955,.99972,l);
 vec3 haze=arena>1.5?vec3(.84,.49,.38):arena>.5?vec3(.53,.76,.87):vec3(.65,.72,.82);
 c=mix(haze,c,smoothstep(-.063,.017,d.y));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c,1.)));}`}));l.renderOrder=2;let c=t_(n),h=$y(n,e.clouds),u=new Lt,f=e.relief,d=new Uint32Array(f,0,2),g=new DataView(f),v=new Float32Array(d[0]*3),m=[],p=new Float32Array(xn.length);for(let $=0;$<d[0];$++){let ce=g.getUint16(8+$*8,!0),ue=g.getUint16(10+$*8,!0),X=ce*sr-3600,te=ue*sr-3600,se=g.getFloat32(12+$*8,!0);v.set([X,se,te],3*$);let Q=1;if(se>0)for(let me=16;me<1200;me*=1.19){let Ke=Tn(X+me*.32,te-me*.89)-se-.23*me;Q=Math.min(Q,1-.57*we(Ke/(15+me*.032),0,1))}p[ue*un+ce]=Q,m.push(Q,Q*.89+.11,Q*.68+.32)}let b=LE(r,e,p);u.setAttribute("position",new xt(v,3)),u.setIndex(new xt(new Uint16Array(f,8+8*d[0],3*d[1]),1)),u.computeVertexNormals(),u.setAttribute("color",new At(m,3));let x=new _i({vertexColors:!0,roughness:.92,metalness:0}),y=new xi(Uint8Array.from({length:256*256*4},()=>o()*255),256,256);y.wrapS=y.wrapT=ui,y.magFilter=Zt,y.minFilter=ai,y.generateMipmaps=!0,y.needsUpdate=!0;let S=document.createElement("canvas");S.width=S.height=1536;let w=S.getContext("2d");w.fillStyle="white",w.fillRect(0,0,1536,1536),w.scale(1536/7200,1536/7200),w.translate(3600,3600),w.fillStyle="rgba(12,21,49,.36)";for(let[$,ce,ue,X]of Gf)w.beginPath(),w.ellipse($-X*.21,ue+X*.56,X*.91,X*1.44,.35,0,yn),w.fill();w.fillStyle="rgba(22,32,65,.49)";for(let[$,ce,ue,X]of Nc){let te=Math.max(8,X-Tn($,ce))*.73;w.beginPath(),w.moveTo($-ue,ce-ue),w.lineTo($+ue,ce+ue),w.lineTo($+ue-.34*te,ce+ue+te),w.lineTo($-ue-.34*te,ce+ue+te),w.lineTo($-ue-.34*te,ce-ue+te),w.fill()}let A=new Ei(S);A.flipY=!1;let C=new Uint8Array(256*256*4),_=($,ce)=>y.image.data[4*(($&255)+256*(ce&255))]/255;for(let $=0;$<65536;$++){let ce=$%256,ue=$>>8,X=new En(_(ce-1,ue)-_(ce+1,ue),_(ce,ue-1)-_(ce,ue+1),1.1).normalize();C.set([127.5*(1+X.x),127.5*(1+X.y),127.5*(1+X.z),255],4*$)}let M=new xi(C,256,256);M.wrapS=M.wrapT=ui,M.generateMipmaps=!0,M.minFilter=ai,M.magFilter=Zt,M.needsUpdate=!0,x.onBeforeCompile=$=>{$.uniforms.stoneNormals={value:M},$.uniforms.bayShade={value:A},$.uniforms.grain={value:y},$.vertexShader=`varying vec3 loc;varying float slopeY;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 loc=position;slopeY=normal.y;`),$.fragmentShader=`varying vec3 loc;varying float slopeY;uniform sampler2D grain;uniform sampler2D bayShade;uniform sampler2D stoneNormals;
`+$.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 // Oblique strata and cross-cutting gullies. No single projection parallel to a cliff.
 vec2 uv=mat2(.83,.56,-.56,.83)*loc.xz+loc.y*vec2(.079,.105);
 vec3 macro=texture2D(grain,uv/52900.).rgb;
 vec2 q=uv+(macro.gb-.5)*62.;
 vec3 hills=texture2D(grain,q/13900.).rgb;
 vec3 pebble=texture2D(grain,q/971.).rgb;
 vec3 moss=texture2D(grain,q/3960.).rgb*.48+macro*.22+hills*.3;
 vec2 face=vec2(loc.x+loc.z*.72,loc.z-loc.x*.65)+35.*macro.gb+.038*loc.y;
 float seam=texture2D(grain,face/7240.).g*.54+texture2D(grain,face/2510.).r*.29+texture2D(grain,face/830.).b*.17;
 float band=texture2D(grain,vec2((face.x-face.y)/18500.,(loc.y+14.*hills.x+loc.z*.075)/3120.)).r;
 float grit=pebble.r*.11+texture2D(grain,q/323.).r*.08-.095;
 float tint=smoothstep(.18,.88,seam*.63+band*.22+macro.r*.15+grit);
 vec3 stone=mix(vec3(.062,.079,.118),vec3(.53,.45,.35),tint);
 stone*=.66+.48*smoothstep(.25,.52,seam)+.16*band;
 float green=smoothstep(.34,.81,slopeY+(moss.r-.5)*.89+grit*.89);
 green=max(green,smoothstep(.60,.79,moss.g+grit)*.82);
 vec3 grass=mix(vec3(.012,.061,.045),vec3(.31,.47,.07),smoothstep(.21,.82,moss.b+grit));
 vec3 rock=mix(stone,grass,green);
 diffuseColor.rgb*=mix(vec3(.89,.63,.35),rock,smoothstep(1.,16.,loc.y+moss.g*9.))*(.82+pebble.b*.36);
 diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;
 `),$.fragmentShader=$.fragmentShader.replace("#include <normal_fragment_maps>",`
      vec3 texN=texture2D(stoneNormals,face/1240.).rgb*2.-1.;
      vec3 detail=mat3(viewMatrix)*vec3(texN.x,texN.y,texN.x*.63-texN.y*.47);
      normal=normalize(normal+(detail-dot(detail,normal)*normal)*mix(.38,.14,green));
      roughnessFactor=mix(.69+.21*tint,.94,green);
    `)};let R=nn(r,u,x);R.castShadow=R.receiveShadow=!0,e.Arch.castShadow=e.Arch.receiveShadow=!0;let z=e.GlassCity.material.clone();z.onBeforeCompile=$=>{$.vertexShader=`varying vec3 wp; varying vec3 norm;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wp=position;norm=normal;`),$.fragmentShader=`varying vec3 wp;varying vec3 norm;
`+$.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 eye=normalize(cameraPosition-wp);
 vec2 uv=vec2(dot(wp.xz,norm.zx),wp.y)/vec2(6.,8.);
 vec2 tile=fract(uv);
 float room=fract(sin(dot(floor(uv),vec2(64.7,16.52)))*5683.25);
 float edge=max(abs(tile.x-.5),abs(tile.y-.5));
 float glass=(1.-smoothstep(.32,.41,edge))*clamp(1.-length(fwidth(uv))*.32,0.,1.);
 vec2 wall=tile-vec2(dot(eye.xz,norm.zx),eye.y)*.38;
 float light=step(.62,room)*(.25+.75*step(max(abs(wall.x-.5),abs(wall.y-.5)),.4));
 diffuseColor.rgb=mix(diffuseColor.rgb,(vec3(.07,.18,.29)+vec3(1.9,1.,.27)*light)*(.6+room),glass);
 `)},e.GlassCity.material=z;let D=e.Arch.geometry,N=D.getAttribute("color");for(let $=0;$<N.count;$++){let ce=.72+N.getX($)*.55;N.setXYZ($,ce,ce,ce)}e.Arch.material=x.clone(),e.Arch.material.side=Rt,e.Arch.material.onBeforeCompile=x.onBeforeCompile,r.add(e.Skyline,e.GlassCity,e.Arch),fn(r,0,0,1650).add(e.Pylons,e.Road,e.Suspenders,e.BridgeLights),fn(r,895,0,2214).add(e.Beacon,e.Lamp);let H=wi.map(([$,ce,ue])=>{let X=e.Ship.clone();return r.add(X),X.position.set($,0,ce),X.rotation.y=ue,X});for(let $=0;$<8;$++){let ce=Ir($),ue=fn(n,ce.x,ce.y,ce.z);ue.rotation.y=ce.yaw,ue.add(e.Hangar.clone(),e.Taxi.clone())}let W=nn(n,new rs(4e3,128,64,0,yn,0,Math.PI/2),new Xt({transparent:!0,depthWrite:!1,side:Sn,uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;uniform float time;
 void main(){vec3 dir=normalize(p);vec2 uv=48.*dir.xz/(1.+dir.y);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(.19,.91,1.,(.044+.68*k)*edge+.009+k*(.1+.07*sin(time*5.-uv.y*2.)))));}`})),Z=-1,ne=[];return($,ce,ue,X,te,se=0)=>{Z!==se&&(Z=se,se&&!ne[se]&&(ne[se]=Ky(se,x),n.add(ne[se])),r.visible=!se,ne.forEach((Q,me)=>Q.visible=se===me),t.userData.arena=se,n.environment=s[se]??=a(se),i.groundColor.setHex([7891321,8891837,11556660][se]),t.color.setHex([16767134,14479359,16750676][se]),i.color.setHex([11063039,10213631,14856943][se]),n.fog.color.setHex([12240097,10144224,13208185][se]),n.fog.density=[31e-5,27e-5,33e-5][se],l.material.uniforms.arena.value=se),l.material.uniforms.time.value=$,c($,ce,H,ue,X,te,se),h($,ce,se),W.material.uniforms.time.value=$,se||b(ce),l.position.copy(ce)}}function f_(n){let e=fn(n),t=zr(16762149);nn(e,new Ci(15,12,9,20,1,!0),t);for(let i=0;i<8;i++){let r=i*yn/8;nn(e,new ba(7,14,4),t,14*Math.sin(r),9,14*Math.cos(r)).rotation.y=r,nn(e,wl,zr(16775853),14*Math.sin(r),15,14*Math.cos(r),1.8)}return nn(e,new Sa(13,1.8,6,28),zr(16774559),0,-4,0).rotation.x=1.57,e}var El=Oy(),Ig=0,ea=!1,Ch=!1,Ld=!1,Pg=!1,Eh=!1,Fl=n=>document.getElementById(n),Bn=Fl("hud"),x_=Bn.getContext("2d"),Gt=new Nf({canvas:Fl("view"),antialias:!0,alpha:!1}),On=new ts,Ht=new vn(72,1,.046,15500),dn=fn(On),pr=fn(dn),Cl=fn(pr),UE=new bc;Cl.add(Ht);Gt.xr.enabled=!0;Gt.xr.setReferenceSpaceType("local");var NE=new URLSearchParams(location.search),Rs=matchMedia("(pointer:coarse)").matches,y_="coroa-1",oe={j:0,volume:.6,engines:.3,ghost:!0,ultra:!1,cinema:!Rs&&!/OculusBrowser|Quest|Android/i.test(navigator.userAgent),effects:.8,soft:!0,free:!0,motion:!0,left:!1,sens:1,inv:!1,third:!1,tap:!1,gasAuto:!0,scale:1,seat:[{},{},{},{}],...JSON.parse(localStorage.getItem(y_)||"{}")};oe.directFlight||(oe.directFlight=!0,oe.free=!0,Yi());oe.arena=za(oe.arena);var ao="home",js=0;function Ed(){ao=Ol,js=oe.arena,Vt("arenas")}function FE(n,e){le("COROA DO C\xC9U    /    SELE\xC7\xC3O DE ARENA",n,55,17,tt),le("Arenas",n,122,62,Ye,"left","italic 900");let t=[["Ponte, cidade e ilhas tropicais","Passe sob a ponte e siga a frota."],["Montanhas de gelo e canais estreitos","Use os vales para despistar rivais."],["Ilhas vulc\xE2nicas ao p\xF4r do sol","Contorne as crateras e corte pela costa."]];rr.forEach((i,r)=>_t("0"+(r+1)+"    "+i,n,204+r*78,385,65,()=>{js=r,jn=3},r===js)),_t(ao==="training"?"Decolar":"Confirmar arena",n,480,385,60,()=>{oe.arena=js,Yi(),ao==="training"?Dh(!1,!0):Vt(ao)},!0),_t("Voltar",n,610,240,57,na),Ze(e-530,516,530,151,"#061a2bee"),Ze(e-530,516,5,151,at),le(rr[js].toUpperCase(),e-506,551,26,at,"left","italic 900"),le(t[js][0],e-506,597,22,Ye),le(t[js][1],e-506,632,20,tt)}var OE=Hy(Gt),Cd=0;function Yi(){localStorage.setItem(y_,JSON.stringify(oe))}var ws=null,co,Rd,Oh=()=>{Gt.xr.isPresenting||ws||(Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),Gt.setPixelRatio(Math.min(devicePixelRatio,Rs?1.28:1.65)*oe.scale),Gt.setSize(innerWidth,innerHeight,!1),Bn.width=Math.round(720*Ht.aspect),Bn.height=720)};Oh();addEventListener("resize",Oh);var Dd,__,BP=fn(On),Ui=fn(On),Zi=fn(dn),M_=fn(Zi),hr=fn(M_),Dl=fn(M_),b_,q,mn=0,Ol="home",jn=-1,li=[],w_="",Lg=0,dt=0,BE=!1,ze=!1,Kd=!1,As,Un,Kn,ur=NE.get("sala")||"",bs=localStorage.piloto||"",Js=!1,Ud=!0,Rl="home",Ih=0,S_=!1,zE=0,oo=[],pt,zd={},gn=.85,Zn={},Es={},Vr={x:0,y:0},Bh=!1,Nd=0,Dg=-1,Fd=0,Ug=0,$d=!1,Jn=0,Qn=0,ta=!1,Il=[],kd=[],T_=[],jd=[],A_=[],kg,Cs=[],Vg=[],Pl=Fy(),kE=0,et=n=>n===Ol,fr=()=>q?.planes[mn],$n=()=>et("fly")&&!!q,Fn=n=>{w_=n,Lg=dt+3.2};function Gg(n,e,t,i,r,s){let a=document.createElement("canvas");a.width=n,a.height=e;let o=new Ei(a);return o.colorSpace=an,o.minFilter=Zt,o.generateMipmaps=!1,{m:nn(i,new en(t,t*e/n),new Mt({map:o,transparent:!0,depthWrite:!1}),0,s,r),c:a,x:a.getContext("2d"),tex:o}}var d_=Gg(960,248,.866,Zi,-.635,-.36),p_=Gg(960,600,1.12,Zi,-1.16,0),qi=Gg(1280,720,2.34,dn,-1.64,0);qi.m.visible=!1;qi.m.material.depthTest=!1;qi.m.renderOrder=50;var Hg=[],Wg=[],Vd=new Ea(16774636,440,32);Vd.position.set(1.2,6,-4);dn.add(Vd);var Sl=f_(On),Ag=nn(On,new Ci(2,12,650,10),new Mt({color:16764985,transparent:!0,opacity:.32,depthWrite:!1}));var VE=[16740675,4976127,16768583,8060818,12289535];for(let n=0;n<16;n++){let e=fn(On),t=VE[n%5];nn(e,no,1254968,0,0,0,19,19,19),e.add(new ya(new fc(new yr(21,21,21)),new ns({color:t})));for(let i=0;i<4;i++){let r=fn(e);r.rotation.y=i*Math.PI/2,nn(r,no,zr(t),0,0,9.7,12,3,1),nn(r,no,zr(t),0,0,9.7,3,12,1)}nn(e,new Sa(27,1.05,5,40),zr(t)).rotation.x=1.57,A_.push(e)}for(let n=0;n<8;n++){let e=fn(On),t=fn(e),i=nn(e,wl,new Mt({color:4841471,transparent:!0,opacity:.23,depthWrite:!1}),0,0,0,9),r=fn(e);jd.push({root:e,hull:t,shield:i,fire:r,j:-1});for(let s=0;s<2;s++){let a=new Lt,o=new Float32Array(90);a.setAttribute("position",new xt(o,3));let l=new is(a,new ns({color:16777215,opacity:.66,transparent:!0}));l.frustumCulled=!1,On.add(l),Vg.push({arr:o,line:l})}}function GE(n,e){let t=jd[n];if(e!==t.j){t.j=e,t.hull.clear(),t.fire.clear(),t.hull.add(Il[e].clone()),t.mist=nn(t.hull,new ba(6,5,32,1,!0),new Mt({map:Ph,transparent:!0,opacity:.32,depthWrite:!1,side:Rt}),0,0,1),t.mist.rotation.x=-Math.PI/2;for(let i of e?[1,-1]:[1]){let[r,s,a]=ar[e].engine;Gy(fn(t.fire,r*i,s,a+.05),Ph,e)}}}var io=new kn(new dc(1),zr(16777215),400),kr=new Pt;io.frustumCulled=!1;On.add(io);var Gd=document.createElement("canvas");Gd.width=Gd.height=128;var Xg=Gd.getContext("2d"),E_=Xg.createRadialGradient(64,64,0,64,64,64);["#ffffffff","#ffffffe0","#ffffff72","#ffffff20","#ffffff00"].forEach((n,e)=>E_.addColorStop(e/4,n));Xg.fillStyle=E_;Xg.fillRect(0,0,128,128);var Ph=new Ei(Gd),C_=Array.from({length:7},()=>{let n=new xa(new zs({map:Ph,transparent:!0,depthWrite:!1,blending:di}));return On.add(n),n.visible=!1,n}),HE=new en(1,1),ro=new kn(HE,new Mt({map:Ph,transparent:!0,depthWrite:!1,opacity:.8,side:Rt}),400);ro.frustumCulled=!1;On.add(ro);var so=nn(On,new wa(.93,1,64),new Mt({color:16764006,transparent:!0,depthWrite:!1,side:Rt,blending:di}));so.visible=!1;var Ni=9;function Hd(n,e=1){e===1&&(Ni=0,so.position.copy(n),C_.forEach((t,i)=>{t.position.copy(n).addScaledVector(new En().randomDirection(),i*1.7),t.material.color.set(i===0?16742688:i%2?16757805:16732176)}));for(let t=0;t<(e===1?92:10);t++)Cs.push({v:new En().randomDirection().multiplyScalar(Math.random()*74*e),p:$e(n),size:e,t:0,life:(.32+Math.random()*1.56)*e,ash:t%4===0})}function WE(n,e){let t=0;so.visible=Ni<.75,so.visible&&(so.lookAt(e),so.scale.setScalar(5+Ni*55),so.material.opacity=.52*Math.max(0,1-Ni/.75)**2),Ni+=n,C_.forEach((r,s)=>{r.visible=Ni<1.85,r.visible&&(r.position.y+=n*s*1.9,r.scale.setScalar((s?27:85)*(1+Ni*.62)),r.material.opacity=Math.max(0,1-Ni/1.85)**1.45*(s?1.6:.9))});let i=0;Cs=Cs.filter(r=>{if(r.t+=n,r.t>r.life||i>=400)return!1;let s=r.t/r.life;return kr.position.copy(r.p).addScaledVector(r.v,r.t*(1-s*.52)),kr.position.y+=r.ash?-16*r.t*r.t:r.t*8,r.ash?(kr.scale.set(.74,.27,2.56).multiplyScalar(r.size*(1-s)),kr.rotation.set(s*8,s*11,s*6),kr.updateMatrix(),io.setMatrixAt(i,kr.matrix),io.setColorAt(i++,new Ae(s<.32?16757806:2240580))):t<400&&(kr.scale.setScalar(r.size*(4+19*Math.sin(s*2.9))*(1-s**3)),kr.lookAt(e),kr.updateMatrix(),ro.setMatrixAt(t,kr.matrix),ro.setColorAt(t++,new Ae(s<.15?16775083:s<.36?16747793:s<.55?16726289:s<.78?6503222:3422275))),!0}),ro.count=t,ro.instanceMatrix.needsUpdate=!0,t&&(ro.instanceColor.needsUpdate=!0),io.count=i,io.instanceMatrix.needsUpdate=!0,i&&(io.instanceColor.needsUpdate=!0)}var Eg=new Td;async function XE(){let[n,e,t]=await Promise.all([h_(Eg),Promise.all(["Jet","Cabin"].flatMap(i=>[0,1,2,3].map(async r=>{let s=i==="Cabin"&&r!==1?"0111":"0110";return(await Eg.loadAsync("assets/"+i+r+".glb?v="+s)).scene}))),Eg.loadAsync("assets/Lanca.glb?v=071")]);kg=zy(On,t.scene,Ph),Dd=u_(On,n),b_=ky(Gt,On,Ht),__=S1(On,n),Il=e.slice(0,4),kd=e.slice(4),e.forEach((i,r)=>b1(i,r>=4));for(let i=0;i<4;i++){for(let[r,s]of[["Grip",Hg],["Power",Wg]]){let a=kd[i].getObjectByName(r);a.userData.mount=a.position.clone(),a.removeFromParent(),a.position.set(0,0,0),s.push(a)}Il[i].traverse(r=>{r.material?.name==="Visor"&&(r.material.envMapIntensity=1.65,r.material.roughness=.115)})}for(let i=0;i<4;i++){let r=Il[i].clone();r.position.set(0,-1.23,[1.52,2.21,1.9,1.62][i]),r.traverse(s=>{if(!s.isMesh)return;let a=s.geometry.clone(),o=a.attributes.position,l=[];for(let c=0;c<a.index.count;c+=3){let h=[0,1,2].map(u=>a.index.getX(c+u));(h.some(u=>Math.abs(o.getX(u))>1.35)||h.every(u=>o.getZ(u)>1.6))&&l.push(...h)}a.setIndex(l),s.geometry=a}),T_.push(r),Zi.add(r)}BE=!0,qg(oe.j),Fl("boot").remove(),ur&&(Ol="online"),Gt.setAnimationLoop(h3),navigator.xr?.isSessionSupported("immersive-vr").then(i=>Kd=i).catch(()=>{})}function qg(n){oe.j=(n+4)%4,Yi(),Ui.clear(),Ui.add(Il[oe.j].clone()),T_.forEach((e,t)=>e.visible=t===oe.j);for(let e of kd)Zi.remove(e);Zi.add(kd[oe.j]),hr.clear(),Dl.clear(),hr.add(Hg[oe.j]),Dl.add(Wg[oe.j]),Ih=0,Lh()}function Lh(){let n=oe.seat[oe.j],e=oe.left?-1:1,t=Hg[oe.j].userData.mount,i=Wg[oe.j].userData.mount;Zi.position.set(-(n.x||0),-(n.y||0),-(n.z||0)),hr.position.set(e*t.x,t.y+(n.h||0),t.z+(n.d||0)),Dl.position.set(e*i.x,i.y+(n.h||0),i.z+(n.d||0))}function Vt(n){Jn=Qn=0,Ol=n,jn=-1,li=[],Zn={},Vr={x:0,y:0},Es={},Gr(),n!=="fly"&&document.exitPointerLock?.()}function Ul(){Pl.reset(),Kn&&(Kn.onclose=null,Kn.close(),Kn=null),Un=null,q=null,mn=0,pt=null,oo=[],Cs=[],Vt("home")}function Dh(n=!1,e=!1,t=null){n||(q=y1(Js,e||t!=null,t==null,t==null?oe.arena:Hr),mn=0,q.planes[0]=Bc(0,oe.j,bs||"Voc\xEA"),t!=null&&(Uy(q,t),Yg=Ry(q.trial.course,oe.j),co=wy(q.trial.course),lo=oe.ghost?yh(q.trial.course):null),e&&(q.planes[0].miss=1,q.planes[0].item=1)),!($n()&&n)&&(Vt("fly"),gn=oe.gasAuto?.84:0,Fd=Nd=0,oo=[],pt=null,Dg=-1,Jn=Qn=0,zE=0,kE=0,Cs=[],Ni=9,sn(),!Rs&&!ze&&!As&&navigator.userActivation.isActive&&Fl("hud").requestPointerLock?.()?.catch(()=>{}))}var Tl=0;function Ng(n,e){e||(Vt("wait"),Tl=0);let t=Kn=new WebSocket(location.hostname==="localhost"||location.hostname==="127.0.0.1"?"ws://"+location.hostname+":8080":"wss://coroa-do-ceu.onrender.com");t.onopen=()=>t.send(JSON.stringify({code:n,session:e,j:oe.j,bots:Ud,shared:Js,arena:oe.arena,name:bs})),t.onclose=()=>{if(t===Kn){if(Un?.live&&q&&q.win<0&&(Tl||(Tl=Date.now()+4800),Date.now()<Tl)){Fn("Reconectando \xE0 sala\u2026"),setTimeout(()=>{t===Kn&&Ng(Un.code,Un.session)},400);return}Ul(),Fn("Conex\xE3o encerrada. Tente novamente.")}},t.onerror=()=>Fn("Servidor indispon\xEDvel"),t.onmessage=i=>{if(t!==Kn)return;let r=JSON.parse(i.data);if(r.error){Ul(),Fn(r.error);return}if(r.code&&(Tl&&(Tl=0,Fn("Conex\xE3o recuperada")),Un=r,mn=r.i,Un.live?et("score")&&Vt("room"):Vt("room")),r.s){let s=q;q=r.s,$n()||Pl.reset(),Pl.receive(q,s,mn,performance.now()/1e3),(!s||et("room"))&&Dh(!0)}}}function Wd(n){Kn?.readyState===1&&Kn.send(JSON.stringify(n))}function Gr(){El.reset(),ea=Ch=Ld=Pg=!1,Ig=0,Eh=!!fr()?.lock,fr()&&(fr().lock=0,fr().target=-1);for(let n of Nl)n.hold=!1,n.trackStart=null,n.armed=!1;Bh=!1,$d=!1,ta=!1,zd={cancel:!0},Wd({c:zd})}function R_(){Vt("fly"),!Rs&&!ze&&!As&&Fl("hud").requestPointerLock?.()?.catch(()=>{})}function na(){$n()?(Vt("pause"),Rl="pause"):et("pause")?R_():et("arenas")?Vt(ao==="training"?"home":ao):et("finish")?Xd(pn):et("home")||(["options","calibrate","controls"].includes(Ol)?Vt(Rl):Ul())}var Ye="#f5f6ed",at="#ffcc48",tt="#68efff",Fg="#071a2a",Ss="#a4c2d2",Ll="#ff7454",Me=x_,Et=1280,dr=720,ke=640,Hn=360;function Ze(n,e,t,i,r){Me.fillStyle=r,Me.fillRect(n,e,t,i)}function le(n,e,t,i=24,r=Ye,s="left",a=750,o="Arial"){Me.fillStyle=r,Me.textAlign=s,Me.textBaseline="middle",Me.font=a+" "+i+"px "+o,Me.fillText(String(n),e,t)}function Nn(n,e,t,i,r,s=2){Me.strokeStyle=r,Me.lineWidth=s,Me.beginPath(),Me.moveTo(n,e),Me.lineTo(t,i),Me.stroke()}function Cn(n,e,t,i,r=2,s=0,a=yn){Me.beginPath(),Me.arc(n,e,t,s,a),Me.lineWidth=r,Me.strokeStyle=i,Me.stroke()}function _t(n,e,t,i,r,s,a=!1,o=!1){let l=li.length,c=jn===l;li.push({x:e,y:t,w:i,h:r,fn:s,label:n}),Ze(e,t,i,r,c?tt:a?at:"#102d41ef"),Ze(e,t,4,r,c?Ye:a?"#fff2a4":"#36728b"),le(n,o?e+i/2:e+21,t+r/2+1,o?19:24,c||a?Fg:Ye,o?"center":"left",800),o||le("\u203A",e+i-24,t+r/2-1,29,c||a?Fg:tt,"center")}function Uh(n){let e=li[n];e&&(wd(),sn(470,810,.095,.11),e.fn())}var qE=Sy(On),YE=Dy(On),Yg,lo,Id,Og=-1,Hr=0,Nh=_h(0);function I_(){return Hr?(oe.extraRuns??={})[Hr]??={}:oe.runs??={}}var Ts=I_();function P_(n){Hr=n,Nh=_h(n),Ts=I_(),pn=Math.min(9,Nh.filter(e=>Ts[e.i]?.stars).length),jn=-1}var Al=n=>String(n+1).padStart(2,"0"),ZE=()=>Nh.reduce((n,e)=>n+(Ts[e.i]?.stars||0),0),pn=0;function Od(n){n>0&&!Ts[n-1]?.stars||(pn=n,Dh(!1,!1,n))}function Xd(n){Ul(),n==null?P_(oe.arena):pn=n,Vt("trials")}var Xi=by(n=>{Rd={s:q,gas:gn},ws=co.player(q,co.splits,lo),ws.third=n,q=ws.state,Vt("clip"),Gt.setPixelRatio(1),Gt.setSize(1280,720,!1),Bn.width=1280,Bn.height=720,Ht.aspect=16/9,Ht.fov=n?72:84,Ht.updateProjectionMatrix(),Cs=[],Ni=9;for(let e of Nl)e.glove.visible=e.arm.visible=e.laser.visible=!1;return ws},()=>{q=Rd.s,gn=Rd.gas,Rd=ws=null,Ht.fov=72,Cs=[],Ni=9,Oh(),Vt("finish")},oe);async function KE(){let n=q.trial;if(ze)try{await Gt.xr.getSession().end()}catch{Fn("Saia do VR para abrir o replay");return}Xi.show(co,n.course.name+"  /  "+or(n.time),"Coroa-do-Ceu-"+(Hr+1)+"-"+Al(pn))}function $E(n){let e=n.course.i,t=Ts[e];n.stars&&(n.fast=!t||n.time<t.time,Ts[e]={time:Math.min(t?.time??1/0,n.time),stars:Math.max(t?.stars||0,n.stars),points:Math.max(t?.points||0,n.points)},Yi(),n.time<(yh(n.course)?.time??1/0)&&(n.saved=Ly(n.course,Yg.finish(n.time)),Og=-1)),sn(n.stars?650:380,n.stars?1400:115,.5,.26),Vt("finish")}function Bd(n,e,t,i){for(let r=0;r<3;r++){Me.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,o=i*(s%2?.48:1);Me.lineTo(n+r*i*2.45+o*Math.cos(a),e+o*Math.sin(a))}Me.closePath(),Me.fillStyle=r<t?at:"#416077",Me.fill()}}function jE(){let n=q?.trial,e=et("finish"),t=Nh[pn],i=Ts[pn],r=56,s=Et-480;if(Og!==t.key&&(Og=t.key,Id=yh(t)),le("CONTRARREL\xD3GIO     /     "+rr[Hr].toUpperCase(),r,51,17,tt),e||_t("Trocar arena   \u2022   "+rr[Hr],s-39,85,463,56,()=>{P_((Hr+1)%3),oe.arena=Hr,Yi()},!1,!0),le(e?n.done:"Circuito de aros",r,110,49,Ye,"left","italic 900"),le(ZE()+" / 30",Et-96,65,28,at,"right"),le("\u2605",Et-69,65,31,at,"center"),e)co?.available&&_t(ze?"Sair do VR e gravar replay":"Gravar replay",s,86,424,55,KE,!1,!0),le(Al(pn)+"    /    "+t.name.toUpperCase(),r,199,23,tt),Bd(r+42,296,n.stars,43),le(or(n.time),r,407,70,Ye,"left","italic 900"),le(n.points+" pts    /    "+n.index+" de "+t.gates.length+" aros",r,482,28,at),le(n.stars?n.fast?"Novo recorde de tempo!":"Percurso completo!":"Recomece no hangar para tentar novamente.",r,544,23,tt),n.stars&&pn<9&&_t("Pr\xF3xima fase",r,610,313,63,()=>Od(pn+1),!0),_t("Tentar de novo",r+(n.stars&&pn<9?326:0),610,311,63,()=>Od(pn),!n.stars||pn===9),_t("Percursos",s,610,424,63,()=>Xd(pn)),pn===9&&n.stars&&le("10 / 10   \u2022   Circuito completo",r+335,296,24,at);else{let u=(s-r-44)/2;Nh.forEach((d,g)=>{let v=r+g%2*(u+12),m=173+Math.floor(g/2)*83,p=g===pn,b=Ts[g],x=!g||Ts[g-1]?.stars,y=x&&jn===li.length;x&&li.push({x:v,y:m,w:u,h:73,label:d.name,fn:()=>{pn=g,jn=f}}),Ze(v,m,u,73,y?"#225770":p?"#20435b":"#0c283bd9"),Ze(v,m,4,73,y?Ye:p?at:x?tt:"#315068"),le(Al(g),v+16,m+25,21,x?at:Ss),le(d.name,v+59,m+25,21,x?Ye:Ss),x?(Bd(v+68,m+51,b?.stars||0,10),le(b?or(b.time):"Sem tempo",v+u-16,m+51,16,tt,"right")):le("Conclua a fase "+Al(g-1),v+59,m+51,16,"#83a1b1")});let f=li.length;_t("Decolar   /   "+Al(pn),s,610,424,63,()=>Od(pn),!0),_t("Voltar",r,610,194,63,Ul),_t(Rr[oe.j]+"   \u2022   Trocar avi\xE3o",r+208,610,322,63,()=>qg(oe.j+1),!1,!0)}Ze(s,173,424,405,"#0b2c43f5"),le(Al(pn)+"   /   "+t.name,s+22,205,24,Ye),le(t.gates.length+" AROS    \u2022    "+(t.length/1e3).toFixed(1).replace(".",",")+" KM",s+22,238,16,tt);let a=s+302,o=332;Cn(a,o,83,"#29526a",2),Nn(a-83,o,a+83,o,"#1a415a"),Nn(a,o-83,a,o+83,"#1a415a");let l=a,c=o+74;for(let u of t.gates){let f=a+u.x*.023,d=o+u.z*.023;Nn(l,c,f,d,tt,2.5),l=f,c=d}Cn(a,o+74,4,at,4),Cn(l,c,4,"#63ffc8",4),t.targets.forEach((u,f)=>{Bd(s+31,286+f*44,3-f,10),le(or(u),s+108,286+f*44,20,Ye)}),le("Recorde   "+(i?or(i.time)+"   /   "+i.points+" pts":"\u2014"),s+22,445,20,at),Nn(s+22,469,s+400,469,"#28536a");let h=n?.saved==="session"?"Salvo s\xF3 nesta sess\xE3o":Id?Rr[Id.j]+"   /   "+or(Id.time):"Conclua para gravar seu primeiro voo";_t("Fantasma   \u2022   "+(oe.ghost?"Ligado":"Desligado"),s+20,480,384,50,()=>{oe.ghost=!oe.ghost,Yi()},oe.ghost,!0),le(h,s+212,554,18,tt,"center"),e||le("100 pts por aro   \u2022   150 pelo centro   \u2022   +10 por segundo restante",r,145,16,Ss)}function L_(n,e){let t=q.trial,i=t.course.gates[t.index];if(!i)return;let r=t.course.targets[2]-q.time,s=t.course.targets.findIndex(g=>g>=q.time-1e-7),a=$e(i).sub(n).applyQuaternion(Jt(n).invert());e||a.applyQuaternion(Cl.quaternion.clone().invert()).sub(Ht.position).applyQuaternion(Ht.quaternion.clone().invert());let o=e?960*1.16/1.12:dr/(2*Math.tan(Ht.fov*Math.PI/360)),l=a.x*o/Math.max(1,-a.z),c=-a.y*o/Math.max(1,-a.z);a.z>=0&&(l=a.x<0?-Et:Et,c=0);let h=Math.max(Math.abs(l)/(ke-80),Math.abs(c)/(Hn-135),1),f=t.index===t.course.gates.length-1?"#67ffc3":at;if(h>1&&(Me.save(),Me.translate(ke+l/h,Hn+c/h),Me.rotate(Math.atan2(c,l)),Me.beginPath(),Me.moveTo(19,0),Me.lineTo(-12,-14),Me.lineTo(-5,0),Me.lineTo(-12,14),Me.closePath(),Me.fillStyle=f,Me.fill(),Me.restore()),Ze(ke-290,20,580,62,"#041928e8"),le("ARO  "+(t.index+1)+" / "+t.course.gates.length,ke-270,40,19,f),le(Math.round(jt(i,n))+" m",ke-270,64,19,Ye),le(or(q.time),ke,50,33,r<10?Ll:Ye,"center"),le(t.points+" PTS",ke+267,40,19,at,"right"),Bd(ke+135,63,3-s,9),le(Yd(t.course.targets[s]??0),ke+267,64,19,tt,"right"),Ze(ke-290,82,580,4,"#316079"),Ze(ke-290,82,580*t.index/t.course.gates.length,4,f),q.time<1&&(le(q.time<0?Math.ceil(-q.time):"V\xC1",ke,Hn-85,57,at,"center"),le(t.course.name.toUpperCase()+"   /   "+Yd(t.course.targets[2])+" PARA CONCLUIR",ke,119,20,Ye,"center")),q.time-t.last<.85&&le(t.bonus===150?"CENTRO   +150":"+100",ke,133,23,tt,"center"),lo&&q.time>=1){let g=t.delta,v=g==null?"FANTASMA   "+or(lo.time):"FANTASMA   "+(g>0?"+":"\u2212")+Math.abs(g).toFixed(2).replace(".",",")+" s";Ze(ke-132,88,264,28,"#021523cc"),le(v,ke,102,17,g>0?at:tt,"center")}let d=e?478:ws?.third??oe.third?dr-52:165;Ze(ke-147,d-17,294,34,"#031727df"),le(Math.round(n.speed*3.6)+" km/h",ke-133,d,17,Ye),le("NITRO",ke-25,d,15,tt),Ze(ke+38,d-3,95,6,"#476375"),Ze(ke+38,d-3,n.nitro*95,6,n.turbo?at:tt),Cn(ke,Hn,4,Ye,2)}function JE(){li=[];let n=Me.createLinearGradient(0,0,Et,0);n.addColorStop(0,"#041425fc"),n.addColorStop(.33,"#062239e6"),n.addColorStop(.74,"#0d2d4612"),n.addColorStop(1,"#0d2d4600"),Ze(0,0,Et,dr,et("home")||et("jets")||et("arenas")?n:ze?"#061828f5":"#061828ef");let e=56,t=Et-56;if(et("arenas"))return FE(e,t);if(et("trials")||et("finish"))return jE();if(et("home")||et("jets")){for(let l=0;l<3;l++)Nn(e+9+l*11,48,e+l*11,63,at,6);le("T W I N   T A I L S",e+48,57,16,Ye),et("home")?(le("COROA",e-4,132,87,Ye,"left","italic 1000"),le("DO C\xC9U",e-4,209,83,at,"left","italic 1000"),le(rr[oe.arena].toUpperCase()+"    /    COMBATE A\xC9REO",e,276,16,tt),[["Jogar",()=>Vt("play")],["Multiplayer",()=>Vt("online")],["Circuito de aros",()=>Xd()],["Aeronaves",()=>Vt("jets")],["Treino livre",()=>{Ed(),ao="training"}],["Op\xE7\xF5es",()=>{Rl="home",Vt("options")}]].forEach(([l,c],h)=>_t(l,e,302+h*55,332,48,c,h===0)),_t("Arenas   /   "+rr[oe.arena],t-485,482,485,54,Ed,!1,!0),Kd||ze?_t(ze?"Sair do VR":"Entrar em VR",e,639,332,47,e3,!0,!0):le(Rs?"TOQUE    /    GAMEPAD":"MOUSE + TECLADO    /    GAMEPAD",e,662,16,Ss)):(le("HANGAR",e,122,60,Ye,"left","italic 900"),Rr.forEach((l,c)=>_t("0"+(c+1)+"    "+l,e,190+c*72,339,61,()=>qg(c),c===oe.j)),_t("Experimentar cabine",e,510,339,56,()=>{Rl="jets",Vt("calibrate")}),_t("Confirmar",e,579,339,56,()=>Vt("home"),!0),_t("\u2039  Girar",t-283,88,130,46,()=>Ih-=.55,!1,!0),_t("Girar  \u203A",t-140,88,140,46,()=>Ih+=.55,!1,!0)),Ze(t-485,549,485,132,"#061a2bee"),Ze(t-485,549,5,132,at);let o=oe.j;le("0"+(o+1)+"   /   "+Rr[o].toUpperCase(),t-459,582,28,Ye,"left","italic 900"),le(["AGILIDADE","INTERCEPTA\xC7\xC3O","RESIST\xCANCIA","EQUIL\xCDBRIO"][o],t-20,582,15,tt,"right"),["KM/H","CASCO","ROLAGEM"].forEach((l,c)=>{let h=t-458+c*150;le(l,h,620,14,Ss),le([Uc[o]*3.6,Fc[o],Gs[o]+"\xB0/s"][c],h,652,25)}),ze||(Ze(t-177,35,177,35,"#071c2ddd"),le("ALFA     /     0.14.0",t-88,53,16,Ye,"center"));return}let i={play:"Disputa da coroa",wait:"Conectando\u2026",pause:"Menu de voo",options:"Op\xE7\xF5es",online:"Multiplayer",room:"Sala  /  "+Un?.code,score:"Resultado",controls:"Como pilotar"}[Ol];le("TWIN TAILS     /     COROA DO C\xC9U",e,54,17,tt),le(i,e,116,52,Ye,"left","italic 900");let r=(o,l,c,h=!1)=>_t(o,e,189+l*76,421,62,c,h),s=(o,l,c=Ss)=>le(o,530,216+l*42,22,c),a=()=>Js?"Tempo herdado":"5 min seguidos";if(et("play")&&(r("Decolar",0,()=>Dh(),!0),r(a(),1,()=>Js=!Js),r("Controles",2,()=>{Rl="play",Vt("controls")}),r("Arena   /   "+rr[oe.arena],3,Ed),s("01    Atravesse a coroa dourada.",0,at),s("02    Sobreviva at\xE9 o fim da contagem.",1,Ye),s("03    O tiro fatal transfere a coroa.",2,Ye),s(Js?"O pr\xF3ximo piloto herda o tempo restante.":"Cada roubo reinicia os cinco minutos.",4),s("Voc\xEA e 7 rivais \u2022 "+Rr[oe.j],6,tt),s("Pegue caixas para obter armas e defesa.",7)),et("online")&&(r("Criar sala",0,()=>Ng(""),!0),r("Entrar  /  "+ur.padEnd(4,"_"),1,()=>ur.length===4?Ng(ur):Fn("Digite os quatro caracteres")),r(a(),2,()=>Js=!Js),r("Bots    "+(Ud?"Sim":"N\xE3o"),3,()=>Ud=!Ud),r("Piloto    "+(bs||"Autom\xE1tico"),4,()=>{ze?bs=Vf[(Vf.indexOf(bs)+1)%8]:(bs=(prompt("Nome do piloto",bs)??bs).slice(0,14),localStorage.piloto=bs)}),_t("Arena   /   "+rr[oe.arena],530,553,484,58,Ed),s("C\xF3digo da sala",0,tt),[..."0123456789ABCDEF","\u232B"].forEach((o,l)=>_t(o,530+l%6*82,255+Math.floor(l/6)*66,74,57,()=>ur=o==="\u232B"?ur.slice(0,-1):(ur+o).slice(-4),!1,!0)),s("A primeira conex\xE3o pode demorar.",7)),et("wait")&&s("Aguardando o servidor no Render\u2026",0),et("room")&&(r(Un.host?"Iniciar partida":"Aguardando anfitri\xE3o",0,()=>Un.host&&Wd({start:!0}),Un.host),r("Copiar convite",1,()=>navigator.clipboard.writeText(location.href.split("?")[0]+"?sala="+Un.code).then(()=>Fn("Convite copiado")).catch(()=>Fn(Un.code))),s((Un.shared?"Tempo herdado":"5 min seguidos")+(Un.bots?"  \u2022  Com bots":"  \u2022  S\xF3 jogadores"),0,tt),le("ARENA",e,401,17,tt),le(rr[za(Un.arena)],e,439,29,at),Un.players.forEach((o,l)=>s("0"+(l+1)+"     "+o,l+1,Ye))),et("pause")){if(r("Continuar",0,R_,!0),r("Ajustar assento",1,()=>Vt("calibrate")),r("Op\xE7\xF5es",2,()=>Vt("options")),r("Controles",3,()=>Vt("controls")),q.trial){r("Reiniciar no hangar",4,()=>Od(pn)),r("Percursos",5,()=>Xd(pn)),s(q.trial.course.name,0,at),s(q.trial.index+" aros   /   "+q.trial.points+" pontos",1),s("Voe pelo centro e ganhe 50 pontos extras.",3),s("Tempo limite   "+or(q.trial.course.targets[2]),4,tt);return}r("Sair da partida",4,Ul),s(Kn?"A partida online continua em andamento.":"Simula\xE7\xE3o pausada.",0,tt),s("Casco  "+Math.ceil(fr().hp)+"     \u2022     Abates  "+fr().kills,2)}et("options")&&([["M\xFAsica","volume"],["Efeitos","effects"],["Motores","engines"],["Sensibilidade","sens"],["Inverter dire\xE7\xE3o Y","inv"],["M\xE3o esquerda","left"],["Reten\xE7\xE3o por clique","tap"],["Decolagem assistida","gasAuto"],["C\xE2mera externa","third"],["Suavizar curvas assistidas","soft"],["Rolagem livre","free"],["Resolu\xE7\xE3o","scale"],["Pular replay","noReplay"],...ze?[]:[["Desfoque no turbo","motion"]]].forEach(([l,c],h)=>{let u=oe[c],f=typeof u=="number";if(["engines","effects","volume"].includes(c)){let d=e+h%2*536,g=155+Math.floor(h/2)*61,v=m=>{oe[c]=we(Math.round(oe[c]*10)+m,0,10)/10,Yi()};Ze(d,g,516,55,"#102d41ef"),le(l,d+18,g+24,19,Ye),le(Math.round(u*100)+"%",d+332,g+24,19,tt,"right"),Ze(d+18,g+42,314,4,"#355569"),Ze(d+18,g+42,314*u,4,tt),_t("\u2212",d+350,g,78,55,()=>v(-1),!1,!0),_t("+",d+438,g,78,55,()=>v(1),!1,!0);return}_t(l+"    "+(f?Math.round(u*100)+"%":u?"Sim":"N\xE3o"),e+h%2*536,155+Math.floor(h/2)*61,516,55,()=>{oe[c]=f?c==="scale"?u>=1?.65:u<.8?.85:1:c==="sens"?u>=1.8?.6:u+.2:u>.95?0:u+.2:!u,c==="scale"&&Oh(),Yi(),Lh()},!1,!0)}),ze||_t("Luz e sombras    "+(oe.cinema?oe.ultra?"Ultra":"Cinema":"Leve"),e+315,619,390,55,()=>{oe.cinema?oe.ultra?oe.ultra=oe.cinema=!1:oe.ultra=!0:oe.cinema=!0,Yi()},!1,!0),_t("Controles",e+(ze?536:723),619,ze?516:329,55,()=>Vt("controls"),!1,!0)),et("controls")&&(ze?["Grip perto do manche e da manete para pegar. Y abre o menu. X ativa o turbo.","Com reten\xE7\xE3o, aperte o grip novamente para soltar.","B persegue o rival \xE0 frente. B de novo ou mova o manche para cancelar.","Gatilho do manche dispara a metralhadora. O outro controla o m\xEDssil.","M\xEDssil \u2022 segure a menos de 850 m at\xE9 TRAVADO e solte para lan\xE7ar.","A usa o utilit\xE1rio. Segure B ao cruzar uma caixa para trocar o utilit\xE1rio.","Para recentralizar, use o comando do Quest."]:["Mouse ou setas   /   inclinar e rolar      \u2022      W S   /   pot\xEAncia      \u2022      A D   /   leme","Clique esquerdo   /   atirar      \u2022      Direito   /   segurar para travar e soltar para lan\xE7ar","Espa\xE7o   /   utilit\xE1rio      \u2022      E   /   trocar caixa      \u2022      V   /   c\xE2mera      \u2022      Esc   /   menu","GameSir    \u2022    esquerdo pilota, direito ajusta pot\xEAncia e leme, LB olha ao redor.","RT atira, LT mira, RB usa o item, X troca, Y muda a c\xE2mera, Start abre o menu.","Perseguir e cancelar \u2022 T no teclado, B no GameSir ou SEGUIR na tela.","Toque    \u2022    arraste \xE0 esquerda para pilotar. Arraste a barra para ajustar pot\xEAncia.","Turbo \u2022 segure Shift, A no GameSir ou TURBO na tela. Solte para recarregar."]).forEach((l,c)=>le(l,e,214+c*54,23,c%3===0?tt:Ye)),et("score")&&(le("Vit\xF3ria de "+q.planes[q.win].name,e,177,29,at),le("PILOTO                               POSSE            ROUBOS          ABATES           MORTES",e,229,20,tt),q.planes.filter(o=>!o.out).sort((o,l)=>l.hold-o.hold).forEach((o,l)=>[o.name,Yd(o.hold),o.steals,o.kills,o.deaths].forEach((c,h)=>le(c,e+[0,316,494,690,870][h],268+l*40,23,o.i===mn?at:Ye))),_t(Kn&&!Un.host?"Aguardar revanche":"Revanche",e+327,619,340,57,()=>Kn?Un.host&&Wd({start:!0}):Dh(),!0)),et("pause")||_t(et("score")?"Hangar":"Voltar",e,619,296,57,na)}var Nl=[],Cg=new wc,QE=new En(0,0,-1),Fh=!1,Rg={};function e3(){if(ze)return Gt.xr.getSession().end();if(!Kd)return Fn("Abra no navegador do Quest para entrar em VR");navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}).then(async n=>{n.addEventListener("end",()=>{ze=!1,Ht.fov=72,Ht.updateProjectionMatrix(),qi.m.visible=!1,Bn.style.display="",pr.position.set(0,0,0),pr.rotation.set(0,0,0),Gr(),Oh()}),n.addEventListener("visibilitychange",()=>Gr()),n.addEventListener("inputsourceschange",()=>Gr()),dn.rotation.set(0,0,0),await Gt.xr.setSession(n),Gt.xr.setFoveation(.65),ze=!0,Fh=!0,Bn.style.display="none",Vt("home"),Gt.xr.getReferenceSpace()?.addEventListener("reset",()=>{Fh=!0,Gr()})}).catch(()=>Fn("N\xE3o foi poss\xEDvel abrir a sess\xE3o XR"))}for(let n=0;n<2;n++){let e=Gt.xr.getControllerGrip(n),t=Gt.xr.getController(n),i=fn(Zi),r=[];pr.add(e,t),nn(i,wl,1451318,0,0,0,.046,.065,.045),nn(i,no,4290443,0,0,.028,.074,.073,.027),nn(i,no,zr(16760122),0,0,.044,.064,.012,.003);for(let c=0;c<4;c++)r.push(nn(i,wl,3423303,0,.038-.024*c,-.034,.049,.012,.019));let s=nn(i,wl,5268858,0,.025,0,.015,.045,.021),a=nn(Zi,new Ci(.047,.065,1,10),2111047),o=nn(t,no,zr(8257535),0,0,-.78,.002,.002,1.55),l={pose:e,aim:t,glove:i,fingers:r,thumb:s,arm:a,laser:o,hold:!1,buttons:[],stick:!1};t.addEventListener("connected",c=>l.src=c.data),t.addEventListener("disconnected",()=>{l.src=null,l.hold=!1,l.trackStart=null,l.buttons=[],Gr()}),Nl.push(l),i.visible=a.visible=!1}function t3(){if(!ze)return;let n=Gt.xr.getFrame()?.getViewerPose(Gt.xr.getReferenceSpace())?.transform;if(!n){Fh=!0;return}let e=new wn().setFromQuaternion(new Wt().copy(n.orientation),"YXZ");pr.rotation.set(0,-e.y,0),pr.position.copy(n.position).applyQuaternion(pr.quaternion).negate(),Gr()}function Rh(n){n.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,55)}function n3(n,e){if(!ze)return;Fh&&Gt.xr.getFrame()&&(Fh=!1,t3());let t=!1,i=-1;for(let r of Nl){let s=r.src,a=s?.gamepad;if(!a){r.trackStart=null,r.hold&&(n.cancel=!0),r.hold=!1,r.glove.visible=r.arm.visible=r.laser.visible=!1;continue}let o=s.handedness==="left",l=o?-1:1,c=o===oe.left,h=a.buttons.map(v=>v.pressed),u=v=>h[v]&&!r.buttons[v],f=Bg(a.axes[2]),d=Bg(a.axes[3]);if(o&&u(5)&&na(),o&&$n()&&!pt&&(n.turbo=!!h[4]),r.laser.visible=qi.m.visible&&(!$n()||!!pt),r.laser.visible){r.aim.updateWorldMatrix(!0,!1),qi.m.updateWorldMatrix(!0,!1);let v=r.aim.matrixWorld;Cg.ray.origin.setFromMatrixPosition(v),Cg.ray.direction.copy(QE).transformDirection(v);let m=Cg.intersectObject(qi.m)[0]?.uv;if(m){let p=Zg(m.x*1280,(1-m.y)*720);p>=0&&(i=p,u(0)&&(Rh(r),Uh(p)))}Math.abs(d)>.6&&!r.scroll&&qd(d>0?1:-1),r.scroll=Math.abs(d)>.6,!o&&u(4)&&!et("calibrate")&&Uh(jn<0?0:jn),!o&&u(5)&&na()}let g=Zi.visible&&($n()&&!pt||et("calibrate"));if(r.pose.visible||(r.hold=!1),r.glove.visible=r.arm.visible=g&&r.pose.visible,g){let v=r.pose.position.clone().applyQuaternion(pr.quaternion).add(pr.position).sub(Zi.position),m=c?hr:Dl,p=c?new En(0,.234,0).applyQuaternion(hr.quaternion).add(hr.position):Dl.position.clone().add(new En(0,.113,0)),b=r.pose.visible&&v.distanceTo(p)<.115;oe.tap&&u(1)&&r.hold?(r.hold=!1,r.latched=!1):!r.hold&&b&&u(1)&&(r.hold=!0,r.pitch=hr.rotation.x/.46,r.roll=-hr.rotation.z/.46,r.latched=oe.tap,r.start=v.clone(),r.val=c?[hr.rotation.z,hr.rotation.x]:[gn],Rh(r)),r.hold&&(!h[1]&&!r.latched||v.distanceTo(p)>.44)&&(r.hold=!1,Rh(r)),r.glove.position.copy(r.hold?p:v),r.glove.quaternion.copy(pr.quaternion).multiply(r.pose.quaternion),r.hold&&r.glove.quaternion.copy(m.quaternion),r.thumb.position.x=-l*.041,r.fingers[0].position.z=h[0]?-.023:-.048;let x=new En(l*.29,-.39,.12),y=r.glove.position.clone().sub(x);if(r.arm.position.copy(x).addScaledVector(y,.5),r.arm.scale.y=y.length(),r.arm.quaternion.setFromUnitVectors(new En(0,1,0),y.normalize()),r.glove.children[2].material.color.set(r.hold?4456377:b?16777215:16760122),c)if(n.fire=h[0],r.hold){let S=v.sub(r.start),w=C=>Math.abs(C)<.04?0:Math.sign(C)*Math.pow((Math.abs(C)-.04)/.96,1.24),A=1-Math.exp(-e*30);r.roll=(r.roll||0)*(1-A)+A*w(we(S.x*8*oe.sens-r.val[0]/.46)),r.pitch=(r.pitch||0)*(1-A)+A*w(we(S.z*8*oe.sens+r.val[1]/.46)),n.roll=r.roll,n.pitch=r.pitch}else n.roll=f,n.pitch=d;else t=!0,n.aim=h[0]||a.buttons[0]?.value>.35,n.yaw=f,r.hold?gn=we(r.val[0]+(r.start.z-v.z)*4.2,0,1):gn=we(gn-d*e*.7,0,1);o||(n.use=h[4],$n()&&!pt&&(u(5)&&(r.trackStart=dt),r.trackStart!=null&&(n.swap=h[5]&&dt-r.trackStart>=.38,h[5]||(dt-r.trackStart<.38&&(ea=!0),r.trackStart=null))))}r.buttons=h}!t&&Ch&&(n.cancel=!0),i>=0&&(jn=i)}function Zg(n,e){return li.findIndex(t=>n>=t.x&&n<=t.x+t.w&&e>=t.y&&e<=t.y+t.h)}function qd(n){li.length&&(jn=(jn+n+li.length)%li.length,sn(520,600,.06,.08))}var Bg=n=>Math.abs(n||0)<.09?0:n;function i3(n){let e={roll:0,pitch:0,yaw:0,soft:oe.soft,free:oe.free,manual:!oe.gasAuto};if(ze)n3(e,n);else{let t=[...navigator.getGamepads()].find(i=>i?.connected);if(t){let i=t.axes.map(Bg),r=t.buttons.map(a=>a.pressed),s=a=>r[a]&&!Rg[a];if(As=!0,s(9)&&na(),!$n()||pt){let a=r[13]||i[1]>.5||r[15]?1:r[12]||i[1]<-.5||r[14]?-1:0;a&&!Rg.dir&&qd(a),r.dir=a,s(0)&&Uh(jn<0?0:jn),s(1)&&na()}else e.roll=i[0],e.pitch=i[1],r[4]?(Jn=-i[2]*2,Qn=-i[3]):(Jn=Qn=0,e.yaw=i[2],gn-=i[3]*n*.68),e.turbo=r[0],e.fire=r[7],e.aim=r[6],e.use=r[5],e.swap=r[2],s(1)&&(ea=!0),s(3)&&Kg();Rg=r}else As=!1;if($n()){for(let i of Object.values(Es))i.k==="joy"?(e.roll=we((i.x-i.a)/82),e.pitch=we((i.y-i.b)/82)):i.k==="gas"?gn=we((562-i.y)/250,0,1):i.k==="rudder"?e.yaw=we((i.x-i.a)/85):i.k==="look"?(Jn=we((i.x-i.a)/160)*2,Qn=we((i.y-i.b)/170)):e[i.k]=!0;e.turbo=!!(e.turbo||Zn.ShiftLeft||Zn.ShiftRight),e.fire=!!(e.fire||Bh||Zn.KeyF),e.aim=!!(e.aim||$d),e.use=!!(e.use||Zn.Space),e.swap=!!(e.swap||Zn.KeyE),gn=we(gn+((Zn.KeyW||0)-(Zn.KeyS||0))*n*.75,0,1),e.yaw=we(e.yaw+(Zn.KeyD||0)-(Zn.KeyA||0)),e.pitch=we(e.pitch+Vr.y+(Zn.ArrowDown||0)-(Zn.ArrowUp||0)),e.roll=we(e.roll+Vr.x+(Zn.ArrowRight||0)-(Zn.ArrowLeft||0)),Vr.x*=Math.exp(-n*(oe.free?10:2.8)),Vr.y*=Math.exp(-n*(oe.free?10:2.8))}}if(e.gas=gn,oe.inv&&(e.pitch*=-1),$n()&&q.trial)return ea=!1,e.fire=e.aim=e.use=e.swap=!1,e;if($n()&&!pt&&!fr().dead){let t=fr(),i=El.update(q,t,e,n,ea);i&&Fn(i),e.cancel&&(Eh||(Ug=0),Eh=!0,t.lock=0,t.target=-1),Eh&&(e.aim||(Eh=!1),e.aim=!1,e.cancel=!0),e.use&&!Ld&&t.item<1&&Fn(t.miss?"M\xEDssil \u2022 segure "+Zd():"Sem item \u2022 colete uma caixa"),e.aim&&!Ch&&!t.miss&&Fn("Sem m\xEDssil \u2022 procure a caixa vermelha"),!e.aim&&Ch&&t.miss&&t.lock<1&&!e.cancel&&!i&&Fn(t.lock?"Segure at\xE9 completar o c\xEDrculo":"Mire em um rival a menos de 850 m"),Ch=!!e.aim,e.use&&!Ld&&t.item>0&&(Ig=dt+.1),Ld=!!e.use,dt<Ig&&(e.use=!0)}return ea=!1,e}function Kg(){oe.third=!oe.third,Yi()}addEventListener("keydown",n=>{if(Xi.open){n.code==="Escape"&&(n.preventDefault(),Xi.close());return}if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){na();return}if(!$n()){et("online")&&/^[a-f0-9]$/i.test(n.key)&&(ur=(ur+n.key.toUpperCase()).slice(-4)),n.code==="Backspace"&&(ur=ur.slice(0,-1)),["ArrowUp","ArrowLeft"].includes(n.code)&&qd(-1),["ArrowDown","ArrowRight"].includes(n.code)&&qd(1),n.code==="Enter"&&Uh(jn<0?0:jn);return}pt&&n.code==="Enter"&&!n.repeat&&dt-pt.start>.48&&(pt.skip=!0),!ze&&!n.repeat&&n.code==="KeyT"&&(ea=!0),!ze&&n.code==="KeyV"&&Kg(),!ze&&n.code==="KeyC"&&(Jn=Qn=0),Zn[n.code]=1,n.altKey&&(ta=!0)}});addEventListener("keyup",n=>{Zn[n.code]=0,!n.altKey&&ta&&(ta=!1,Jn=Qn=0)});addEventListener("blur",()=>{Gr(),Zn={},Es={},Vr={x:0,y:0}});Bn.oncontextmenu=n=>n.preventDefault();var D_=n=>{let e=$n()?1:Math.max(1,1220/Bn.width);return[n.clientX/innerWidth*Bn.width*e,n.clientY/innerHeight*720*e]};Bn.onpointerdown=n=>{wd();let[e,t]=D_(n),i=Zg(e,t);if(Rs&&!ze&&!document.fullscreenElement&&(!Kd||!et("home"))&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),i>=0){Uh(i);return}if($n())if(n.pointerType==="touch"){if(Bn.setPointerCapture(n.pointerId),!q.trial&&Math.hypot(e-(Et-236),t-290)<54){ea=!0;return}let r=e<113?"gas":e<ke?"joy":Math.hypot(e-(Et-96),t-290)<62?"turbo":q.trial?"rudder":e>Et-180&&t>487?"fire":e>Et-318&&t>488?"aim":e>Et-165&&t>350?"use":e>Et-319&&t>350?"swap":"look";Es[n.pointerId]={k:r,x:e,y:t,a:e,b:t}}else document.pointerLockElement||Bn.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(Bh=!0),n.button===2&&($d=!0)};Bn.onpointermove=n=>{let[e,t]=D_(n),i=Es[n.pointerId];if(i){i.x=e,i.y=t;return}if(!$n()){jn=Zg(e,t),Bn.style.cursor=jn>=0?"pointer":"default";return}n.pointerType!=="touch"&&(ta?(Jn=we(Jn-n.movementX*.005,-2.55,2.55),Qn=we(Qn-n.movementY*.005)):(document.pointerLockElement||Bh)&&(Vr.x=we(Vr.x+n.movementX*.013*oe.sens),Vr.y=we(Vr.y+n.movementY*.013*oe.sens)))};Bn.onpointerup=Bn.onpointercancel=n=>{Es[n.pointerId]?.k==="look"&&(Jn=Qn=0),delete Es[n.pointerId],n.button===0&&(Bh=!1),n.button===2&&($d=!1)};function r3(){li=[];let n=oe.seat[oe.j];for(let[e,t,i]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"],[3,"h","Manche \u2195"],[4,"d","Manche \u2194"]]){let r=100+e*74;Ze(28,r,314,64,"#081f30ed"),le(i,42,r+32,19),le(Math.round((n[t]||0)*100)+" cm",208,r+32,16,tt,"right");for(let s of[-1,1])_t(s>0?"+":"\u2212",219+(s+1)*30,r+5,54,54,()=>{n[t]=we((n[t]||0)+.01*s,-.14,.14),Lh(),Yi()},!1,!0)}_t("Restaurar ajustes da cabine",28,487,314,46,()=>{oe.seat[oe.j]={},Yi(),Lh()},!1,!0),le("Quest \u2022 centraliza\xE7\xE3o pelo sistema",28,550,15,Ss),_t("Concluir",28,565,314,58,()=>Vt(Rl),!0)}function Yd(n){return Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0")}function s3(n){Me=d_.x;let e=n.j,t=["#72dbff","#ff654a","#ffd04b","#38fdd2"][e],i=["#081c32","#210e1a","#18160c","#021e22"][e];Ze(0,0,960,248,i);let r=480,s=124,a=q?.trial,o=n.nitro,l=["KM/H","ALT M",a?"AROS":"CASCO",a?"SEG":"CALOR"];for(let c=0;c<4;c++){let h=c<2?17:672,u=c%2?122:10,f=[n.speed*3.6,Math.max(0,n.y-Tn(n.x,n.z,q?.arena)),a?a.index:n.hp,a?Math.ceil(a.course.targets[2]-Math.max(0,q.time)):100*n.heat][c],d=we(f/[Uc[e]*3.6,1500,a?a.course.gates.length:Fc[e],a?a.course.targets[2]:100][c],0,1),g=a?c===3&&f<10?Ll:t:c===3&&d>.78||c===2&&d<.3?Ll:t;if(e===2){let v=c<2?1:-1,m=h+(c<2?41:222),p=u+52,b=2.4+4.62*d;Ze(h,u,270,104,"#070805"),Cn(m,p,36,"#5e4b2f",7,2.4,7.02),Cn(m,p,36,g,7,2.4,b),Nn(m,p,m+Math.cos(b)*27,p+Math.sin(b)*27,Ye,4),le(l[c],m+v*(c===3?77:103),p-26,21,g,"center"),le(Math.round(f),m+v*(c===3?76:103),p+18,48,Ye,"center",900,"monospace")}else{let v=c===3?39:8;if(e===3){let m=c<2?1:-1;Nn(h+139-m*119,u+77,h+139+m*119,u+77,"#24545c",5),Nn(h+139-m*119,u+77,h+139-m*119+m*238*d,u+77,g,7),Cn(h+139-m*119+m*238*d,u+77,8,Ye,4)}else if(e===1){for(let m=0;m<16;m++)Nn(h+v+4+m*14,u+86,h+v+13+m*14,u+68,m<Math.round(16*d)?g:"#562733",8);Ze(h+v,u+14,4,37,g)}else{Ze(h,u,271,99,"#000711aa"),Ze(h+v,u+73,218,10,"#23405c"),Ze(h+v,u+73,218*d,10,g);for(let m=0;m<=10;m++)Ze(h+v+21.8*m,u+70,2,16,Ye)}le(l[c],h+v+9,u+33,24,g),le(Math.round(f),h+261,u+33,51,Ye,"right",900,"monospace")}}for(let c of[-1,1]){let h=r+c*151;if(e===2||e===0){Cn(h,121,28,"#627381",4),Cn(h,121,25,t,5,2.35,2.36+(c<0?gn:o)*4.72);let u=2.35+(c<0?gn:o)*4.72;Nn(h,121,h+20*Math.cos(u),121+20*Math.sin(u),Ye,4)}else for(let u=0;u<13;u++)Ze(h-10,190-u*12,20,8,u<(c<0?gn:o)*13?t:"#48535d");le(c<0?"POT":"NITRO",h,30,c<0?20:15,t,"center"),le(Math.round((c<0?gn:o)*100),h,215,22,Ye,"center")}for(let c of[48,86,113])Cn(r,s,c,t+"76",2);for(let c=0;c<32;c++){let h=c*yn/32,u=Math.sin(h),f=-Math.cos(h);Nn(r+u*105,s+f*105,r+u*112,s+f*112,t,2)}if(Nn(r-111,s,r+111,s,t+"65"),Nn(r,s-111,r,s+111,t+"65"),le("\u25B2",r,s,28,Ye,"center"),q)for(let c of q.trial?q.trial.course.gates.slice(q.trial.index,q.trial.index+3):[...q.planes,...q.king<0?[q.crown]:[]]){if(n.i===c.i||c.out||c.dead)continue;let h=$e(c).sub(n).applyAxisAngle(new En(0,1,0),-n.yaw);h.y=0,h.multiplyScalar(.052).clampLength(0,107);let u=q.trial?c===q.trial.course.gates[q.trial.index]:c.i===q.king||c.i===void 0;Cn(r+h.x,s+h.z,u?10:6,u?at:q.trial?tt:Ll,6)}d_.tex.needsUpdate=!0}function Zd(){return ze?oe.left?"GAT. DIR.":"GAT. ESQ.":Rs&&!As?"SEGURE":As?"LT":"MOUSE DIR."}function m_(n,e){if(q.trial)return L_(n,e);let t=q.king===mn,i=q.planes[q.king]||q.crown,r=jt(i,n),s=ke,a=e||!oe.third?Hn:Hn-66;e||(Me.shadowColor="#00111e",Me.shadowBlur=5),Cn(s,a,19,tt,2),Cn(s,a,2,Ye);for(let x of[-1,1])Nn(s+x*12,a,s+x*31,a,tt,2);if(zd.aim&&n.miss){let x=n.lock>=1?"TRAVADO \u2022 SOLTE PARA LAN\xC7AR":n.lock?"SEGURE \u2022 "+Math.floor(n.lock*100)+"%":El.id>=0&&jt(n,q.planes[El.id])>=850?"APROXIME-SE \u2022 850 m":"ALINHE A MIRA \u2022 AT\xC9 850 m";Ze(s-173,a+44,346,33,"#03162bea"),le(x,s,a+61,19,n.lock>=1?at:Ye,"center")}if(n.lock&&Cn(s,a,36,at,5,-Math.PI/2,-Math.PI/2+yn*n.lock),e||!ta&&!Qn&&!Jn){Me.save(),Me.translate(s,a),Me.globalAlpha*=we(Math.cos(n.pitch)*4,0,1),Me.rotate(-n.bank);let x=we(n.pitch*145,-108,108);for(let y of[-1,1]){Nn(y*52,x,y*121,x,"#85fff5c9",1.5),Nn(y*121,x,y*121,x+7,"#85fff5c9",1.5);for(let S=-1;S<=1;S+=2)Nn(y*73,x+35*S,y*91,x+35*S,"#85fff5aa",1.5)}Me.restore()}let o=t?"VOC\xCA \xC9 O REI":q.king<0?"COROA LIVRE":i.name.toUpperCase();Ze(ke-189,18,378,56,"#041b2ce6"),le(o,ke-173,47,22,at),le(Yd(q.left),ke+167,47,30,Ye,"right");let l=q.planes[El.id],c=(x,y,S)=>{let w=$e(x).sub(n).applyQuaternion(Jt(n).invert());e||w.applyQuaternion(Cl.quaternion.clone().invert()).sub(Ht.position).applyQuaternion(Ht.quaternion.clone().invert());let A=e?960*1.16/1.12:dr/(2*Math.tan(Ht.fov*Math.PI/360)),C=w.x*A/Math.max(1,-w.z),_=-w.y*A/Math.max(1,-w.z);w.z>=0&&y&&(C=(w.x>=0?1:-1)*Et,_=dr*.4);let M=Math.max(Math.abs(C)/(ke-76),Math.abs(_)/(Hn-110),1);if(M>1&&!y)return;let R=ke+C/M,z=Hn+_/M,D=x===l?"#66ffad":y?at:x.type!==void 0?tt:Ll;if(M>1)Me.save(),Me.translate(R,z),Me.rotate(Math.atan2(_,C)),Me.fillStyle=at,Me.beginPath(),Me.moveTo(16,0),Me.lineTo(-11,-11),Me.lineTo(-5,0),Me.lineTo(-11,11),Me.fill(),Me.restore();else{let N=y?20:13;for(let G of[-1,1])Nn(R+G*N,z-8,R+G*N,z+8,D,2),Nn(R+G*N,z-8,R+G*(N-6),z-8,D,2)}S&&le(S,R,z-27,18,D,"center")};if(q.time>1)for(let x of q.boxes)!x.cd&&jt(x,n)<475&&Ln(n).dot($e(x).sub(n).normalize())>.86&&c(x,!1,Oc[x.type]);if(!t&&q.time>1&&i!==l&&c(i,!0,Math.round(r)+" m"),l){c(l,!0,"");let x=e?147:182;Ze(ke-222,x-17,444,34,"#041b2cee"),le("SEGUINDO  \u2022  "+l.name+"  \u2022  "+Math.round(jt(n,l))+" m",ke,x,20,"#66ffad","center")}if(!ta&&!Qn&&!Jn){let x=.91,y=l;if(!l){for(let S of q.planes)if(!S.dead&&!S.out&&S!==n&&jt(S,n)<1040){let w=Ln(n).dot($e(S).sub(n).normalize());w>x&&(y=S,x=w)}}if(y){let S=$e(y).sub(n).addScaledVector(Ln(y),y.speed*jt(y,n)/900).applyQuaternion(Jt(n).invert());e||S.sub(Ht.position).applyQuaternion(Ht.quaternion.clone().invert());let w=e?994:dr/(2*Math.tan(Ht.fov*Math.PI/360));if(S.z<0){let A=ke-S.x*w/S.z,C=Hn+S.y*w/S.z;Cn(A,C,8,"#f8ffbe",2),Cn(A,C,2,"#f8ffbe")}}}for(let x of q.planes)!x.out&&!x.dead&&x!==l&&x.i!==mn&&x.i!==q.king&&jt(x,n)<1800&&c(x,!1,jt(x,n)<700?x.name:"");let h=q.shots.some(x=>x.target===mn)?"\u26A0 M\xCDSSIL":n.hot?"RESFRIANDO":$e(n).length()>3510?"DOMO \u2022 RETORNE":n.shield?"ESCUDO":n.boost?"IMPULSO":n.heal?"REPARANDO":n.speed<46&&n.age>5?"ACELERE":n.protect?"PROTE\xC7\xC3O DE SA\xCDDA":"";h&&le(h,ke,e?106:145,21,n.protect?tt:Ll,"center");let u=e?435:oe.third?dr-48:105,f=ze?"A":Rs&&!As?"ITEM":As?"RB":"ESPA\xC7O",d=n.item>0?Oc[n.item].toUpperCase():"SEM ITEM",g=n.miss?"M\xCDSSIL \xD71":"SEM M\xCDSSIL";for(let[x,y,S,w]of[[ke-143,f,d,n.item>0],[ke+143,Zd(),g,!!n.miss]]){let A=w?x<ke?tt:at:Ss;Ze(x-139,u-22,278,44,"#031729ec"),Ze(x-139,u-22,4,44,A),le(y+"  \u2022  "+S,x,u,e?20:17,A,"center")}e||oe.third&&(Ze(19,21,245,103,"#061929dc"),le(Math.round(n.speed*3.6)+" km/h",35,49,26),le(Math.round(n.hp)+" HP",248,49,21,tt,"right"),le("ALT "+Math.round(n.y)+" m",35,85,19,Ss),le("POT "+Math.round(gn*100)+"%",248,85,19,Ye,"right"),Ze(35,105,n.heat*214,6,at));let v=we(n.nitro??1,0,1),m=n.turbo?at:tt,p=e?ke-120:30,b=e?486:oe.third?150:54;Ze(p-10,b-18,234,36,"#051b30dd"),le(n.turbo?"TURBO":n.exhausted?"SOLTE":"NITRO",p,b,17,m),Ze(p+72,b-4,143,8,"#375267"),Ze(p+72,b-4,143*v,8,m),q.time<1&&le(q.time<0?Math.ceil(-q.time):"V\xC1",ke,Hn-90,62,at,"center"),ze&&q.time<0&&le("Grip para pegar \u2022 X ativa o turbo \u2022 Y abre o menu",ke,Hn+75,19,Ye,"center"),!l&&q.training&&q.time<15&&q.time>1&&le(q.time<4?"TREINO  \u2022  ACELERE E PUXE PARA SUBIR":q.time<9?"ATRAVESSE O ALVO DOURADO":ze?"B PERSEGUE  \u2022  SEGURE "+Zd()+" AT\xC9 TRAVAR E SOLTE":"SIGA OS RIVAIS E DISPARE",ke,180,19,Ye,"center"),e||(Me.shadowBlur=0)}function a3(){if(li=[],Rs&&!As){let n=Object.values(Es).find(i=>i.k==="joy"),e=n?.a||225,t=n?.b||549;Cn(e,t,84,"#eaffff88",4),Cn(e+(n?we((n.x-e)/82)*82:0),t+(n?we((n.y-t)/82)*82:0),31,"#b5efffab",12),Ze(37,312,34,250,"#041323a1"),Ze(42,562-250*gn,24,gn*250,tt),le("POT",54,288,17,Ye,"center"),q.trial&&le("\u2039   LEME   \u203A",Et-137,533,21,Ye,"center");for(let[i,r,s,a]of[[El.id>=0?"SOLTAR":"SEGUIR",Et-236,290,48],["TURBO",Et-96,290,50],["FOGO",Et-95,568,72],["M\xCDSSIL",Et-240,562,57],["ITEM",Et-94,415,52],["TROCAR",Et-236,415,47]]){if(q.trial&&i!=="TURBO")continue;let o=Object.values(Es).some(l=>l.k==={TURBO:"turbo",FOGO:"fire",ITEM:"use",M\u00CDSSIL:"aim",TROCAR:"swap"}[i]);i==="SOLTAR"&&(o=!0),Me.fillStyle=o?"#ffce4dc0":"#051a2eb5",Me.beginPath(),Me.arc(r,s,a,0,yn),Me.fill(),Cn(r,s,a,o?at:"#e1faffbb",3),le(i,r,s,18,o?Fg:Ye,"center")}}_t("II",Et-81,18,61,48,na,!1,!0),_t("CAM",Et-151,18,59,48,Kg,!1,!0)}var U_=new vi(960,540),zg=nn(dn,new en(2.34,1.316),new Mt({map:U_.texture}),0,0,-1.66),Qs=new vn(58,16/9,.2,15e3);zg.visible=!1;var Pd=0;function o3(n){q.shots.some(e=>e.target===mn)&&dt>Pd&&(sn(1220,870,.18,.29,"square"),Pd=dt+.43),n.y<Tn(n.x,n.z,q?.arena)+65&&n.pitch<-.1&&dt>Pd&&(sn(660,340,.26,.22),Pd=dt+.47),(q.time>=Dg+.048||n.dead)&&!pt&&(Dg=q.time,oo.push({t:q.time,planes:q.planes.map(e=>({...e})),shots:q.shots.map(e=>({...e}))}),oo.length>75&&oo.shift()),n.dead&&!pt&&!q.events.some(e=>e.t==="death"&&e.i===mn&&e.id>Nd)&&g_({...$e(n),i:mn,k:-1,extra:"Impacto"});for(let e of q.events)if(e.id>Nd){Nd=e.id;let t=e.i===mn;e.t==="death"&&(t?n.dead&&!pt&&g_(e):(Hd(e),jt(n,e)<900&&sn(740,51,1.4,.65,"noise")),e.k===mn&&Fn("Abate  \u2022  "+q.planes[e.i].name)),e.t==="hit"&&((!t||!ze&&oe.third)&&(Hd(e,.19),kg.impact(e,dt)),t?(sn(95,25,.3,.24,"square"),S_=dt+.13):e.k===mn&&sn(1250,1850,.04,.12)),e.t==="crown"&&(Fn(t?"Coroa capturada":q.planes[e.i].name+" pegou a coroa"),sn(370,1100,.6,.26)),(e.t==="use"||e.t==="item")&&t&&(Fn(e.t==="use"?Oc[e.k]+" ativado":e.k===0?"M\xEDssil \u2022 segure "+Zd()+" e solte":Oc[e.k]+" equipado"),sn(470,1450,.33,.2)),e.t==="missile"&&t&&Fn("M\xEDssil lan\xE7ado"),e.t==="missile"&&e.k===mn&&sn(1480,430,.71,.48,"square")}!n.dead&&pt&&(pt=null,Cs=[],Ni=9,gn=oe.gasAuto?.84:0,Qn=Jn=0,Gr())}function g_(n){pt={start:dt,e:n,frames:oo.slice(),boom:!1,skip:oe.noReplay},oo=[],Cs=[],Ni=9,Gr(),Qn=Jn=0,sn(440,30,.65,.93,"noise")}function v_(n,e,t){let i=$e(n),r=Ln(n).negate(),s=new En(-r.z,0,r.x);s.length()<.1&&s.set(1,0,0),s.normalize();let a=new En(0,1,0);for(let o of[e,e*.6,12])for(let l of[.72,-.72,0,1.6,-1.6,3,-3]){let c=r.clone().addScaledVector(s,l).addScaledVector(a,.34).normalize().multiplyScalar(o).add(i);if(c.y=Math.max(Tn(c.x,c.z,q.arena)+5,c.y),!Hs(c,t,q.arena)&&Cr(c,i,t,q.arena))return c}return i.addScaledVector(a,e)}function l3(){let{frames:n,e,start:t}=pt,i=Math.max(dt-t,5-fr().dead),r=n.length-1;if(r<0)return q;let s=n[r].t,a=Math.max(n[0].t,s-Math.max(0,2.65-i)**1.65*.52),o=r;for(;o>0&&n[o-1].t>=a;)o--;let l=n[Math.max(o-1,0)],c=n[o],h=we((a-l.t)/(c.t-l.t||1),0,1),u=l.planes.map((v,m)=>{let p={...v,...$e(v).lerp(c.planes[m],h)};return fs(p,Jt(v).slerp(Jt(c.planes[m]),h)),p}),f=u[mn],d=q.patrol?Er(a):wi;f.dead=i<2.65?0:5,f.dead&&!pt.boom&&(Hd($e(e).lerp(v_(f,34,d),.17)),pt.boom=!0,sn(780,44,1.4,.84,"noise"));let g=v_(f,29+we((i-2.1)*1.2,0,1)*26,d);return Qs.position.copy(g),Qs.lookAt($e(f).add(new En(0,f.dead?Math.min(7,(i-2.65)*5):0,0))),{...l,planes:u,fleet:d,time:a}}function c3(n,e,t){for(let i of n.planes){let r=jd[i.i];GE(i.i,i.j),r.root.position.copy(i),r.root.quaternion.copy(Jt(i)),r.root.visible=!(i.dead||i.out||t&&i.i===mn),r.shield.visible=i.shield>0||i.protect;let s=!!(i.boost||i.turbo);r.mist.visible=s&&i.speed>281&&i.speed<360;for(let a of r.fire.children)a.userData.thrust(dt+i.i,i.speed,s);for(let a=0;a<2;a++){let{arr:o,line:l}=Vg[i.i*2+a],c=new En(...ar[i.j].tip).multiply(new En(a?1:-1,1,1)).applyQuaternion(r.root.quaternion).add(i);if(Math.abs(o[0]-c.x)+Math.abs(o[2]-c.z)>80||!l.visible)for(let h=0;h<30;h++)c.toArray(o,h*3);o.copyWithin(3,0,87),c.toArray(o),l.geometry.attributes.position.needsUpdate=!0,l.visible=r.root.visible&&i.speed>115&&(Math.abs(i.bank)>.24||s)}}}function h3(){let n=Math.min(.12,UE.getDelta());if(Xi.open&&(!ws||Xi.waiting))return;let e=Xi.time!=null?1/30:n;dt+=e;let t=ws,i=t?t.cmd:i3(e);if(t){let _=performance.now();t.start??=_;let M=Xi.time??(_-t.start)/1e3,R=t.seek(M);gn=i.gas,R&&Xi.time==null&&sn(680,q.trial.bonus===150?1450:950,.16,.17),M>=q.trial.time&&!t.ended&&(t.ended=!0,q.trial.done==="Impacto"?(Hd($e(fr())),Xi.time==null&&sn(780,44,1.4,.84,"noise")):Xi.time==null&&sn(q.trial.stars?650:380,q.trial.stars?1400:115,.5,.26))}zd=i;let r=fr(),s=$n(),a=!s&&!et("calibrate");if(s&&$n()){if(Kn){let _=performance.now()/1e3;dt>=Ug&&Kn.readyState===1&&Kn.bufferedAmount<4096&&(Wd({c:i,stamp:_}),Pl.record(i,_),Ug=dt+.03),Pl.frame(q,i,_,e)}else for(Fd+=e;Fd>=1/60;){if(q.trial){let _=q.trial.index;Ny(q,i),Yg.sample(q);let M=ze?Gt.xr.getFrame()?.getViewerPose(Gt.xr.getReferenceSpace())?.transform:null;if(co.capture(q,i,M,pr,Jn,Qn),q.trial.index!==_&&(co.splits.push({time:q.trial.split,bonus:q.trial.bonus}),lo&&(q.trial.delta=q.trial.split-lo.splits[_]),sn(680,q.trial.bonus===150?1450:950,.16,.17),ze))for(let R of Nl)Rh(R)}else Hf(q,[i]);Fd-=1/60}if(r.lock>=1&&!Pg&&(sn(920,1530,.13,.2),ze))for(let _ of Nl)_.src?.handedness===(oe.left?"right":"left")&&Rh(_);Pg=r.lock>=1,o3(r),q.trial?.done?($E(q.trial),pt=null,a=!0,s=!1):q.win>=0&&(Vt("score"),pt=null,a=!0,s=!1)}let o=q&&(t||s||et("pause")||et("calibrate")||et("options")||et("controls")),l=et("calibrate"),c=o&&pt&&!pt.skip,h=l||o&&(t?!t.third:ze||!oe.third)&&!c,u=o?Kn&&s?Pl.time??q.time:q.time:dt,f=o?za(q.arena):et("arenas")?js:et("room")?za(Un.arena):et("trials")||et("finish")?Hr:oe.arena,d=f?[]:o&&!q.patrol?wi:Er(u),g=o?r:{...Bc(0,oe.j,"Teste"),gas:0};Ui.visible=!o&&!l&&!et("arenas"),Zi.visible=!!h;let v=et("jets"),m=o&&!c&&!t&&g.deaths?g.age:q?.time,p=v||!o&&l?0:o&&!c?we(m/.83,0,1):1;Cl.position.set(0,0,0),Cl.rotation.set(0,0,0),ze||(Ht.position.set(0,0,0),Ht.rotation.set(0,0,0));let b=!1;if(Vd.intensity=Ui.visible?440:0,v)dn.position.set(0,125.55,3214),dn.rotation.set(ze?0:-.12,0,0),Ui.position.set(ze?3.4:4.45,123.45,3200),Ui.scale.setScalar([1,.874,.875,.91][oe.j]),Ui.rotation.set(-.06,2.21+Ih+.11*Math.sin(dt*.33),.035,"YXZ");else if(et("arenas"))dn.position.set(50,990,3100),dn.rotation.set(ze?0:-.23,0,0);else if(Ui.visible)dn.position.set(0,f?1180:790,1400),dn.rotation.set(ze?0:-.165,0,0),Ui.position.copy(dn.position).add(new En(ze?3.45:4.38,ze?0:.39,ze?-16:-13.78).applyQuaternion(dn.quaternion)),Ui.scale.setScalar([1,.874,.875,.91][oe.j]),Ui.rotation.set(-.47,2.21+Ih+.11*Math.sin(dt*.33),.39,"YXZ");else{let _=c&&ze||pt?.skip?{...g,...Ir(mn),q:null,pitch:0,bank:0}:g;if(dn.position.copy(_),dn.quaternion.copy(Jt(_)),!h&&!ze&&!c){Ht.position.set(0,4.9,18);let M=Ht.position.clone().applyQuaternion(dn.quaternion);for(let R=.1;R<=1.01;R+=.1)if(Hs($e(g).addScaledVector(M,R),d,q.arena)){Ht.position.multiplyScalar(Math.max(.04,R-.12)),R<.55&&(b=!0);break}Ht.rotation.x=-.147}t&&h?(Ht.position.copy(t.position),Ht.quaternion.copy(t.rotation)):!ze&&(ta||Jn||Qn)&&Cl.rotation.set(Qn,Jn,0,"YXZ")}h&&(Lh(),hr.rotation.set((i.pitch||0)*.46,0,-(i.roll||0)*.46),Dl.position.z+=.117-gn*.234,s3(g),Me=p_.x,Me.clearRect(0,0,960,600),ze&&s&&!pt||t&&!t.ended?(Et=960,dr=600,ke=480,Hn=300,m_(r,!0)):l&&(Cn(480,300,18,tt),le("POSI\xC7\xC3O NEUTRA",480,244,18,tt,"center")),p_.tex.needsUpdate=!0);let x=!!o&&!pt?.skip,y=x?c?l3():q:null;if(x)c3(y,dt,h||b||t?.ended&&q.trial.done==="Impacto"),c&&!ze&&(dn.position.copy(Qs.position),dn.quaternion.copy(Qs.quaternion));else{for(let _ of jd)_.root.visible=!1;for(let _ of Vg)_.line.visible=!1}if(qE(x&&q.trial,dt),YE(x&&q.trial&&!c&&!r.dead?lo:null,u,r,Il),Sl.visible=!!x&&!q.trial&&!c&&(q.king!==mn||!h),Ag.visible=!!x&&!q.trial&&!c&&q.king<0,Sl.visible){let _=q.planes[q.king]||q.crown;Sl.position.copy(_),Sl.position.y+=q.king>=0?21:Math.sin(dt*2)*4,Sl.scale.setScalar(q.king>=0?.46:1),Sl.rotation.y=dt,Ag.position.copy(_),Ag.position.y+=325}A_.forEach((_,M)=>{_.visible=!!x&&!q.trial&&!q.boxes[M].cd,_.visible&&(_.position.copy(q.boxes[M]),_.rotation.y=dt,_.position.y+=Math.sin(dt*2+M)*3)});let S=c?Qs.position:Ht.getWorldPosition(new En),w=__(S,y?.planes,mn,g.j,o?u:dt,p,v,Ui);Ui.visible||(Vd.intensity=w*188);let A=c&&y.fleet||d,C=c?y.time:u;if(Dd(dt,dn.position,y?y.planes:null,A,C,f),kg(y,S,dt,h,mn),WE(e,c?Qs.position:dn.position),xy(s||t&&Xi.time==null&&!t.ended?r:null,q,i,oe.volume,oe.effects,oe.engines),zg.visible=!1,qi.m.visible=!1,c&&ze){let _=Gt.getRenderTarget();try{Gt.xr.enabled=!1,Dd(dt,Qs.position,void 0,A,C,f),Gt.setRenderTarget(U_),Gt.render(On,Qs)}finally{Gt.setRenderTarget(_),Gt.xr.enabled=!0,Dd(dt,dn.position,void 0,A,C,f)}zg.visible=!0}Me=ze?qi.x:x_,Et=ze?1280:Bn.width,dr=720,ke=Et/2,Hn=360,Me.setTransform(1,0,0,1,0,0),Me.clearRect(0,0,Et,dr),!ze&&!s&&Et<1220&&(Me.scale(Et/1220,Et/1220),Et=1220,ke=610),t?(!h&&!t.ended&&L_(r,!1),t.ended&&(Ze(ke-317,Hn-77,634,154,"#041928ed"),Ze(ke-317,Hn-77,634,4,at),le(q.trial.done.toUpperCase(),ke,Hn-38,24,at,"center"),le(or(q.trial.time)+"    /    "+q.trial.points+" PTS",ke,Hn+4,32,Ye,"center"),le(q.trial.course.name+"    \u2022    "+Rr[r.j],ke,Hn+48,21,tt,"center")),Ze(24,22,216,40,"#041928df"),le("COROA DO C\xC9U",132,42,21,at,"center","italic 900")):l?r3():s?pt?(li=[],Ze(ke-302,35,604,71,"#081828ee"),le("REPLAY     /     "+(q.planes[pt.e.k]?.name||"Terreno")+"    \u2022    "+pt.e.extra,ke,71,23,at,"center"),_t(pt.skip?"Preparando\u2026":"Pular replay",ke-151,601,302,55,()=>{pt&&dt-pt.start>.48&&(pt.skip=!0)},!1,!0),le((q.trial?"Resultado em ":"Decolagem em ")+Math.ceil(r.dead)+" s",ke,684,21,Ye,"center")):ze?li=[]:(m_(r,!1),a3(),S_>dt&&(Me.strokeStyle="#ff492d99",Me.lineWidth=24,Me.strokeRect(0,0,Et,dr))):JE(),!t&&dt<Lg&&!pt&&(Ze(ke-230,509,460,45,"#081b2dfa"),le(w_,ke,532,21,at,"center")),ze&&(qi.m.visible=!s||!!pt||dt<Lg,qi.m.visible&&(qi.tex.needsUpdate=!0)),b_(!t&&!ze&&oe.cinema,oe.ultra,!h,!o&&!h),t&&Xi.frame(Gt.domElement,Bn,t.elapsed,t.duration),ze||!oe.motion||!s||pt||r.dead?Cd=0:(Cd+=((r.turbo||r.boost?1:0)-Cd)*(1-Math.exp(-e*9)),OE(Cd,h))}XE().catch(n=>{Fl("msg").textContent=n.message,console.error(n)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
