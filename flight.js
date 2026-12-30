(()=>{var rM=Object.defineProperty;var pv=(n,e)=>{for(var t in e)rM(n,t,{get:e[t],enumerable:!0})};var n1=0,Zp=1,i1=2;var Kp=1,Hu=2,Sr=3,rr=0,En=1,It=2,hs=0,fa=1,pi=2,$p=3,jp=4,r1=5,Bs=100,s1=101,a1=102,o1=103,l1=104,c1=200,h1=201,u1=202,f1=203,wu=204,Su=205,d1=206,p1=207,m1=208,g1=209,v1=210,x1=211,y1=212,_1=213,M1=214,Wu=0,Xu=1,qu=2,da=3,Yu=4,Zu=5,Ku=6,$u=7,ju=0,b1=1,w1=2,us=0,S1=1,T1=2,A1=3,E1=4,C1=5,R1=6,I1=7,Fp="attached",P1="detached",Jp=300,Pa=301,La=302,Go=303,Ju=304,Ec=306,fi=1e3,xr=1001,Do=1002,Pn=1003,Qu=1004;var Da=1005;var Kt=1006,Ho=1007;var oi=1008,Qp=1008,Vi=1009,em=1010,tm=1011,Wo=1012,ef=1013,Gs=1014,Gi=1015,Tr=1016,tf=1017,nf=1018,Ua=1020,nm=35902,im=1021,rm=1022,mi=1023,sm=1024,am=1025,ua=1026,pa=1027,rf=1028,sf=1029,om=1030,af=1031;var of=1033,Cc=33776,Rc=33777,Ic=33778,Pc=33779,lf=35840,cf=35841,hf=35842,uf=35843,ff=36196,df=37492,pf=37496,mf=37808,gf=37809,vf=37810,xf=37811,yf=37812,_f=37813,Mf=37814,bf=37815,wf=37816,Sf=37817,Tf=37818,Af=37819,Ef=37820,Cf=37821,Lc=36492,Rf=36494,If=36495,lm=36283,Pf=36284,Lf=36285,Df=36286;var ma=2300,ga=2301,bu=2302,Op=2400,Bp=2401,zp=2402,L1=2500;var cm=0,Dc=1,Xo=2,D1=3200,U1=3201;var Uf=0,N1=1,fs="",tn="srgb",Yn="srgb-linear",ec="linear",Ht="srgb";var ha=7680;var kp=519,F1=512,O1=513,B1=514,hm=515,z1=516,k1=517,V1=518,G1=519,Tu=35044,gi=35048;var um="300 es",yr=2e3,tc=2001;var ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mv=1234567,Po=Math.PI/180,va=180/Math.PI;function ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function sM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function aM(n,e,t){return n!==e?(t-n)/(e-n):0}function Ql(n,e,t){return(1-t)*n+t*e}function oM(n,e,t,i){return Ql(n,e,1-Math.exp(-t*i))}function lM(n,e=1){return e-Math.abs(fm(n,e*2)-e)}function cM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function hM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function uM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fM(n,e){return n+Math.random()*(e-n)}function dM(n){return n*(.5-Math.random())}function pM(n){n!==void 0&&(mv=n);let e=mv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mM(n){return n*Po}function gM(n){return n*va}function vM(n){return(n&n-1)===0&&n!==0}function xM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _M(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function nr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:Po,RAD2DEG:va,generateUUID:ir,clamp:lt,euclideanModulo:fm,mapLinear:sM,inverseLerp:aM,lerp:Ql,damp:oM,pingpong:lM,smoothstep:cM,smootherstep:hM,randInt:uM,randFloat:fM,randFloatSpread:dM,seededRandom:pM,degToRad:mM,radToDeg:gM,isPowerOfTwo:vM,ceilPowerOfTwo:xM,floorPowerOfTwo:yM,setQuaternionFromProperEuler:_M,normalize:Gt,denormalize:nr},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],p=r[3],m=r[6],_=r[1],x=r[4],y=r[7],S=r[2],w=r[5],T=r[8];return s[0]=a*v+o*_+l*S,s[3]=a*p+o*x+l*w,s[6]=a*m+o*y+l*T,s[1]=c*v+h*_+u*S,s[4]=c*p+h*x+u*w,s[7]=c*m+h*y+u*T,s[2]=f*v+d*_+g*S,s[5]=f*p+d*x+g*w,s[8]=f*m+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ap.makeScale(e,t)),this}rotate(e){return this.premultiply(ap.makeRotation(-e)),this}translate(e,t){return this.premultiply(ap.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ap=new rt;function dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H1(){let n=Uo("canvas");return n.style.display="block",n}var gv={};function Hs(n){n in gv||(gv[n]=!0,console.warn(n))}function W1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function X1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function q1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vv=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xv=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function MM(){let n={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ht&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(r.r=Lo(r.r),r.g=Lo(r.g),r.b=Lo(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fs?ec:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yn]:{primaries:e,whitePoint:i,transfer:ec,toXYZ:vv,fromXYZ:xv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Ht,toXYZ:vv,fromXYZ:xv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var vt=MM();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var po,Au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{po===void 0&&(po=Uo("canvas")),po.width=e.width,po.height=e.height;let i=po.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=po}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=es(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bM=0,No=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(op(r[a].image)):s.push(op(r[a]))}else s=op(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function op(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Au.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wM=0,An=class n extends ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xr,r=xr,s=Kt,a=oi,o=mi,l=Vi,c=n.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=ir(),this.name="",this.source=new No(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Jp;An.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,S=(m+1)/2,w=(h+f)/4,T=(u+v)/4,C=(g+p)/4;return x>y&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=T/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=C/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=T/s,r=C/s),this.set(i,r,s,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eu=class extends ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new An(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new No(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Eu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nc=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cu=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Et=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-o,m=l*f+c*d+h*g+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,m*_);p=Math.sin(p*w)/S,o=Math.sin(o*w)/S}let y=o*_;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+v*y,p===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lp.copy(this).projectOnVector(e),this.sub(lp)}reflect(e){return this.sub(lp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lp=new P,yv=new Et,Zn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qi):Qi.fromBufferAttribute(s,a),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xh.copy(i.boundingBox)),Xh.applyMatrix4(e.matrixWorld),this.union(Xh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gl),qh.subVectors(this.max,Gl),mo.subVectors(e.a,Gl),go.subVectors(e.b,Gl),vo.subVectors(e.c,Gl),Ls.subVectors(go,mo),Ds.subVectors(vo,go),aa.subVectors(mo,vo);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-aa.z,aa.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,aa.z,0,-aa.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-aa.y,aa.x,0];return!cp(t,mo,go,vo,qh)||(t=[1,0,0,0,1,0,0,0,1],!cp(t,mo,go,vo,qh))?!1:(Yh.crossVectors(Ls,Ds),t=[Yh.x,Yh.y,Yh.z],cp(t,mo,go,vo,qh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qr=[new P,new P,new P,new P,new P,new P,new P,new P],Qi=new P,Xh=new Zn,mo=new P,go=new P,vo=new P,Ls=new P,Ds=new P,aa=new P,Gl=new P,qh=new P,Yh=new P,oa=new P;function cp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){oa.fromArray(n,s);let o=r.x*Math.abs(oa.x)+r.y*Math.abs(oa.y)+r.z*Math.abs(oa.z),l=e.dot(oa),c=t.dot(oa),h=i.dot(oa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var SM=new Zn,Hl=new P,hp=new P,ri=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):SM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hl.subVectors(e,this.center);let t=Hl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hl.copy(e.center).add(hp)),this.expandByPoint(Hl.copy(e.center).sub(hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yr=new P,up=new P,Zh=new P,Us=new P,fp=new P,Kh=new P,dp=new P,zs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){up.copy(e).add(t).multiplyScalar(.5),Zh.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(up);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Zh),o=Us.dot(this.direction),l=-Us.dot(Zh),c=Us.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(up).addScaledVector(Zh,f),d}intersectSphere(e,t){Yr.subVectors(e.center,this.origin);let i=Yr.dot(this.direction),r=Yr.dot(Yr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,i,r,s){fp.subVectors(t,e),Kh.subVectors(i,e),dp.crossVectors(fp,Kh);let a=this.direction.dot(dp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Us.subVectors(this.origin,e);let l=o*this.direction.dot(Kh.crossVectors(Us,Kh));if(l<0)return null;let c=o*this.direction.dot(fp.cross(Us));if(c<0||l+c>a)return null;let h=-o*Us.dot(dp);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,p)}set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/xo.setFromMatrixColumn(e,0).length(),s=1/xo.setFromMatrixColumn(e,1).length(),a=1/xo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(TM,e,AM)}lookAt(e,t,i){let r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Ns.crossVectors(i,Ei),Ns.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Ns.crossVectors(i,Ei)),Ns.normalize(),$h.crossVectors(Ei,Ns),r[0]=Ns.x,r[4]=$h.x,r[8]=Ei.x,r[1]=Ns.y,r[5]=$h.y,r[9]=Ei.y,r[2]=Ns.z,r[6]=$h.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],x=i[7],y=i[11],S=i[15],w=r[0],T=r[4],C=r[8],b=r[12],M=r[1],R=r[5],O=r[9],D=r[13],N=r[2],G=r[6],V=r[10],H=r[14],W=r[3],Y=r[7],te=r[11],$=r[15];return s[0]=a*w+o*M+l*N+c*W,s[4]=a*T+o*R+l*G+c*Y,s[8]=a*C+o*O+l*V+c*te,s[12]=a*b+o*D+l*H+c*$,s[1]=h*w+u*M+f*N+d*W,s[5]=h*T+u*R+f*G+d*Y,s[9]=h*C+u*O+f*V+d*te,s[13]=h*b+u*D+f*H+d*$,s[2]=g*w+v*M+p*N+m*W,s[6]=g*T+v*R+p*G+m*Y,s[10]=g*C+v*O+p*V+m*te,s[14]=g*b+v*D+p*H+m*$,s[3]=_*w+x*M+y*N+S*W,s[7]=_*T+x*R+y*G+S*Y,s[11]=_*C+x*O+y*V+S*te,s[15]=_*b+x*D+y*H+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*o*f+i*c*f+r*o*d-i*l*d)+v*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*h-s*l*h)+p*(+t*c*u-t*o*d-s*a*u+i*a*d+s*o*h-i*c*h)+m*(-r*o*h-t*l*u+t*o*f+r*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=u*p*c-v*f*c+v*l*d-o*p*d-u*l*m+o*f*m,x=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*m+a*u*m,S=g*u*l-h*v*l-g*o*f+a*v*f+h*o*p-a*u*p,w=t*_+i*x+r*y+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(v*f*s-u*p*s-v*r*d+i*p*d+u*r*m-i*f*m)*T,e[2]=(o*p*s-v*l*s+v*r*c-i*p*c-o*r*m+i*l*m)*T,e[3]=(u*l*s-o*f*s-u*r*c+i*f*c+o*r*d-i*l*d)*T,e[4]=x*T,e[5]=(h*p*s-g*f*s+g*r*d-t*p*d-h*r*m+t*f*m)*T,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*m-t*l*m)*T,e[7]=(a*f*s-h*l*s+h*r*c-t*f*c-a*r*d+t*l*d)*T,e[8]=y*T,e[9]=(g*u*s-h*v*s-g*i*d+t*v*d+h*i*m-t*u*m)*T,e[10]=(a*v*s-g*o*s+g*i*c-t*v*c-a*i*m+t*o*m)*T,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*d-t*o*d)*T,e[12]=S*T,e[13]=(h*v*r-g*u*r+g*i*f-t*v*f-h*i*p+t*u*p)*T,e[14]=(g*o*r-a*v*r-g*i*l+t*v*l+a*i*p-t*o*p)*T,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*f+t*o*f)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,v=a*h,p=a*u,m=o*u,_=l*c,x=l*h,y=l*u,S=i.x,w=i.y,T=i.z;return r[0]=(1-(v+m))*S,r[1]=(d+y)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(f+m))*w,r[6]=(p+_)*w,r[7]=0,r[8]=(g+x)*T,r[9]=(p-_)*T,r[10]=(1-(f+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=xo.set(r[0],r[1],r[2]).length(),a=xo.set(r[4],r[5],r[6]).length(),o=xo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],er.copy(this);let c=1/s,h=1/a,u=1/o;return er.elements[0]*=c,er.elements[1]*=c,er.elements[2]*=c,er.elements[4]*=h,er.elements[5]*=h,er.elements[6]*=h,er.elements[8]*=u,er.elements[9]*=u,er.elements[10]*=u,t.setFromRotationMatrix(er),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=yr){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(o===yr)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===tc)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=yr){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),f=(t+e)*c,d=(i+r)*h,g,v;if(o===yr)g=(a+s)*u,v=-2*u;else if(o===tc)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xo=new P,er=new ke,TM=new P(0,0,0),AM=new P(1,1,1),Ns=new P,$h=new P,Ei=new P,_v=new ke,Mv=new Et,yn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _v.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_v,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mv.setFromEuler(this),this.setFromQuaternion(Mv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},EM=0,bv=new P,yo=new Et,Zr=new ke,jh=new P,Wl=new P,CM=new P,RM=new Et,wv=new P(1,0,0),Sv=new P(0,1,0),Tv=new P(0,0,1),Av={type:"added"},IM={type:"removed"},_o={type:"childadded",child:null},pp={type:"childremoved",child:null},Lt=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new yn,i=new Et,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new rt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(wv,e)}rotateY(e){return this.rotateOnAxis(Sv,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,t){return bv.copy(e).applyQuaternion(this.quaternion),this.position.add(bv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wv,e)}translateY(e){return this.translateOnAxis(Sv,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jh.copy(e):jh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(Wl,jh,this.up):Zr.lookAt(jh,Wl,this.up),this.quaternion.setFromRotationMatrix(Zr),r&&(Zr.extractRotation(r.matrixWorld),yo.setFromRotationMatrix(Zr),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Av),_o.child=e,this.dispatchEvent(_o),_o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IM),pp.child=e,this.dispatchEvent(pp),pp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Av),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wl,e,CM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wl,RM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tr=new P,Kr=new P,mp=new P,$r=new P,Mo=new P,bo=new P,Ev=new P,gp=new P,vp=new P,xp=new P,yp=new xt,_p=new xt,Mp=new xt,vr=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tr.subVectors(e,t),r.cross(tr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tr.subVectors(r,t),Kr.subVectors(i,t),mp.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(Kr),l=tr.dot(mp),c=Kr.dot(Kr),h=Kr.dot(mp),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$r)===null?!1:$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,$r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$r.x),l.addScaledVector(a,$r.y),l.addScaledVector(o,$r.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return yp.setScalar(0),_p.setScalar(0),Mp.setScalar(0),yp.fromBufferAttribute(e,t),_p.fromBufferAttribute(e,i),Mp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yp,s.x),a.addScaledVector(_p,s.y),a.addScaledVector(Mp,s.z),a}static isFrontFacing(e,t,i,r){return tr.subVectors(i,t),Kr.subVectors(e,t),tr.cross(Kr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Kr.subVectors(this.a,this.b),tr.cross(Kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Mo.subVectors(r,i),bo.subVectors(s,i),gp.subVectors(e,i);let l=Mo.dot(gp),c=bo.dot(gp);if(l<=0&&c<=0)return t.copy(i);vp.subVectors(e,r);let h=Mo.dot(vp),u=bo.dot(vp);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Mo,a);xp.subVectors(e,s);let d=Mo.dot(xp),g=bo.dot(xp);if(g>=0&&d<=g)return t.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(bo,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Ev.subVectors(s,r),o=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Ev,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(Mo,a).addScaledVector(bo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Jh={h:0,s:0,l:0};function bp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=fm(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=bp(a,s,e+1/3),this.g=bp(a,s,e),this.b=bp(a,s,e-1/3)}return vt.toWorkingColorSpace(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=Y1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return vt.fromWorkingColorSpace(ii.copy(this),e),Math.round(lt(ii.r*255,0,255))*65536+Math.round(lt(ii.g*255,0,255))*256+Math.round(lt(ii.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(ii.copy(this),t);let i=ii.r,r=ii.g,s=ii.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=tn){vt.fromWorkingColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,r=ii.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(Jh);let i=Ql(Fs.h,Jh.h,t),r=Ql(Fs.s,Jh.s,t),s=Ql(Fs.l,Jh.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ee;Ee.NAMES=Y1;var PM=0,si=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PM++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=fa,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Su,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fa&&(i.blending=this.blending),this.side!==rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wu&&(i.blendSrc=this.blendSrc),this.blendDst!==Su&&(i.blendDst=this.blendDst),this.blendEquation!==Bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ha&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ha&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ha&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=LM();function LM(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function DM(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=lt(n,-65504,65504),Jr.floatView[0]=n;let e=Jr.uint32View[0],t=e>>23&511;return Jr.baseTable[t]+((e&8388607)>>Jr.shiftTable[t])}function UM(n){let e=n>>10;return Jr.uint32View[0]=Jr.mantissaTable[Jr.offsetTable[e]+(n&1023)]+Jr.exponentTable[e],Jr.floatView[0]}var ic=class{static toHalfFloat(e){return DM(e)}static fromHalfFloat(e){return UM(e)}},Tn=new P,Qh=new Le,NM=0,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:NM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qh.fromBufferAttribute(this,t),Qh.applyMatrix3(e),this.setXY(t,Qh.x,Qh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}};var rc=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sc=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},FM=0,zi=new ke,wp=new Lt,wo=new P,Ci=new Zn,Xl=new Zn,kn=new P,Dt=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?sc:rc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return wp.lookAt(e),wp.updateMatrix(),this.applyMatrix4(wp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xl.setFromBufferAttribute(o),this.morphTargetsRelative?(kn.addVectors(Ci.min,Xl.min),Ci.expandByPoint(kn),kn.addVectors(Ci.max,Xl.max),Ci.expandByPoint(kn)):(Ci.expandByPoint(Xl.min),Ci.expandByPoint(Xl.max))}Ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)kn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(wo.fromBufferAttribute(e,c),kn.add(wo)),r=Math.max(r,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,f=new Le,d=new Le,g=new Le,v=new P,p=new P;function m(C,b,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[b].add(v),o[M].add(v),l[C].add(p),l[b].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],R=M.start,O=M.count;for(let D=R,N=R+O;D<N;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new P,y=new P,S=new P,w=new P;function T(C){S.fromBufferAttribute(r,C),w.copy(S);let b=o[C];x.copy(b),x.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(w,b);let R=y.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,b=_.length;C<b;++C){let M=_[C],R=M.start,O=M.count;for(let D=R,N=R+O;D<N;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cv=new ke,la=new zs,eu=new ri,Rv=new P,tu=new P,nu=new P,iu=new P,Sp=new P,ru=new P,Iv=new P,su=new P,at=class extends Lt{constructor(e=new Dt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ru.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Sp.fromBufferAttribute(u,e),a?ru.addScaledVector(Sp,h):ru.addScaledVector(Sp.sub(t),h))}t.add(ru)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),la.copy(e.ray).recast(e.near),!(eu.containsPoint(la.origin)===!1&&(la.intersectSphere(eu,Rv)===null||la.origin.distanceToSquared(Rv)>(e.far-e.near)**2))&&(Cv.copy(s).invert(),la.copy(e.ray).applyMatrix4(Cv),!(i.boundingBox!==null&&la.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let w=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);r=au(this,m,e,i,c,h,u,w,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);r=au(this,a,e,i,c,h,u,_,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let w=y,T=y+1,C=y+2;r=au(this,m,e,i,c,h,u,w,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,x=p+1,y=p+2;r=au(this,a,e,i,c,h,u,_,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function OM(n,e,t,i,r,s,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rr,o),l===null)return null;su.copy(o),su.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(su);return c<t.near||c>t.far?null:{distance:c,point:su.clone(),object:n}}function au(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,tu),n.getVertexPosition(l,nu),n.getVertexPosition(c,iu);let h=OM(n,e,t,i,tu,nu,iu,Iv);if(h){let u=new P;vr.getBarycoord(Iv,tu,nu,iu,u),r&&(h.uv=vr.getInterpolatedAttribute(r,o,l,c,u,new Le)),s&&(h.uv1=vr.getInterpolatedAttribute(s,o,l,c,u,new Le)),a&&(h.normal=vr.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};vr.getNormal(tu,nu,iu,f.normal),h.face=f,h.barycoord=u}return h}var ki=class n extends Dt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function g(v,p,m,_,x,y,S,w,T,C,b){let M=y/T,R=S/C,O=y/2,D=S/2,N=w/2,G=T+1,V=C+1,H=0,W=0,Y=new P;for(let te=0;te<V;te++){let $=te*R-D;for(let le=0;le<G;le++){let ue=le*M-O;Y[v]=ue*_,Y[p]=$*x,Y[m]=N,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(le/T),u.push(1-te/C),H+=1}}for(let te=0;te<C;te++)for(let $=0;$<T;$++){let le=f+$+G*te,ue=f+$+G*(te+1),X=f+($+1)+G*(te+1),ne=f+($+1)+G*te;l.push(le,ue,ne),l.push(ue,X,ne),W+=6}o.addGroup(d,W,b),d+=W,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Na(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let i=Na(n[t]);for(let r in i)e[r]=i[r]}return e}function BM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Z1={clone:Na,merge:li},zM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zM,this.fragmentShader=kM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=BM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ac=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new P,Pv=new Le,Lv=new Le,xn=class extends ac{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Pv,Lv),t.subVectors(Lv,Pv)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},So=-90,To=1,Ru=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(So,To,e,t);r.layers=this.layers,this.add(r);let s=new xn(So,To,e,t);s.layers=this.layers,this.add(s);let a=new xn(So,To,e,t);a.layers=this.layers,this.add(a);let o=new xn(So,To,e,t);o.layers=this.layers,this.add(o);let l=new xn(So,To,e,t);l.layers=this.layers,this.add(l);let c=new xn(So,To,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===yr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oc=class extends An{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Pa,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Iu=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new oc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:hs});s.uniforms.tEquirect.value=t;let a=new at(r,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=Kt),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},fn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ui=new P,ks=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vs=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ao,ql=new P,Eo=new P,Co=new P,Ro=new Le,Yl=new Le,K1=new ke,ou=new P,Zl=new P,lu=new P,Dv=new Le,Tp=new Le,Uv=new Le,ya=class extends Lt{constructor(e=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xa(t,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new ks(i,3,0,!1)),Ao.setAttribute("uv",new ks(i,2,3,!1))}this.geometry=Ao,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Eo.setFromMatrixScale(this.matrixWorld),K1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-Co.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;cu(ou.set(-.5,-.5,0),Co,a,Eo,r,s),cu(Zl.set(.5,-.5,0),Co,a,Eo,r,s),cu(lu.set(.5,.5,0),Co,a,Eo,r,s),Dv.set(0,0),Tp.set(1,0),Uv.set(1,1);let o=e.ray.intersectTriangle(ou,Zl,lu,!1,ql);if(o===null&&(cu(Zl.set(-.5,.5,0),Co,a,Eo,r,s),Tp.set(0,1),o=e.ray.intersectTriangle(ou,lu,Zl,!1,ql),o===null))return;let l=e.ray.origin.distanceTo(ql);l<e.near||l>e.far||t.push({distance:l,point:ql.clone(),uv:vr.getInterpolation(ql,ou,Zl,lu,Dv,Tp,Uv,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function cu(n,e,t,i,r,s){Ro.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Yl.x=s*Ro.x-r*Ro.y,Yl.y=r*Ro.x+s*Ro.y):Yl.copy(Ro),n.copy(e),n.x+=Yl.x,n.y+=Yl.y,n.applyMatrix4(K1)}var Nv=new P,Fv=new xt,Ov=new xt,GM=new P,Bv=new ke,hu=new P,Ap=new ri,zv=new ke,Ep=new zs,cc=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fp,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hu),this.boundingBox.expandByPoint(hu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hu),this.boundingSphere.expandByPoint(hu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ap.copy(this.boundingSphere),Ap.applyMatrix4(r),e.ray.intersectsSphere(Ap)!==!1&&(zv.copy(r).invert(),Ep.copy(e.ray).applyMatrix4(zv),!(this.boundingBox!==null&&Ep.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ep)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===P1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Fv.fromBufferAttribute(r.attributes.skinIndex,e),Ov.fromBufferAttribute(r.attributes.skinWeight,e),Nv.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Ov.getComponent(s);if(a!==0){let o=Fv.getComponent(s);Bv.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(GM.copy(Nv).applyMatrix4(Bv),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends An{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Pn,h=Pn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kv=new ke,HM=new ke,hc=class n{constructor(e=[],t=[]){this.uuid=ir(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:HM;kv.multiplyMatrices(o,t[s]),kv.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Mi(t,e,e,mi,Gi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Bo),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},bi=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Io=new ke,Vv=new ke,uu=[],Gv=new Zn,WM=new ke,Kl=new at,$l=new ri,Vn=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,WM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),Gv.copy(e.boundingBox).applyMatrix4(Io),this.boundingBox.union(Gv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),$l.copy(e.boundingSphere).applyMatrix4(Io),this.boundingSphere.union($l)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Kl.geometry=this.geometry,Kl.material=this.material,Kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(i),e.ray.intersectsSphere($l)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Io),Vv.multiplyMatrices(i,Io),Kl.matrixWorld=Vv,Kl.raycast(e,uu);for(let a=0,o=uu.length;a<o;a++){let l=uu[a];l.instanceId=s,l.object=this,t.push(l)}uu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(r*this.count),r,this.count,rf,Gi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cp=new P,XM=new P,qM=new rt,gr=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Cp.subVectors(i,t).cross(XM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Cp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qM.getNormalMatrix(e),r=this.coplanarPoint(Cp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ca=new ri,fu=new P,zo=class{constructor(e=new gr,t=new gr,i=new gr,r=new gr,s=new gr,a=new gr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yr){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],v=r[10],p=r[11],m=r[12],_=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,p-d,y-m).normalize(),i[1].setComponents(l+s,f+c,p+d,y+m).normalize(),i[2].setComponents(l+a,f+h,p+g,y+_).normalize(),i[3].setComponents(l-a,f-h,p-g,y-_).normalize(),i[4].setComponents(l-o,f-u,p-v,y-x).normalize(),t===yr)i[5].setComponents(l+o,f+u,p+v,y+x).normalize();else if(t===tc)i[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){return ca.center.set(0,0,0),ca.radius=.7071067811865476,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(fu.x=r.normal.x>0?e.max.x:e.min.x,fu.y=r.normal.y>0?e.max.y:e.min.y,fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var is=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pu=new P,Lu=new P,Hv=new ke,jl=new zs,du=new ri,Rp=new P,Wv=new P,rs=class extends Lt{constructor(e=new Dt,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Pu.fromBufferAttribute(t,r-1),Lu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Pu.distanceTo(Lu);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),du.copy(i.boundingSphere),du.applyMatrix4(r),du.radius+=s,e.ray.intersectsSphere(du)===!1)return;Hv.copy(r).invert(),jl.copy(e.ray).applyMatrix4(Hv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),_=h.getX(v+1),x=pu(this,e,jl,l,m,_,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=pu(this,e,jl,l,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=pu(this,e,jl,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=pu(this,e,jl,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function pu(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(Pu.fromBufferAttribute(o,r),Lu.fromBufferAttribute(o,s),t.distanceSqToSegment(Pu,Lu,Rp,Wv)>i)return;Rp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rp);if(!(c<e.near||c>e.far))return{distance:c,point:Wv.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Xv=new P,qv=new P,_a=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Xv.fromBufferAttribute(t,r),qv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Xv.distanceTo(qv);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uc=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ko=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yv=new ke,Vp=new zs,mu=new ri,gu=new P,fc=class extends Lt{constructor(e=new Dt,t=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mu.copy(i.boundingSphere),mu.applyMatrix4(r),mu.radius+=s,e.ray.intersectsSphere(mu)===!1)return;Yv.copy(r).invert(),Vp.copy(e.ray).applyMatrix4(Yv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let p=c.getX(g);gu.fromBufferAttribute(u,p),Zv(gu,p,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)gu.fromBufferAttribute(u,g),Zv(gu,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Zv(n,e,t,i,r,s,a){let o=Vp.distanceSqToPoint(n);if(o<t){let l=new P;Vp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var dc=class extends An{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pn,this.minFilter=Pn,this.generateMipmaps=!1,this.needsUpdate=!0}};var di=class extends An{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends An{constructor(e,t,i,r,s,a,o,l,c,h=ua){if(h!==ua&&h!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ua&&(i=Gs),i===void 0&&h===pa&&(i=Ua),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new No(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Du=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,r=[],s=[],a=[],o=new P,l=new ke;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function mm(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var vu=new P,Ip=new mm,Pp=new mm,Lp=new mm,ba=class extends Du{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(vu.subVectors(r[0],r[1]).add(r[0]),c=vu);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(vu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ip.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Pp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Lp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Ip.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ip.calc(l),Pp.calc(l),Lp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ri=class n extends Dt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],p=i/2,m=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(d,2));function _(){let y=new P,S=new P,w=0,T=(t-e)/i;for(let C=0;C<=s;C++){let b=[],M=C/s,R=M*(t-e)+e;for(let O=0;O<=r;O++){let D=O/r,N=D*l+o,G=Math.sin(N),V=Math.cos(N);S.x=R*G,S.y=-M*i+p,S.z=R*V,u.push(S.x,S.y,S.z),y.set(G,T,V).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),b.push(g++)}v.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){let M=v[b][C],R=v[b+1][C],O=v[b+1][C+1],D=v[b][C+1];(e>0||b!==0)&&(h.push(M,R,D),w+=3),(t>0||b!==s-1)&&(h.push(R,O,D),w+=3)}c.addGroup(m,w,0),m+=w}function x(y){let S=g,w=new Le,T=new P,C=0,b=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let O=0;O<=r;O++){let N=O/r*l+o,G=Math.cos(N),V=Math.sin(N);T.x=b*V,T.y=p*M,T.z=b*G,u.push(T.x,T.y,T.z),f.push(0,M,0),w.x=G*.5+.5,w.y=V*.5*M+.5,d.push(w.x,w.y),g++}for(let O=0;O<r;O++){let D=S+O,N=R+O;y===!0?h.push(N,N+1,D):h.push(N+1,N,D),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class n extends Ri{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pc=class n extends Dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new P,y=new P,S=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],y),d(t[w+2],S),l(x,y,S,_)}function l(_,x,y,S){let w=S+1,T=[];for(let C=0;C<=w;C++){T[C]=[];let b=_.clone().lerp(y,C/w),M=x.clone().lerp(y,C/w),R=w-C;for(let O=0;O<=R;O++)O===0&&C===w?T[C][O]=b:T[C][O]=b.clone().lerp(M,O/R)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function c(_){let x=new P;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(_),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){let _=new P;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let y=p(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(y,1-S)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],y=a[_+2],S=a[_+4],w=Math.max(x,y,S),T=Math.min(x,y,S);w>.9&&T<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let _=new P,x=new P,y=new P,S=new P,w=new Le,T=new Le,C=new Le;for(let b=0,M=0;b<s.length;b+=9,M+=6){_.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),S.copy(_).add(x).add(y).divideScalar(3);let R=p(S);v(w,M+0,_,R),v(T,M+2,x,R),v(C,M+4,y,R)}}function v(_,x,y,S){S<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var xu=new P,yu=new P,Dp=new P,_u=new vr,mc=class extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Po*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:m}=_u;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),_u.getNormal(Dp),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],S=u[x],w=_u[h[_]],T=_u[h[x]],C=`${y}_${S}`,b=`${S}_${y}`;b in f&&f[b]?(Dp.dot(f[b].normal)<=s&&(d.push(w.x,w.y,w.z),d.push(T.x,T.y,T.z)),f[b]=null):C in f||(f[C]={index0:c[_],index1:c[x],normal:Dp.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:p}=f[g];xu.fromBufferAttribute(o,v),yu.fromBufferAttribute(o,p),d.push(xu.x,xu.y,xu.z),d.push(yu.x,yu.y,yu.z)}this.setAttribute("position",new At(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var gc=class n extends pc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vc=class n extends pc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends Dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let x=0;x<c;x++){let y=x*u-s;g.push(y,-_,0),v.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let x=_+c*m,y=_+c*(m+1),S=_+1+c*(m+1),w=_+1+c*m;d.push(x,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class n extends Dt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/r,d=new P,g=new Le;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let m=s+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){let p=v*(i+1);for(let m=0;m<i;m++){let _=m+p,x=_,y=_+i+1,S=_+i+2,w=_+1;o.push(x,y,w),o.push(y,S,w)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ss=class n extends Dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let _=[],x=m/i,y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(w+y,1-x),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let x=h[m][_+1],y=h[m][_],S=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&d.push(x,y,w),(m!==i-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class n extends Dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let v=g/r*s,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,_=(r+1)*d+g;a.push(v,p,_),a.push(p,m,_)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ai=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uf,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wi=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xc=class extends si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uf,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Uu=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mu(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function YM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ZM(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Kv(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function $1(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}var as=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fu=class extends as{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bp:s=e,o=2*t-i;break;case zp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bp:a=e,l=2*i-t;break;case zp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+_*a[c+S]+x*a[l+S]+y*a[u+S];return s}},Ou=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Bu=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mu(t,this.TimeBufferType),this.values=Mu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mu(e.times,Array),values:Mu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case bu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&YM(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=ga;var os=class extends Ii{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ma;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Ii{};yc.prototype.ValueTypeName="color";var _r=class extends Ii{};_r.prototype.ValueTypeName="number";var zu=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Et.slerpFlat(s,0,a,c-o,a,c,l);return s}},Mr=class extends Ii{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Ii{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ma;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Ii{};br.prototype.ValueTypeName="vector";var _c=class{constructor(e="",t=-1,i=[],r=L1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=ir(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push($M(i[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Ii.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=ZM(l);l=Kv(l,1,h),c=Kv(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new _r(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,v){if(d.length!==0){let p=[],m=[];$1(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let p=[],m=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];p.push(x.time),m.push(x.morphTarget===v?1:0)}r.push(new _r(".morphTargetInfluence["+v+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";i(br,d+".position",f,"pos",r),i(Mr,d+".quaternion",f,"rot",r),i(br,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function KM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return br;case"color":return yc;case"quaternion":return Mr;case"bool":case"boolean":return os;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $M(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=KM(n.type);if(n.times===void 0){let t=[],i=[];$1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Qr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ku=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},j1=new ku,wr=class{constructor(e){this.manager=e!==void 0?e:j1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr={},Gp=class extends Error{constructor(e,t){super(e),this.response=t}},Vo=class extends wr{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Qr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(jr[e]!==void 0){jr[e].push({onLoad:t,onProgress:i,onError:r});return}jr[e]=[],jr[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=jr[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:x,value:y})=>{if(x)m.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,T=h.length;w<T;w++){let C=h[w];C.onProgress&&C.onProgress(S)}m.enqueue(y),_()}},x=>{m.error(x)})}}});return new Response(p)}else throw new Gp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Qr.add(e,c);let h=jr[e];delete jr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=jr[e];if(h===void 0)throw this.manager.itemError(e),c;delete jr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Vu=class extends wr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Qr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Uo("img");function l(){h(),Qr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Aa=class extends wr{constructor(e){super(e)}load(e,t,i,r){let s=new An,a=new Vu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ea=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mc=class extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Up=new ke,$v=new P,jv=new P,bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$v.setFromMatrixPosition(e.matrixWorld),t.position.copy($v),jv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jv),t.updateMatrixWorld(),Up.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Up),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Up)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hp=class extends bc{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=va*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wc=class extends Ea{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jv=new ke,Jl=new P,Np=new P,Wp=class extends bc{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Jl.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jl),Np.copy(i.position),Np.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Np),i.updateMatrixWorld(),r.makeTranslation(-Jl.x,-Jl.y,-Jl.z),Jv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jv)}},Ca=class extends Ea{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sr=class extends ac{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xp=class extends bc{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Xp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ia=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sc=class extends wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Qr.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Qr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Qr.add(e,l),s.manager.itemStart(e)}};var Gu=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},Tc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qv(){return performance.now()}var gm="\\[\\]\\.:\\/",jM=new RegExp("["+gm+"]","g"),vm="[^"+gm+"]",JM="[^"+gm.replace("\\.","")+"]",QM=/((?:WC+[\/:])*)/.source.replace("WC",vm),eb=/(WCOD+)?/.source.replace("WCOD",JM),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vm),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vm),ib=new RegExp("^"+QM+eb+tb+nb+"$"),rb=["material","materials","bones","map"],qp=class{constructor(e,t,i){let r=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jM,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);rb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=qp;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U3=new Float32Array(1);var e1=new ke,Ac=class{constructor(e,t,i=0,r=1/0){this.ray=new zs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return e1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(e1),this}intersectObject(e,t=!0,i=[]){return Yp(e,this,i,t),i.sort(t1),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Yp(e[r],this,i,t);return i.sort(t1),i}};function t1(n,e){return n.distance-e.distance}function Yp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Yp(s[a],e,t,!0)}}function xm(n,e,t,i){let r=sb(i);switch(t){case im:return n*e;case sm:return n*e;case am:return n*e*2;case rf:return n*e/r.components*r.byteLength;case sf:return n*e/r.components*r.byteLength;case om:return n*e*2/r.components*r.byteLength;case af:return n*e*2/r.components*r.byteLength;case rm:return n*e*3/r.components*r.byteLength;case mi:return n*e*4/r.components*r.byteLength;case of:return n*e*4/r.components*r.byteLength;case Cc:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cf:case uf:return Math.max(n,16)*Math.max(e,8)/4;case lf:case hf:return Math.max(n,8)*Math.max(e,8)/2;case ff:case df:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _f:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Af:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Rf:case If:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lm:case Pf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lf:case Df:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sb(n){switch(n){case Vi:case em:return{byteLength:1,components:1};case Wo:case tm:case Tr:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case Gs:case ef:case Gi:return{byteLength:4,components:1};case nm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Mx(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ob(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var lb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cb=`#ifdef USE_ALPHAHASH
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
#endif`,hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ub=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pb=`#ifdef USE_AOMAP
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
#endif`,mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gb=`#ifdef USE_BATCHING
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
#endif`,vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_b=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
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
#endif`,bb=`#ifdef USE_BUMPMAP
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
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pb=`#define PI 3.141592653589793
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
} // validated`,Lb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Db=`vec3 transformedNormal = objectNormal;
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
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bb="gl_FragColor = linearToOutputTexel( gl_FragColor );",zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qb=`uniform bool receiveShadow;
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
#endif`,ew=`#ifdef USE_ENVMAP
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
#endif`,tw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sw=`PhysicalMaterial material;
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
#endif`,aw=`struct PhysicalMaterial {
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
}`,ow=`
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
#endif`,lw=`#if defined( RE_IndirectDiffuse )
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
#endif`,cw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hw=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uw=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vw=`#if defined( USE_POINTS_UV )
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
#endif`,xw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_w=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ww=`#ifdef USE_MORPHTARGETS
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
#endif`,Sw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Aw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iw=`#ifdef USE_NORMALMAP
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
#endif`,Pw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ww=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qw=`float getShadowMask() {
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
}`,Yw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zw=`#ifdef USE_SKINNING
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
#endif`,Kw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$w=`#ifdef USE_SKINNING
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
#endif`,jw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tS=`#ifdef USE_TRANSMISSION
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
#endif`,nS=`#ifdef USE_TRANSMISSION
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
#endif`,iS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lS=`uniform sampler2D t2D;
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`#include <common>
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
}`,pS=`#if DEPTH_PACKING == 3200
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
}`,mS=`#define DISTANCE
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
}`,gS=`#define DISTANCE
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
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`uniform float scale;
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
}`,_S=`uniform vec3 diffuse;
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
}`,MS=`#include <common>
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
}`,bS=`uniform vec3 diffuse;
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
}`,wS=`#define LAMBERT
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
}`,SS=`#define LAMBERT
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
}`,TS=`#define MATCAP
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
}`,AS=`#define MATCAP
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
}`,ES=`#define NORMAL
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
}`,CS=`#define NORMAL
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
}`,RS=`#define PHONG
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
}`,IS=`#define PHONG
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
}`,PS=`#define STANDARD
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
}`,LS=`#define STANDARD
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
}`,DS=`#define TOON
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
}`,US=`#define TOON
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
}`,NS=`uniform float size;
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
}`,FS=`uniform vec3 diffuse;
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
}`,OS=`#include <common>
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
}`,BS=`uniform vec3 color;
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
}`,zS=`uniform float rotation;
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
}`,kS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:lb,alphahash_pars_fragment:cb,alphamap_fragment:hb,alphamap_pars_fragment:ub,alphatest_fragment:fb,alphatest_pars_fragment:db,aomap_fragment:pb,aomap_pars_fragment:mb,batching_pars_vertex:gb,batching_vertex:vb,begin_vertex:xb,beginnormal_vertex:yb,bsdfs:_b,iridescence_fragment:Mb,bumpmap_pars_fragment:bb,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Sb,clipping_planes_pars_vertex:Tb,clipping_planes_vertex:Ab,color_fragment:Eb,color_pars_fragment:Cb,color_pars_vertex:Rb,color_vertex:Ib,common:Pb,cube_uv_reflection_fragment:Lb,defaultnormal_vertex:Db,displacementmap_pars_vertex:Ub,displacementmap_vertex:Nb,emissivemap_fragment:Fb,emissivemap_pars_fragment:Ob,colorspace_fragment:Bb,colorspace_pars_fragment:zb,envmap_fragment:kb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:Gb,envmap_pars_vertex:Hb,envmap_physical_pars_fragment:ew,envmap_vertex:Wb,fog_vertex:Xb,fog_pars_vertex:qb,fog_fragment:Yb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:$b,lights_lambert_fragment:jb,lights_lambert_pars_fragment:Jb,lights_pars_begin:Qb,lights_toon_fragment:tw,lights_toon_pars_fragment:nw,lights_phong_fragment:iw,lights_phong_pars_fragment:rw,lights_physical_fragment:sw,lights_physical_pars_fragment:aw,lights_fragment_begin:ow,lights_fragment_maps:lw,lights_fragment_end:cw,logdepthbuf_fragment:hw,logdepthbuf_pars_fragment:uw,logdepthbuf_pars_vertex:fw,logdepthbuf_vertex:dw,map_fragment:pw,map_pars_fragment:mw,map_particle_fragment:gw,map_particle_pars_fragment:vw,metalnessmap_fragment:xw,metalnessmap_pars_fragment:yw,morphinstance_vertex:_w,morphcolor_vertex:Mw,morphnormal_vertex:bw,morphtarget_pars_vertex:ww,morphtarget_vertex:Sw,normal_fragment_begin:Tw,normal_fragment_maps:Aw,normal_pars_fragment:Ew,normal_pars_vertex:Cw,normal_vertex:Rw,normalmap_pars_fragment:Iw,clearcoat_normal_fragment_begin:Pw,clearcoat_normal_fragment_maps:Lw,clearcoat_pars_fragment:Dw,iridescence_pars_fragment:Uw,opaque_fragment:Nw,packing:Fw,premultiplied_alpha_fragment:Ow,project_vertex:Bw,dithering_fragment:zw,dithering_pars_fragment:kw,roughnessmap_fragment:Vw,roughnessmap_pars_fragment:Gw,shadowmap_pars_fragment:Hw,shadowmap_pars_vertex:Ww,shadowmap_vertex:Xw,shadowmask_pars_fragment:qw,skinbase_vertex:Yw,skinning_pars_vertex:Zw,skinning_vertex:Kw,skinnormal_vertex:$w,specularmap_fragment:jw,specularmap_pars_fragment:Jw,tonemapping_fragment:Qw,tonemapping_pars_fragment:eS,transmission_fragment:tS,transmission_pars_fragment:nS,uv_pars_fragment:iS,uv_pars_vertex:rS,uv_vertex:sS,worldpos_vertex:aS,background_vert:oS,background_frag:lS,backgroundCube_vert:cS,backgroundCube_frag:hS,cube_vert:uS,cube_frag:fS,depth_vert:dS,depth_frag:pS,distanceRGBA_vert:mS,distanceRGBA_frag:gS,equirect_vert:vS,equirect_frag:xS,linedashed_vert:yS,linedashed_frag:_S,meshbasic_vert:MS,meshbasic_frag:bS,meshlambert_vert:wS,meshlambert_frag:SS,meshmatcap_vert:TS,meshmatcap_frag:AS,meshnormal_vert:ES,meshnormal_frag:CS,meshphong_vert:RS,meshphong_frag:IS,meshphysical_vert:PS,meshphysical_frag:LS,meshtoon_vert:DS,meshtoon_frag:US,points_vert:NS,points_frag:FS,shadow_vert:OS,shadow_frag:BS,sprite_vert:zS,sprite_frag:kS},me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ar={basic:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:li([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:li([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:li([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:li([me.points,me.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:li([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:li([me.common,me.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:li([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:li([me.sprite,me.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:li([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:li([me.lights,me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ar.physical={uniforms:li([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Nf={r:0,b:0,g:0},Fa=new yn,VS=new ke;function GS(n,e,t,i,r,s,a){let o=new Ee(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,S=g(x);S===null?m(o,l):S&&S.isColor&&(m(S,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Ec)?(h===void 0&&(h=new at(new ki(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Na(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Fa.copy(y.backgroundRotation),Fa.x*=-1,Fa.y*=-1,Fa.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fa.y*=-1,Fa.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(VS.makeRotationFromEuler(Fa)),h.material.toneMapped=vt.getTransfer(S.colorSpace)!==Ht,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new at(new nn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Na(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=vt.getTransfer(S.colorSpace)!==Ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Nf,pm(n)),i.buffers.color.setClear(Nf.r,Nf.g,Nf.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:v,addToRenderList:p,dispose:_}}function HS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(M,R,O,D,N){let G=!1,V=u(D,O,R);s!==V&&(s=V,c(s.object)),G=d(M,D,O,N),G&&g(M,D,O,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(M,R,O,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,R,O){let D=O.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let G=N[R.id];G===void 0&&(G={},N[R.id]=G);let V=G[D];return V===void 0&&(V=f(l()),G[D]=V),V}function f(M){let R=[],O=[],D=[];for(let N=0;N<t;N++)R[N]=0,O[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,R,O,D){let N=s.attributes,G=R.attributes,V=0,H=O.getAttributes();for(let W in H)if(H[W].location>=0){let te=N[W],$=G[W];if($===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),te===void 0||te.attribute!==$||$&&te.data!==$.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function g(M,R,O,D){let N={},G=R.attributes,V=0,H=O.getAttributes();for(let W in H)if(H[W].location>=0){let te=G[W];te===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));let $={};$.attribute=te,te&&te.data&&($.data=te.data),N[W]=$,V++}s.attributes=N,s.attributesNum=V,s.index=D}function v(){let M=s.newAttributes;for(let R=0,O=M.length;R<O;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){let O=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;O[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),N[M]!==R&&(n.vertexAttribDivisor(M,R),N[M]=R)}function _(){let M=s.newAttributes,R=s.enabledAttributes;for(let O=0,D=R.length;O<D;O++)R[O]!==M[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function x(M,R,O,D,N,G,V){V===!0?n.vertexAttribIPointer(M,R,O,N,G):n.vertexAttribPointer(M,R,O,D,N,G)}function y(M,R,O,D){v();let N=D.attributes,G=O.getAttributes(),V=R.defaultAttributeValues;for(let H in G){let W=G[H];if(W.location>=0){let Y=N[H];if(Y===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let te=Y.normalized,$=Y.itemSize,le=e.get(Y);if(le===void 0)continue;let ue=le.buffer,X=le.type,ne=le.bytesPerElement,se=X===n.INT||X===n.UNSIGNED_INT||Y.gpuType===ef;if(Y.isInterleavedBufferAttribute){let Q=Y.data,pe=Q.stride,He=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let Te=0;Te<W.locationSize;Te++)m(W.location+Te,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<W.locationSize;Te++)p(W.location+Te);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Te=0;Te<W.locationSize;Te++)x(W.location+Te,$/W.locationSize,X,te,pe*ne,(He+$/W.locationSize*Te)*ne,se)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q,Y.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<W.locationSize;Q++)p(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Q=0;Q<W.locationSize;Q++)x(W.location+Q,$/W.locationSize,X,te,$*ne,$/W.locationSize*Q*ne,se)}}else if(V!==void 0){let te=V[H];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}_()}function S(){C();for(let M in i){let R=i[M];for(let O in R){let D=R[O];for(let N in D)h(D[N].object),delete D[N];delete R[O]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let O in R){let D=R[O];for(let N in D)h(D[N].object),delete D[N];delete R[O]}delete i[M.id]}function T(M){for(let R in i){let O=i[R];if(O[M.id]===void 0)continue;let D=O[M.id];for(let N in D)h(D[N].object),delete D[N];delete O[M.id]}}function C(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function WS(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function XS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==mi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Vi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Gi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function qS(n){let e=this,t=null,i=0,r=!1,s=!1,a=new gr,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let _=s?0:i,x=_*4,y=m.clippingState||null;l.value=y,y=h(g,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function YS(n){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Pa:o===Ju&&(a.mapping=La),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Go||o===Ju)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Iu(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Yo=4,J1=[.125,.215,.35,.446,.526,.582],za=20,ym=new sr,Q1=new Ee,_m=null,Mm=0,bm=0,wm=!1,Ba=(1+Math.sqrt(5))/2,qo=1/Ba,ex=[new P(-Ba,qo,0),new P(Ba,qo,0),new P(-qo,0,Ba),new P(qo,0,Ba),new P(0,Ba,-qo),new P(0,Ba,qo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ZS=new P,Bf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=ZS}=s;_m=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_m,Mm,bm),this._renderer.xr.enabled=wm,e.scissorTest=!1,Ff(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pa||e.mapping===La?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_m=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Tr,format:mi,colorSpace:Yn,depthBuffer:!1},r=tx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tx(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KS(s)),this._blurMaterial=$S(s,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,ym)}_sceneToCubeUV(e,t,i,r,s){let l=new xn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Q1),u.toneMapping=us,u.autoClear=!1;let g=new Mt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),v=new at(new ki,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(Q1),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let y=this._cubeSize;Ff(r,x*y,_>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Pa||e.mapping===La;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nx());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ff(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ym)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ex[(r-s-1)%ex.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*za-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):za;p>za&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${za}`);let m=[],_=0;for(let T=0;T<za;++T){let C=T/v,b=Math.exp(-C*C/2);m.push(b),T===0?_+=b:T<p&&(_+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let y=this._sizeLods[r],S=3*y*(r>x-Yo?r-x+Yo:0),w=4*(this._cubeSize-y);Ff(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,ym)}};function KS(n){let e=[],t=[],i=[],r=n,s=n-Yo+1+J1.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Yo?l=J1[a-n+Yo-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),x=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,C=w>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(b,v*g*w),x.set(f,p*g*w);let M=[w,w,w,w,w,w];y.set(M,m*g*w)}let S=new Dt;S.setAttribute("position",new ft(_,v)),S.setAttribute("uv",new ft(x,p)),S.setAttribute("faceIndex",new ft(y,m)),e.push(S),r>Yo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tx(n,e,t){let i=new _i(n,e,t);return i.texture.mapping=Ec,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ff(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $S(n,e,t){let i=new Float32Array(za),r=new P(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:za,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function nx(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function ix(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function jS(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Go||l===Ju,h=l===Pa||l===La;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Bf(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Bf(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function JS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function QS(n,e,t,i){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let S=_[x+0],w=_[x+1],T=_[x+2];f.push(S,w,w,T,T,S)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let S=x+0,w=x+1,T=x+2;f.push(S,w,w,T,T,S)}}else return;let p=new(dm(f)?sc:rc)(f,1);p.version=v;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function e2(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function u(f,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*v[_];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function n2(n,e,t){let i=new WeakMap,r=new xt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),T=new nc(w,y,S,u);T.type=Gi,T.needsUpdate=!0;let C=x*4;for(let M=0;M<u;M++){let R=p[M],O=m[M],D=_[M],N=y*S*4*M;for(let G=0;G<R.count;G++){let V=G*C;d===!0&&(r.fromBufferAttribute(R,G),w[N+V+0]=r.x,w[N+V+1]=r.y,w[N+V+2]=r.z,w[N+V+3]=0),g===!0&&(r.fromBufferAttribute(O,G),w[N+V+4]=r.x,w[N+V+5]=r.y,w[N+V+6]=r.z,w[N+V+7]=0),v===!0&&(r.fromBufferAttribute(D,G),w[N+V+8]=r.x,w[N+V+9]=r.y,w[N+V+10]=r.z,w[N+V+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:T,size:new Le(y,S)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function i2(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var bx=new An,rx=new Ma(1,1),wx=new nc,Sx=new Cu,Tx=new oc,sx=[],ax=[],ox=new Float32Array(16),lx=new Float32Array(9),cx=new Float32Array(4);function Ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=sx[r];if(s===void 0&&(s=new Float32Array(r),sx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kf(n,e){let t=ax[e];t===void 0&&(t=new Int32Array(e),ax[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function l2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;cx.set(i),n.uniformMatrix2fv(this.addr,!1,cx),Dn(t,i)}}function c2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;lx.set(i),n.uniformMatrix3fv(this.addr,!1,lx),Dn(t,i)}}function h2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;ox.set(i),n.uniformMatrix4fv(this.addr,!1,ox),Dn(t,i)}}function u2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function d2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function m2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function y2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(rx.compareFunction=hm,s=rx):s=bx,t.setTexture2D(e||s,r)}function _2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sx,r)}function M2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Tx,r)}function b2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||wx,r)}function w2(n){switch(n){case 5126:return r2;case 35664:return s2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return h2;case 5124:case 35670:return u2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return b2}}function S2(n,e){n.uniform1fv(this.addr,e)}function T2(n,e){let t=Ko(e,this.size,2);n.uniform2fv(this.addr,t)}function A2(n,e){let t=Ko(e,this.size,3);n.uniform3fv(this.addr,t)}function E2(n,e){let t=Ko(e,this.size,4);n.uniform4fv(this.addr,t)}function C2(n,e){let t=Ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function R2(n,e){let t=Ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I2(n,e){let t=Ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function P2(n,e){n.uniform1iv(this.addr,e)}function L2(n,e){n.uniform2iv(this.addr,e)}function D2(n,e){n.uniform3iv(this.addr,e)}function U2(n,e){n.uniform4iv(this.addr,e)}function N2(n,e){n.uniform1uiv(this.addr,e)}function F2(n,e){n.uniform2uiv(this.addr,e)}function O2(n,e){n.uniform3uiv(this.addr,e)}function B2(n,e){n.uniform4uiv(this.addr,e)}function z2(n,e,t){let i=this.cache,r=e.length,s=kf(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||bx,s[a])}function k2(n,e,t){let i=this.cache,r=e.length,s=kf(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sx,s[a])}function V2(n,e,t){let i=this.cache,r=e.length,s=kf(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Tx,s[a])}function G2(n,e,t){let i=this.cache,r=e.length,s=kf(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||wx,s[a])}function H2(n){switch(n){case 5126:return S2;case 35664:return T2;case 35665:return A2;case 35666:return E2;case 35674:return C2;case 35675:return R2;case 35676:return I2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return D2;case 35669:case 35673:return U2;case 5125:return N2;case 36294:return F2;case 36295:return O2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return G2}}var Tm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w2(t.type)}},Am=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H2(t.type)}},Em=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Sm=/(\w+)(\])?(\[|\.)?/g;function hx(n,e){n.seq.push(e),n.map[e.id]=e}function W2(n,e,t){let i=n.name,r=i.length;for(Sm.lastIndex=0;;){let s=Sm.exec(i),a=Sm.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){hx(t,c===void 0?new Tm(o,n,e):new Am(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Em(o),hx(t,u)),t=u}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);W2(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function ux(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X2=37297,q2=0;function Y2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var fx=new rt;function Z2(n){vt._getMatrix(fx,vt.workingColorSpace,n);let e=`mat3( ${fx.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case ec:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Y2(n.getShaderSource(e),a)}else return r}function K2(n,e){let t=Z2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $2(n,e){let t;switch(e){case S1:t="Linear";break;case T1:t="Reinhard";break;case A1:t="Cineon";break;case E1:t="ACESFilmic";break;case R1:t="AgX";break;case I1:t="Neutral";break;case C1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Of=new P;function j2(){vt.getLuminanceCoefficients(Of);let n=Of.x.toFixed(4),e=Of.y.toFixed(4),t=Of.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function Q2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Uc(n){return n!==""}function px(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cm(n){return n.replace(tT,iT)}var nT=new Map;function iT(n,e){let t=ct[e];if(t===void 0){let i=nT.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cm(t)}var rT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(n){return n.replace(rT,sT)}function sT(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function aT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function oT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pa:case La:e="ENVMAP_TYPE_CUBE";break;case Ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lT(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===La&&(e="ENVMAP_MODE_REFRACTION"),e}function cT(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ju:e="ENVMAP_BLENDING_MULTIPLY";break;case b1:e="ENVMAP_BLENDING_MIX";break;case w1:e="ENVMAP_BLENDING_ADD";break}return e}function hT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uT(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=aT(t),c=oT(t),h=lT(t),u=cT(t),f=hT(t),d=J2(t),g=Q2(s),v=r.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uc).join(`
`),m.length>0&&(m+=`
`)):(p=[vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),m=[vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==us?"#define TONE_MAPPING":"",t.toneMapping!==us?ct.tonemapping_pars_fragment:"",t.toneMapping!==us?$2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,K2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uc).join(`
`)),a=Cm(a),a=px(a,t),a=mx(a,t),o=Cm(o),o=px(o,t),o=mx(o,t),a=gx(a),o=gx(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===um?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=_+p+a,y=_+m+o,S=ux(r,r.VERTEX_SHADER,x),w=ux(r,r.FRAGMENT_SHADER,y);r.attachShader(v,S),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(R){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(S).trim(),N=r.getShaderInfoLog(w).trim(),G=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,S,w);else{let H=dx(r,S,"vertex"),W=dx(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||N==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:D,prefix:p},fragmentShader:{log:N,prefix:m}})}r.deleteShader(S),r.deleteShader(w),C=new Zo(r,v),b=eT(r,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,X2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var fT=0,Rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Im(e),t.set(e,i)),i}},Im=class{constructor(e){this.id=fT++,this.code=e,this.usedTimes=0}};function dT(n,e,t,i,r,s,a){let o=new Fo,l=new Rm,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,R,O,D){let N=O.fog,G=D.geometry,V=b.isMeshStandardMaterial?O.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),W=H&&H.mapping===Ec?H.image.height:null,Y=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=te!==void 0?te.length:0,le=0;G.morphAttributes.position!==void 0&&(le=1),G.morphAttributes.normal!==void 0&&(le=2),G.morphAttributes.color!==void 0&&(le=3);let ue,X,ne,se;if(Y){let Vt=Ar[Y];ue=Vt.vertexShader,X=Vt.fragmentShader}else ue=b.vertexShader,X=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),se=l.getFragmentShaderID(b);let Q=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Ot=!!b.map,kt=!!b.matcap,it=!!H,U=!!b.aoMap,ei=!!b.lightMap,ut=!!b.bumpMap,gt=!!b.normalMap,Ne=!!b.displacementMap,en=!!b.emissiveMap,ze=!!b.metalnessMap,L=!!b.roughnessMap,A=b.anisotropy>0,Z=b.clearcoat>0,ie=b.dispersion>0,ae=b.iridescence>0,ee=b.sheen>0,Ue=b.transmission>0,xe=A&&!!b.anisotropyMap,Ce=Z&&!!b.clearcoatMap,St=Z&&!!b.clearcoatNormalMap,fe=Z&&!!b.clearcoatRoughnessMap,Re=ae&&!!b.iridescenceMap,Ye=ae&&!!b.iridescenceThicknessMap,je=ee&&!!b.sheenColorMap,Ie=ee&&!!b.sheenRoughnessMap,bt=!!b.specularMap,ot=!!b.specularColorMap,Jt=!!b.specularIntensityMap,B=Ue&&!!b.transmissionMap,ge=Ue&&!!b.thicknessMap,J=!!b.gradientMap,re=!!b.alphaMap,Me=b.alphaTest>0,_e=!!b.alphaHash,st=!!b.extensions,hn=us;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(hn=n.toneMapping);let ti={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:X,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Yn,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:kt,envMap:it,envMapMode:it&&H.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:ei,bumpMap:ut,normalMap:gt,displacementMap:f&&Ne,emissiveMap:en,normalMapObjectSpace:gt&&b.normalMapType===N1,normalMapTangentSpace:gt&&b.normalMapType===Uf,metalnessMap:ze,roughnessMap:L,anisotropy:A,anisotropyMap:xe,clearcoat:Z,clearcoatMap:Ce,clearcoatNormalMap:St,clearcoatRoughnessMap:fe,dispersion:ie,iridescence:ae,iridescenceMap:Re,iridescenceThicknessMap:Ye,sheen:ee,sheenColorMap:je,sheenRoughnessMap:Ie,specularMap:bt,specularColorMap:ot,specularIntensityMap:Jt,transmission:Ue,transmissionMap:B,thicknessMap:ge,gradientMap:J,opaque:b.transparent===!1&&b.blending===fa&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:Me,alphaHash:_e,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:ei&&v(b.lightMap.channel),bumpMapUv:ut&&v(b.bumpMap.channel),normalMapUv:gt&&v(b.normalMap.channel),displacementMapUv:Ne&&v(b.displacementMap.channel),emissiveMapUv:en&&v(b.emissiveMap.channel),metalnessMapUv:ze&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:xe&&v(b.anisotropyMap.channel),clearcoatMapUv:Ce&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:St&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(b.sheenRoughnessMap.channel),specularMapUv:bt&&v(b.specularMap.channel),specularColorMapUv:ot&&v(b.specularColorMap.channel),specularIntensityMapUv:Jt&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:ge&&v(b.thicknessMap.channel),alphaMapUv:re&&v(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(gt||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Ot||re),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:hn,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&vt.getTransfer(b.map.colorSpace)===Ht,decodeVideoTextureEmissive:en&&b.emissiveMap.isVideoTexture===!0&&vt.getTransfer(b.emissiveMap.colorSpace)===Ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===It,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ti.vertexUv1s=c.has(1),ti.vertexUv2s=c.has(2),ti.vertexUv3s=c.has(3),c.clear(),ti}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],R;if(M){let O=Ar[M];R=Z1.clone(O.uniforms)}else R=b.uniforms;return R}function S(b,M){let R;for(let O=0,D=h.length;O<D;O++){let N=h[O];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new uT(n,M,b,s),h.push(R)),R}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function pT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,f,d,g,v,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function o(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||mT),i.length>1&&i.sort(f||xx),r.length>1&&r.sort(f||xx)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function gT(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new yx,n.set(i,[a])):r>=s.length?(a=new yx,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function vT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ee};break;case"SpotLight":t={position:new P,direction:new P,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function xT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yT=0;function _T(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MT(n){let e=new vT,t=xT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,s=new ke,a=new ke;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,x=0,y=0,S=0,w=0,T=0;c.sort(_T);for(let b=0,M=c.length;b<M;b++){let R=c[b],O=R.color,D=R.intensity,N=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*D,u+=O.g*D,f+=O.b*D;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],D);T++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[v]=V;let H=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,H.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=H.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,y++}v++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(O).multiplyScalar(D),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=V,p++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let H=R.shadow,W=t.get(R);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(D),V.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[m]=V,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=T,i.version=yT++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),u++}else if(x.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(x.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function _x(n){let e=new MT(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function bT(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _x(n),e.set(r,[o])):s>=a.length?(o=new _x(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var wT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ST=`uniform sampler2D shadow_pass;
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
}`;function TT(n,e,t){let i=new zo,r=new Le,s=new Le,a=new xt,o=new Uu({depthPacking:U1}),l=new Nu,c={},h=t.maxTextureSize,u={[rr]:En,[En]:rr,[It]:It},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:wT,fragmentShader:ST}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kp;let m=this.type;this.render=function(w,T,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(hs),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=m!==Sr&&this.type===Sr,N=m===Sr&&this.type!==Sr;for(let G=0,V=w.length;G<V;G++){let H=w[G],W=H.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let Y=W.getFrameExtents();if(r.multiply(Y),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,W.mapSize.y=s.y)),W.map===null||D===!0||N===!0){let $=this.type!==Sr?{minFilter:Pn,magFilter:Pn}:{};W.map!==null&&W.map.dispose(),W.map=new _i(r.x,r.y,$),W.map.texture.name=H.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let te=W.getViewportCount();for(let $=0;$<te;$++){let le=W.getViewport($);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),O.viewport(a),W.updateMatrices(H,$),i=W.getFrustum(),y(T,C,W.camera,H,this.type)}W.isPointLightShadow!==!0&&this.type===Sr&&_(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,R)};function _(w,T){let C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _i(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,C,d,v,null)}function x(w,T,C,b){let M=null,R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=M.uuid,D=T.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let G=N[D];G===void 0&&(G=M.clone(),N[D]=G,T.addEventListener("dispose",S)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Sr?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=n.properties.get(M);O.light=C}return M}function y(w,T,C,b,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Sr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let G=D.groups;for(let V=0,H=G.length;V<H;V++){let W=G[V],Y=N[W.materialIndex];if(Y&&Y.visible){let te=x(w,Y,b,M);w.onBeforeShadow(n,w,T,C,D,te,W),n.renderBufferDirect(C,null,D,te,w,W),w.onAfterShadow(n,w,T,C,D,te,W)}}}else if(N.visible){let G=x(w,N,b,M);w.onBeforeShadow(n,w,T,C,D,G,null),n.renderBufferDirect(C,null,D,G,w,null),w.onAfterShadow(n,w,T,C,D,G,null)}}let O=w.children;for(let D=0,N=O.length;D<N;D++)y(O[D],T,C,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let C in c){let b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var AT={[Wu]:Xu,[qu]:Ku,[Yu]:$u,[da]:Zu,[Xu]:Wu,[Ku]:qu,[$u]:Yu,[Zu]:da};function ET(n,e){function t(){let B=!1,ge=new xt,J=null,re=new xt(0,0,0,0);return{setMask:function(Me){J!==Me&&!B&&(n.colorMask(Me,Me,Me,Me),J=Me)},setLocked:function(Me){B=Me},setClear:function(Me,_e,st,hn,ti){ti===!0&&(Me*=hn,_e*=hn,st*=hn),ge.set(Me,_e,st,hn),re.equals(ge)===!1&&(n.clearColor(Me,_e,st,hn),re.copy(ge))},reset:function(){B=!1,J=null,re.set(-1,0,0,0)}}}function i(){let B=!1,ge=!1,J=null,re=null,Me=null;return{setReversed:function(_e){if(ge!==_e){let st=e.get("EXT_clip_control");ge?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);let hn=Me;Me=null,this.setClear(hn)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?Q(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(_e){J!==_e&&!B&&(n.depthMask(_e),J=_e)},setFunc:function(_e){if(ge&&(_e=AT[_e]),re!==_e){switch(_e){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case Yu:n.depthFunc(n.EQUAL);break;case Zu:n.depthFunc(n.GEQUAL);break;case Ku:n.depthFunc(n.GREATER);break;case $u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=_e}},setLocked:function(_e){B=_e},setClear:function(_e){Me!==_e&&(ge&&(_e=1-_e),n.clearDepth(_e),Me=_e)},reset:function(){B=!1,J=null,re=null,Me=null,ge=!1}}}function r(){let B=!1,ge=null,J=null,re=null,Me=null,_e=null,st=null,hn=null,ti=null;return{setTest:function(Vt){B||(Vt?Q(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Vt){ge!==Vt&&!B&&(n.stencilMask(Vt),ge=Vt)},setFunc:function(Vt,ji,Xr){(J!==Vt||re!==ji||Me!==Xr)&&(n.stencilFunc(Vt,ji,Xr),J=Vt,re=ji,Me=Xr)},setOp:function(Vt,ji,Xr){(_e!==Vt||st!==ji||hn!==Xr)&&(n.stencilOp(Vt,ji,Xr),_e=Vt,st=ji,hn=Xr)},setLocked:function(Vt){B=Vt},setClear:function(Vt){ti!==Vt&&(n.clearStencil(Vt),ti=Vt)},reset:function(){B=!1,ge=null,J=null,re=null,Me=null,_e=null,st=null,hn=null,ti=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,x=null,y=null,S=null,w=null,T=new Ee(0,0,0),C=0,b=!1,M=null,R=null,O=null,D=null,N=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=H>=2);let Y=null,te={},$=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),ue=new xt().fromArray($),X=new xt().fromArray(le);function ne(B,ge,J,re){let Me=new Uint8Array(4),_e=n.createTexture();n.bindTexture(B,_e),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<J;st++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ge+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return _e}let se={};se[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(da),ut(!1),gt(Zp),Q(n.CULL_FACE),U(hs);function Q(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function pe(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function He(B,ge){return u[B]!==ge?(n.bindFramebuffer(B,ge),u[B]=ge,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Te(B,ge){let J=d,re=!1;if(B){J=f.get(ge),J===void 0&&(J=[],f.set(ge,J));let Me=B.textures;if(J.length!==Me.length||J[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,st=Me.length;_e<st;_e++)J[_e]=n.COLOR_ATTACHMENT0+_e;J.length=Me.length,re=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,re=!0);re&&n.drawBuffers(J)}function Ot(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let kt={[Bs]:n.FUNC_ADD,[s1]:n.FUNC_SUBTRACT,[a1]:n.FUNC_REVERSE_SUBTRACT};kt[o1]=n.MIN,kt[l1]=n.MAX;let it={[c1]:n.ZERO,[h1]:n.ONE,[u1]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[v1]:n.SRC_ALPHA_SATURATE,[m1]:n.DST_COLOR,[d1]:n.DST_ALPHA,[f1]:n.ONE_MINUS_SRC_COLOR,[Su]:n.ONE_MINUS_SRC_ALPHA,[g1]:n.ONE_MINUS_DST_COLOR,[p1]:n.ONE_MINUS_DST_ALPHA,[x1]:n.CONSTANT_COLOR,[y1]:n.ONE_MINUS_CONSTANT_COLOR,[_1]:n.CONSTANT_ALPHA,[M1]:n.ONE_MINUS_CONSTANT_ALPHA};function U(B,ge,J,re,Me,_e,st,hn,ti,Vt){if(B===hs){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),B!==r1){if(B!==p||Vt!==b){if((m!==Bs||y!==Bs)&&(n.blendEquation(n.FUNC_ADD),m=Bs,y=Bs),Vt)switch(B){case fa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFunc(n.ONE,n.ONE);break;case $p:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $p:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,x=null,S=null,w=null,T.set(0,0,0),C=0,p=B,b=Vt}return}Me=Me||ge,_e=_e||J,st=st||re,(ge!==m||Me!==y)&&(n.blendEquationSeparate(kt[ge],kt[Me]),m=ge,y=Me),(J!==_||re!==x||_e!==S||st!==w)&&(n.blendFuncSeparate(it[J],it[re],it[_e],it[st]),_=J,x=re,S=_e,w=st),(hn.equals(T)===!1||ti!==C)&&(n.blendColor(hn.r,hn.g,hn.b,ti),T.copy(hn),C=ti),p=B,b=!1}function ei(B,ge){B.side===It?pe(n.CULL_FACE):Q(n.CULL_FACE);let J=B.side===En;ge&&(J=!J),ut(J),B.blending===fa&&B.transparent===!1?U(hs):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);let re=B.stencilWrite;o.setTest(re),re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),en(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function gt(B){B!==n1?(Q(n.CULL_FACE),B!==R&&(B===Zp?n.cullFace(n.BACK):B===i1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),R=B}function Ne(B){B!==O&&(V&&n.lineWidth(B),O=B)}function en(B,ge,J){B?(Q(n.POLYGON_OFFSET_FILL),(D!==ge||N!==J)&&(n.polygonOffset(ge,J),D=ge,N=J)):pe(n.POLYGON_OFFSET_FILL)}function ze(B){B?Q(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function L(B){B===void 0&&(B=n.TEXTURE0+G-1),Y!==B&&(n.activeTexture(B),Y=B)}function A(B,ge,J){J===void 0&&(Y===null?J=n.TEXTURE0+G-1:J=Y);let re=te[J];re===void 0&&(re={type:void 0,texture:void 0},te[J]=re),(re.type!==B||re.texture!==ge)&&(Y!==J&&(n.activeTexture(J),Y=J),n.bindTexture(B,ge||se[B]),re.type=B,re.texture=ge)}function Z(){let B=te[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(B){ue.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ue.copy(B))}function Ie(B){X.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function bt(B,ge){let J=c.get(ge);J===void 0&&(J=new WeakMap,c.set(ge,J));let re=J.get(B);re===void 0&&(re=n.getUniformBlockIndex(ge,B.name),J.set(B,re))}function ot(B,ge){let re=c.get(ge).get(B);l.get(ge)!==re&&(n.uniformBlockBinding(ge,re,B.__bindingPointIndex),l.set(ge,re))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,te={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,x=null,y=null,S=null,w=null,T=new Ee(0,0,0),C=0,b=!1,M=null,R=null,O=null,D=null,N=null,ue.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:pe,bindFramebuffer:He,drawBuffers:Te,useProgram:Ot,setBlending:U,setMaterial:ei,setFlipSided:ut,setCullFace:gt,setLineWidth:Ne,setPolygonOffset:en,setScissorTest:ze,activeTexture:L,bindTexture:A,unbindTexture:Z,compressedTexImage2D:ie,compressedTexImage3D:ae,texImage2D:Re,texImage3D:Ye,updateUBOMapping:bt,uniformBlockBinding:ot,texStorage2D:St,texStorage3D:fe,texSubImage2D:ee,texSubImage3D:Ue,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ce,scissor:je,viewport:Ie,reset:Jt}}function CT(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):Uo("canvas")}function v(L,A,Z){let ie=1,ae=ze(L);if((ae.width>Z||ae.height>Z)&&(ie=Z/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ee=Math.floor(ie*ae.width),Ue=Math.floor(ie*ae.height);u===void 0&&(u=g(ee,Ue));let xe=A?g(ee,Ue):u;return xe.width=ee,xe.height=Ue,xe.getContext("2d").drawImage(L,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ue+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,Z,ie,ae=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=A;if(A===n.RED&&(Z===n.FLOAT&&(ee=n.R32F),Z===n.HALF_FLOAT&&(ee=n.R16F),Z===n.UNSIGNED_BYTE&&(ee=n.R8)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ee=n.R8UI),Z===n.UNSIGNED_SHORT&&(ee=n.R16UI),Z===n.UNSIGNED_INT&&(ee=n.R32UI),Z===n.BYTE&&(ee=n.R8I),Z===n.SHORT&&(ee=n.R16I),Z===n.INT&&(ee=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(ee=n.RG32F),Z===n.HALF_FLOAT&&(ee=n.RG16F),Z===n.UNSIGNED_BYTE&&(ee=n.RG8)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ee=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ee=n.RG16UI),Z===n.UNSIGNED_INT&&(ee=n.RG32UI),Z===n.BYTE&&(ee=n.RG8I),Z===n.SHORT&&(ee=n.RG16I),Z===n.INT&&(ee=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),Z===n.UNSIGNED_INT&&(ee=n.RGB32UI),Z===n.BYTE&&(ee=n.RGB8I),Z===n.SHORT&&(ee=n.RGB16I),Z===n.INT&&(ee=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ee=n.RGBA32UI),Z===n.BYTE&&(ee=n.RGBA8I),Z===n.SHORT&&(ee=n.RGBA16I),Z===n.INT&&(ee=n.RGBA32I)),A===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),A===n.RGBA){let Ue=ae?ec:vt.getTransfer(ie);Z===n.FLOAT&&(ee=n.RGBA32F),Z===n.HALF_FLOAT&&(ee=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ee=Ue===Ht?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(L,A){let Z;return L?A===null||A===Gs||A===Ua?Z=n.DEPTH24_STENCIL8:A===Gi?Z=n.DEPTH32F_STENCIL8:A===Wo&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gs||A===Ua?Z=n.DEPTH_COMPONENT24:A===Gi?Z=n.DEPTH_COMPONENT32F:A===Wo&&(Z=n.DEPTH_COMPONENT16),Z}function S(L,A){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==Kt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&h.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),M(A)}function C(L){let A=i.get(L);if(A.__webglInit===void 0)return;let Z=L.source,ie=f.get(Z);if(ie){let ae=ie[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(L),Object.keys(ie).length===0&&f.delete(Z)}i.remove(L)}function b(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let Z=L.source,ie=f.get(Z);delete ie[A.__cacheKey],a.memory.textures--}function M(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let ae=0;ae<A.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)n.deleteFramebuffer(A.__webglFramebuffer[ie]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=L.textures;for(let ie=0,ae=Z.length;ie<ae;ie++){let ee=i.get(Z[ie]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(Z[ie])}i.remove(L)}let R=0;function O(){R=0}function D(){let L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function N(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function G(L,A){let Z=i.get(L);if(L.isVideoTexture&&Ne(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,L,A);return}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function V(L,A){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){X(Z,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function H(L,A){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){X(Z,L,A);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function W(L,A){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){ne(Z,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let Y={[fi]:n.REPEAT,[xr]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},te={[Pn]:n.NEAREST,[Qu]:n.NEAREST_MIPMAP_NEAREST,[Da]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Ho]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},$={[F1]:n.NEVER,[G1]:n.ALWAYS,[O1]:n.LESS,[hm]:n.LEQUAL,[B1]:n.EQUAL,[V1]:n.GEQUAL,[z1]:n.GREATER,[k1]:n.NOTEQUAL};function le(L,A){if(A.type===Gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kt||A.magFilter===Ho||A.magFilter===Da||A.magFilter===oi||A.minFilter===Kt||A.minFilter===Ho||A.minFilter===Da||A.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Y[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,te[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==Da&&A.minFilter!==oi||A.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ue(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let ie=A.source,ae=f.get(ie);ae===void 0&&(ae={},f.set(ie,ae));let ee=N(A);if(ee!==L.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ae[ee].usedTimes++;let Ue=ae[L.__cacheKey];Ue!==void 0&&(ae[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(A)),L.__cacheKey=ee,L.__webglTexture=ae[ee].texture}return Z}function X(L,A,Z){let ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=n.TEXTURE_3D);let ae=ue(L,A),ee=A.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+Z);let Ue=i.get(ee);if(ee.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+Z);let xe=vt.getPrimaries(vt.workingColorSpace),Ce=A.colorSpace===fs?null:vt.getPrimaries(A.colorSpace),St=A.colorSpace===fs||xe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let fe=v(A.image,!1,r.maxTextureSize);fe=en(A,fe);let Re=s.convert(A.format,A.colorSpace),Ye=s.convert(A.type),je=x(A.internalFormat,Re,Ye,A.colorSpace,A.isVideoTexture);le(ie,A);let Ie,bt=A.mipmaps,ot=A.isVideoTexture!==!0,Jt=Ue.__version===void 0||ae===!0,B=ee.dataReady,ge=S(A,fe);if(A.isDepthTexture)je=y(A.format===pa,A.type),Jt&&(ot?t.texStorage2D(n.TEXTURE_2D,1,je,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,Re,Ye,null));else if(A.isDataTexture)if(bt.length>0){ot&&Jt&&t.texStorage2D(n.TEXTURE_2D,ge,je,bt[0].width,bt[0].height);for(let J=0,re=bt.length;J<re;J++)Ie=bt[J],ot?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ie.width,Ie.height,Re,Ye,Ie.data):t.texImage2D(n.TEXTURE_2D,J,je,Ie.width,Ie.height,0,Re,Ye,Ie.data);A.generateMipmaps=!1}else ot?(Jt&&t.texStorage2D(n.TEXTURE_2D,ge,je,fe.width,fe.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,Re,Ye,fe.data)):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,Re,Ye,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&Jt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,je,bt[0].width,bt[0].height,fe.depth);for(let J=0,re=bt.length;J<re;J++)if(Ie=bt[J],A.format!==mi)if(Re!==null)if(ot){if(B)if(A.layerUpdates.size>0){let Me=xm(Ie.width,Ie.height,A.format,A.type);for(let _e of A.layerUpdates){let st=Ie.data.subarray(_e*Me/Ie.data.BYTES_PER_ELEMENT,(_e+1)*Me/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,_e,Ie.width,Ie.height,1,Re,st)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ie.width,Ie.height,fe.depth,Re,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,je,Ie.width,Ie.height,fe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ie.width,Ie.height,fe.depth,Re,Ye,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,je,Ie.width,Ie.height,fe.depth,0,Re,Ye,Ie.data)}else{ot&&Jt&&t.texStorage2D(n.TEXTURE_2D,ge,je,bt[0].width,bt[0].height);for(let J=0,re=bt.length;J<re;J++)Ie=bt[J],A.format!==mi?Re!==null?ot?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,J,je,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ie.width,Ie.height,Re,Ye,Ie.data):t.texImage2D(n.TEXTURE_2D,J,je,Ie.width,Ie.height,0,Re,Ye,Ie.data)}else if(A.isDataArrayTexture)if(ot){if(Jt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,je,fe.width,fe.height,fe.depth),B)if(A.layerUpdates.size>0){let J=xm(fe.width,fe.height,A.format,A.type);for(let re of A.layerUpdates){let Me=fe.data.subarray(re*J/fe.data.BYTES_PER_ELEMENT,(re+1)*J/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,Re,Ye,Me)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ye,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,fe.width,fe.height,fe.depth,0,Re,Ye,fe.data);else if(A.isData3DTexture)ot?(Jt&&t.texStorage3D(n.TEXTURE_3D,ge,je,fe.width,fe.height,fe.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ye,fe.data)):t.texImage3D(n.TEXTURE_3D,0,je,fe.width,fe.height,fe.depth,0,Re,Ye,fe.data);else if(A.isFramebufferTexture){if(Jt)if(ot)t.texStorage2D(n.TEXTURE_2D,ge,je,fe.width,fe.height);else{let J=fe.width,re=fe.height;for(let Me=0;Me<ge;Me++)t.texImage2D(n.TEXTURE_2D,Me,je,J,re,0,Re,Ye,null),J>>=1,re>>=1}}else if(bt.length>0){if(ot&&Jt){let J=ze(bt[0]);t.texStorage2D(n.TEXTURE_2D,ge,je,J.width,J.height)}for(let J=0,re=bt.length;J<re;J++)Ie=bt[J],ot?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Re,Ye,Ie):t.texImage2D(n.TEXTURE_2D,J,je,Re,Ye,Ie);A.generateMipmaps=!1}else if(ot){if(Jt){let J=ze(fe);t.texStorage2D(n.TEXTURE_2D,ge,je,J.width,J.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Ye,fe)}else t.texImage2D(n.TEXTURE_2D,0,je,Re,Ye,fe);p(A)&&m(ie),Ue.__version=ee.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,Z){if(A.image.length!==6)return;let ie=ue(L,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let ee=i.get(ae);if(ae.version!==ee.__version||ie===!0){t.activeTexture(n.TEXTURE0+Z);let Ue=vt.getPrimaries(vt.workingColorSpace),xe=A.colorSpace===fs?null:vt.getPrimaries(A.colorSpace),Ce=A.colorSpace===fs||Ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Re=[];for(let re=0;re<6;re++)!St&&!fe?Re[re]=v(A.image[re],!0,r.maxCubemapSize):Re[re]=fe?A.image[re].image:A.image[re],Re[re]=en(A,Re[re]);let Ye=Re[0],je=s.convert(A.format,A.colorSpace),Ie=s.convert(A.type),bt=x(A.internalFormat,je,Ie,A.colorSpace),ot=A.isVideoTexture!==!0,Jt=ee.__version===void 0||ie===!0,B=ae.dataReady,ge=S(A,Ye);le(n.TEXTURE_CUBE_MAP,A);let J;if(St){ot&&Jt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,bt,Ye.width,Ye.height);for(let re=0;re<6;re++){J=Re[re].mipmaps;for(let Me=0;Me<J.length;Me++){let _e=J[Me];A.format!==mi?je!==null?ot?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,_e.width,_e.height,je,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,bt,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,0,0,_e.width,_e.height,je,Ie,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me,bt,_e.width,_e.height,0,je,Ie,_e.data)}}}else{if(J=A.mipmaps,ot&&Jt){J.length>0&&ge++;let re=ze(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,bt,re.width,re.height)}for(let re=0;re<6;re++)if(fe){ot?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re[re].width,Re[re].height,je,Ie,Re[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,Re[re].width,Re[re].height,0,je,Ie,Re[re].data);for(let Me=0;Me<J.length;Me++){let st=J[Me].image[re].image;ot?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,st.width,st.height,je,Ie,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,bt,st.width,st.height,0,je,Ie,st.data)}}else{ot?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,je,Ie,Re[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,je,Ie,Re[re]);for(let Me=0;Me<J.length;Me++){let _e=J[Me];ot?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,0,0,je,Ie,_e.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me+1,bt,je,Ie,_e.image[re])}}}p(A)&&m(n.TEXTURE_CUBE_MAP),ee.__version=ae.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function se(L,A,Z,ie,ae,ee){let Ue=s.convert(Z.format,Z.colorSpace),xe=s.convert(Z.type),Ce=x(Z.internalFormat,Ue,xe,Z.colorSpace),St=i.get(A),fe=i.get(Z);if(fe.__renderTarget=A,!St.__hasExternalTextures){let Re=Math.max(1,A.width>>ee),Ye=Math.max(1,A.height>>ee);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Ce,Re,Ye,A.depth,0,Ue,xe,null):t.texImage2D(ae,ee,Ce,Re,Ye,0,Ue,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,0,ut(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,fe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(L,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let ie=A.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,ee=y(A.stencilBuffer,ae),Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=ut(A);gt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ee,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ee,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ee,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,L)}else{let ie=A.textures;for(let ae=0;ae<ie.length;ae++){let ee=ie[ae],Ue=s.convert(ee.format,ee.colorSpace),xe=s.convert(ee.type),Ce=x(ee.internalFormat,Ue,xe,ee.colorSpace),St=ut(A);Z&&gt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Ce,A.width,A.height):gt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let ae=ie.__webglTexture,ee=ut(A);if(A.depthTexture.format===ua)gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(A.depthTexture.format===pa)gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function He(L){let A=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ie=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=ie}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");pe(A.__webglFramebuffer,L)}else if(Z){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=n.createRenderbuffer(),Q(A.__webglDepthbuffer[ie],L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Q(A.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(L,A,Z){let ie=i.get(L);A!==void 0&&se(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&He(L)}function Ot(L){let A=L.texture,Z=i.get(L),ie=i.get(A);L.addEventListener("dispose",T);let ae=L.textures,ee=L.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=A.version,a.memory.textures++),ee){Z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[xe]=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)Z.__webglFramebuffer[xe][Ce]=n.createFramebuffer()}else Z.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)Z.__webglFramebuffer[xe]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let xe=0,Ce=ae.length;xe<Ce;xe++){let St=i.get(ae[xe]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&gt(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Ce=ae[xe];Z.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xe]);let St=s.convert(Ce.format,Ce.colorSpace),fe=s.convert(Ce.type),Re=x(Ce.internalFormat,St,fe,Ce.colorSpace,L.isXRRenderTarget===!0),Ye=ut(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),le(n.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)se(Z.__webglFramebuffer[xe][Ce],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce);else se(Z.__webglFramebuffer[xe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);p(A)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,Ce=ae.length;xe<Ce;xe++){let St=ae[xe],fe=i.get(St);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),le(n.TEXTURE_2D,St),se(Z.__webglFramebuffer,L,St,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),p(St)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ie.__webglTexture),le(xe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)se(Z.__webglFramebuffer[Ce],L,A,n.COLOR_ATTACHMENT0,xe,Ce);else se(Z.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,xe,0);p(A)&&m(xe),t.unbindTexture()}L.depthBuffer&&He(L)}function kt(L){let A=L.textures;for(let Z=0,ie=A.length;Z<ie;Z++){let ae=A[Z];if(p(ae)){let ee=_(L),Ue=i.get(ae).__webglTexture;t.bindTexture(ee,Ue),m(ee),t.unbindTexture()}}}let it=[],U=[];function ei(L){if(L.samples>0){if(gt(L)===!1){let A=L.textures,Z=L.width,ie=L.height,ae=n.COLOR_BUFFER_BIT,ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(L),xe=A.length>1;if(xe)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let St=i.get(A[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,Z,ie,0,0,Z,ie,ae,n.NEAREST),l===!0&&(it.length=0,U.length=0,it.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(it.push(ee),U.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let St=i.get(A[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,St,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ut(L){return Math.min(r.maxSamples,L.samples)}function gt(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ne(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function en(L,A){let Z=L.colorSpace,ie=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Yn&&Z!==fs&&(vt.getTransfer(Z)===Ht?(ie!==mi||ae!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=Te,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=ei,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=se,this.useMultisampledRTT=gt}function RT(n,e){function t(i,r=fs){let s,a=vt.getTransfer(r);if(i===Vi)return n.UNSIGNED_BYTE;if(i===tf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===em)return n.BYTE;if(i===tm)return n.SHORT;if(i===Wo)return n.UNSIGNED_SHORT;if(i===ef)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===im)return n.ALPHA;if(i===rm)return n.RGB;if(i===mi)return n.RGBA;if(i===sm)return n.LUMINANCE;if(i===am)return n.LUMINANCE_ALPHA;if(i===ua)return n.DEPTH_COMPONENT;if(i===pa)return n.DEPTH_STENCIL;if(i===rf)return n.RED;if(i===sf)return n.RED_INTEGER;if(i===om)return n.RG;if(i===af)return n.RG_INTEGER;if(i===of)return n.RGBA_INTEGER;if(i===Cc||i===Rc||i===Ic||i===Pc)if(a===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ic)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lf||i===cf||i===hf||i===uf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ff||i===df||i===pf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ff||i===df)return a===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mf||i===gf||i===vf||i===xf||i===yf||i===_f||i===Mf||i===bf||i===wf||i===Sf||i===Tf||i===Af||i===Ef||i===Cf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_f)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Af)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ef)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cf)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lc||i===Rf||i===If)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Lc)return a===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===If)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lm||i===Pf||i===Lf||i===Df)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Lc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Df)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var IT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PT=`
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

}`,Pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new An,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yt({vertexShader:IT,fragmentShader:PT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lm=class extends ts{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new Pm,p=t.getContextAttributes(),m=null,_=null,x=[],y=[],S=new Le,w=null,T=new xn;T.viewport=new xt;let C=new xn;C.viewport=new xt;let b=[T,C],M=new Gu,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=x[X];return ne===void 0&&(ne=new Oo,x[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=x[X];return ne===void 0&&(ne=new Oo,x[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=x[X];return ne===void 0&&(ne=new Oo,x[X]=ne),ne.getHandSpace()};function D(X){let ne=y.indexOf(X.inputSource);if(ne===-1)return;let se=x[ne];se!==void 0&&(se.update(X.inputSource,X.frame,c||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let X=0;X<x.length;X++){let ne=y[X];ne!==null&&(y[X]=null,x[X].disconnect(ne))}R=null,O=null,v.reset(),e.setRenderTarget(m),d=null,f=null,u=null,r=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Q=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?pa:ua,Q=p.stencil?Ua:Gs);let He={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new _i(f.textureWidth,f.textureHeight,{format:mi,type:Vi,depthTexture:new Ma(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _i(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let ne=0;ne<X.removed.length;ne++){let se=X.removed[ne],Q=y.indexOf(se);Q>=0&&(y[Q]=null,x[Q].disconnect(se))}for(let ne=0;ne<X.added.length;ne++){let se=X.added[ne],Q=y.indexOf(se);if(Q===-1){for(let He=0;He<x.length;He++)if(He>=y.length){y.push(se),Q=He;break}else if(y[He]===null){y[He]=se,Q=He;break}if(Q===-1)break}let pe=x[Q];pe&&pe.connect(se)}}let V=new P,H=new P;function W(X,ne,se){V.setFromMatrixPosition(ne.matrixWorld),H.setFromMatrixPosition(se.matrixWorld);let Q=V.distanceTo(H),pe=ne.projectionMatrix.elements,He=se.projectionMatrix.elements,Te=pe[14]/(pe[10]-1),Ot=pe[14]/(pe[10]+1),kt=(pe[9]+1)/pe[5],it=(pe[9]-1)/pe[5],U=(pe[8]-1)/pe[0],ei=(He[8]+1)/He[0],ut=Te*U,gt=Te*ei,Ne=Q/(-U+ei),en=Ne*-U;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(en),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pe[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let ze=Te+Ne,L=Ot+Ne,A=ut-en,Z=gt+(Q-en),ie=kt*Ot/L*ze,ae=it*Ot/L*ze;X.projectionMatrix.makePerspective(A,Z,ie,ae,ze,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ne=X.near,se=X.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(se=v.depthFar)),M.near=C.near=T.near=ne,M.far=C.far=T.far=se,(R!==M.near||O!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,O=M.far),T.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let Q=X.parent,pe=M.cameras;Y(M,Q);for(let He=0;He<pe.length;He++)Y(pe[He],Q);pe.length===2?W(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),te(X,M,Q)};function te(X,ne,se){se===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=va*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let $=null;function le(X,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Q=!1;se.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let Te=0;Te<se.length;Te++){let Ot=se[Te],kt=null;if(d!==null)kt=d.getViewport(Ot);else{let U=u.getViewSubImage(f,Ot);kt=U.viewport,Te===0&&(e.setRenderTargetTextures(_,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(_))}let it=b[Te];it===void 0&&(it=new xn,it.layers.enable(Te),it.viewport=new xt,b[Te]=it),it.matrix.fromArray(Ot.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Ot.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(kt.x,kt.y,kt.width,kt.height),Te===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(it)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Te=u.getDepthInformation(se[0]);Te&&Te.isValid&&Te.texture&&v.init(e,Te,r.renderState)}}for(let se=0;se<x.length;se++){let Q=y[se],pe=x[se];Q!==null&&pe!==void 0&&pe.update(Q,ne,c||a)}$&&$(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ue=new Mx;ue.setAnimationLoop(le),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}},Oa=new yn,LT=new ke;function DT(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,pm(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),x=_.envMap,y=_.envMapRotation;x&&(p.envMap.value=x,Oa.copy(y),Oa.x*=-1,Oa.y*=-1,Oa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Oa.y*=-1,Oa.z*=-1),p.envMapRotation.value.setFromMatrix4(LT.makeRotationFromEuler(Oa)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function UT(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let y=x.program;i.uniformBlockBinding(_,y)}function c(_,x){let y=r[_.id];y===void 0&&(g(_),y=h(_),r[_.id]=y,_.addEventListener("dispose",p));let S=x.program;i.updateUBOMapping(_,S);let w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function h(_){let x=u();_.__bindingPointIndex=x;let y=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=r[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=y.length;w<T;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=C.length;b<M;b++){let R=C[b];if(d(R,w,b,S)===!0){let O=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let G=0;G<D.length;G++){let V=D[G],H=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+N,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,y,S){let w=_.value,T=x+"_"+y;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{let C=S[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(_){let x=_.uniforms,y=0,S=16;for(let T=0,C=x.length;T<C;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,R=b.length;M<R;M++){let O=b[M],D=Array.isArray(O.value)?O.value:[O.value];for(let N=0,G=D.length;N<G;N++){let V=D[N],H=v(V),W=y%S,Y=W%H.boundary,te=W+Y;y+=Y,te!==0&&S-te<H.storage&&(y+=S-te),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=H.storage}}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){let x=_.target;x.removeEventListener("dispose",p);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var zf=class{constructor(e={}){let{canvas:t=H1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=us,this.toneMappingExposure=1;let y=this,S=!1,w=0,T=0,C=null,b=-1,M=null,R=new xt,O=new xt,D=null,N=new Ee(0),G=0,V=t.width,H=t.height,W=1,Y=null,te=null,$=new xt(0,0,V,H),le=new xt(0,0,V,H),ue=!1,X=new zo,ne=!1,se=!1;this.transmissionResolutionScale=1;let Q=new ke,pe=new ke,He=new P,Te=new xt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function it(){return C===null?W:1}let U=i;function ei(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){let z="webgl2";if(U=ei(z,E),U===null)throw ei(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ut,gt,Ne,en,ze,L,A,Z,ie,ae,ee,Ue,xe,Ce,St,fe,Re,Ye,je,Ie,bt,ot,Jt,B;function ge(){ut=new JS(U),ut.init(),ot=new RT(U,ut),gt=new XS(U,ut,e,ot),Ne=new ET(U,ut),gt.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),en=new t2(U),ze=new pT,L=new CT(U,ut,Ne,ze,gt,ot,en),A=new YS(y),Z=new jS(y),ie=new ob(U),Jt=new HS(U,ie),ae=new QS(U,ie,en,Jt),ee=new i2(U,ae,ie,en),je=new n2(U,gt,L),fe=new qS(ze),Ue=new dT(y,A,Z,ut,gt,Jt,fe),xe=new DT(y,ze),Ce=new gT,St=new bT(ut),Ye=new GS(y,A,Z,Ne,ee,d,l),Re=new TT(y,ee,gt),B=new UT(U,en,gt,Ne),Ie=new WS(U,ut,en),bt=new e2(U,ut,en),en.programs=Ue.programs,y.capabilities=gt,y.extensions=ut,y.properties=ze,y.renderLists=Ce,y.shadowMap=Re,y.state=Ne,y.info=en}ge();let J=new Lm(y,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(V,H,!1))},this.getSize=function(E){return E.set(V,H)},this.setSize=function(E,z,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,H=z,t.width=Math.floor(E*W),t.height=Math.floor(z*W),K===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(V*W,H*W).floor()},this.setDrawingBufferSize=function(E,z,K){V=E,H=z,W=K,t.width=Math.floor(E*K),t.height=Math.floor(z*K),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,z,K,j){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,z,K,j),Ne.viewport(R.copy($).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,z,K,j){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,z,K,j),Ne.scissor(O.copy(le).multiplyScalar(W).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){Ne.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,K=!0){let j=0;if(E){let k=!1;if(C!==null){let he=C.texture.format;k=he===of||he===af||he===sf}if(k){let he=C.texture.type,ve=he===Vi||he===Gs||he===Wo||he===Ua||he===tf||he===nf,Ae=Ye.getClearColor(),Pe=Ye.getClearAlpha(),Je=Ae.r,et=Ae.g,Ve=Ae.b;ve?(g[0]=Je,g[1]=et,g[2]=Ve,g[3]=Pe,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Je,v[1]=et,v[2]=Ve,v[3]=Pe,U.clearBufferiv(U.COLOR,0,v))}else j|=U.COLOR_BUFFER_BIT}z&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ye.dispose(),Ce.dispose(),St.dispose(),ze.dispose(),A.dispose(),Z.dispose(),ee.dispose(),Jt.dispose(),B.dispose(),Ue.dispose(),J.dispose(),J.removeEventListener("sessionstart",ov),J.removeEventListener("sessionend",lv),ra.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=en.autoReset,z=Re.enabled,K=Re.autoUpdate,j=Re.needsUpdate,k=Re.type;ge(),en.autoReset=E,Re.enabled=z,Re.autoUpdate=K,Re.needsUpdate=j,Re.type=k}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function st(E){let z=E.target;z.removeEventListener("dispose",st),hn(z)}function hn(E){ti(E),ze.remove(E)}function ti(E){let z=ze.get(E).programs;z!==void 0&&(z.forEach(function(K){Ue.releaseProgram(K)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,K,j,k,he){z===null&&(z=Ot);let ve=k.isMesh&&k.matrixWorld.determinant()<0,Ae=J_(E,z,K,j,k);Ne.setMaterial(j,ve);let Pe=K.index,Je=1;if(j.wireframe===!0){if(Pe=ae.getWireframeAttribute(K),Pe===void 0)return;Je=2}let et=K.drawRange,Ve=K.attributes.position,Tt=et.start*Je,Bt=(et.start+et.count)*Je;he!==null&&(Tt=Math.max(Tt,he.start*Je),Bt=Math.min(Bt,(he.start+he.count)*Je)),Pe!==null?(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Pe.count)):Ve!=null&&(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Ve.count));let Sn=Bt-Tt;if(Sn<0||Sn===1/0)return;Jt.setup(k,j,Ae,K,Pe);let un,Rt=Ie;if(Pe!==null&&(un=ie.get(Pe),Rt=bt,Rt.setIndex(un)),k.isMesh)j.wireframe===!0?(Ne.setLineWidth(j.wireframeLinewidth*it()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(k.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),Ne.setLineWidth(Ge*it()),k.isLineSegments?Rt.setMode(U.LINES):k.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else k.isPoints?Rt.setMode(U.POINTS):k.isSprite&&Rt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ge=k._multiDrawStarts,qn=k._multiDrawCounts,zt=k._multiDrawCount,Ji=Pe?ie.get(Pe).bytesPerElement:1,fo=ze.get(j).currentProgram.getUniforms();for(let Ai=0;Ai<zt;Ai++)fo.setValue(U,"_gl_DrawID",Ai),Rt.render(Ge[Ai]/Ji,qn[Ai])}else if(k.isInstancedMesh)Rt.renderInstances(Tt,Sn,k.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qn=Math.min(K.instanceCount,Ge);Rt.renderInstances(Tt,Sn,qn)}else Rt.render(Tt,Sn)};function Vt(E,z,K){E.transparent===!0&&E.side===It&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Wh(E,z,K),E.side=rr,E.needsUpdate=!0,Wh(E,z,K),E.side=It):Wh(E,z,K)}this.compile=function(E,z,K=null){K===null&&(K=E),m=St.get(K),m.init(z),x.push(m),K.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),E!==K&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let j=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let Ae=he[ve];Vt(Ae,K,k),j.add(Ae)}else Vt(he,K,k),j.add(he)}),m=x.pop(),j},this.compileAsync=function(E,z,K=null){let j=this.compile(E,z,K);return new Promise(k=>{function he(){if(j.forEach(function(ve){ze.get(ve).currentProgram.isReady()&&j.delete(ve)}),j.size===0){k(E);return}setTimeout(he,10)}ut.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ji=null;function Xr(E){ji&&ji(E)}function ov(){ra.stop()}function lv(){ra.start()}let ra=new Mx;ra.setAnimationLoop(Xr),typeof self<"u"&&ra.setContext(self),this.setAnimationLoop=function(E){ji=E,J.setAnimationLoop(E),E===null?ra.stop():ra.start()},J.addEventListener("sessionstart",ov),J.addEventListener("sessionend",lv),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,C),m=St.get(E,x.length),m.init(z),x.push(m),pe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(pe),se=this.localClippingEnabled,ne=fe.init(this.clippingPlanes,se),p=Ce.get(E,_.length),p.init(),_.push(p),J.enabled===!0&&J.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&rp(he,z,-1/0,y.sortObjects)}rp(E,z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(Y,te),kt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,kt&&Ye.addToRenderList(p,E),this.info.render.frame++,ne===!0&&fe.beginShadows();let K=m.state.shadowsArray;Re.render(K,E,z),ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,k=p.transmissive;if(m.setupLights(),z.isArrayCamera){let he=z.cameras;if(k.length>0)for(let ve=0,Ae=he.length;ve<Ae;ve++){let Pe=he[ve];hv(j,k,E,Pe)}kt&&Ye.render(E);for(let ve=0,Ae=he.length;ve<Ae;ve++){let Pe=he[ve];cv(p,E,Pe,Pe.viewport)}}else k.length>0&&hv(j,k,E,z),kt&&Ye.render(E),cv(p,E,z);C!==null&&T===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,z),Jt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],ne===!0&&fe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function rp(E,z,K,j){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){j&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let ve=ee.update(E),Ae=E.material;Ae.visible&&p.push(E,ve,Ae,K,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let ve=ee.update(E),Ae=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Te.copy(ve.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ae)){let Pe=ve.groups;for(let Je=0,et=Pe.length;Je<et;Je++){let Ve=Pe[Je],Tt=Ae[Ve.materialIndex];Tt&&Tt.visible&&p.push(E,ve,Tt,K,Te.z,Ve)}}else Ae.visible&&p.push(E,ve,Ae,K,Te.z,null)}}let he=E.children;for(let ve=0,Ae=he.length;ve<Ae;ve++)rp(he[ve],z,K,j)}function cv(E,z,K,j){let k=E.opaque,he=E.transmissive,ve=E.transparent;m.setupLightsView(K),ne===!0&&fe.setGlobalState(y.clippingPlanes,K),j&&Ne.viewport(R.copy(j)),k.length>0&&Hh(k,z,K),he.length>0&&Hh(he,z,K),ve.length>0&&Hh(ve,z,K),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function hv(E,z,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new _i(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Tr:Vi,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let he=m.state.transmissionRenderTarget[j.id],ve=j.viewport||R;he.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(N),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),kt&&Ye.render(K);let Pe=y.toneMapping;y.toneMapping=us;let Je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),ne===!0&&fe.setGlobalState(y.clippingPlanes,j),Hh(E,K,j),L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he),ut.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ve=0,Tt=z.length;Ve<Tt;Ve++){let Bt=z[Ve],Sn=Bt.object,un=Bt.geometry,Rt=Bt.material,Ge=Bt.group;if(Rt.side===It&&Sn.layers.test(j.layers)){let qn=Rt.side;Rt.side=En,Rt.needsUpdate=!0,uv(Sn,K,j,un,Rt,Ge),Rt.side=qn,Rt.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(he),L.updateRenderTargetMipmap(he))}y.setRenderTarget(Ae),y.setClearColor(N,G),Je!==void 0&&(j.viewport=Je),y.toneMapping=Pe}function Hh(E,z,K){let j=z.isScene===!0?z.overrideMaterial:null;for(let k=0,he=E.length;k<he;k++){let ve=E[k],Ae=ve.object,Pe=ve.geometry,Je=j===null?ve.material:j,et=ve.group;Ae.layers.test(K.layers)&&uv(Ae,z,K,Pe,Je,et)}}function uv(E,z,K,j,k,he){E.onBeforeRender(y,z,K,j,k,he),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,z,K,j,E,he),k.transparent===!0&&k.side===It&&k.forceSinglePass===!1?(k.side=En,k.needsUpdate=!0,y.renderBufferDirect(K,z,j,k,E,he),k.side=rr,k.needsUpdate=!0,y.renderBufferDirect(K,z,j,k,E,he),k.side=It):y.renderBufferDirect(K,z,j,k,E,he),E.onAfterRender(y,z,K,j,k,he)}function Wh(E,z,K){z.isScene!==!0&&(z=Ot);let j=ze.get(E),k=m.state.lights,he=m.state.shadowsArray,ve=k.state.version,Ae=Ue.getParameters(E,k.state,he,z,K),Pe=Ue.getProgramCacheKey(Ae),Je=j.programs;j.environment=E.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(E.isMeshStandardMaterial?Z:A).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",st),Je=new Map,j.programs=Je);let et=Je.get(Pe);if(et!==void 0){if(j.currentProgram===et&&j.lightsStateVersion===ve)return dv(E,Ae),et}else Ae.uniforms=Ue.getUniforms(E),E.onBeforeCompile(Ae,y),et=Ue.acquireProgram(Ae,Pe),Je.set(Pe,et),j.uniforms=Ae.uniforms;let Ve=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=fe.uniform),dv(E,Ae),j.needsLights=eM(E),j.lightsStateVersion=ve,j.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=et,j.uniformsList=null,et}function fv(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Zo.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function dv(E,z){let K=ze.get(E);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function J_(E,z,K,j,k){z.isScene!==!0&&(z=Ot),L.resetTextureUnits();let he=z.fog,ve=j.isMeshStandardMaterial?z.environment:null,Ae=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yn,Pe=(j.isMeshStandardMaterial?Z:A).get(j.envMap||ve),Je=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!K.morphAttributes.position,Tt=!!K.morphAttributes.normal,Bt=!!K.morphAttributes.color,Sn=us;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Sn=y.toneMapping);let un=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rt=un!==void 0?un.length:0,Ge=ze.get(j),qn=m.state.lights;if(ne===!0&&(se===!0||E!==M)){let hi=E===M&&j.id===b;fe.setState(j,E,hi)}let zt=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==qn.state.version||Ge.outputColorSpace!==Ae||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==Pe||j.fog===!0&&Ge.fog!==he||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==fe.numPlanes||Ge.numIntersection!==fe.numIntersection)||Ge.vertexAlphas!==Je||Ge.vertexTangents!==et||Ge.morphTargets!==Ve||Ge.morphNormals!==Tt||Ge.morphColors!==Bt||Ge.toneMapping!==Sn||Ge.morphTargetsCount!==Rt)&&(zt=!0):(zt=!0,Ge.__version=j.version);let Ji=Ge.currentProgram;zt===!0&&(Ji=Wh(j,z,k));let fo=!1,Ai=!1,Vl=!1,an=Ji.getUniforms(),Oi=Ge.uniforms;if(Ne.useProgram(Ji.program)&&(fo=!0,Ai=!0,Vl=!0),j.id!==b&&(b=j.id,Ai=!0),fo||M!==E){Ne.buffers.depth.getReversed()?(Q.copy(E.projectionMatrix),X1(Q),q1(Q),an.setValue(U,"projectionMatrix",Q)):an.setValue(U,"projectionMatrix",E.projectionMatrix),an.setValue(U,"viewMatrix",E.matrixWorldInverse);let yi=an.map.cameraPosition;yi!==void 0&&yi.setValue(U,He.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&an.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&an.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ai=!0,Vl=!0)}if(k.isSkinnedMesh){an.setOptional(U,k,"bindMatrix"),an.setOptional(U,k,"bindMatrixInverse");let hi=k.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),an.setValue(U,"boneTexture",hi.boneTexture,L))}k.isBatchedMesh&&(an.setOptional(U,k,"batchingTexture"),an.setValue(U,"batchingTexture",k._matricesTexture,L),an.setOptional(U,k,"batchingIdTexture"),an.setValue(U,"batchingIdTexture",k._indirectTexture,L),an.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&an.setValue(U,"batchingColorTexture",k._colorsTexture,L));let Bi=K.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&je.update(k,K,Ji),(Ai||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,an.setValue(U,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Oi.envMap.value=Pe,Oi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(Oi.envMapIntensity.value=z.environmentIntensity),Ai&&(an.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Q_(Oi,Vl),he&&j.fog===!0&&xe.refreshFogUniforms(Oi,he),xe.refreshMaterialUniforms(Oi,j,W,H,m.state.transmissionRenderTarget[E.id]),Zo.upload(U,fv(Ge),Oi,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zo.upload(U,fv(Ge),Oi,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&an.setValue(U,"center",k.center),an.setValue(U,"modelViewMatrix",k.modelViewMatrix),an.setValue(U,"normalMatrix",k.normalMatrix),an.setValue(U,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hi=j.uniformsGroups;for(let yi=0,sp=hi.length;yi<sp;yi++){let sa=hi[yi];B.update(sa,Ji),B.bind(sa,Ji)}}return Ji}function Q_(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function eM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,z,K){ze.get(E.texture).__webglTexture=z,ze.get(E.depthTexture).__webglTexture=K;let j=ze.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let K=ze.get(E);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0};let tM=U.createFramebuffer();this.setRenderTarget=function(E,z=0,K=0){C=E,w=z,T=K;let j=!0,k=null,he=!1,ve=!1;if(E){let Pe=ze.get(E);if(Pe.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Pe.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Pe.__hasExternalTextures)L.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Pe.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Je=E.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ve=!0);let et=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[z])?k=et[z][K]:k=et[z],he=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?k=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?k=et[K]:k=et,R.copy(E.viewport),O.copy(E.scissor),D=E.scissorTest}else R.copy($).multiplyScalar(W).floor(),O.copy(le).multiplyScalar(W).floor(),D=ue;if(K!==0&&(k=tM),Ne.bindFramebuffer(U.FRAMEBUFFER,k)&&j&&Ne.drawBuffers(E,k),Ne.viewport(R),Ne.scissor(O),Ne.setScissorTest(D),he){let Pe=ze.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,K)}else if(ve){let Pe=ze.get(E.texture),Je=z;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,K,Je)}else if(E!==null&&K!==0){let Pe=ze.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(E,z,K,j,k,he,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){Ne.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let Pe=E.texture,Je=Pe.format,et=Pe.type;if(!gt.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-j&&K>=0&&K<=E.height-k&&U.readPixels(z,K,j,k,ot.convert(Je),ot.convert(et),he)}finally{let Pe=C!==null?ze.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,z,K,j,k,he,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){let Pe=E.texture,Je=Pe.format,et=Pe.type;if(!gt.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-j&&K>=0&&K<=E.height-k){Ne.bindFramebuffer(U.FRAMEBUFFER,Ae);let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(z,K,j,k,ot.convert(Je),ot.convert(et),0);let Tt=C!==null?ze.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(U.FRAMEBUFFER,Tt);let Bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await W1(U,Bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.deleteBuffer(Ve),U.deleteSync(Bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,K=0){E.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-K),k=Math.floor(E.image.width*j),he=Math.floor(E.image.height*j),ve=z!==null?z.x:0,Ae=z!==null?z.y:0;L.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,ve,Ae,k,he),Ne.unbindTexture()};let nM=U.createFramebuffer(),iM=U.createFramebuffer();this.copyTextureToTexture=function(E,z,K=null,j=null,k=0,he=null){E.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],z=arguments[2],he=arguments[3]||0,K=null),he===null&&(k!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let ve,Ae,Pe,Je,et,Ve,Tt,Bt,Sn,un=E.isCompressedTexture?E.mipmaps[he]:E.image;if(K!==null)ve=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,et=K.min.y,Ve=K.isBox3?K.min.z:0;else{let Bi=Math.pow(2,-k);ve=Math.floor(un.width*Bi),Ae=Math.floor(un.height*Bi),E.isDataArrayTexture?Pe=un.depth:E.isData3DTexture?Pe=Math.floor(un.depth*Bi):Pe=1,Je=0,et=0,Ve=0}j!==null?(Tt=j.x,Bt=j.y,Sn=j.z):(Tt=0,Bt=0,Sn=0);let Rt=ot.convert(z.format),Ge=ot.convert(z.type),qn;z.isData3DTexture?(L.setTexture3D(z,0),qn=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(L.setTexture2DArray(z,0),qn=U.TEXTURE_2D_ARRAY):(L.setTexture2D(z,0),qn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let zt=U.getParameter(U.UNPACK_ROW_LENGTH),Ji=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fo=U.getParameter(U.UNPACK_SKIP_PIXELS),Ai=U.getParameter(U.UNPACK_SKIP_ROWS),Vl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,un.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);let an=E.isDataArrayTexture||E.isData3DTexture,Oi=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Bi=ze.get(E),hi=ze.get(z),yi=ze.get(Bi.__renderTarget),sp=ze.get(hi.__renderTarget);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,yi.__webglFramebuffer),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,sp.__webglFramebuffer);for(let sa=0;sa<Pe;sa++)an&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,k,Ve+sa),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,he,Sn+sa)),U.blitFramebuffer(Je,et,ve,Ae,Tt,Bt,ve,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||ze.has(E)){let Bi=ze.get(E),hi=ze.get(z);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,nM),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,iM);for(let yi=0;yi<Pe;yi++)an?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bi.__webglTexture,k,Ve+yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bi.__webglTexture,k),Oi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hi.__webglTexture,he,Sn+yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hi.__webglTexture,he),k!==0?U.blitFramebuffer(Je,et,ve,Ae,Tt,Bt,ve,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):Oi?U.copyTexSubImage3D(qn,he,Tt,Bt,Sn+yi,Je,et,ve,Ae):U.copyTexSubImage2D(qn,he,Tt,Bt,Je,et,ve,Ae);Ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Oi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(qn,he,Tt,Bt,Sn,ve,Ae,Pe,Rt,Ge,un.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(qn,he,Tt,Bt,Sn,ve,Ae,Pe,Rt,un.data):U.texSubImage3D(qn,he,Tt,Bt,Sn,ve,Ae,Pe,Rt,Ge,un):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,Tt,Bt,ve,Ae,Rt,Ge,un.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,Tt,Bt,un.width,un.height,Rt,un.data):U.texSubImage2D(U.TEXTURE_2D,he,Tt,Bt,ve,Ae,Rt,Ge,un);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ji),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fo),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ai),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Vl),he===0&&z.generateMipmaps&&U.generateMipmap(qn),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,z,K=null,j=null,k=0){return E.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,K,j,k)},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,Ne.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var NT=[[3650,23,5.4,.095,65],[5600,28,4.2,.135,76],[9200,55,6.1,.245,49],[4900,31,3.8,.165,60]],Um=9.80665,FT=1.225,Ws=$t.clamp,Nm=n=>n.vx==null?null:new P(n.vx,n.vy,n.vz);function Fm(n,e){n.vx=e.x,n.vy=e.y,n.vz=e.z,n.speed=e.length()}function OT(n){let e=Math.abs(n);return Math.sign(n)*(e<=.28?5.4*e:1.512*Math.max(.28,1-4*(e-.28)))}function Ax(n,e,t,i,r,s,a){let[o,l,c,h,u]=NT[n.j],f=n.speed,d=Nm(n)??new P(0,0,-f).applyQuaternion(i),g=d.lengthSq()>1e-4?d.normalize():new P(0,0,-1).applyQuaternion(i),v=new P(0,0,-1).applyQuaternion(i),p=new Et().setFromUnitVectors(v,g).multiply(i),m=Ws(e.roll||0,-1,1);Math.abs(m)>.88&&(n.acro=!0),Math.abs(m)<.09&&(n.acro=!1);let _=e.free!==!1||n.acro,x=new P(1,0,0).applyQuaternion(p).y,y=r*(_?-m:Ws((-m*(e.soft?.72:1.13)-x)*4,-1,1)),S=1-Math.exp(-t/h),w=y*t+(n.omega-y)*h*S;n.omega+=(y-n.omega)*S,p.multiply(new Et().setFromAxisAngle(new P(0,0,1),w));let T=new P(0,1,0).applyQuaternion(p),C=new P(1,0,0).applyQuaternion(p),b=Math.hypot(g.x,g.z),M=.5*FT*f*f*l/o,R=Ws(e.pitch||0,-1,1),O=Ws(e.yaw||0,-1,1);(m||R||O)&&(n.tookControl=!0);let D=Um*b*(_?1:1/Math.max(.55,T.y)),N=Math.min(.34,D/Math.max(.01,5.4*M)),V=!e.manual&&!n.tookControl&&n.age<4.3?Ws((.105-Math.asin(Ws(g.y,-1,1)))*4,-.3,.32):R*r*.4,H=Ws(V*f/Math.max(1,5.4*M),-.34,.34);n.alpha+=(H-n.alpha)*S,n.beta+=(O*Math.min(.19,r*.34*f/Math.max(1,4.5*M))-n.beta)*S;let W=N+n.alpha,Y=OT(W),te=n.beta*4.5;n.stall=Math.abs(W)>.28||f<24&&g.y>0;let $=M*Y;n.load=$/Um;let le=.023+Y*Y/(Math.PI*c*.8)+te*te*.06+.32*Math.max(0,Math.abs(W)-.28),ue=M*le,X=M*(.023+Math.min(1.5,N*5.4)**2/(Math.PI*c*.8)),ne=Ws((s-f)*(a?1.55:.34)+X,-30,a?152:u),se=T.multiplyScalar($).addScaledVector(C,M*te);se.y-=Um;let Q=se.dot(g);f<24&&g.y>.985&&se.addScaledVector(new P(0,-1,0).applyQuaternion(p),2*(1-f/24)),se.addScaledVector(g,-Q);let pe=Math.max(.1,f+(ne-ue+Q)*t),He=new P().crossVectors(g,se),Te=Math.min(1.6,He.length()/Math.max(1,(f+pe)/2))*t;if(Te>1e-10){let Ot=new Et().setFromAxisAngle(He.normalize(),Te);p.premultiply(Ot),g.applyQuaternion(Ot)}return Fm(n,g.multiplyScalar(pe)),p.multiply(new Et().setFromEuler(new yn(n.alpha,-n.beta,0,"YXZ")))}var ar=["Ba\xEDa da Coroa","Fiordes da Aurora","Caldeira Rubra"],ka=n=>Number.isInteger(n)&&n>0&&n<ar.length?n:0;var Om=[],Hi=n=>n<0?0:n>1?1:n*n*(3-2*n),$o=new Float32Array(65536),Bm=191;for(let n=0;n<$o.length;n++)Bm=Math.imul(1664525,Bm)+1013904223>>>0,$o[n]=Bm/2147483648-1;function Vf(n,e){let t=Math.floor(n),i=Math.floor(e),r=t+i*256&65535,s=Hi(n-t),a=Hi(e-i);return($o[r]*(1-s)+$o[r+1&65535]*s)*(1-a)+($o[r+256&65535]*(1-s)+$o[r+257&65535]*s)*a}var zm=[[-1390,-1050,1140,1030],[1310,590,890,735],[990,-1700,650,490],[-1170,1500,710,470]];function BT(n,e,t){let i=Math.sqrt(e*e+t*t);if(i>2840||i<280)return-60;let r=Vf(e/510,t/510),s=Vf((e+t)/324,(t-e)/324),a=Vf(e/106,t/106),o=Vf(e/49,t/49),l=80*s+47*a+18*o,c=-120;if(n===1){let d=Math.abs(e-355*Math.sin(t/575)-130*r-68*a),g=Math.min(Math.abs(t+640+210*Math.cos(e/465)+105*s),Math.abs(t-1230-250*Math.sin(e/420)+80*a)),v=Hi((d-260)/580)*Hi((g-110)/490)*Hi((2680-d)/900);c=(590+355*r+195*s+178*(1-Math.abs(a))+l)*v-87,c=Math.max(c,136-1.45*Math.abs(d-326+56*s)+l*.74-90*Math.abs(r),260-Math.abs(d-2120+s*120)*1.3+l),c=Math.max(c,125-2.1*Math.abs(d-285+60*r)+l*.58-105*Hi((g-30)/450))}else{for(let[g,v,p,m]of zm){let _=e-g,x=t-v,y=Math.sqrt(_*_+x*x)/p+.055*s+.029*a,S=m*(1.18-1.34*y+.08*r)-m*.26*(1-Hi((y-.09)/.13));c=Math.max(c,S+l*.68)}let d=Math.abs(i-2220-238*r-96*s);c=Math.max(c,375-1.5*d+l+160*r-650*Hi((Math.cos(Math.atan2(e,t)*5+.65)+.12)*1.2))}let h=Math.round(Math.atan2(e,t)*4/Math.PI)*Math.PI/4,u=Math.abs(e*Math.cos(h)-t*Math.sin(h)),f=Hi((i-1630)/650)*(1-Hi((u-120)/450));return Math.max(-95,(c+65)*Hi((2840-i)/450)*Hi((i-280)/350)*(1-f)-65)}function Nc(n){if(!Om[n]){let e=new Float32Array(90601);for(let t=0;t<e.length;t++)e[t]=BT(n,t%301*24-3600,Math.floor(t/301)*24-3600);Om[n]=e}return Om[n]}function Ex(n,e,t){let i=Nc(n),r=(e+3600)/24,s=(t+3600)/24;if(r<0||s<0||r>=300||s>=300)return 0;let a=Math.floor(r)+301*Math.floor(s);r%=1,s%=1;let o=i[a],l=i[a+1],c=i[a+301],h=i[a+301+1];return Math.max(0,r+s<=1?o+(l-o)*r+(c-o)*s:h+(c-h)*(1-r)+(l-h)*(1-s))}function km(n,e){let t=new ba(e.map(([i,r])=>new P(i,0,r)),!0);return t.arcLengthDivisions=e.length*384,{line:t,speed:n,period:t.getLength()/n}}var Cx=[km(15,[[185,2100],[205,1630],[185,1100],[-35,781],[-270,1050],[-192,1610],[-174,2040],[-82,2340],[128,2350]]),km(11,[[534,2170],[814,2035],[1205,2170],[1440,2350],[1250,2540],[740,2510],[465,2400]]),km(13,[[-425,2580],[-989,2650],[-1520,2490],[-1750,2230],[-1890,2400],[-1540,2770],[-848,2900],[-278,2820],[-139,2640]])],Hm=[.02,.44,.18,.67,.06,.58],dI=Hm.map((n,e)=>Cx[e>>1].period),Vm=new P,Gm=new P;function Wm(n,e){let{line:t,speed:i,period:r}=Cx[n>>1],s=Hm[n]+e/r,a=s-Math.floor(s);return t.getPointAt(a,Vm),t.getTangentAt(a,Gm),[Vm.x,Vm.z,Math.atan2(-Gm.x,-Gm.z),i]}var Er=n=>Hm.map((e,t)=>Wm(t,n));var Ir=["Andorinha","Falc\xE3o","Condor","Arraia"],kc=[85,95,130,105],Bc=[215,255,185,220],Rr=[155,115,85,125],Vc=["M\xEDssil","Escudo","Impulso","Reparo","Flares"];var Xf=["Vega","Fal\xE9sia","Brisa","\xCDcaro","Lua","Raio","Nimbo","Trov\xE3o"],ye=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n)),Mn=Math.PI*2,Oc=n=>Math.atan2(Math.sin(n),Math.cos(n)),Wt=n=>n.q?new Et().fromArray(n.q).normalize():new Et().setFromEuler(new yn(n.pitch,n.yaw,n.bank,"YXZ")),$e=n=>new P(n.x,n.y,n.z),Si=n=>new P(0,0,-1).applyQuaternion(Wt(n)),Va=n=>Nm(n)?.normalize()??Si(n),Qt=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Pr=n=>({x:3200*Math.sin(n*Mn/8),z:3200*Math.cos(n*Mn/8),y:124,yaw:n*Mn/8});function ps(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Rx=ps(32),zT=[[-1400,-500,870,580],[-1550,450,700,600],[-2200,50,880,720],[-710,-1800,660,690],[680,-1700,580,520],[1180,1430,620,450],[-900,1980,600,350],[2350,-880,480,260],[1800,420,670,120],[-250,0,200,345],[250,0,200,345]],qm=450,or=16,dn=qm+1,_n=new Float32Array(dn**2),Ix=ps(4291),kT=Float32Array.from({length:65536},()=>Ix()*2-1);function Fc(n,e){let t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i;r*=r*(3-2*r),s*=s*(3-2*s);let a=(o,l)=>kT[(o&255)+((l&255)<<8)];return(1-s)*(a(t,i)*(1-r)+a(t+1,i)*r)+s*(a(t,i+1)*(1-r)+a(t+1,i+1)*r)}function Hf(n){return n=ye(n,0,1),n*n*(3-2*n)}for(let n=0;n<_n.length;n++){let e=n%dn*or-3600,t=Math.floor(n/dn)*or-3600,i=-38,r=Fc(e/168,t/168),s=Fc(e/55,t/55),a=Math.abs(Fc(e/104+r*.45,t/192)),o=Fc(t/242,e/273),l=1-Math.abs(Fc(e/119+o*.71,t/142+r*.86));for(let[h,u,f,d]of zT){let g=((e-h)**2+(t-u)**2)/f**2;if(g<1.5){if(d>=350){let m=Math.sqrt(g)+.135*r+.074*o+.033*s,_=Hf((1.05-m)/.48),x=Hf((.86-m)/.83),y=1-l*l;i=Math.max(i,d*(_*(.42+.12*o+.068*r+.044*s-.17*y)+x*(.66-.22*a))-36+18*r);continue}let p=1-Math.max(0,g+.12*r+.05*s+(d===345?.24*o+.13*a:0))**1.72;i=Math.max(i,d*(p+.16*r-.19*a+.05*s)-12)}}t<-800&&(i=Math.min(i,(Math.abs(e-170*Math.sin(t/260))-115)*3));let c=Math.min(Math.abs(e),Math.abs(t),Math.abs(Math.abs(e)-Math.abs(t))*.707);if(e*e+t*t>42e4&&i>45){let h=45+Math.max(0,c-69)*2.65;e>1100&&t>0&&t<1e3&&e>t+450?i=Math.min(i,h):i=45+(i-45)*Hf((c-54)/(260+r*85+o*42))}_n[n]=Math.max(-38,i)}for(let n=0;n<2;n++){let e=_n.slice();for(let t=dn+1;t<e.length-dn-1;t++){let i=Hf((e[t]-90)/120);if(!i)continue;let r=(e[t-dn]+e[t+dn]+e[t-1]+e[t+1])*.25;_n[t]+=(r-e[t])*i*.72}}for(let n=0;n<35e3;n++){let e=Math.floor(Ix()*_n.length),t=0;for(let i=0;i<32&&_n[e]>12;i++){let r=e;for(let a of[-1,1,dn,-dn,dn+1,dn-1,1-dn,-dn-1])_n[e+a]<_n[r]&&(r=e+a);let s=ye(((_n[e]-_n[r])*.19-t)*.33,-2,2.8);if(_n[e]-=s,t+=s,r===e)break;e=r}}function Cn(n,e,t=0){if(t)return Ex(t,n,e);let i=(n+3600)/or,r=(e+3600)/or;if(i<0||r<0||i>=qm||r>=qm)return 0;let s=Math.floor(i)+dn*Math.floor(r);i%=1,r%=1;let a=_n[s],o=_n[s+1],l=_n[s+dn],c=_n[s+dn+1];return Math.max(0,i+r<=1?a+(o-a)*i+(l-a)*r:c+(l-c)*(1-i)+(o-c)*(1-r))}var zc=[];for(let n=0;n<9;n++)for(let e=0;e<9;e++){let t=1370+n*104,i=24+e*112,r=Cn(t,i);r>35&&n!==4&&e!==4&&i>105&&zc.push([t,i,25+Rx()*14,r+60+Rx()**2*420])}var Ti=Array.from({length:6},(n,e)=>[(-1)**e*(230+173*e),1910+97*e,.21*e]),qf=[],Wf=new Map,Gf=ps(725);for(let n=0;n<_n.length;n++){let e=_n[n],t=n%dn*or-3600,i=Math.floor(n/dn)*or-3600;if(e>20&&e<520&&Math.abs(e-Cn(t+11,i+9))<9&&Math.abs(e-Cn(t-9,i+11))<10&&Gf()<.53&&!(t>1300&&i>80&&t<2360&&i<990)){let r=6+Gf()*9;for(let s=0;s<2;s++){let a=t+Gf()*18-9,o=i+Gf()*18-9,l=Cn(a,o);if(l<12||Math.abs(l-e)>10)continue;let c=[a,l+r*.44,o,r,n];qf.push(c);for(let h=Math.floor((a-r)/32);h<=Math.floor((a+r)/32);h++)for(let u=Math.floor((o-r)/32);u<=Math.floor((o+r)/32);u++){let f=h*512+u;Wf.has(f)||Wf.set(f,[]),Wf.get(f).push(c)}}}}var Xm=Array.from({length:49},(n,e)=>297+21*Math.cos(e*.287)+11*Math.sin(e*.64)+5*Math.sin(1.53*e)+27*Math.abs(e/24-1));function VT(n){let e=(n+252)/10.5,t=Math.floor(e);return Xm[t]+(Xm[t+1]-Xm[t])*(e-t)}function Xs(n,e=Ti,t=0){let{x:i,y:r,z:s}=n,a=Math.abs(i),o=Math.abs(s-1650);if(t){if(r<=Cn(i,s,t))return!0;if(r>150)return!1}else{if(r>920)return!1;if(r<=Cn(i,s))return!0;if(r<560){let l=Wf.get(Math.floor(i/32)*512+Math.floor(s/32));if(l)for(let[c,h,u,f]of l){let d=(r-h)/f,g=((i-c)**2+(s-u)**2)/(f*f),v=h-f*.44;if(!(d<-.8||d>1.34)){if(g<.014&&d<.65)return!0;if(v<50){if(d>.39&&d<1.1&&g<.8)return!0}else if(v>220){if(d>-.16&&g<(.84-.55*d)**2)return!0}else if(g+((d-.3)*.92)**2<.75)return!0}}}if(r<21)for(let[l,c,h]of e){if(Math.abs(i-l)>33||Math.abs(s-c)>33)continue;let u=Math.abs((i-l)*Math.cos(h)-(s-c)*Math.sin(h)),f=(s-c)*Math.cos(h)+(i-l)*Math.sin(h);if(u<9.5&&Math.abs(f)<30&&r<=6||u<7.5&&Math.abs(f-6)<12.5&&r<=13.5||u<4&&Math.abs(f-8)<3&&r<=19.5)return!0}if(r<206.5&&Math.abs(i-895)<39&&Math.abs(s-2214)<39){let l=r<10?35:r<15?29:r<164?24-r/16:r<180?22:r<195?15:r<199?18:18-(r-199)*2;if((i-895)**2+(s-2214)**2<l**2)return!0}if(a<252&&Math.abs(s)<50&&r<VT(i)&&r>220-a*a*.0024)return!0;if(i>1300&&i<2400&&s>-50&&s<1040)for(let l=0;l<zc.length;l++){let[c,h,u,f]=zc[l],d=Math.abs(c-i),g=Math.abs(h-s),v=l%4,p=v===1&&r>f*.66?u*.84:u;if(d<=p+1&&g<=p+1&&d+g<=p*(2-[.15,.2,.31,.49][v])+2&&r<f+4||Math.max(d,g)<u*.51&&r<f+17)return!0}if(o<41&&a<=801&&r<346){let l=Math.abs(a-404);if(o<=18&&r>=140&&r<=159||l<28&&o<40.5&&r<16||l<20&&o<32&&r<28||l<=13.5&&Math.abs(o-21)<=7.5&&r<=341)return!0;if(l<=11.5&&o<=16){if([66,126,268,311].some(c=>Math.abs(r-c)<6))return!0;if(l<=3.1){for(let[c,h]of[[32,60],[72,120],[274,305]])if(r>=c&&r<=h&&Math.abs(o-Math.abs((r-c)/(h-c)*30-15))<3.4)return!0}}if(Math.abs(o-17)<2.4&&r>156){let c=f=>178+153*(1-Math.abs(f-404)/404)**2,h=Math.floor(a/20)*20,u=c(h)+(c(h+20)-c(h))*(a-h)/20;if(Math.abs(r-u)<2.5||Math.abs(o-17)<1&&Math.abs(a-Math.round(a/20)*20)<1&&r<u)return!0}}}if(r<=150&&Math.hypot(i,s)>2870){let l=Math.round(Math.atan2(i,s)*8/Mn)*Mn/8,c=Math.abs(i*Math.cos(l)-s*Math.sin(l)),h=s*Math.cos(l)+i*Math.sin(l)-3200;if(c<49&&Math.abs(h)<82&&r<120.5||c<32.5&&h>-308&&h<72&&r>119&&r<121||c>24&&c<28&&h<-80&&h>-302&&r>106&&r<120||c>=29&&c<34&&h>-33&&h<37&&r>121&&r<145||c<36.5&&h>-37&&h<47&&r>=121&&(c>=33.5||h>=43.5||r>=146.5))return!0}return!1}function Cr(n,e,t=Ti,i=0){let r=Math.ceil(Qt(n,e)/4);for(let s=1;s<r;s++)if(Xs($e(n).lerp(e,s/r),t,i))return!1;return!0}var Ym=()=>({x:0,y:450,z:0});function Px(n=!1,e=!1,t=!0,i=0){i=ka(i);let r={arena:i,time:-3,patrol:!0,king:-1,left:300,shared:n,training:e,win:-1,crown:Ym(),drop:0,planes:[],boxes:[],shots:[],events:[],seq:0};for(let s=0;s<8;s++){let a=Gc(s,s%4,Xf[s],!0);a.out=!t,r.planes.push(a)}for(let s=0;s<16;s++){let a=s*Mn/16,o=s%2?960:2040,l=o*Math.sin(a),c=o*Math.cos(a);r.boxes.push({x:l,z:c,y:Math.max(Cn(l,c,i)+100,s%2?510:320),type:s%5,cd:0})}return r}function Gc(n,e,t,i=!1){return{i:n,j:e,name:t,bot:i,...Pr(n),q:null,acro:!1,pitch:0,bank:0,speed:0,vx:null,vy:0,vz:0,omega:0,alpha:0,beta:0,load:0,stall:!1,hp:kc[e],heat:0,cool:0,hot:!1,dead:0,age:0,miss:0,item:-1,shield:0,boost:0,nitro:1,turbo:!1,recharge:0,exhausted:!1,tookControl:!1,heal:0,lock:0,target:-1,kills:0,deaths:0,steals:0,hold:0,best:0,streak:0,hits:0,fired:0,assists:0}}function jo(n,e,t,i=-1,r=0){n.events.push({id:++n.seq,t:e,x:t.x,y:t.y,z:t.z,i:t.i,k:i,extra:r,time:n.time}),n.events.length>36&&n.events.shift()}function Zm(n,e){n.king=e,n.shared||(n.left=300);for(let t of n.planes)t.streak=0;if(e>=0){let t=n.planes[e];t.steals++,jo(n,"crown",t)}}function GT(n,e){e.i===n.king&&(Zm(n,-1),n.crown=$e(e),n.crown.y=Math.max(250,Cn(e.x,e.z,n.arena)+100,e.y),(Xs(n.crown,n.patrol?Er(n.time):Ti,n.arena)||n.crown.length()>2950)&&(n.crown=Ym()),n.drop=n.time)}function Lx(n,e,t,i){e.hp=0,e.dead=5,e.deaths++,e.protect=!1;let r=n.planes[t];r&&r.kills++;for(let[s,a]of Object.entries(e.damage||{}))+s!==t&&n.time-a<8&&n.planes[s].assists++;e.damage={},jo(n,"death",e,t,i),n.king===e.i&&(r&&!r.dead&&!r.out?Zm(n,t):GT(n,e))}function HT(n,e,t,i,r){if(!(e.dead||e.protect)){if(e.shield>0){let s=Math.min(i,e.armor);e.armor-=s,i-=s,e.armor||(e.shield=0)}e.hp-=i,(e.damage??={})[t]=n.time,e.heal=0,n.planes[t].hits++,jo(n,"hit",e,t),e.hp<=0&&Lx(n,e,t,r)}}function WT(n,e,t){let i=n.king===e.i,r=n.planes[n.king]||n.crown,s=n.time*.144+e.i,a=i?{x:2020*Math.sin(s),z:2e3*Math.cos(s),y:910+175*Math.cos(s*4)}:r;if(n.training&&(a={x:1450*Math.cos(s),z:1430*Math.sin(s),y:760}),!i&&n.king>=0&&!e.miss&&e.item<0&&e.i%2){let d=n.boxes.find(g=>!g.cd&&Qt(e,g)<510&&Si(e).dot($e(g).sub(e).normalize())>.76);d&&(a=d)}let o=Qt(e,a),l=Si(e),c=$e(a).sub(e);!i&&a.speed&&c.addScaledVector(Va(a),a.speed*o/900);let h=Oc(Math.atan2(-c.x,-c.z)-e.yaw),u=Math.atan2(c.y,Math.hypot(c.x,c.z));for(let d=1;d<=5;d++){let g=$e(e).addScaledVector(l,85*d);(Xs(g,t,n.arena)||Cn(g.x,g.z,n.arena)>g.y-60)&&(u=Math.max(u,.83))}let f=!n.training&&!i&&n.king>=0&&o<950&&l.dot(c.normalize())>.982&&Math.sin(n.time*3+e.i*8)>.05;return{gas:i?.98:.84+.15*Math.cos(e.i*3),pitch:ye((u-e.pitch)*3),roll:ye(-h*1.4),yaw:ye(-h*2),fire:f,use:e.hp<70||i,aim:e.lock<1&&o<830&&l.dot(c.normalize())>.952}}function ds(n,e){n.q=e.normalize().toArray();let t=new yn().setFromQuaternion(e,"YXZ");n.yaw=t.y,n.pitch=t.x,n.bank=t.z}var lr=[{tip:[5.57,.105,-.73],engine:[0,.06,4.98],nose:6.73,wing:[3.4,.15,-.45],fin:[1.37,2.19,3.9],gun:1.65},{tip:[5.12,.105,3.31],engine:[.815,.04,5.12],nose:8.56,wing:[3,.15,1.71],fin:[1.97,2.59,3.69],gun:1.78},{tip:[7.45,.105,.85],engine:[1.63,1.42,4.31],nose:6.13,wing:[4.5,.15,-.4],fin:[3.23,1.93,4.22],gun:2.41},{tip:[6.92,.105,2.29],engine:[1.34,.11,3.63],nose:7.08,wing:[3.5,.15,.63],fin:[4.88,.93,2.47],gun:2.1}],XT=lr.map(({tip:n,engine:e,nose:t,wing:i,fin:r},s)=>[[0,-.8,0],[0,-.15,-t],[0,0,[4.98,4.6,4.2,3.28][s]],[0,[1.54,1.37,1.71,1.3][s],-1.7],...[-1,1].flatMap(a=>[n,i,r,e,...s===2?[[1.63,2.22,1.65],[5.27,-.865,-.25]]:s===0?[[5.65,.91,-1]]:[]].map(([o,l,c])=>[o*a,l,c]))]);function qT(n,e,t,i,r){let s=Wt(n),a=Math.max(1,Math.ceil(Qt(n,e)/1.8));for(let o=1;o<=a;o++){let l=o/a,c=t.clone().slerp(s,l),h=e.clone().lerp(n,l);for(let[u,f,d]of XT[n.j])if(Xs(new P(u,f,d).applyQuaternion(c).add(h),i,r))return Object.assign(n,h),n.bot||ds(n,c),!0}return!1}function Km(n,e,t){let i=n.j,r=ye(e.roll||0),s=ye(e.pitch||0);n.age+=t,n.bot&&(n.bank+=ye(Oc(-r*(e.soft?.72:1.13)-n.bank)*5)*Rr[i]*t*.01745),e.turbo||(n.exhausted=!1),n.turbo=!!(e.turbo&&!n.exhausted&&!n.boost&&n.nitro>0&&n.speed>=68),n.turbo?(n.nitro=Math.max(0,n.nitro-t/3),n.recharge=1,n.nitro<1e-6&&(n.nitro=0,n.exhausted=!0)):n.recharge>0?n.recharge=Math.max(0,n.recharge-t):n.nitro=Math.min(1,n.nitro+t/8);let a=n.turbo||n.boost>0,o=Rr[i]/135,l=a?Bc[i]+(n.boost?120:103):ye(e.gas||0,0,1)*Bc[i];if(!n.bot&&(n.q||n.speed>=68||Math.abs(n.y-124)>.01))ds(n,Ax(n,e,t,Wt(n),Rr[i]*Math.PI/180,l,a));else if(n.speed+=ye((l-n.speed)*(a?2.4:1.35)-23*Math.sin(n.pitch)-8*Math.abs(Math.sin(n.bank)),-85,a?169:82)*t,!n.bot||n.speed<68&&n.age<6&&n.y<=124.01&&!n.q)n.pitch=0,n.bank=0,n.y=124;else{let g=(n.speed>45?1:.45)*o;n.yaw=Oc(n.yaw+t*g*(Math.sin(n.bank)*1.22-(e.yaw||0)*.62+Math.sin(n.bank)*s*.62)),n.pitch=ye(n.pitch+t*(g*s*1.14*Math.cos(n.bank)-(n.speed<46?.65:0)),-1.54,1.54),n.age<4.3&&!e.manual&&n.pitch<.105&&s>=0&&(n.pitch=Math.min(.105,n.pitch+t*.43))}let c=Va(n),h=$e(n).addScaledVector(c,n.speed*t),u=h.length(),f=h.clone().normalize(),d=f.dot(c);if(u>3550&&d>0){let g=ye((u-3550)/430,0,1);if(n.yaw=Oc(n.yaw+ye(Oc(Math.atan2(h.x,h.z)-n.yaw))*t*g*3),(n.bot||n.y>2800)&&(n.pitch+=ye(-Math.asin(f.y)*.3-n.pitch)*t*g*2),n.q){let v=Wt(n);ds(n,Wt({...n,q:null})),Fm(n,c.multiplyScalar(n.speed).applyQuaternion(Wt(n).multiply(v.invert())))}!n.bot&&n.y<2800&&f.setY(0).normalize(),h.addScaledVector(f,-d*g*n.speed*t)}u>3990&&h.clampLength(0,3990),Object.assign(n,{x:h.x,y:h.y,z:h.z})}function Yf(n,e,t=1/60){if(n.win>=0||(n.time+=t,n.time<0))return;let i=n.arena?[]:n.patrol?Er(n.time):Ti,r=1e9,s=-1;n.king<0&&n.time-n.drop>15&&(n.crown=Ym());for(let a of n.boxes)a.cd=Math.max(0,a.cd-t);for(let a of n.planes){if(a.out)continue;if(a.dead){if(a.dead=Math.max(0,a.dead-t),!a.dead){let p={...a};a.aggressive=!1,Object.assign(a,Gc(a.i,a.j,a.name,a.bot));for(let m of["kills","deaths","steals","best","hold","hits","fired","assists"])a[m]=p[m]}continue}let o=a.bot?WT(n,a,i):e[a.i]||{},l=$e(a),c=Wt(a);if(Km(a,o,t),qT(a,l,c,i,n.arena)){Lx(n,a,-1,"Impacto");continue}a.protect=a.age<3&&!o.fire&&!a.aggressive,o.fire&&(a.aggressive=!0);for(let p of["boost","shield","cool","heal"])a[p]=Math.max(0,a[p]-t);if(a.heal&&(a.hp=Math.min(kc[a.j],a.hp+6.25*t)),!a.protect){if(n.king<0){let p=$e(a).sub(l),m=l.sub(n.crown),_=p.lengthSq(),x=p.dot(m),y=x*x-_*(m.lengthSq()-625);if(_&&y>=0){let S=(-x-Math.sqrt(y))/_;(S>=0&&S<=1&&S<r||m.lengthSq()<625&&r>0)&&(r=Math.max(0,S),s=a.i)}}for(let p of n.boxes)if(!p.cd&&Qt(p,a)<48){if(p.type===0){if(a.miss)continue;a.miss=1}else{if(a.item>=0&&!o.swap)continue;a.item=p.type}p.cd=25,jo(n,"item",a,p.type)}}if(o.use&&a.item>0&&!a.used){let p=a.item;if(a.item=-1,jo(n,"use",a,p),p===1&&(a.shield=5,a.armor=50),p===2&&(a.boost=3),p===3&&(a.heal=4),p===4)for(let m of n.shots)m.target===a.i&&(m.target=-1)}a.used=!!o.use;let h=Si(a),u=-1,f=.94;if(o.aim&&a.miss&&!o.cancel){for(let p of n.planes)if((o.follow==null||p.i===o.follow)&&!p.dead&&!p.out&&a!==p&&!p.protect&&Qt(a,p)<850){let m=h.dot($e(p).sub(a).normalize());m>f&&Cr(a,p,i,n.arena)&&(f=m,u=p.i)}}o.aim&&(a.lock=u<0?0:Math.min(1,a.target===u?a.lock+t/1.3:t),a.target=u);let d=n.planes[a.target],g=!o.aim&&a.lock>=1&&a.miss&&!o.cancel&&d&&(o.follow==null||o.follow===d.i)&&!d.out&&!d.dead&&!d.protect&&Qt(a,d)<850&&h.dot($e(d).sub(a).normalize())>.94&&Cr(a,d,i,n.arena);a.heat<.28&&(a.hot=!1);let v=o.fire&&!a.hot&&!a.cool;if(g||v){let p=$e(a).addScaledVector(h,lr[a.j].nose+.35);g||p.add(new P((a.fired%2?1:-1)*lr[a.j].gun,-.25,0).applyQuaternion(Wt(a)));let m={...p,v:h,k:a.i,life:g?6:1.23,target:g?a.target:-1,m:!!g};n.shots.push(m),a.fired++,g?(a.miss=0,jo(n,"missile",a,a.target)):(a.cool=.065,a.heat+=1/60,a.heat>=.999&&(a.hot=!0))}o.aim||(a.lock=0,a.target=-1),(!o.fire||a.hot)&&(a.heat=Math.max(0,a.heat-t*.4))}if(s>=0&&n.king<0&&!n.planes[s].dead&&Zm(n,s),n.shots=n.shots.filter(a=>{let o=n.planes[a.target];if(o&&!o.dead&&!o.out){let d=$e(o).sub(a).normalize();d.dot(a.v)<-.1||!Cr(a,o,i,n.arena)?a.target=-1:a.v.lerp(d,t*4).normalize()}let l=(a.m?430:900)*t,c=$e(a),h=c.clone().addScaledVector(a.v,l);if(Xs(h,i,n.arena)||!Cr(c,h,i,n.arena)||h.length()>4e3)return!1;let u,f=1/0;for(let d of n.planes)if(!d.dead&&!d.out&&!d.protect&&d.i!==a.k){let g=$e(d).sub(c),v=ye(g.dot(a.v),0,l);v<f&&g.addScaledVector(a.v,-v).lengthSq()<(a.m?400:144)&&(u=d,f=v)}return u?(HT(n,u,a.k,a.m?55:6,a.m?"M\xEDssil":"Metralhadora"),!1):(Object.assign(a,h),(a.life-=t)>0)}),n.king>=0){let a=n.planes[n.king];a.hold+=t,a.streak+=t,a.best=Math.max(a.best,a.streak),!n.training&&(n.left-=t)<1e-7&&(n.left=0,n.win=n.king)}}var Dx=new WeakMap;function YT(n){let e=[];return n.traverse(t=>{let{hinge:i,control:r,side:s,fan:a}=t.userData;a&&e.push({node:t,control:"Fan",side:a}),i&&e.push({node:t,control:r,side:s,axis:new P(...i).normalize()})}),Dx.set(n,e),e}function Jo(n,e){let{bank:t,pitch:i,yaw:r,flap:s}=e;for(let{node:a,control:o,side:l,axis:c}of Dx.get(n)||YT(n)){let h=0;switch(o){case"Fan":a.rotation.z=l*(e.spin??0);continue;case"Flap":h=23*s;break;case"Aileron":h=-l*t*22;break;case"Elevator":h=-i*25;break;case"Canard":h=i*19;break;case"Rudder":h=r*27;break;case"Elevon":h=ye(-l*t*.78-i*.85)*29;break}a.quaternion.setFromAxisAngle(c,h*$t.DEG2RAD)}}function Zf(n){let e=new Et,t=new Et,i={bank:0,pitch:0,yaw:0,flap:0,spin:0},r;return(s,a,o,l)=>{if(o===r)return i;let c=o-r,h=r===void 0||c<0||c>.35;r=o,t.copy(e).invert().multiply(s),e.copy(s);let u=h?0:(t.w<0?-2:2)/c;h||(i.spin=(i.spin+Math.min(.21,c*(1.25+4.8*Math.min(a/300,1))))%(2*Math.PI));let f=Rr[n]/135,d=h?1:1-Math.exp(-c*(n===2?9:15)),g=1-.28*$t.smoothstep(a,155,315),v=l?.roll??-t.z*u/(Rr[n]*$t.DEG2RAD),p=l?.pitch||t.x*u/(1.14*f),m=l?.yaw??-t.y*u/(.75*f);i.bank+=(ye(v)*g-i.bank)*d,i.pitch+=(ye(p)*g-i.pitch)*d,i.yaw+=(ye(m)*g-i.yaw)*d;let _=1-$t.smoothstep(a,62,116);return i.flap+=(_-i.flap)*(h?1:1-Math.exp(-c*2.65)),i}}function Ux(n,e,t=!0){let i=t?e%9:0,r=s=>Math.sin(2*Math.PI*ye((i-s)/2,0,1));Jo(n,{spin:e*1.25,bank:r(0),pitch:r(2),yaw:r(4),flap:.5-.5*Math.cos(Math.PI*ye(i-6,0,2))})}var Qo;function Nx(){if(Qo)return Qo;let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=414,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(c,...h)=>{e.fillStyle=c,e.fillRect(...h)},s=(c,h,u,f,d="#f6ebcc")=>{e.font="900 "+f+"px sans-serif",e.fillStyle=d,e.fillText(c,h,u)},a="#13202b",o="#f7eed8",l="#ffb931";for(let c=0;c<8;c++){if(e.save(),e.translate(c%4*256,c>=4?256:0),e.beginPath(),e.rect(0,0,256,256),e.clip(),r(["#eeeeee","#ff6929","#ffbf34","#174969","#e8e8e8","#89332a","#253f56","#354e5c"][c],0,0,256,256),c===0||c===1){for(let h=0;h<256;h+=4)r("#0613281c",0,h,256,2),r("#fff6",h,0,1,256);for(let h=0;h<9;h++){e.fillStyle="#0a122526",e.beginPath();let u=i()*256;e.moveTo(0,u),e.lineTo(90+i()*160,u+18),e.lineTo(0,u+8),e.fill()}for(let h of c?[122,134]:[38,215]){r("#11233899",h-2,0,5,256);for(let u=0;u<256;u+=7)r("#fff9",h+3,u,2,4)}if(c){r(a,125,0,7,256);for(let h=0;h<256;h+=5)r("#8e9da1",126,h,5,2);r("#651e16",141,77,46,24),s("OPS",146,94,16);for(let h of[54,145])r("#781e12aa",h,112,56,50),r("#ef581d",h+2,114,52,44),r("#ff9b49",h,112,56,14),r("#342926",h+25,118,6,6)}}else if(c===2){for(let h of[88,151])r(a,h,0,17,256),r(o,h+4,0,7,256);r(a,103,110,50,43),s("07",109,143,32)}else if(c===3){for(let h=0;h<256;h++)r(h<138?"hsl(198,62%,"+(73-h*.4)+"%)":"hsl(210,65%,"+(10+(h-138)*.22)+"%)",0,h,256,1);for(let h=0;h<256;h+=22)r("#09152888",h,137-i()*27,20,31);e.transform(1,0,-.32,1,0,0);for(let h of[88,112,206])r("#e8fbff70",h,26,14,99)}else if(c>=5){r("#0a1620",6,6,244,244),r("#96a4a9",11,11,234,234),r(["#a22d1e","#293d4e","#203444"][c-5],13,14,230,229);for(let h of[27,211]){r(a,h,15,20,227),r("#72808a",h+2,16,15,224),r("#bfcccd",h+3,16,3,224);for(let u of[25,222])r("#152331",h+4,u,11,10),r("#ccd4cc",h+6,u+1,6,5)}for(let h of[22,209]){r(a,55,h,146,24);for(let u=60;u<194;u+=24)e.save(),e.translate(u,h+3),e.transform(1,0,.46,1,0,0),r(l,0,0,11,18),e.restore()}if(c!==7){for(let h=0;h<4;h++)r(a,63,59+h*10,70,6),r("#ffffff59",63,65+h*10,70,2);r(a,58,108,140,44),s(c===5?"TOOLS":"TT - 07",67,141,32),r(o,141,161,56,36);for(let h=145;h<194;h+=4)r(a,h,166,i()*3+1,21);s("TT / 04",60,182,18)}else s("TT",155,195,19)}if(c>=4||c===2)for(let h=0;h<330;h++)r(i()<.5?"#fff4":"#1114",i()*256,i()*256,1+i()*7,1);e.restore()}return Qo=new di(n),Qo.colorSpace=tn,Qo.anisotropy=4,Qo}function Fx(n,e,t,i,r){let s=a=>5+246*$t.clamp(a,0,1);n.setXY(e,(256*(t%4)+s(i))/1024,(256*(1-(t>>2))+s(r))/512)}function Ox(){let n=new ki,e=n.attributes.uv;for(let t=0;t<e.count;t++)Fx(e,t,7,e.getX(t),e.getY(t));return{geometry:n,material:new ai({map:Nx(),metalness:.34,roughness:.51})}}function ZT(n){let e=n.attributes.position,t=n.index.array,i=Array.from({length:e.count},(o,l)=>l);function r(o){for(;i[o]!==o;)o=i[o];return o}for(let o=0;o<t.length;o+=3){let l=r(t[o]);i[r(t[o+1])]=l,i[r(t[o+2])]=l}let s=[],a=new P;return i.map((o,l)=>(s[r(l)]??=new Zn).expandByPoint(a.fromBufferAttribute(e,l)))}function Kf(n){let e=n.geometry,t=n.name,{position:i,normal:r,color:s}=e.attributes,a=["Cart","Gantry","Hangar"].includes(t),o=a?ZT(e):null,l=new ft(new Float32Array(i.count*2),2),c=new P;for(let h=0;h<i.count;h++){let u=i.getX(h),f=i.getY(h),d=i.getZ(h),g=r.getZ(h),v=r.getX(h),p=Math.abs(g)>=Math.abs(v),m=p?u*Math.sign(g):-d*Math.sign(v),_=s.getX(h),x=s.getZ(h),y=0,S=.5+m/.25,w=(f+.49)/.58;if(a){y=4;let T=o[h];T.getSize(c);let C=p?c.x:c.z;C>.58&&C<9&&c.y>.36&&C<3.8*c.y&&c.y<6&&Math.max(Math.abs(v),Math.abs(g))>.99?(y=t==="Cart"||_>x?5:6,S=p?(u-T.min.x)/C:(d-T.min.z)/C,(p?g<0:v>0)&&(S=1-S),w=(f-T.min.y)/c.y):(S=(p?u:d)*.11%1/2+.5,w=(Math.abs(r.getY(h))>.8?p?d:u:f)*.11%1/2+.5)}else t==="Vest"?(S=.5+m/.5,w=(f-.08)/.45,_>.95&&s.getY(h)<.25?y=1:(_>.5||x<.04)&&(y=4)):t==="Helmet"&&(S=.5+u/.3,w=(f-.185)/.111,y=4,_>.95&&x<.1?y=2:x>.23&&_<.04&&g>.01&&(y=3,w=(f-.088)/.107));y!==0&&y!==4&&s.setXYZ(h,1,1,1),Fx(l,h,y,S,w)}s.needsUpdate=!0,e.setAttribute("uv",l),n.material=n.material.clone(),n.material.map=Nx(),n.material.metalness=a?.29:t==="Helmet"?.2:.04,n.material.roughness=a?.54:t==="Helmet"?.33:.81}var $m=[["#176ee6","#56dcff","VELOCIDADE","A-01"],["#d32738","#ff7342","INTERCEPTA\xC7\xC3O","F-02"],["#e99512","#ffcf4c","CARGA PESADA","C-03"],["#00a599","#98ffbf","ASA DELTA","AR-04"]];function Bx(n){let e=document.createElement("canvas"),t=n==="deck",i=n==="door",r=e.width=i?2048:1024,s=e.height=t?1536:i?1024:512,a=e.getContext("2d",{willReadFrequently:!0}),o=new di(e);o.colorSpace=tn,o.anisotropy=4;let l=(v,p,m,_,x)=>{a.fillStyle=x,a.fillRect(v,p,m,_)};function c(v,p,m,_,x,y=r){a.fillStyle=x,a.font="italic 1000 "+_+"px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(v,p,m,y)}function h(v,...p){a.fillStyle=v,a.beginPath();for(let m=0;m<p.length;m+=2)a.lineTo(p[m],p[m+1]);a.closePath(),a.fill()}function u(v,p,m,_,x){a.save(),a.translate(v,p),a.scale(m,_);let y=a.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,x),y.addColorStop(1,"transparent"),l(-1,-1,2,2,y),a.restore()}function f(v,p,m,_){a.save(),a.translate(v,p),a.scale(_,_);for(let x=0;x<m;x++)h("#ffc045",x*38,0,x*38+21,0,x*38+4,28,x*38-17,28);a.restore()}function d(v,p,m,_){a.save(),a.translate(p,m);for(let x=0;x<2;x++){if(a.scale(-1,1),h(_,...[[0,-54,32,-24,184,-106,86,0,31,16,55,124,0,59],[0,-106,36,-68,116,-79,187,-38,90,-39,53,42,0,122],[0,-45,52,-28,80,-81,193,-62,159,2,80,12,54,73,0,115],[0,-86,190,65,58,35,18,64,0,145]][v]),v===1&&h("#0e1b31",14,-39,65,-25,22,-16),v===2)for(let S=0;S<3;S++)h("#0c2133",93+S*23,-39,105+S*23,-37,89+S*23,16,81+S*23,16);v===3&&h("#132634",17,-14,98,29,30,10)}a.restore()}function g(v){let[p,m,_,x]=$m[v],y=492,S=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;l(0,0,r,s,"#243449");let w=i?128:t?96:64;for(let b=0;b<s;b+=w)for(let M=0;M<r;M+=w)l(M,b,w,w,"rgba(154,183,198,"+S()*.17+")");if(i){for(let b=0;b<2;b++){a.save(),b&&(a.translate(r,0),a.scale(-1,1)),h(p,0,0,446,0,202,s,0,s),h(m,459,0,482,0,238,s,215,s);for(let M=0;M<6;M++){let R=235+M*89;h("#051628ac",0,R,260-M*20,R-110,247-M*20,R-52,0,R+55)}l(45,0,40,s,"#172536"),l(55,50,13,s-100,m),l(102,800,760,8,m),b||f(320,846,14,.89),a.restore()}l(440,217,1168,23,"#09182a"),c("T W I N    T A I L S     /     A V I A \xC7 \xC3 O",1024,286,38,m),c(Ir[v].toUpperCase(),1024,427,176,"#f4f9fc",1130),c("0"+(v+1),565,655,300,"#e5f1fa"),d(v,1482,638,m),c(_,1464,858,35,"#eafaff"),l(0,938,r,86,"#0b1c2a");for(let b=0;b<23;b++)l(12+90*b,954,68,8,b%4?p:m);l(1019,0,10,s,"#091824")}else if(t){l(0,0,r,s,"#101c2780");for(let b of[-1,1]){a.save(),a.translate(r/2,0),a.scale(b,1),l(177,0,4,s,"#f7eab8"),l(186,0,10,s,p);for(let M=0;M<15;M++)l(207,M*105,278,3,"#8fa6ad"),l(202,M*105+5,5,42,m),f(368,M*105+32,7,.42);for(let M=0;M<8;M++){l(315+M*22,0,13,s,"#0d1726");for(let R=0;R<s;R+=14)l(315+M*22,R,13,3,"#627479")}a.restore()}for(let b=30;b<s;b+=130)l(503,b,18,69,"#d2decf");for(let b of[454,570])for(let M=0;M<53;M++)l(b+S()*27-14,S()*s,1+S()*4,80+S()*325,"#050a101b");for(let b=100;b<s;b+=216)for(let M of[168,856])u(M,b,203,150,p+"90"),u(M,b,130,100,"#b0e4ff54");for(let b of[292,732])c(x,b,625,54,"#d4dfdb",145);for(let b=0;b<4;b++)h(m,465,248+37*b,512,219+37*b,559,248+37*b,559,259+37*b,512,230+37*b,465,259+37*b);u(512,700,215,249,"#000711f2")}else{l(0,48,r,194,p),l(0,247,r,8,m),c(Ir[v].toUpperCase(),513,141,111,"#edf5ff",777);for(let b=0;b<12;b++)l(50+b*81,276,54,32,"#0b1827");for(let b=0;b<4;b++){l(b*256+38,344,183,148,"#121c2d");for(let M=0;M<12;M++)l(b*256+44,350+M*11,171,4,"#425365");u(130+b*256,303,122,175,"#aadbff70")}}for(let b=0;b<s;b+=w)for(let M=0;M<r;M+=w){l(M,b,w,2,"#0007149a"),l(M,b+2,w,1,"#e0fcff48"),l(M,b,1,w,"#040d1760");for(let R of[5,w-6])for(let O of[6,w-5])l(M+R,b+O,3,4,"#bbdeed60"),l(M+R,b+O,3,3,"#000c1be0");t||l(M+S()*w,b+3,2+S()*9,S()*w*.75,"#07132529")}if(i){for(let b of[372,1024,1676])u(b,135,397,670,"#c1edff72");for(let b of[46,2002])u(b,528,230,613,m+"82")}let T=a.createImageData(256,256);for(let b=0;b<T.data.length;b+=4)T.data.fill(S()<.46?244:7,b,b+3),T.data[b+3]=S()*22;let C=document.createElement("canvas");C.width=C.height=256,C.getContext("2d").putImageData(T,0,0),l(0,0,r,s,a.createPattern(C,"repeat")),o.needsUpdate=!0}return{map:o,repaint:g}}var jm=new Map;function Jm(n){if(jm.has(n))return jm.get(n);let e=256,t=new Float32Array(e*e),i=new Uint8Array(e*e*4),r=new Uint8Array(i.length),s=37491,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296-.5,o=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=a();for(let g=0;g<e;g++){let v=f*e+g,p=a(),m=0,_=.83;if(n==="weave"){let x=((g>>4)+(f>>4))%4<2,y=x?g:f,S=x?f:g,w=o((y%16+.5)/16),T=o(y/2),C=w*o((S%16+.5)/16);m=.85*w+.09*T,_=.39+.29*w+.19*C+.08*T+(x?.14:0)+.06*p}else if(n==="tread"){let x=(g+f)%64-32,y=(g-f+288)%64-32;m=Math.max(0,1-Math.hypot(x/23,y/7))*3+.12*p,_=.54+.13*m+.24*p}else if(n==="hide")m=.21*p+.12*Math.sin((g+3*o(f/8))*Math.PI/4)*o(f/4),_=.75+.35*p+.3*m;else if(n==="skin"){let x=Math.min(g,f),y=g===6&&f%32===6||f===6&&g%32===6;m=x===0?-1.15:y?-.6:.045*p,_=x===0?.51:y?.29:.91+.065*p+.028*d}else m=.13*d+.06*p,_=.81+.23*d+.15*p+.045*o(f/32);t[v]=m,i.fill(Math.round(255*$t.clamp(_,0,1)),4*v,4*v+3),i[4*v+3]=255}}let l=(f,d)=>t[(d&255)*e+(f&255)],c=new P;for(let f=0;f<e;f++)for(let d=0;d<e;d++){c.set(l(d-1,f)-l(d+1,f),l(d,f-1)-l(d,f+1),1).normalize();let g=(f*e+d)*4;r.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function h(f){let d=new Mi(f,e,e);return d.wrapS=d.wrapT=fi,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=oi,d.magFilter=Kt,d.needsUpdate=!0,d}let u={map:h(i),normalMap:h(r)};return jm.set(n,u),u}function zx(n,e){n.traverse(t=>{if(!t.isMesh)return;let i=t.material,r=e?{Carbon:"weave",Leather:"hide",Rubber:"hide",Gunmetal:"brushed",Nickel:"brushed",Tread:"tread"}[i.name]:{Enamel:"skin",Ceramic:"skin",Gunmetal:"brushed",Nickel:"brushed"}[i.name];if(!r)return;let s=t.geometry;if(!s.attributes.uv){let{position:o,normal:l}=s.attributes,c=new Float32Array(o.count*2);for(let h=0;h<o.count;h++){let u=Math.abs(l.getX(h)),f=Math.abs(l.getY(h)),d=Math.abs(l.getZ(h));c[2*h]=(u>Math.max(f,d)?o.getZ(h):o.getX(h))*.56,c[2*h+1]=(f>=Math.max(u,d)?o.getZ(h):o.getY(h))*.56}s.setAttribute("uv",new ft(c,2))}let a=Jm(r);if(Object.assign(i,a),i.roughnessMap=a.map,i.normalScale.setScalar({weave:.52,brushed:.55,hide:.57,skin:.24,tread:.85}[r]),i.roughness={weave:.54,brushed:.44,hide:.83,skin:.37,tread:.64}[r],e){let o={Carbon:4478312,Leather:3490899,Rubber:1647922,Gunmetal:6648962};o[i.name]&&i.color.setHex(o[i.name])}})}var ms=-2.762,qs=Math.PI,kx=Array.from({length:8},(n,e)=>Pr(e));function KT(n){let e=-1,t=146**2;return kx.forEach((i,r)=>{let s=(n.x-i.x)**2+(n.z-i.z)**2+(n.y-i.y)**2;s<t&&(e=r,t=s)}),e}function Vx(n,e=0){return $t.smoothstep(e>0?-e:n,-2.4,0)}function $T(n){let e=["deck","door","wall"].map(Bx),t=new nn,i=e.map(({map:l},c)=>{let h=Jm(c===0?"tread":"brushed").normalMap.clone();return h.repeat.set(24,c?12:38),h.needsUpdate=!0,new ai({map:l,normalMap:h,normalScale:new Le(.19,.19),roughness:c?.58:.69,metalness:c?.24:.17,emissiveMap:l,emissive:16777215,emissiveIntensity:c?.37:.17})});function r(l,c,h,u,f,d,g,v){let p=new at(t,i[l]);return p.position.set(c,h,u),p.scale.set(f,d,1),p.rotation.set(g,v,0),n.add(p),p}r(0,0,ms,3,52,76,-qs/2,0),r(2,0,9.5,41,59,25,0,qs);for(let l of[-1,1])for(let c of[-15,22])r(2,28.38*l,9.8,c,37,25,0,-l*qs/2);let s=r(1,0,10,-31.4,44.6,23,0,0),a=new Mt({color:529184}),o=new at(t,a);return o.position.z=-.03,s.add(o),o.scale.set(66/44.6,27/23,1),{shutter:s,paint:l=>e.forEach(c=>c.repaint(l))}}function Gx(n,e){for(let D of["Cart","Gantry","Vest","Sleeve","Thigh","Boot","Glove","Helmet"])Kf(e[D]);let t=new fn;n.add(t);let{paint:i,shutter:r}=$T(t);t.add(e.Gantry,e.Strips,e.Lift,e.LiftLight),e.LiftLight.material=e.LiftLight.material.clone(),e.Strips.material=e.Strips.material.clone(),e.Wand.material=e.Wand.material.clone();let s={};function a(D,N){let G=new Vn(e[D].geometry,e[D].material,N);return G.frustumCulled=!1,t.add(G),s[D]=G,G}let o=new Lt,l=new ke,c=new ke,h=new ke,u=new ke;function f(D,N,G,V,H,W,Y=0,te=0,$=0,le=1){o.position.set(V,H,W),o.rotation.set(Y,te,$,"YXZ"),o.scale.setScalar(le),o.updateMatrix(),G&&o.matrix.premultiply(G);let ue=s[D];if(ue.setMatrixAt(N,o.matrix),ue.instanceMatrix.needsUpdate=!0,D==="Vest")return c.copy(o.matrix);if(D==="Thigh"||D==="Sleeve")return h.copy(o.matrix);if(D==="Glove")return u.copy(o.matrix)}let d=a("Fan",6);a("Cart",8);let g=document.createElement("canvas");g.width=g.height=128;let v=g.getContext("2d"),p=v.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"#000310ed"),p.addColorStop(.6,"#01061586"),p.addColorStop(1,"#01061500"),v.fillStyle=p,v.fillRect(0,0,128,128);let m=new Vn(new nn().rotateX(-qs/2),new Mt({map:new di(g),transparent:!0,depthWrite:!1}),23);m.frustumCulled=!1,t.add(m);function _(D,N,G,V,H){l.makeScale(V,1,H).setPosition(N,ms+.016,G),m.setMatrixAt(D,l),m.instanceMatrix.needsUpdate=!0}let x=6;for(let D of["Vest","Helmet","Sleeve","Glove","Baton","Wand","Thigh","Boot"])a(D,["Vest","Helmet"].includes(D)?x:["Baton","Wand"].includes(D)?4:2*x).instanceMatrix.setUsage(gi);let y=m.material.map,S=new Vn(new nn,new Mt({map:y,blending:pi,transparent:!0,depthWrite:!1}),10),w=g.cloneNode(),T=w.getContext("2d");T.fillStyle="white",T.fillRect(0,0,128,128),T.globalCompositeOperation="destination-in",T.drawImage(g,0,0),S.material.map=new di(w),S.frustumCulled=!1,t.add(S);let C=new Ee;function b(D){let N=$m[D][1];e.LiftLight.material.emissive.set(N),e.Strips.material.emissive.set(N).multiplyScalar(.48);for(let G=0;G<10;G++){let V=G%2?1:-1,H=Math.floor(G/2);o.position.set(V*[22.18,15.95,15.95,18,18][H],[8,17.34,17.34,ms+.026,ms+.026][H],[-31.64,-30.6,-19.6,-25,-6][H]),o.scale.set([4,14,14,14,14][H],[28,2.6,2.6,12,12][H],1),o.rotation.set(H>=3?-qs/2:0,0,0),o.updateMatrix(),S.setMatrixAt(G,o.matrix),S.setColorAt(G,C.set(H===1||H===2?"#ffe4ac":N).multiplyScalar(H>=3?.24:.34))}S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0}function M(D,N,G,V,H,W,Y){let te=Math.sin(H),$=f("Vest",D,null,N,ms+(D<2?1.01:0)+.931+.036*W*Math.abs(te),G,.03*W,V,.024*te,1.06);_(D,N,G,D<2?4.2:1.42,D<2?2.74:1.05),f("Helmet",D,$,0,.558,0,.028*te,.29*Math.sin(H*.48));for(let le=0;le<2;le++){let ue=le?1:-1,X=D*2+le,ne=ue*W*te,se=f("Thigh",X,$,.099*ue,-.006,0,-.49*ne-.075,0,ue*.087);f("Boot",X,se,0,-.424,0,.095+.57*W*Math.max(0,ue*Math.cos(H)));let Q=D<2,pe=Y?1.27+Math.sin(H)*.5:2.52+.17*Math.sin(H),He=f("Sleeve",X,$,ue*.22,.43,0,Q?-.18:.51*ne,0,ue*(Q?pe:.15)),Te=f("Glove",X,He,0,-.28,0,Q?-.11:-.29,0,Q?ue*(Y?.51:1.13):0);Q&&(f("Baton",X,Te,0,0,0),f("Wand",X,Te,0,0,0))}}function R(D){i(D),b(D);let N=0;for(let V of[-1,1])for(let H=0;H<4;H++){let W=V*[13.8,20.5,18.8,17][H],Y=[-10,-22,4,20][H];f("Cart",N,null,W,ms,Y,0,-V*(.24+H*.51)),_(6+N,W,Y,4.8,2.8),N++}let G=[[[-20,-15,1.13],[20,-15,1.13]],[[-19,-16,.98],[-14,-19,.93],[19,-16,.98],[14,-19,.93]],[[-17,-20,1.43],[17,-20,1.43],[-20,10,1.24],[20,10,1.24]],[[-20,-14,.85],[-15,-20,.85],[-20,10,.85],[20,-14,.85],[15,-20,.85],[20,10,.85]]];d.count=G[D].length;for(let V=0;V<6;V++){let[H,W,Y]=G[D][V]??[0,0,0];Y&&f("Fan",V,null,H,ms,W,0,-Math.sign(H)*(.35+D*.21),0,Y),_(14+V,H,W,7*Y,7*Y)}}let O=-1;return(D,N,G,V,H,W,Y,te)=>{let $=KT(D);if(t.visible=$>=0,$<0)return 0;let le=kx[$],ue=$===G?V:N?.[$]?.j??$%4;t.position.copy(le),t.rotation.y=le.yaw,O!==ue&&(R(ue),O=ue),e.Lift.visible=e.LiftLight.visible=Y;let X=Y?te.position.x:0;if(Y)for(let Q of[e.Lift,e.LiftLight])Q.position.set(X,ms,0),Q.rotation.y=te.rotation.y;if(_(20,X,0,Y?16:12,Y?14:9),m.count=Y?23:21,Y)for(let Q of[0,1])l.makeRotationY(te.rotation.y),l.scale(o.scale.set(Q?10:3.8,1,Q?3.4:10)),l.setPosition(X,ms+.33,0),m.setMatrixAt(21+Q,l);let ne=G===$?W:1;r.visible=ne<1,r.position.y=8.65+ne*28;let se=ne>=1||Y;s.Wand.material.color.set(se?1179647:16746835),s.Wand.material.emissive.set(se?3866554:16726292);for(let Q=0;Q<2;Q++){let pe=Q?1:-1;M(Q,pe*9.35,-18,-pe*.48,H*4.3,0,se);let He=H*.44+Q*qs;M(2+Q,pe*(14.6+3.55*Math.sin(He)),-13.3,pe*qs/2*Math.tanh(Math.cos(He)*6),H*6.8+Q,Math.min(1,2*Math.abs(Math.cos(He))),!1);let Te=H*.235+Q*2.3;M(4+Q,Y?Q?12.3:-4.65:pe*15.8,Y?1+2.3*Math.sin(2*Te):2+7*Math.sin(Te),qs*.5*(1-Math.tanh(Math.cos(Te)*6)),H*6+Q,Math.min(1,2*Math.abs(Math.cos(Te))),!1)}return $t.smoothstep(115-D.distanceTo(t.position),0,70)}}var M0={};pv(M0,{ArrayBufferTarget:()=>Kx,FileSystemWritableFileStreamTarget:()=>$x,Muxer:()=>nE,StreamTarget:()=>f0});var c0=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},F=(n,e,t)=>(c0(n,e,"read from private field"),t?t.call(n):e.get(n)),ht=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Hn=(n,e,t,i)=>(c0(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),jT=(n,e,t,i)=>({set _(r){Hn(n,e,r,t)},get _(){return F(n,e,i)}}),yt=(n,e,t)=>(c0(n,e,"access private method"),t),wt=new Uint8Array(8),Nr=new DataView(wt.buffer),Un=n=>[(n%256+256)%256],Ut=n=>(Nr.setUint16(0,n,!1),[wt[0],wt[1]]),JT=n=>(Nr.setInt16(0,n,!1),[wt[0],wt[1]]),Wx=n=>(Nr.setUint32(0,n,!1),[wt[1],wt[2],wt[3]]),we=n=>(Nr.setUint32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),QT=n=>(Nr.setInt32(0,n,!1),[wt[0],wt[1],wt[2],wt[3]]),Ya=n=>(Nr.setUint32(0,Math.floor(n/2**32),!1),Nr.setUint32(4,n,!1),[wt[0],wt[1],wt[2],wt[3],wt[4],wt[5],wt[6],wt[7]]),h0=n=>(Nr.setInt16(0,2**8*n,!1),[wt[0],wt[1]]),Dr=n=>(Nr.setInt32(0,2**16*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Qm=n=>(Nr.setInt32(0,2**30*n,!1),[wt[0],wt[1],wt[2],wt[3]]),Wi=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},td=n=>n&&n[n.length-1],u0=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Ur=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Xx=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},qx=Xx(0),Yx=n=>[Dr(n[0]),Dr(n[1]),Qm(n[2]),Dr(n[3]),Dr(n[4]),Qm(n[5]),Dr(n[6]),Dr(n[7]),Qm(n[8])],Xc=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Xc):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Xc(t)])),il=n=>n>=0&&n<2**32,Rn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),rn=(n,e,t,i,r)=>Rn(n,[Un(e),Wx(t),i??[]],r),eA=n=>{let e=512;return n.fragmented?Rn("ftyp",[Wi("iso5"),we(e),Wi("iso5"),Wi("iso6"),Wi("mp41")]):Rn("ftyp",[Wi("isom"),we(e),Wi("isom"),n.holdsAvc?Wi("avc1"):[],Wi("mp41")])},e0=n=>({type:"mdat",largeSize:n}),tA=n=>({type:"free",size:n}),$f=(n,e,t=!1)=>Rn("moov",null,[nA(e,n),...n.map(i=>iA(i,e)),t?UA(n):null]),nA=(n,e)=>{let t=Ur(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=u0(a.samples);return o.presentationTimestamp+o.duration})),i0),i=Math.max(...e.map(a=>a.id))+1,r=!il(n)||!il(t),s=r?Ya:we;return rn("mvhd",+r,0,[s(n),s(n),we(i0),s(t),Dr(1),h0(1),Array(10).fill(0),Yx(qx),Array(24).fill(0),we(i)])},iA=(n,e)=>Rn("trak",null,[rA(n,e),sA(n,e)]),rA=(n,e)=>{let t=u0(n.samples),i=Ur(t?t.presentationTimestamp+t.duration:0,i0),r=!il(e)||!il(i),s=r?Ya:we,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Xx(n.info.rotation):n.info.rotation:a=qx,rn("tkhd",+r,3,[s(e),s(e),we(n.id),we(0),s(i),Array(8).fill(0),Ut(0),Ut(0),h0(n.info.type==="audio"?1:0),Ut(0),Yx(a),Dr(n.info.type==="video"?n.info.width:0),Dr(n.info.type==="video"?n.info.height:0)])},sA=(n,e)=>Rn("mdia",null,[aA(n,e),oA(n.info.type==="video"?"vide":"soun"),lA(n)]),aA=(n,e)=>{let t=u0(n.samples),i=Ur(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!il(e)||!il(i),s=r?Ya:we;return rn("mdhd",+r,0,[s(e),s(e),we(n.timescale),s(i),Ut(21956),Ut(0)])},oA=n=>rn("hdlr",0,0,[Wi("mhlr"),Wi(n),we(0),we(0),we(0),Wi("mp4-muxer-hdlr",!0)]),lA=n=>Rn("minf",null,[n.info.type==="video"?cA():hA(),uA(),pA(n)]),cA=()=>rn("vmhd",0,1,[Ut(0),Ut(0),Ut(0),Ut(0)]),hA=()=>rn("smhd",0,0,[Ut(0),Ut(0)]),uA=()=>Rn("dinf",null,[fA()]),fA=()=>rn("dref",0,0,[we(1)],[dA()]),dA=()=>rn("url ",0,1),pA=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Rn("stbl",null,[mA(n),CA(n),RA(n),IA(n),PA(n),LA(n),e?DA(n):null])},mA=n=>rn("stsd",0,0,[we(1)],[n.info.type==="video"?gA(WA[n.info.codec],n):TA(qA[n.info.codec],n)]),gA=(n,e)=>Rn(n,[Array(6).fill(0),Ut(1),Ut(0),Ut(0),Array(12).fill(0),Ut(e.info.width),Ut(e.info.height),we(4718592),we(4718592),we(0),Ut(1),Array(32).fill(0),Ut(24),JT(65535)],[XA[e.info.codec](e),e.info.decoderConfig.colorSpace?_A(e):null]),vA={bt709:1,bt470bg:5,smpte170m:6},xA={bt709:1,smpte170m:6,"iec61966-2-1":13},yA={rgb:0,bt709:1,bt470bg:5,smpte170m:6},_A=n=>Rn("colr",[Wi("nclx"),Ut(vA[n.info.decoderConfig.colorSpace.primaries]),Ut(xA[n.info.decoderConfig.colorSpace.transfer]),Ut(yA[n.info.decoderConfig.colorSpace.matrix]),Un((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),MA=n=>n.info.decoderConfig&&Rn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),bA=n=>n.info.decoderConfig&&Rn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),wA=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return rn("vpcC",1,0,[Un(i),Un(r),Un(o),Un(2),Un(2),Un(2),Ut(0)])},SA=()=>{let t=(1<<7)+1;return Rn("av1C",[t,0,0,0])},TA=(n,e)=>Rn(n,[Array(6).fill(0),Ut(1),Ut(0),Ut(0),we(0),Ut(e.info.numberOfChannels),Ut(16),Ut(0),Ut(0),Dr(e.info.sampleRate)],[YA[e.info.codec](e)]),AA=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return rn("esds",0,0,[we(58753152),Un(32+e.byteLength),Ut(1),Un(0),we(75530368),Un(18+e.byteLength),Un(64),Un(21),Wx(0),we(130071),we(130071),we(92307584),Un(e.byteLength),...e,we(109084800),Un(1),Un(2)])},EA=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Rn("dOps",[Un(0),Un(n.info.numberOfChannels),Ut(e),we(n.info.sampleRate),h0(t),Un(0)])},CA=n=>rn("stts",0,0,[we(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[we(e.sampleCount),we(e.sampleDelta)])]),RA=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return rn("stss",0,0,[we(e.length),e.map(([t])=>we(t+1))])},IA=n=>rn("stsc",0,0,[we(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[we(e.firstChunk),we(e.samplesPerChunk),we(1)])]),PA=n=>rn("stsz",0,0,[we(0),we(n.samples.length),n.samples.map(e=>we(e.size))]),LA=n=>n.finalizedChunks.length>0&&td(n.finalizedChunks).offset>=2**32?rn("co64",0,0,[we(n.finalizedChunks.length),n.finalizedChunks.map(e=>Ya(e.offset))]):rn("stco",0,0,[we(n.finalizedChunks.length),n.finalizedChunks.map(e=>we(e.offset))]),DA=n=>rn("ctts",0,0,[we(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[we(e.sampleCount),we(e.sampleCompositionTimeOffset)])]),UA=n=>Rn("mvex",null,n.map(NA)),NA=n=>rn("trex",0,0,[we(n.id),we(1),we(0),we(0),we(0)]),Hx=(n,e)=>Rn("moof",null,[FA(n),...e.map(OA)]),FA=n=>rn("mfhd",0,0,[we(n)]),Zx=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},OA=n=>Rn("traf",null,[BA(n),zA(n),kA(n)]),BA=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Zx(t)};return rn("tfhd",0,e,[we(n.id),we(i.duration),we(i.size),we(i.flags)])},zA=n=>rn("tfdt",1,0,[Ya(Ur(n.currentChunk.startTimestamp,n.timescale))]),kA=n=>{let e=n.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(v=>v.size),i=n.currentChunk.samples.map(Zx),r=n.currentChunk.samples.map(v=>Ur(v.presentationTimestamp-v.decodeTimestamp,n.timescale)),s=new Set(e),a=new Set(t),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],h=s.size>1,u=a.size>1,f=!c&&o.size>1,d=l.size>1||[...l].some(v=>v!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+d,rn("trun",1,g,[we(n.currentChunk.samples.length),we(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?we(i[0]):[],n.currentChunk.samples.map((v,p)=>[h?we(e[p]):[],u?we(t[p]):[],f?we(i[p]):[],d?QT(r[p]):[]])])},VA=n=>Rn("mfra",null,[...n.map(GA),HA()]),GA=(n,e)=>rn("tfra",1,0,[we(n.id),we(63),we(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Ya(Ur(i.startTimestamp,n.timescale)),Ya(i.moofOffset),we(e+1),we(1),we(1)])]),HA=()=>rn("mfro",0,0,[we(0)]),WA={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},XA={avc:MA,hevc:bA,vp9:wA,av1:SA},qA={aac:"mp4a",opus:"Opus"},YA={aac:AA,opus:EA};var od=class{},Kx=class extends od{constructor(){super(...arguments),this.buffer=null}},f0=class extends od{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},$x=class extends od{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ga,el,jx=class{constructor(){this.pos=0,ht(this,Ga,new Uint8Array(8)),ht(this,el,new DataView(F(this,Ga).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){F(this,el).setUint32(0,n,!1),this.write(F(this,Ga).subarray(0,4))}writeU64(n){F(this,el).setUint32(0,Math.floor(n/2**32),!1),F(this,el).setUint32(4,n,!1),this.write(F(this,Ga).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)F(this,el).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(F(this,Ga));n.length%8!==0&&this.write(F(this,Ga).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};Ga=new WeakMap;el=new WeakMap;var jf,qa,$c,Hc,Jf,t0,ZA=class extends jx{constructor(n){super(),ht(this,Jf),ht(this,jf,void 0),ht(this,qa,new ArrayBuffer(2**16)),ht(this,$c,new Uint8Array(F(this,qa))),ht(this,Hc,0),Hn(this,jf,n)}write(n){yt(this,Jf,t0).call(this,this.pos+n.byteLength),F(this,$c).set(n,this.pos),this.pos+=n.byteLength,Hn(this,Hc,Math.max(F(this,Hc),this.pos))}finalize(){yt(this,Jf,t0).call(this,this.pos),F(this,jf).buffer=F(this,qa).slice(0,Math.max(F(this,Hc),this.pos))}};jf=new WeakMap;qa=new WeakMap;$c=new WeakMap;Hc=new WeakMap;Jf=new WeakSet;t0=function(n){let e=F(this,qa).byteLength;for(;e<n;)e*=2;if(e===F(this,qa).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(F(this,$c),0),Hn(this,qa,t),Hn(this,$c,i)};var KA=2**24,$A=2,qc,Ha,Wc,vs,Li,nd,n0,d0,Jx,p0,Qx,Yc,id,m0=class extends jx{constructor(n){super(),ht(this,nd),ht(this,d0),ht(this,p0),ht(this,Yc),ht(this,qc,void 0),ht(this,Ha,[]),ht(this,Wc,void 0),ht(this,vs,void 0),ht(this,Li,[]),Hn(this,qc,n),Hn(this,Wc,n.options?.chunked??!1),Hn(this,vs,n.options?.chunkSize??KA)}write(n){F(this,Ha).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(F(this,Ha).length===0)return;let n=[],e=[...F(this,Ha)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of F(this,Ha))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);F(this,Wc)?(yt(this,nd,n0).call(this,t.data,t.start),yt(this,Yc,id).call(this)):F(this,qc).options.onData?.(t.data,t.start)}F(this,Ha).length=0}finalize(){F(this,Wc)&&yt(this,Yc,id).call(this,!0)}};qc=new WeakMap;Ha=new WeakMap;Wc=new WeakMap;vs=new WeakMap;Li=new WeakMap;nd=new WeakSet;n0=function(n,e){let t=F(this,Li).findIndex(o=>o.start<=e&&e<o.start+F(this,vs));t===-1&&(t=yt(this,p0,Qx).call(this,e));let i=F(this,Li)[t],r=e-i.start,s=n.subarray(0,Math.min(F(this,vs)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(yt(this,d0,Jx).call(this,i,a),i.written[0].start===0&&i.written[0].end===F(this,vs)&&(i.shouldFlush=!0),F(this,Li).length>$A){for(let o=0;o<F(this,Li).length-1;o++)F(this,Li)[o].shouldFlush=!0;yt(this,Yc,id).call(this)}s.byteLength<n.byteLength&&yt(this,nd,n0).call(this,n.subarray(s.byteLength),e+s.byteLength)};d0=new WeakSet;Jx=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};p0=new WeakSet;Qx=function(n){let t={start:Math.floor(n/F(this,vs))*F(this,vs),data:new Uint8Array(F(this,vs)),written:[],shouldFlush:!1};return F(this,Li).push(t),F(this,Li).sort((i,r)=>i.start-r.start),F(this,Li).indexOf(t)};Yc=new WeakSet;id=function(n=!1){for(let e=0;e<F(this,Li).length;e++){let t=F(this,Li)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)F(this,qc).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);F(this,Li).splice(e--,1)}}};var jA=class extends m0{constructor(n){super(new f0({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},i0=1e3,JA=["avc","hevc","vp9","av1"],QA=["aac","opus"],eE=2082844800,tE=["strict","offset","cross-track-offset"],Fe,qe,rd,Pi,Kn,Gn,tl,nl,g0,Wa,Xa,Zc,r0,ey,s0,ty,v0,ny,a0,iy,x0,ry,Qf,o0,Lr,gs,y0,sy,Kc,sd,ad,_0,rl,jc,ed,l0,nE=class{constructor(n){if(ht(this,r0),ht(this,s0),ht(this,v0),ht(this,a0),ht(this,x0),ht(this,Qf),ht(this,Lr),ht(this,y0),ht(this,Kc),ht(this,ad),ht(this,rl),ht(this,ed),ht(this,Fe,void 0),ht(this,qe,void 0),ht(this,rd,void 0),ht(this,Pi,void 0),ht(this,Kn,null),ht(this,Gn,null),ht(this,tl,Math.floor(Date.now()/1e3)+eE),ht(this,nl,[]),ht(this,g0,1),ht(this,Wa,[]),ht(this,Xa,[]),ht(this,Zc,!1),yt(this,r0,ey).call(this,n),n.video=Xc(n.video),n.audio=Xc(n.audio),n.fastStart=Xc(n.fastStart),this.target=n.target,Hn(this,Fe,{firstTimestampBehavior:"strict",...n}),n.target instanceof Kx)Hn(this,qe,new ZA(n.target));else if(n.target instanceof f0)Hn(this,qe,new m0(n.target));else if(n.target instanceof $x)Hn(this,qe,new jA(n.target));else throw new Error(`Invalid target: ${n.target}`);yt(this,a0,iy).call(this),yt(this,s0,ty).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,s){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(yt(this,ed,l0).call(this),!F(this,Fe).video)throw new Error("No video track declared.");if(typeof F(this,Fe).fastStart=="object"&&F(this,Kn).samples.length===F(this,Fe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${F(this,Fe).fastStart.expectedVideoChunks}).`);let a=yt(this,Qf,o0).call(this,F(this,Kn),n,e,t,i,r,s);if(F(this,Fe).fastStart==="fragmented"&&F(this,Gn)){for(;F(this,Xa).length>0&&F(this,Xa)[0].decodeTimestamp<=a.decodeTimestamp;){let o=F(this,Xa).shift();yt(this,Lr,gs).call(this,F(this,Gn),o)}a.decodeTimestamp<=F(this,Gn).lastDecodeTimestamp?yt(this,Lr,gs).call(this,F(this,Kn),a):F(this,Wa).push(a)}else yt(this,Lr,gs).call(this,F(this,Kn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(yt(this,ed,l0).call(this),!F(this,Fe).audio)throw new Error("No audio track declared.");if(typeof F(this,Fe).fastStart=="object"&&F(this,Gn).samples.length===F(this,Fe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${F(this,Fe).fastStart.expectedAudioChunks}).`);let s=yt(this,Qf,o0).call(this,F(this,Gn),n,e,t,i,r);if(F(this,Fe).fastStart==="fragmented"&&F(this,Kn)){for(;F(this,Wa).length>0&&F(this,Wa)[0].decodeTimestamp<=s.decodeTimestamp;){let a=F(this,Wa).shift();yt(this,Lr,gs).call(this,F(this,Kn),a)}s.decodeTimestamp<=F(this,Kn).lastDecodeTimestamp?yt(this,Lr,gs).call(this,F(this,Gn),s):F(this,Xa).push(s)}else yt(this,Lr,gs).call(this,F(this,Gn),s)}finalize(){if(F(this,Zc))throw new Error("Cannot finalize a muxer more than once.");if(F(this,Fe).fastStart==="fragmented"){for(let e of F(this,Wa))yt(this,Lr,gs).call(this,F(this,Kn),e);for(let e of F(this,Xa))yt(this,Lr,gs).call(this,F(this,Gn),e);yt(this,ad,_0).call(this,!1)}else F(this,Kn)&&yt(this,Kc,sd).call(this,F(this,Kn)),F(this,Gn)&&yt(this,Kc,sd).call(this,F(this,Gn));let n=[F(this,Kn),F(this,Gn)].filter(Boolean);if(F(this,Fe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=$f(n,F(this,tl)),s=F(this,qe).measureBox(r);e=F(this,qe).measureBox(F(this,Pi));let a=F(this,qe).pos+s+e;for(let o of F(this,nl)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(F(this,Pi).largeSize=!0)}let t=$f(n,F(this,tl));F(this,qe).writeBox(t),F(this,Pi).size=e,F(this,qe).writeBox(F(this,Pi));for(let i of F(this,nl))for(let r of i.samples)F(this,qe).write(r.data),r.data=null}else if(F(this,Fe).fastStart==="fragmented"){let e=F(this,qe).pos,t=VA(n);F(this,qe).writeBox(t);let i=F(this,qe).pos-e;F(this,qe).seek(F(this,qe).pos-4),F(this,qe).writeU32(i)}else{let e=F(this,qe).offsets.get(F(this,Pi)),t=F(this,qe).pos-e;F(this,Pi).size=t,F(this,Pi).largeSize=t>=2**32,F(this,qe).patchBox(F(this,Pi));let i=$f(n,F(this,tl));if(typeof F(this,Fe).fastStart=="object"){F(this,qe).seek(F(this,rd)),F(this,qe).writeBox(i);let r=e-F(this,qe).pos;F(this,qe).writeBox(tA(r))}else F(this,qe).writeBox(i)}yt(this,rl,jc).call(this),F(this,qe).finalize(),Hn(this,Zc,!0)}};Fe=new WeakMap;qe=new WeakMap;rd=new WeakMap;Pi=new WeakMap;Kn=new WeakMap;Gn=new WeakMap;tl=new WeakMap;nl=new WeakMap;g0=new WeakMap;Wa=new WeakMap;Xa=new WeakMap;Zc=new WeakMap;r0=new WeakSet;ey=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof od))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!JA.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!QA.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!tE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};s0=new WeakSet;ty=function(){if(F(this,qe).writeBox(eA({holdsAvc:F(this,Fe).video?.codec==="avc",fragmented:F(this,Fe).fastStart==="fragmented"})),Hn(this,rd,F(this,qe).pos),F(this,Fe).fastStart==="in-memory")Hn(this,Pi,e0(!1));else if(F(this,Fe).fastStart!=="fragmented"){if(typeof F(this,Fe).fastStart=="object"){let n=yt(this,v0,ny).call(this);F(this,qe).seek(F(this,qe).pos+n)}Hn(this,Pi,e0(!0)),F(this,qe).writeBox(F(this,Pi))}yt(this,rl,jc).call(this)};v0=new WeakSet;ny=function(){if(typeof F(this,Fe).fastStart!="object")return;let n=0,e=[F(this,Fe).fastStart.expectedVideoChunks,F(this,Fe).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};a0=new WeakSet;iy=function(){if(F(this,Fe).video&&Hn(this,Kn,{id:1,info:{type:"video",codec:F(this,Fe).video.codec,width:F(this,Fe).video.width,height:F(this,Fe).video.height,rotation:F(this,Fe).video.rotation??0,decoderConfig:null},timescale:F(this,Fe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,Fe).audio&&(Hn(this,Gn,{id:F(this,Fe).video?2:1,info:{type:"audio",codec:F(this,Fe).audio.codec,numberOfChannels:F(this,Fe).audio.numberOfChannels,sampleRate:F(this,Fe).audio.sampleRate,decoderConfig:null},timescale:F(this,Fe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,Fe).audio.codec==="aac")){let n=yt(this,x0,ry).call(this,2,F(this,Fe).audio.sampleRate,F(this,Fe).audio.numberOfChannels);F(this,Gn).info.decoderConfig={codec:F(this,Fe).audio.codec,description:n,numberOfChannels:F(this,Fe).audio.numberOfChannels,sampleRate:F(this,Fe).audio.sampleRate}}};x0=new WeakSet;ry=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=t,a="";a+=n.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Qf=new WeakSet;o0=function(n,e,t,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,h=yt(this,y0,sy).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,s?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=s.decoderConfig:Object.assign(n.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Ur(c,n.timescale)}};Lr=new WeakSet;gs=function(n,e){F(this,Fe).fastStart!=="fragmented"&&n.samples.push(e);let t=Ur(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=Ur(e.decodeTimestamp,n.timescale,!1),s=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=s,n.lastSample.timescaleUnitsToNextSample=s,F(this,Fe).fastStart!=="fragmented"){let a=td(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=td(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,F(this,Fe).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Ur(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(F(this,Fe).fastStart==="fragmented"){let s=F(this,Kn)??F(this,Gn),a=F(this,Fe).minFragmentDuration??1;n===s&&e.type==="key"&&r>=a&&(i=!0,yt(this,ad,_0).call(this))}else i=r>=.5}i&&(n.currentChunk&&yt(this,Kc,sd).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};y0=new WeakSet;sy=function(n,e,t){let i=F(this,Fe).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(F(this,Fe).firstTimestampBehavior==="offset"||F(this,Fe).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;F(this,Fe).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(F(this,Kn)?.firstDecodeTimestamp??1/0,F(this,Gn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Kc=new WeakSet;sd=function(n){if(F(this,Fe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),F(this,nl).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||td(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),F(this,Fe).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=F(this,qe).pos;for(let e of n.currentChunk.samples)F(this,qe).write(e.data),e.data=null;yt(this,rl,jc).call(this)}};ad=new WeakSet;_0=function(n=!0){if(F(this,Fe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[F(this,Kn),F(this,Gn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=jT(this,g0)._++;if(t===1){let o=$f(e,F(this,tl),!0);F(this,qe).writeBox(o)}let i=F(this,qe).pos,r=Hx(t,e);F(this,qe).writeBox(r);{let o=e0(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=F(this,qe).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=F(this,qe).measureBox(o)+l),o.size=c,F(this,qe).writeBox(o)}for(let o of e){o.currentChunk.offset=F(this,qe).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)F(this,qe).write(l.data),l.data=null}let s=F(this,qe).pos;F(this,qe).seek(F(this,qe).offsets.get(r));let a=Hx(t,e);F(this,qe).writeBox(a),F(this,qe).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),F(this,nl).push(o.currentChunk),o.currentChunk=null;n&&yt(this,rl,jc).call(this)};rl=new WeakSet;jc=function(){F(this,qe)instanceof m0&&F(this,qe).flush()};ed=new WeakSet;l0=function(){if(F(this,Zc))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var J0={};pv(J0,{ArrayBufferTarget:()=>hy,FileSystemWritableFileStreamTarget:()=>uy,Muxer:()=>pE,StreamTarget:()=>O0,SubtitleEncoder:()=>vE});var N0=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},I=(n,e,t)=>(N0(n,e,"read from private field"),t?t.call(n):e.get(n)),de=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Xe=(n,e,t,i)=>(N0(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Se=(n,e,t)=>(N0(n,e,"access private method"),t),ly=class{constructor(n){this.value=n}},F0=class{constructor(n){this.value=n}},cy=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,iE=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},sl=(n,e,t)=>{let i=0;for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},rE=(n,e,t,i)=>{for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7);a&=~(1<<o),a|=(i&1<<t-r-1)>>t-r-1<<o,n[s]=a}};var Td=class{},hy=class extends Td{constructor(){super(...arguments),this.buffer=null}},O0=class extends Td{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},uy=class extends Td{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ks,Pt,w0,fy,S0,dy,T0,py,ld,A0,E0,my,gy=class{constructor(){de(this,w0),de(this,S0),de(this,T0),de(this,ld),de(this,E0),this.pos=0,de(this,Ks,new Uint8Array(8)),de(this,Pt,new DataView(I(this,Ks).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,e=iE(n)){let t=0;switch(e){case 1:I(this,Pt).setUint8(t++,128|n);break;case 2:I(this,Pt).setUint8(t++,64|n>>8),I(this,Pt).setUint8(t++,n);break;case 3:I(this,Pt).setUint8(t++,32|n>>16),I(this,Pt).setUint8(t++,n>>8),I(this,Pt).setUint8(t++,n);break;case 4:I(this,Pt).setUint8(t++,16|n>>24),I(this,Pt).setUint8(t++,n>>16),I(this,Pt).setUint8(t++,n>>8),I(this,Pt).setUint8(t++,n);break;case 5:I(this,Pt).setUint8(t++,8|n/2**32&7),I(this,Pt).setUint8(t++,n>>24),I(this,Pt).setUint8(t++,n>>16),I(this,Pt).setUint8(t++,n>>8),I(this,Pt).setUint8(t++,n);break;case 6:I(this,Pt).setUint8(t++,4|n/2**40&3),I(this,Pt).setUint8(t++,n/2**32|0),I(this,Pt).setUint8(t++,n>>24),I(this,Pt).setUint8(t++,n>>16),I(this,Pt).setUint8(t++,n>>8),I(this,Pt).setUint8(t++,n);break;default:throw new Error("Bad EBML VINT size "+e)}this.write(I(this,Ks).subarray(0,t))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let e of n)this.writeEBML(e);else if(this.offsets.set(n,this.pos),Se(this,ld,A0).call(this,n.id),Array.isArray(n.data)){let e=this.pos,t=n.size===-1?1:n.size??4;n.size===-1?Se(this,w0,fy).call(this,255):this.seek(this.pos+t);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let r=this.pos-i,s=this.pos;this.seek(e),this.writeEBMLVarInt(r,t),this.seek(s)}}else if(typeof n.data=="number"){let e=n.size??cy(n.data);this.writeEBMLVarInt(e),Se(this,ld,A0).call(this,n.data,e)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),Se(this,E0,my).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof ly?(this.writeEBMLVarInt(4),Se(this,S0,dy).call(this,n.data.value)):n.data instanceof F0&&(this.writeEBMLVarInt(8),Se(this,T0,py).call(this,n.data.value))}};Ks=new WeakMap;Pt=new WeakMap;w0=new WeakSet;fy=function(n){I(this,Pt).setUint8(0,n),this.write(I(this,Ks).subarray(0,1))};S0=new WeakSet;dy=function(n){I(this,Pt).setFloat32(0,n,!1),this.write(I(this,Ks).subarray(0,4))};T0=new WeakSet;py=function(n){I(this,Pt).setFloat64(0,n,!1),this.write(I(this,Ks))};ld=new WeakSet;A0=function(n,e=cy(n)){let t=0;switch(e){case 6:I(this,Pt).setUint8(t++,n/2**40|0);case 5:I(this,Pt).setUint8(t++,n/2**32|0);case 4:I(this,Pt).setUint8(t++,n>>24);case 3:I(this,Pt).setUint8(t++,n>>16);case 2:I(this,Pt).setUint8(t++,n>>8);case 1:I(this,Pt).setUint8(t++,n);break;default:throw new Error("Bad UINT size "+e)}this.write(I(this,Ks).subarray(0,t))};E0=new WeakSet;my=function(n){this.write(new Uint8Array(n.split("").map(e=>e.charCodeAt(0))))};var cd,Qa,uh,hd,C0,sE=class extends gy{constructor(n){super(),de(this,hd),de(this,cd,void 0),de(this,Qa,new ArrayBuffer(2**16)),de(this,uh,new Uint8Array(I(this,Qa))),Xe(this,cd,n)}write(n){Se(this,hd,C0).call(this,this.pos+n.byteLength),I(this,uh).set(n,this.pos),this.pos+=n.byteLength}finalize(){Se(this,hd,C0).call(this,this.pos),I(this,cd).buffer=I(this,Qa).slice(0,this.pos)}};cd=new WeakMap;Qa=new WeakMap;uh=new WeakMap;hd=new WeakSet;C0=function(n){let e=I(this,Qa).byteLength;for(;e<n;)e*=2;if(e===I(this,Qa).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(I(this,uh),0),Xe(this,Qa,t),Xe(this,uh,i)};var al,Fr,Or,Za,vh=class extends gy{constructor(n){super(),this.target=n,de(this,al,!1),de(this,Fr,void 0),de(this,Or,void 0),de(this,Za,void 0)}write(n){if(!I(this,al))return;let e=this.pos;if(e<I(this,Or)){if(e+n.byteLength<=I(this,Or))return;n=n.subarray(I(this,Or)-e),e=0}let t=e+n.byteLength-I(this,Or),i=I(this,Fr).byteLength;for(;i<t;)i*=2;if(i!==I(this,Fr).byteLength){let r=new Uint8Array(i);r.set(I(this,Fr),0),Xe(this,Fr,r)}I(this,Fr).set(n,e-I(this,Or)),Xe(this,Za,Math.max(I(this,Za),e+n.byteLength))}startTrackingWrites(){Xe(this,al,!0),Xe(this,Fr,new Uint8Array(2**10)),Xe(this,Or,this.pos),Xe(this,Za,this.pos)}getTrackedWrites(){if(!I(this,al))throw new Error("Can't get tracked writes since nothing was tracked.");let e={data:I(this,Fr).subarray(0,I(this,Za)-I(this,Or)),start:I(this,Or),end:I(this,Za)};return Xe(this,Fr,void 0),Xe(this,al,!1),e}};al=new WeakMap;Fr=new WeakMap;Or=new WeakMap;Za=new WeakMap;var aE=2**24,oE=2,Ka,ul,rh,Qc,_s,Di,yd,R0,B0,vy,z0,xy,sh,_d,k0=class extends vh{constructor(n,e){super(n),de(this,yd),de(this,B0),de(this,z0),de(this,sh),de(this,Ka,[]),de(this,ul,0),de(this,rh,void 0),de(this,Qc,void 0),de(this,_s,void 0),de(this,Di,[]),Xe(this,rh,e),Xe(this,Qc,n.options?.chunked??!1),Xe(this,_s,n.options?.chunkSize??aE)}write(n){super.write(n),I(this,Ka).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(I(this,Ka).length===0)return;let n=[],e=[...I(this,Ka)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of I(this,Ka))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);if(I(this,Qc))Se(this,yd,R0).call(this,t.data,t.start),Se(this,sh,_d).call(this);else{if(I(this,rh)&&t.start<I(this,ul))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data,t.start),Xe(this,ul,t.start+t.data.byteLength)}}I(this,Ka).length=0}finalize(){I(this,Qc)&&Se(this,sh,_d).call(this,!0)}};Ka=new WeakMap;ul=new WeakMap;rh=new WeakMap;Qc=new WeakMap;_s=new WeakMap;Di=new WeakMap;yd=new WeakSet;R0=function(n,e){let t=I(this,Di).findIndex(o=>o.start<=e&&e<o.start+I(this,_s));t===-1&&(t=Se(this,z0,xy).call(this,e));let i=I(this,Di)[t],r=e-i.start,s=n.subarray(0,Math.min(I(this,_s)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(Se(this,B0,vy).call(this,i,a),i.written[0].start===0&&i.written[0].end===I(this,_s)&&(i.shouldFlush=!0),I(this,Di).length>oE){for(let o=0;o<I(this,Di).length-1;o++)I(this,Di)[o].shouldFlush=!0;Se(this,sh,_d).call(this)}s.byteLength<n.byteLength&&Se(this,yd,R0).call(this,n.subarray(s.byteLength),e+s.byteLength)};B0=new WeakSet;vy=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};z0=new WeakSet;xy=function(n){let t={start:Math.floor(n/I(this,_s))*I(this,_s),data:new Uint8Array(I(this,_s)),written:[],shouldFlush:!1};return I(this,Di).push(t),I(this,Di).sort((i,r)=>i.start-r.start),I(this,Di).indexOf(t)};sh=new WeakSet;_d=function(n=!1){for(let e=0;e<I(this,Di).length;e++){let t=I(this,Di)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written){if(I(this,rh)&&t.start+i.start<I(this,ul))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start),Xe(this,ul,t.start+i.end)}I(this,Di).splice(e--,1)}}};var lE=class extends k0{constructor(n,e){super(new O0({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:n.options?.chunkSize}),e)}},xl=1,fh=2,Md=3,cE=1,hE=2,uE=17,fE=2**15,ah=2**13,ay="https://github.com/Vanilagy/webm-muxer",yy=6,_y=5,dE=["strict","offset","permissive"],We,De,dh,ph,ys,yl,ll,eo,_l,$s,fl,dl,zr,xh,pl,Ys,Zs,$a,oh,lh,ml,gl,bd,mh,ch,I0,My,P0,by,V0,wy,G0,Sy,H0,Ty,W0,Ay,X0,Ey,Ad,q0,Ed,Y0,Z0,Cy,ja,cl,Ja,hl,L0,Ry,D0,Iy,eh,ud,th,fd,K0,Py,Br,xs,vl,gh,hh,wd,$0,Ly,Sd,j0,nh,dd,pE=class{constructor(n){de(this,I0),de(this,P0),de(this,V0),de(this,G0),de(this,H0),de(this,W0),de(this,X0),de(this,Ad),de(this,Ed),de(this,Z0),de(this,ja),de(this,Ja),de(this,L0),de(this,D0),de(this,eh),de(this,th),de(this,K0),de(this,Br),de(this,vl),de(this,hh),de(this,$0),de(this,Sd),de(this,nh),de(this,We,void 0),de(this,De,void 0),de(this,dh,void 0),de(this,ph,void 0),de(this,ys,void 0),de(this,yl,void 0),de(this,ll,void 0),de(this,eo,void 0),de(this,_l,void 0),de(this,$s,void 0),de(this,fl,void 0),de(this,dl,void 0),de(this,zr,void 0),de(this,xh,void 0),de(this,pl,0),de(this,Ys,[]),de(this,Zs,[]),de(this,$a,[]),de(this,oh,void 0),de(this,lh,void 0),de(this,ml,-1),de(this,gl,-1),de(this,bd,-1),de(this,mh,void 0),de(this,ch,!1),Se(this,I0,My).call(this,n),Xe(this,We,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let e=!!I(this,We).streaming;if(n.target instanceof hy)Xe(this,De,new sE(n.target));else if(n.target instanceof O0)Xe(this,De,new k0(n.target,e));else if(n.target instanceof uy)Xe(this,De,new lE(n.target,e));else throw new Error(`Invalid target: ${n.target}`);Se(this,P0,by).call(this)}addVideoChunk(n,e,t){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,t??n.timestamp,e)}addVideoChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(Se(this,nh,dd).call(this),!I(this,We).video)throw new Error("No video track declared.");I(this,oh)===void 0&&Xe(this,oh,t),i&&Se(this,L0,Ry).call(this,i);let r=Se(this,th,fd).call(this,n,e,t,xl);for(I(this,We).video.codec==="V_VP9"&&Se(this,D0,Iy).call(this,r),Xe(this,ml,r.timestamp);I(this,Zs).length>0&&I(this,Zs)[0].timestamp<=r.timestamp;){let s=I(this,Zs).shift();Se(this,Br,xs).call(this,s,!1)}!I(this,We).audio||r.timestamp<=I(this,gl)?Se(this,Br,xs).call(this,r,!0):I(this,Ys).push(r),Se(this,eh,ud).call(this),Se(this,ja,cl).call(this)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,e)}addAudioChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(Se(this,nh,dd).call(this),!I(this,We).audio)throw new Error("No audio track declared.");I(this,lh)===void 0&&Xe(this,lh,t),i?.decoderConfig&&(I(this,We).streaming?Xe(this,$s,Se(this,vl,gh).call(this,i.decoderConfig.description)):Se(this,hh,wd).call(this,I(this,$s),i.decoderConfig.description));let r=Se(this,th,fd).call(this,n,e,t,fh);for(Xe(this,gl,r.timestamp);I(this,Ys).length>0&&I(this,Ys)[0].timestamp<=r.timestamp;){let s=I(this,Ys).shift();Se(this,Br,xs).call(this,s,!0)}!I(this,We).video||r.timestamp<=I(this,ml)?Se(this,Br,xs).call(this,r,!I(this,We).video):I(this,Zs).push(r),Se(this,eh,ud).call(this),Se(this,ja,cl).call(this)}addSubtitleChunk(n,e,t){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof e!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(Se(this,nh,dd).call(this),!I(this,We).subtitles)throw new Error("No subtitle track declared.");e?.decoderConfig&&(I(this,We).streaming?Xe(this,fl,Se(this,vl,gh).call(this,e.decoderConfig.description)):Se(this,hh,wd).call(this,I(this,fl),e.decoderConfig.description));let i=Se(this,th,fd).call(this,n.body,"key",t??n.timestamp,Md,n.duration,n.additions);Xe(this,bd,i.timestamp),I(this,$a).push(i),Se(this,eh,ud).call(this),Se(this,ja,cl).call(this)}finalize(){if(I(this,ch))throw new Error("Cannot finalize a muxer more than once.");for(;I(this,Ys).length>0;)Se(this,Br,xs).call(this,I(this,Ys).shift(),!0);for(;I(this,Zs).length>0;)Se(this,Br,xs).call(this,I(this,Zs).shift(),!0);for(;I(this,$a).length>0&&I(this,$a)[0].timestamp<=I(this,pl);)Se(this,Br,xs).call(this,I(this,$a).shift(),!1);if(I(this,zr)&&Se(this,Sd,j0).call(this),I(this,De).writeEBML(I(this,dl)),!I(this,We).streaming){let n=I(this,De).pos,e=I(this,De).pos-I(this,Ja,hl);I(this,De).seek(I(this,De).offsets.get(I(this,dh))+4),I(this,De).writeEBMLVarInt(e,yy),I(this,ll).data=new F0(I(this,pl)),I(this,De).seek(I(this,De).offsets.get(I(this,ll))),I(this,De).writeEBML(I(this,ll)),I(this,ys).data[0].data[1].data=I(this,De).offsets.get(I(this,dl))-I(this,Ja,hl),I(this,ys).data[1].data[1].data=I(this,De).offsets.get(I(this,ph))-I(this,Ja,hl),I(this,ys).data[2].data[1].data=I(this,De).offsets.get(I(this,yl))-I(this,Ja,hl),I(this,De).seek(I(this,De).offsets.get(I(this,ys))),I(this,De).writeEBML(I(this,ys)),I(this,De).seek(n)}Se(this,ja,cl).call(this),I(this,De).finalize(),Xe(this,ch,!0)}};We=new WeakMap;De=new WeakMap;dh=new WeakMap;ph=new WeakMap;ys=new WeakMap;yl=new WeakMap;ll=new WeakMap;eo=new WeakMap;_l=new WeakMap;$s=new WeakMap;fl=new WeakMap;dl=new WeakMap;zr=new WeakMap;xh=new WeakMap;pl=new WeakMap;Ys=new WeakMap;Zs=new WeakMap;$a=new WeakMap;oh=new WeakMap;lh=new WeakMap;ml=new WeakMap;gl=new WeakMap;bd=new WeakMap;mh=new WeakMap;ch=new WeakMap;I0=new WeakSet;My=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Td))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!dE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};P0=new WeakSet;by=function(){I(this,De)instanceof vh&&I(this,De).target.options.onHeader&&I(this,De).startTrackingWrites(),Se(this,V0,wy).call(this),I(this,We).streaming||Se(this,W0,Ay).call(this),Se(this,X0,Ey).call(this),Se(this,G0,Sy).call(this),Se(this,H0,Ty).call(this),I(this,We).streaming||(Se(this,Ad,q0).call(this),Se(this,Ed,Y0).call(this)),Se(this,Z0,Cy).call(this),Se(this,ja,cl).call(this)};V0=new WeakSet;wy=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:I(this,We).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};I(this,De).writeEBML(n)};G0=new WeakSet;Sy=function(){Xe(this,_l,{id:236,size:4,data:new Uint8Array(ah)}),Xe(this,$s,{id:236,size:4,data:new Uint8Array(ah)}),Xe(this,fl,{id:236,size:4,data:new Uint8Array(ah)})};H0=new WeakSet;Ty=function(){Xe(this,eo,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};W0=new WeakSet;Ay=function(){let n=new Uint8Array([28,83,187,107]),e=new Uint8Array([21,73,169,102]),t=new Uint8Array([22,84,174,107]);Xe(this,ys,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]}]})};X0=new WeakSet;Ey=function(){let n={id:17545,data:new F0(0)};Xe(this,ll,n);let e={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:ay},{id:22337,data:ay},I(this,We).streaming?null:n]};Xe(this,ph,e)};Ad=new WeakSet;q0=function(){let n={id:374648427,data:[]};Xe(this,yl,n),I(this,We).video&&n.data.push({id:174,data:[{id:215,data:xl},{id:29637,data:xl},{id:131,data:cE},{id:134,data:I(this,We).video.codec},I(this,_l),I(this,We).video.frameRate?{id:2352003,data:1e9/I(this,We).video.frameRate}:null,{id:224,data:[{id:176,data:I(this,We).video.width},{id:186,data:I(this,We).video.height},I(this,We).video.alpha?{id:21440,data:1}:null,I(this,eo)]}]}),I(this,We).audio&&(Xe(this,$s,I(this,We).streaming?I(this,$s)||null:{id:236,size:4,data:new Uint8Array(ah)}),n.data.push({id:174,data:[{id:215,data:fh},{id:29637,data:fh},{id:131,data:hE},{id:134,data:I(this,We).audio.codec},I(this,$s),{id:225,data:[{id:181,data:new ly(I(this,We).audio.sampleRate)},{id:159,data:I(this,We).audio.numberOfChannels},I(this,We).audio.bitDepth?{id:25188,data:I(this,We).audio.bitDepth}:null]}]})),I(this,We).subtitles&&n.data.push({id:174,data:[{id:215,data:Md},{id:29637,data:Md},{id:131,data:uE},{id:134,data:I(this,We).subtitles.codec},I(this,fl)]})};Ed=new WeakSet;Y0=function(){let n={id:408125543,size:I(this,We).streaming?-1:yy,data:[I(this,We).streaming?null:I(this,ys),I(this,ph),I(this,yl)]};if(Xe(this,dh,n),I(this,De).writeEBML(n),I(this,De)instanceof vh&&I(this,De).target.options.onHeader){let{data:e,start:t}=I(this,De).getTrackedWrites();I(this,De).target.options.onHeader(e,t)}};Z0=new WeakSet;Cy=function(){Xe(this,dl,{id:475249515,data:[]})};ja=new WeakSet;cl=function(){I(this,De)instanceof k0&&I(this,De).flush()};Ja=new WeakSet;hl=function(){return I(this,De).dataOffsets.get(I(this,dh))};L0=new WeakSet;Ry=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let e=n.decoderConfig.colorSpace;if(Xe(this,mh,e),I(this,eo).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[e.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[e.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[e.primaries]},{id:21945,data:[1,2][Number(e.fullRange)]}],!I(this,We).streaming){let t=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(I(this,eo))),I(this,De).writeEBML(I(this,eo)),I(this,De).seek(t)}}n.decoderConfig.description&&(I(this,We).streaming?Xe(this,_l,Se(this,vl,gh).call(this,n.decoderConfig.description)):Se(this,hh,wd).call(this,I(this,_l),n.decoderConfig.description))}};D0=new WeakSet;Iy=function(n){if(n.type!=="key"||!I(this,mh))return;let e=0;if(sl(n.data,0,2)!==2)return;e+=2;let t=(sl(n.data,e+1,e+2)<<1)+sl(n.data,e+0,e+1);e+=2,t===3&&e++;let i=sl(n.data,e+0,e+1);if(e++,i)return;let r=sl(n.data,e+0,e+1);if(e++,r!==0)return;e+=2;let s=sl(n.data,e+0,e+24);if(e+=24,s!==4817730)return;t>=2&&e++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[I(this,mh).matrix];rE(n.data,e+0,e+3,a)};eh=new WeakSet;ud=function(){let n=Math.min(I(this,We).video?I(this,ml):1/0,I(this,We).audio?I(this,gl):1/0),e=I(this,$a);for(;e.length>0&&e[0].timestamp<=n;)Se(this,Br,xs).call(this,e.shift(),!I(this,We).video&&!I(this,We).audio)};th=new WeakSet;fd=function(n,e,t,i,r,s){let a=Se(this,K0,Py).call(this,t,i);return{data:n,additions:s,type:e,timestamp:a,duration:r,trackNumber:i}};K0=new WeakSet;Py=function(n,e){let t=e===xl?I(this,ml):e===fh?I(this,gl):I(this,bd);if(e!==Md){let i=e===xl?I(this,oh):I(this,lh);if(I(this,We).firstTimestampBehavior==="strict"&&t===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);I(this,We).firstTimestampBehavior==="offset"&&(n-=i)}if(n<t)throw new Error(`Timestamps must be monotonically increasing (went from ${t} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};Br=new WeakSet;xs=function(n,e){I(this,We).streaming&&!I(this,yl)&&(Se(this,Ad,q0).call(this),Se(this,Ed,Y0).call(this));let t=Math.floor(n.timestamp/1e3),i=t-I(this,xh),r=e&&n.type==="key"&&i>=1e3,s=i>=fE;if((!I(this,zr)||r||s)&&(Se(this,$0,Ly).call(this,t),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};I(this,De).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};I(this,De).writeEBML(c)}Xe(this,pl,Math.max(I(this,pl),t))};vl=new WeakSet;gh=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};hh=new WeakSet;wd=function(n,e){let t=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(n));let i=6+e.byteLength,r=ah-i;if(r<0){let s=e.byteLength+r;e instanceof ArrayBuffer?e=e.slice(0,s):e=e.buffer.slice(0,s),r=0}n=[Se(this,vl,gh).call(this,e),{id:236,size:4,data:new Uint8Array(r)}],I(this,De).writeEBML(n),I(this,De).seek(t)};$0=new WeakSet;Ly=function(n){I(this,zr)&&Se(this,Sd,j0).call(this),I(this,De)instanceof vh&&I(this,De).target.options.onCluster&&I(this,De).startTrackingWrites(),Xe(this,zr,{id:524531317,size:I(this,We).streaming?-1:_y,data:[{id:231,data:n}]}),I(this,De).writeEBML(I(this,zr)),Xe(this,xh,n);let e=I(this,De).offsets.get(I(this,zr))-I(this,Ja,hl);I(this,dl).data.push({id:187,data:[{id:179,data:n},I(this,We).video?{id:183,data:[{id:247,data:xl},{id:241,data:e}]}:null,I(this,We).audio?{id:183,data:[{id:247,data:fh},{id:241,data:e}]}:null]})};Sd=new WeakSet;j0=function(){if(!I(this,We).streaming){let n=I(this,De).pos-I(this,De).dataOffsets.get(I(this,zr)),e=I(this,De).pos;I(this,De).seek(I(this,De).offsets.get(I(this,zr))+4),I(this,De).writeEBMLVarInt(n,_y),I(this,De).seek(e)}if(I(this,De)instanceof vh&&I(this,De).target.options.onCluster){let{data:n,start:e}=I(this,De).getTrackedWrites();I(this,De).target.options.onCluster(n,e,I(this,xh))}};nh=new WeakSet;dd=function(){if(I(this,ch))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Jc=/(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,mE=/^WEBVTT.*?\n{2}/,gE=/(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,oy=/<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g,b0=new TextEncoder,ol,pd,md,gd,vd,ih,xd,U0,Dy,vE=class{constructor(n){de(this,ih),de(this,U0),de(this,ol,void 0),de(this,pd,void 0),de(this,md,!1),de(this,gd,void 0),de(this,vd,!1),Xe(this,ol,n)}configure(n){if(n.codec!=="webvtt")throw new Error("Codec must be 'webvtt'.");Xe(this,pd,n)}encode(n){if(!I(this,pd))throw new Error("Encoder not configured.");n=n.replace(`\r
`,`
`).replace("\r",`
`),Jc.lastIndex=0;let e;if(!I(this,md)){if(!mE.test(n)){let i=new Error("WebVTT preamble incorrect.");throw I(this,ol).error(i),i}e=Jc.exec(n);let t=n.slice(0,e?.index??n.length).trimEnd();if(!t){let i=new Error("No WebVTT preamble provided.");throw I(this,ol).error(i),i}Xe(this,gd,b0.encode(t)),Xe(this,md,!0),e&&(n=n.slice(e.index),Jc.lastIndex=0)}for(;e=Jc.exec(n);){let t=n.slice(0,e.index),i=e[1]||"",r=e.index+e[0].length,s=n.indexOf(`
`,r)+1,a=n.slice(r,s).trim(),o=n.indexOf(`

`,r);o===-1&&(o=n.length);let l=Se(this,ih,xd).call(this,e[2]),h=Se(this,ih,xd).call(this,e[3])-l,u=n.slice(s,o),f=`${a}
${i}
${t}`;oy.lastIndex=0,u=u.replace(oy,v=>{let m=Se(this,ih,xd).call(this,v.slice(1,-1))-l;return`<${Se(this,U0,Dy).call(this,m)}>`}),n=n.slice(o).trimStart(),Jc.lastIndex=0;let d={body:b0.encode(u),additions:f.trim()===""?void 0:b0.encode(f),timestamp:l*1e3,duration:h*1e3},g={};I(this,vd)||(g.decoderConfig={description:I(this,gd)},Xe(this,vd,!0)),I(this,ol).output(d,g)}}};ol=new WeakMap;pd=new WeakMap;md=new WeakMap;gd=new WeakMap;vd=new WeakMap;ih=new WeakSet;xd=function(n){let e=gE.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])};U0=new WeakSet;Dy=function(n){let e=Math.floor(n/36e5),t=Math.floor(n%(3600*1e3)/(60*1e3)),i=Math.floor(n%(60*1e3)/1e3),r=n%1e3;return e.toString().padStart(2,"0")+":"+t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+"."+r.toString().padStart(3,"0")};var Uy=!1,jt,yh,to,Mh,bl,_h,Q0,Ml,Cd,Ny=0,eg="";function Rd(){if(jt){jt.resume();return}jt=new AudioContext,jt.resume(),to=jt.createGain(),to.connect(jt.destination),Mh=jt.createGain(),Mh.gain.value=.52,Mh.connect(to);let n=jt.createBuffer(1,jt.sampleRate*2,jt.sampleRate),e=n.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;Q0=()=>{let r=jt.createBufferSource();return r.buffer=n,r.loop=!0,r},Ml=jt.createGain(),Ml.gain.value=0,bl=jt.createGain(),bl.gain.value=0,bl.connect(to),Ml.connect(bl),_h=jt.createOscillator(),_h.type="triangle",_h.connect(Ml),_h.start();let t=Q0(),i=jt.createBiquadFilter();i.frequency.value=1250,t.connect(i).connect(Ml),t.start(),fetch("assets/sky.mp3").then(r=>r.arrayBuffer()).then(r=>jt.decodeAudioData(r)).then(r=>{Cd=r,eg=""})}function on(n=540,e=880,t=.11,i=.2,r="sine",s=0,a=!1){if(!jt)return;let o=jt.currentTime,l=jt.createGain(),c=r==="noise"?Q0():jt.createOscillator(),h=jt.createBiquadFilter(),u=jt.createStereoPanner();r!=="noise"?(c.type=r,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(e,o+t)):(h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(e,o+t)),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),u.pan.value=s,c.connect(h).connect(l).connect(u).connect(a?bl:Mh),c.start(),c.stop(o+t)}function Fy(n,e,t,i,r,s=.3){if(!jt)return;let a=jt.currentTime;bl.gain.setTargetAtTime(s*.48,a,.045),Mh.gain.setTargetAtTime(r*.6,a,.08);let o=!!(n&&!n.dead&&(n.turbo||n.boost));if(o&&!Uy&&(on(300,3900,.92,.74,"noise",0,!0),on(72,315,.61,.24,"triangle",0,!0)),Uy=o,Ml.gain.setTargetAtTime(n&&!n.dead?.08+n.speed/975:0,a,.1),n&&(_h.frequency.setTargetAtTime(47+n.j*13+n.speed*.73+(o?90:0),a,.09),t.fire&&!n.hot&&!n.dead&&a>Ny&&e.time>0&&(Ny=a+.065,on(1800,170,.14,.68,"noise"),on(155,38,.12,.42,"sawtooth"))),!Cd)return;let l=!n||e.win>=0?0:n.i===e.king||e.left<60?2:1;if(eg!==l){yh&&(yh.g.gain.setTargetAtTime(0,a,.25),yh.o.stop(a+2));let c=jt.createBufferSource(),h=jt.createGain();c.buffer=Cd,c.loop=!0,c.loopStart=[0,15,45][l],c.loopEnd=[15,45,59.97][l],c.connect(h).connect(to),h.gain.value=0,c.start(a,c.loopStart),yh={o:c,g:h},eg=l}yh.g.gain.setTargetAtTime(i*(n?.21:.32),a,.3)}function Oy(){Rd();let n=jt.createMediaStreamDestination();return to.connect(n),{track:n.stream.getAudioTracks()[0],close(){to.disconnect(n),n.stream.getTracks().forEach(e=>e.stop())}}}var By=()=>Cd;var no=48e3,bh=30;async function xE(n,e,t){let i=new OfflineAudioContext(1,Math.ceil(n.duration*no),no),{trial:r,planes:[s]}=n.state,a=By();if(a&&t.volume){let u=i.createBufferSource(),f=i.createGain();u.buffer=a,u.loop=!0,u.loopStart=15,u.loopEnd=45,f.gain.value=.21*t.volume,u.connect(f).connect(i.destination),u.start(0,15)}let o=i.createOscillator(),l=i.createGain();o.type="triangle",o.connect(l).connect(i.destination),o.start();function c(u,f,d,g,v,p="sine"){let m=i.createOscillator(),_=i.createGain();m.type=p,m.frequency.setValueAtTime(f,u),m.frequency.exponentialRampToValueAtTime(d,u+g),_.gain.setValueAtTime(Math.max(1e-5,v),u),_.gain.exponentialRampToValueAtTime(1e-5,u+g),m.connect(_).connect(i.destination),m.start(u),m.stop(u+g)}let h=!1;for(let u=0;u<r.time;u+=.1){let{speed:f,turbo:d}=e.engine(u);o.frequency.linearRampToValueAtTime(47+s.j*13+f*.73+(d?90:0),u),l.gain.linearRampToValueAtTime((.08+f/975)*.48*t.engines,u),d&&!h&&c(u,72,315,.61,.12*t.engines,"triangle"),h=d}l.gain.linearRampToValueAtTime(0,r.time+.1);for(let u of e.splits)c(u.time,680,u.bonus===150?1450:950,.16,.1*t.effects);return r.done==="Impacto"?c(r.time,170,32,1.2,.25*t.effects,"sawtooth"):c(r.time,r.stars?650:380,r.stars?1400:115,.5,.16*t.effects),(await i.startRendering()).getChannelData(0)}async function zy(n,e,t,i){if(!window.VideoEncoder||!window.AudioEncoder||!window.AudioData||!window.VideoFrame)return null;for(let r of[!0,!1]){let g=function(_){u||i(_)},m=function(){u=!0,v.state!=="closed"&&v.close(),p.state!=="closed"&&p.close()},s={codec:r?"avc1.42001f":"vp8",width:1280,height:720,bitrate:33e5,framerate:bh,latencyMode:"quality"},a={codec:r?"mp4a.40.2":"opus",sampleRate:no,numberOfChannels:1,bitrate:96e3};if(!(await VideoEncoder.isConfigSupported(s)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)continue;let o=r?M0:J0,l=new o.ArrayBufferTarget,c=new o.Muxer({target:l,video:{codec:r?"avc":"V_VP8",width:1280,height:720,frameRate:bh},audio:{codec:r?"aac":"A_OPUS",numberOfChannels:1,sampleRate:no},firstTimestampBehavior:"offset",...r?{fastStart:"in-memory"}:{}}),h=await xE(n,e,t),u=!1,f=0,d=0,v=new VideoEncoder({output:(_,x)=>{u||c.addVideoChunk(_,x)},error:g}),p=new AudioEncoder({output:(_,x)=>{u||c.addAudioChunk(_,x)},error:g});try{v.configure(s),p.configure(a)}catch{m();continue}return{get time(){return f/bh},get busy(){return v.encodeQueueSize>3||p.encodeQueueSize>8},type:r?"video/mp4":"video/webm",close:m,push(_){let x=S=>Math.round(S*1e6/bh),y=new VideoFrame(_,{timestamp:x(f),duration:x(f+1)-x(f)});try{v.encode(y,{keyFrame:f%60===0})}finally{y.close()}for(f++;d<Math.min(h.length,f*no/bh);){let S=h.subarray(d,d+960),w=new AudioData({format:"f32",numberOfFrames:S.length,numberOfChannels:1,sampleRate:no,timestamp:Math.round(d*1e6/no),data:S});try{p.encode(w)}finally{w.close()}d+=S.length}},async finish(){if(await Promise.all([v.flush(),p.flush()]),!u)return c.finalize(),l.buffer}}}return null}var ln=n=>document.getElementById(n),yE=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"];function ky(n,e,t){let i=ln("studio"),r=ln("movie"),s=ln("clipInfo"),a=ln("shareClip"),o=ln("downloadClip"),l,c,h,u=!1,f,d;function g(){r.pause(),r.removeAttribute("src"),r.load(),h&&URL.revokeObjectURL(h),h=c=null,r.hidden=a.hidden=o.hidden=!0,o.removeAttribute("href")}function v(){ln("editor").hidden=!1,ln("recordBar").hidden=!0,i.classList.remove("busy"),document.body.classList.remove("rendering")}function p(x){u=x,ln("pilotView").setAttribute("aria-pressed",String(!x)),ln("chaseView").setAttribute("aria-pressed",String(x)),ln("encode").textContent="Gerar v\xEDdeo",s.textContent="V\xEDdeo em 720p com som do jogo. A gera\xE7\xE3o pode levar mais tempo que o voo. Mantenha a tela aberta."}function m(x,y){if(l!==x)return;if(l=null,x.rec?.state==="recording"&&x.rec.stop(),x.stream?.getTracks().forEach(C=>C.stop()),x.audio?.close(),x.encoder?.close(),x.started&&e(),v(),y){s.textContent=y;return}let S=x.encoder?.type||x.rec?.mimeType.split(";")[0]||x.parts[0]?.type.split(";")[0];if(!x.parts.length||!S){s.textContent="O navegador n\xE3o gerou v\xEDdeo. Tente novamente.";return}let w=S.includes("mp4")?"mp4":"webm";c=new File(x.parts,d+"-"+(u?"externa":"cabine")+"."+w,{type:S}),h=URL.createObjectURL(c),o.href=r.src=h,o.download=c.name,r.hidden=o.hidden=!1;let T=!!navigator.share&&!!navigator.canShare?.({files:[c]});a.hidden=!T,ln("encode").textContent="Gerar novamente",s.textContent=w.toUpperCase()+"  \u2022  "+(c.size/1048576).toFixed(1)+" MB  \u2022  "+(T?"Toque em Compartilhar e escolha o WhatsApp.":"Baixe o v\xEDdeo e anexe no WhatsApp. Se necess\xE1rio, envie como documento.")}function _(x="Gera\xE7\xE3o cancelada. Seu voo continua dispon\xEDvel."){l&&m(l,x)}return ln("abortClip").onclick=()=>_(),ln("exitClip").onclick=()=>{g(),i.hidden=!0,f=null},ln("pilotView").onclick=()=>{u&&(g(),p(!1))},ln("chaseView").onclick=()=>{u||(g(),p(!0))},a.onclick=async()=>{try{await navigator.share({files:[c]})}catch(x){x.name!=="AbortError"&&(s.textContent="Compartilhamento indispon\xEDvel. Use Baixar e anexe o arquivo no WhatsApp.")}},document.addEventListener("visibilitychange",()=>{document.hidden&&l&&_("A grava\xE7\xE3o foi interrompida. Deixe o jogo vis\xEDvel e tente de novo.")}),ln("encode").onclick=async()=>{if(l||!f)return;g();let x=l={parts:[],last:-1/0};try{x.output=document.createElement("canvas"),x.output.width=1280,x.output.height=720,x.g=x.output.getContext("2d",{alpha:!1}),ln("editor").hidden=!0,ln("recordBar").hidden=!1,ln("elapsed").textContent="PREPARANDO V\xCDDEO",i.classList.add("busy"),document.body.classList.add("rendering"),x.started=!0;let y=n(u);x.pending=!0;let S=await zy(y,f,t,()=>m(x,"O codificador parou. Tente gerar novamente.")).catch(()=>null);if(l!==x){S?.close();return}if(x.pending=!1,S){x.encoder=S;return}x.stream=x.output.captureStream(30),x.audio=Oy(),x.stream.addTrack(x.audio.track);for(let w of yE)if(MediaRecorder.isTypeSupported(w))try{x.rec=new MediaRecorder(x.stream,{mimeType:w,videoBitsPerSecond:33e5,audioBitsPerSecond:128e3});break}catch{}if(!x.rec)throw Error("codec");x.rec.ondataavailable=w=>{w.data.size&&x.parts.push(w.data)},x.rec.onstop=()=>m(x,x.complete?null:"Grava\xE7\xE3o interrompida. Tente novamente."),x.rec.onerror=()=>m(x,"O navegador n\xE3o conseguiu codificar o v\xEDdeo. Tente outro navegador.")}catch{m(x,"Este navegador n\xE3o conseguiu gravar o v\xEDdeo. Verifique o suporte a MediaRecorder e captura de canvas.")}},{get waiting(){return l?.pending||l?.complete||l?.encoder?.busy},get time(){return l?.encoder?.time},get open(){return!i.hidden},close(){l?_():ln("exitClip").click()},show(x,y,S){i.hidden=!1,f=x,d=S,ln("clipTitle").textContent=y,ln("pilotView").textContent=f.xr?"Vis\xE3o do \xF3culos":"Vis\xE3o do piloto",p(!1)},frame(x,y,S,w){let T=l;if(!(!T||T.complete)&&!(S-T.last<1/30-.001&&S<w))try{T.g.drawImage(x,0,0,1280,720),T.g.drawImage(y,0,0,1280,720),T.encoder?T.encoder.push(T.output):T.last===-1/0&&T.rec.start(1e3),T.last=S,ln("elapsed").textContent="GRAVANDO  \u2022  "+Math.floor(Math.min(1,S/w)*100)+"%",S>=w&&(T.complete=!0,T.encoder?T.encoder.finish().then(C=>{l===T&&C&&(T.parts=[C],m(T))}).catch(()=>m(T,"Erro ao finalizar o v\xEDdeo.")):T.rec.stop())}catch{m(T,"Falha ao gerar v\xEDdeo. Tente de novo.")}}}}function Vy(n){let i=new Float32Array((Math.ceil(n.targets[2]*30)+3)*22),r=new P,s=new Et,a=new yn,o=new Et,l=new Et,c=0,h=!1,u=!1;function f(v,p,m,_,x,y){let S=Math.max(0,v.time),w=v.trial,T=v.planes[0];if(u||v.time<-1e-6||!w.done&&!T.dead&&S*30+1e-6<c)return;(T.dead||w.done)&&(u=!0),m?(h=!0,r.copy(m.position).applyQuaternion(_.quaternion).add(_.position),s.copy(m.orientation).premultiply(_.quaternion)):h||s.setFromEuler(a.set(y-.13,x,0,"YXZ"));let C=c++*22;i.set([T.x,T.y,T.z],C),Wt(T).toArray(i,C+3),r.toArray(i,C+7),s.toArray(i,C+10),i.set([T.speed,T.nitro,p.gas??T.gas??0,p.roll||0,p.pitch||0,+!!T.turbo,+!!T.boost,+!!T.protect],C+14)}function d(v,p,m){let _=v.planes[0],x=v.trial,y={...v,planes:[{..._,dead:0,out:!1}],trial:{...x,index:0,points:0,last:-10,delta:null}},S=y.planes[0],w=y.trial,T={},C=new P,b=new Et,M=0;function R(O){M=O,y.time=Math.min(x.time,O);let D=ye(y.time*30,0,c-1),N=Math.floor(D)*22,G=Math.min(N+22,(c-1)*22),V=D%1,H=Y=>i[N+Y]*(1-V)+i[G+Y]*V;S.x=H(0),S.y=H(1),S.z=H(2),ds(S,o.fromArray(i,N+3).slerp(l.fromArray(i,G+3),V)),C.set(H(7),H(8),H(9)),b.fromArray(i,N+10).slerp(l.fromArray(i,G+10),V),S.speed=H(14),S.nitro=H(15),T.gas=H(16),T.roll=H(17),T.pitch=H(18),S.turbo=i[N+19],S.boost=i[N+20],S.protect=i[N+21];let W=w.index;for(;w.index<p.length&&p[w.index].time<=y.time+1e-6;){let Y=p[w.index];w.last=Y.time,w.bonus=Y.bonus,w.points+=Y.bonus,m&&(w.delta=Y.time-m.splits[w.index]),w.index++}return O>=x.time&&(w.points=x.points),W!==w.index}return{state:y,cmd:T,position:C,rotation:b,seek:R,get elapsed(){return M},duration:x.time+1.65}}function g(v){let p=Math.min(c-1,Math.floor(v*30))*22;return{speed:i[p+14],turbo:i[p+19]||i[p+20]}}return{capture:f,player:d,engine:g,splits:[],get available(){return c>0},get xr(){return h}}}function Gy(n){let e=new Sa(.72,1.32,128),t=new fn;n.add(t);let i=Array.from({length:4},(l,c)=>{let h=new Yt({side:It,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new Ee},isTarget:{value:c===0?1:0}},vertexShader:`varying vec2 v;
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
      }`});h.forceSinglePass=!0;let u=new at(e,h);return t.add(u),u}),r=new P(0,0,1),s=new Vn(new vc(5.5),new Mt({color:10289151,toneMapped:!1}),15);s.frustumCulled=!1,t.add(s);let a=new ke,o=new P;return(l,c)=>{if(t.visible=!!l,!l)return;let{course:h,index:u}=l,f=0;i.forEach((d,g)=>{let v=h.gates[u+g];if(d.visible=!!v,!v)return;d.position.copy(v),d.quaternion.setFromUnitVectors(r,v.normal),d.scale.setScalar(v.radius);let p=d.material.uniforms;if(p.phase.value=c,p.alpha.value=[1,.78,.47,.26][g],p.tint.value.setHex(g?1499135:u===h.gates.length-1?4259737:16751371),!!g)for(let m=1;m<6;m++)o.lerpVectors(h.gates[u+g-1],v,m/6),s.setMatrixAt(f++,a.makeTranslation(o.x,o.y,o.z))}),s.count=f,s.instanceMatrix.needsUpdate=!0}}var Id=20,js=7;function qy(n,e){let t=new Int16Array((Math.ceil(n.targets[2]*Id)+2)*js),i=[],r=0;return{sample(s){let a=s.planes[0],o=s.trial;if(s.time<-1e-7||a.dead||o.crash!=null||(i.length<o.index&&i.push(o.split),s.time*Id+1e-6<r))return;let l=r++*js;t[l]=Math.round(a.x*10),t[l+1]=Math.round(a.y*10),t[l+2]=Math.round(a.z*10);let c=Wt(a);t[l+3]=Math.round(c.x*32767),t[l+4]=Math.round(c.y*32767),t[l+5]=Math.round(c.z*32767),t[l+6]=Math.round(c.w*32767)},finish(s){let a=new Uint8Array(t.buffer,0,r*js*2),o="";for(let l=0;l<a.length;l+=8192)o+=String.fromCharCode(...a.subarray(l,l+8192));return{j:e,time:s,splits:i,poses:btoa(o)}}}}var Yy=n=>"coroa-ghost-v1-"+n.key,Zy=new Map;function wh(n){try{let e=Zy.get(n.key)??JSON.parse(localStorage.getItem(Yy(n)));if(!e||!lr[e.j]||!(e.time>0&&e.time<=n.targets[2]+1e-6)||e.splits.length!==n.gates.length||!e.splits.every(Number.isFinite))return null;let t=new Int16Array(Uint8Array.from(atob(e.poses),i=>i.charCodeAt(0)).buffer);return t.length%js||Math.abs(t.length/js-1-e.time*Id)>1.01?null:{...e,data:t}}catch{return null}}function Ky(n,e){if(wh(n)?.time<=e.time)return!1;Zy.set(n.key,e);try{return localStorage.setItem(Yy(n),JSON.stringify(e)),!0}catch{return"session"}}var Hy=new P,Wy=new Et;function Xy(n,e,t,i){t.set(n[e],n[e+1],n[e+2]).multiplyScalar(.1),i.set(n[e+3],n[e+4],n[e+5],n[e+6]).normalize()}function tg(n,e,t,i){let r=Math.max(0,Math.min(e*Id,n.data.length/js-1)),s=Math.floor(r);Xy(n.data,s*js,t,i),r!==s&&(Xy(n.data,(s+1)*js,Hy,Wy),t.lerp(Hy,r-s),i.slerp(Wy,r-s))}function $y(n){let e=new fn,t=new fn,i=new xc({color:7532287,emissive:1397647,transparent:!0,depthWrite:!1}),r=new Mt({color:6684671,transparent:!0,depthWrite:!1,wireframe:!0}),s=32,a=new Dt,o=new ft(new Float32Array(s*4*3),3);o.setUsage(gi);let l=[],c=[];for(let _=0;_<s;_++){for(let x=0;x<4;x++)l.push(.12,.91,1,(1-_/(s-1))**1.6);if(_)for(let x of[4*_,4*_+2])c.push(x-4,x-3,x,x,x-3,x+1)}a.setAttribute("position",o),a.setAttribute("color",new At(l,4)),a.setIndex(c);let h=new at(a,new Mt({vertexColors:!0,side:It,transparent:!0,depthWrite:!1,blending:pi}));h.frustumCulled=!1,h.material.forceSinglePass=!0,n.add(e),e.add(t,h),e.visible=!1;let u=new P,f=new Et,d=new P,g=new P,v=new P,p=-1,m;return(_,x,y,S)=>{if(e.visible=!!_&&x>=0&&x<=_.time,!e.visible)return;if(p!==_.j){p=_.j,m=Zf(p),t.clear();for(let M of[i,r]){let R=S[p].clone();R.traverse(O=>{O.isMesh&&(O.material=M)}),t.add(R)}}tg(_,x,t.position,t.quaternion),tg(_,x+(x<.05?.05:-.05),u,f);let w=m(t.quaternion,t.position.distanceTo(u)*20,x);for(let M of t.children)Jo(M,w);let T=$t.smoothstep(t.position.distanceTo(y),6,24);i.opacity=.48*T,r.opacity=.22*T,t.visible=T>0;let C=lr[p].tip,b=Math.min(1.3,Math.max(0,(t.position.distanceTo(y)-13)/370));for(let M=0;M<s;M++){tg(_,x-b*M/(s-1),u,f);let R=(1-M/s)*.92*T*$t.smoothstep(u.distanceTo(y),10,30);v.set(0,0,-1).applyQuaternion(f);for(let O=0;O<4;O++)d.set((O<2?-1:1)*C[0],C[1],C[2]).applyQuaternion(f).add(u),g.subVectors(d,y).cross(v).normalize(),d.addScaledVector(g,O%2?R:-R),o.setXYZ(M*4+O,d.x,d.y,d.z)}o.needsUpdate=!0}}var _E=[["Voo inaugural",[0,320,1620],[0,470,600],[0,540,-600],[0,490,-1700],[0,320,-2900]],["Curva do farol",[200,335,1640],[650,375,720],[1480,490,50],[2300,520,230],[2750,260,1100],[2270,330,1950],[1400,350,2420]],["Al\xE9m da ponte",[-170,340,1620],[-420,490,670],[0,570,-230],[1250,520,-680],[1930,440,-1480],[1450,510,-2240],[300,590,-2680],[-1e3,490,-2650]],["Vento oeste",[0,350,1570],[-330,675,630],[-1160,885,0],[-2130,915,-430],[-2700,740,-1290],[-2100,565,-2050],[-1200,530,-2620],[0,430,-2580]],["Volta da ba\xEDa",[110,370,1600],[800,665,1070],[1750,580,840],[2390,360,230],[2580,490,-860],[1880,585,-1900],[730,685,-2200],[-150,565,-1590],[0,520,-300],[0,340,1250]],["Rota das ilhas",[-130,355,1610],[-510,570,760],[-1040,840,-20],[-2010,875,-850],[-1840,650,-1830],[-1050,540,-2600],[220,470,-2730],[1230,635,-2070],[1740,440,-970],[2240,280,150],[2220,360,1320]],["Serra azul",[75,320,1640],[610,380,590],[1540,420,-100],[2120,525,-1230],[1440,645,-2140],[30,840,-1970],[-1170,890,-1650],[-2200,700,-1210],[-2770,800,-90],[-2200,855,1150],[-1030,590,2020],[200,335,2450]],["Mar\xE9 alta",[0,300,1610],[0,505,360],[-570,670,-660],[-1550,745,-1180],[-1850,530,-2130],[-820,410,-2670],[410,490,-2530],[1550,645,-1640],[1630,480,-420],[970,410,470],[430,630,1530],[1030,575,2350],[2110,380,1880],[2590,300,820]],["Duplo horizonte",[-120,350,1640],[-560,600,750],[-1590,900,330],[-2400,825,-600],[-2150,535,-1730],[-940,820,-1730],[260,750,-820],[1350,520,80],[2280,365,-150],[2440,550,-1320],[1430,570,-2300],[230,430,-2620],[-450,840,-1750],[-150,610,-400],[0,330,1620]],["Coroa dos c\xE9us",[0,305,1610],[360,485,420],[1420,350,-270],[2180,450,-1050],[1830,520,-2090],[520,635,-2430],[-660,880,-1780],[-1700,850,-410],[-2450,850,360],[-2220,600,1410],[-1150,540,2130],[0,650,1860],[1110,705,1170],[1770,540,140],[1230,430,-810],[110,585,-690],[-500,540,300],[-120,350,1630],[550,300,2640]]],ME=[["Canal de gelo",120,1600,310,850,60,50,-300,-830,0,-1720,270,-2570],["Porto branco",150,1610,980,1400,1870,920,2240,100,1900,-820,930,-1200,0,-920],["Ba\xEDa polar",-170,1600,-920,1080,-1830,850,-2460,110,-2050,-780,-980,-920,0,-840,1250,-390],["Luz do norte",90,1620,80,530,-340,-560,-1360,-970,-1640,-1810,-840,-2470,250,-2600,1270,-1950,1580,-880],["Vale da n\xE9voa",180,1650,850,980,1130,-20,610,-760,-520,-810,-1630,-420,-1900,580,-990,1150,130,970,1140,1430],["Mar de cristal",-120,1550,-480,620,-220,-580,660,-980,1680,-720,2350,60,2090,1120,1190,1990,0,2350,-1210,2150,-2090,1370],["Tr\xEAs geleiras",170,1660,1150,1360,2220,730,2350,-440,1410,-940,300,-720,-830,-930,-1890,-1460,-1900,-2100,-860,-2560,260,-2190,370,-1060],["Rota boreal",-110,1540,-810,830,-1840,810,-2410,-90,-1840,-930,-1460,-1940,-390,-2300,690,-2160,1700,-1600,2190,-610,1740,470,740,940,-210,560,-320,-490],["Grande degelo",180,1570,860,1270,1770,1500,2450,620,1900,-320,1050,-1150,550,-2200,-640,-2560,-1750,-1880,-2310,-810,-2060,310,-1400,1350,-450,1740,170,760,-320,-530,130,-1610],["Coroa polar",-150,1630,-980,1410,-1850,910,-2090,-170,-1290,-820,-320,-850,750,-570,1540,330,1590,1450,670,2100,-410,1960,-810,990,-90,-120,0,-1420,870,-2280,1970,-1730,2490,-550,2140,710,1260,1870,120,2350]],bE=[["Rio de cinzas",0,1620,-160,760,130,-120,40,-940,-240,-1910,0,-2670],["L\xEDngua de fogo",120,1670,940,1400,1880,1120,2390,250,1930,-680,930,-730,0,-1270,-280,-2380],["Ba\xEDa de enxofre",-120,1690,-370,670,-1240,190,-2220,240,-2570,-810,-1780,-1810,-650,-2200,420,-2370],["Duas crateras",180,1600,440,470,1130,-340,2100,-790,2240,-1570,1300,-2260,130,-2400,-970,-2140,-2040,-1320],["Fenda rubra",-200,1620,-1070,1160,-1990,570,-1970,-510,-1e3,-1030,-30,-520,490,560,1370,1320,2160,810,2430,-320],["Pedra negra",-380,1750,-1150,1540,-2040,1150,-2490,390,-2300,-810,-1560,-1790,-420,-2210,610,-1740,1130,-690,880,320,90,1330],["Arco de magma",110,1520,820,970,1590,210,1690,-910,990,-1800,-30,-2090,-750,-1290,-1160,-190,-2050,580,-2020,1500,-910,2150,150,2290],["Chuva de brasas",130,1570,1020,1420,1970,980,2440,-50,1830,-1130,730,-1070,-200,-420,-1340,190,-2140,-460,-1900,-1600,-870,-2380,310,-2620,1430,-2140,1990,-870],["Olho do vulc\xE3o",-190,1610,-920,890,-1900,630,-2380,-320,-1650,-1100,-500,-930,570,-300,1590,170,2180,1090,1400,1940,240,1840,-310,750,30,-390,90,-1590,-920,-2390,-2110,-1730],["Trono de fogo",130,1630,370,520,1150,-250,1920,-990,1690,-1910,760,-2450,-360,-2560,-1510,-1980,-2010,-870,-1270,-20,-170,80,790,820,1460,1640,950,2350,-80,2370,-1260,1760,-1500,650,-830,-480,190,-1180,1530,-650]],ng=[];function Sh(n=0){return ng[n]||(ng[n]=[_E,ME,bE][n].map(([e,...t],i)=>{if(n){let c=t;t=[];for(let h=0;h<c.length;h+=2)t.push([c[h],320+90*Math.sin(h+i),c[h+1]])}let r=new ba([$e(Pr(0)),new P(0,185,2450),...t.map(c=>new P(...c))]),s=r.getLength(),a=Math.round(s/(740-i*13)),o=Array.from({length:a},(c,h)=>{let u=(h+1)/a;return Object.assign(r.getPointAt(u),{normal:r.getTangentAt(u),radius:104-i*4})});if(n){let c=[$e(Pr(0)),...o];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];for(let d=0;d<=40;d++){let g=$e(u).lerp(f,d/40),v=Cn(g.x,g.z,n)+185;h>1&&(u.y=Math.max(u.y,v)),f.y=Math.max(f.y,v)}}for(let h=a-1;h>1;h--)c[h].y=Math.max(c[h].y,c[h+1].y-224);c[1].y=225,s=0;for(let h=1;h<=a;h++){let u=c[h];u.y=Math.max(u.y,c[h-1].y-224),u.normal.subVectors(c[Math.min(a,h+1)],c[h-1]).normalize(),s+=Qt(u,c[h-1])}}let l=[Math.ceil(2.3+s/(191+4*i)),Math.ceil(3+s/(151+3*i)),Math.ceil(5+s/(109+3*i))];return{i,arena:n,key:n*10+i,name:e,gates:o,length:s,targets:l}})),ng[n]}var m4=Sh();function wE(n,e){let t=n.targets.findIndex(i=>e<=i+1e-7);return t<0?0:3-t}function cr(n){let e=Math.max(0,Math.round(n*100));return Math.floor(e/6e3)+":"+String(Math.floor(e/100)%60).padStart(2,"0")+"."+String(e%100).padStart(2,"0")}function jy(n,e){n.boxes=[],n.crown={x:0,y:8e3,z:0},n.drop=1/0,n.trial={course:Sh(n.arena)[e],index:0,points:0,stars:0,bonus:0,last:-10}}function SE(n,e,t){let i=$e(e).sub(n).dot(n.normal),r=$e(t).sub(n).dot(n.normal);if(i===r||i*r>0)return null;let s=i/(i-r),a=Qt($e(e).lerp(t,s),n);return a<=n.radius?{t:s,distance:a}:null}function Jy(n,e){let t=n.trial,i=n.planes[0],r=$e(i),s=1/60;if(t.done||(Yf(n,[e],s),n.time<0))return;if(i.dead){t.crash??=n.time;return}if(t.crash!=null){t.done="Impacto",t.time=t.crash;return}let a=t.course.gates[t.index],o=SE(a,r,i),l=o?n.time-s*(1-o.t):n.time,c=t.course.targets[2];if(l>c+1e-7){t.time=c,t.done="Tempo esgotado";return}o&&(t.index++,t.split=l,t.last=n.time,t.bonus=o.distance<=a.radius*.35?150:100,t.points+=t.bonus,t.index===t.course.gates.length&&(t.time=l,t.stars=wE(t.course,l),t.points+=Math.round((c-l)*10),t.done="Percurso conclu\xEDdo"))}function Qy(){let n,e,t,i,r,s,a,o=[];function l(){n=e=t=i=r=s=void 0,o.length=0}function c(p,m){for(o.push({c:p,now:m});o.length&&o[0].now<m-.55;)o.shift()}function h(p,m){p.x=m.x,p.y=m.y,p.z=m.z,p.q=m.q,p.yaw=m.yaw,p.bank=m.bank,p.pitch=m.pitch}function u(p,m,_){p.x+=m.x*_,p.y+=m.y*_,p.z+=m.z*_}function f(p,m,_){for(;_>1e-6;){let x=Math.min(_,.016666666666666666);Km(p,m,x),_-=x}}function d(p,m){if(!o.length||!Number.isFinite(p.ack))return;let _=Math.max(p.ack,m-.25,o[0].now);for(let x=0;x<o.length&&_<m;x++){let y=Math.min(m,o[x+1]?.now??m);y<=_||(f(p,o[x].c,y-_),_=y)}}function g(p,m,_,x){if((!m||p.time<m.time||x-t>.65||a!==_)&&l(),a=_,t=x,n=ye((n??1/0)+6e-4,x-p.time-.2,x-p.time),i=x-n,r=p.planes.map(y=>({...y})),s=void 0,!(p.time<0||p.win>=0))for(let y of p.planes){if(y.out||y.dead)continue;let S=m?.planes[y.i];if(y.i===_&&(s={...y},S&&!S.dead&&S.deaths===y.deaths&&d(s,e??x)),!(e==null||!S||S.dead||S.out||S.deaths!==y.deaths||S.j!==y.j||Qt(S,y)>130)&&(h(y,S),y.i===_&&s.vx!=null))for(let w of["vx","vy","vz","alpha","beta","speed","omega"])y[w]=s[w]}}function v(p,m,_,x){if(!r||p.time<0||p.win>=0)return;let y=Math.min(_,t+.25),S=ye(y-(e??_-x),0,.1);e=y,i=ye(y-n,p.time,p.time+.25);let w=i-p.time;if(!(S<=0)){for(let T of p.planes){if(T.dead||T.out)continue;let C=T.i===a,b=C?s:r[T.i];if(!b)continue;let M=1-Math.exp(-S*(C?8:18)),R=0,O;C?(f(b,m,S),f(T,m,S)):(O=Va(b),u(T,O,b.speed*S),R=w*b.speed),T.x+=(b.x+(O?.x??0)*R-T.x)*M,T.y+=(b.y+(O?.y??0)*R-T.y)*M,T.z+=(b.z+(O?.z??0)*R-T.z)*M,(b.q||T.q||T.bot)&&ds(T,Wt(T).slerp(Wt(b),M))}for(let T of p.shots)u(T,T.v,(w-(T.drawAge||0))*(T.m?430:900)),T.drawAge=w}}return{reset:l,record:c,receive:g,frame:v,get time(){return i}}}function e_(){let n=-1,e=0,t=0;function i(){n=-1,e=0}function r(s,a,o,l,c){if(a.dead||a.out||s.time<0||s.win>=0){i();return}let h=x=>(n>=0&&(o.aim||a.lock)&&(o.cancel=!0),i(),x);if(c&&n>=0)return h("Voo manual");if(!c&&n<0)return;if(Math.max(Math.abs(o.roll),Math.abs(o.pitch),Math.abs(o.yaw))>.24)return h(c?"Neutralize o manche":"Voo manual");if(a.speed<70)return h("Acelere para perseguir");let u=s.patrol?Er(s.time):Ti,f=Si(a),d=x=>x&&x!==a&&!x.out&&!x.dead&&!x.protect;if(c){let x=1200;for(let y of s.planes){if(!d(y))continue;let S=Qt(y,a);S<48||S>=x||f.dot($e(y).sub(a).normalize())<.5||Cr(a,y,u,s.arena)&&(x=S,n=y.i,t=y.deaths)}if(n<0)return"Sem alvo \xE0 frente at\xE9 1.200 m"}let g=s.planes[n];if(!d(g)||g.deaths!==t||Qt(a,g)>1500)return h("Alvo perdido");let v=$e(g).sub(a).applyQuaternion(Wt(a).invert());if(v.z>=0||v.length()<38)return h("Voo manual \u2022 alvo passou");if(!Cr(a,g,u,s.arena))return h("Alvo encoberto");let p=$e(a).addScaledVector(f,Math.max(85,a.speed*.86));if(p.y-=8,p.length()>3560||!Cr(a,p,u,s.arena))return h("Retome o controle \u2022 obst\xE1culo");e+=l;let m=Math.min(1,e/.36)*.48,_=Rr[a.j]/135;o.free=!0,o.roll=0,o.yaw=ye(Math.atan2(v.x,-v.z)*3.2,-m,m)/(.75*_),o.pitch=ye(Math.atan2(v.y,Math.hypot(v.x,v.z))*3.2,-m,m)/(1.14*_),o.yaw=ye(o.yaw),o.pitch=ye(o.pitch),o.follow=n}return{update:r,reset:i,get id(){return n}}}var t_=new P(0,0,-1);function Th(n,e,t,i){let r=new Vn(e,t,i);return r.frustumCulled=!1,r.instanceMatrix.setUsage(gi),r.count=0,n.add(r),r}function n_(n,e,t){let i=new fn,r=new Lt;n.add(i);let s=C=>new Mt(C),a={transparent:!0,depthWrite:!1,blending:pi},o=e.getObjectByProperty("isMesh",!0),l=Th(i,o.geometry,new ai({vertexColors:!0,roughness:.37,metalness:.34,side:It}),16),c=new Ri(1,.045,1,7).rotateX(-Math.PI/2),h=Th(i,c,s({color:16774853}),192),u=Th(i,c,s({transparent:!0,depthWrite:!1,side:En,opacity:.82,color:16732177}),192),f=new nn,d=Th(i,f,s({...a,map:t,color:16744996,side:It}),200),g=Th(i,f,s({transparent:!0,map:t,opacity:.35,depthWrite:!1,color:14870761,side:It}),384),v=[l,h,u,d,g],p=C=>{C.count>=C.instanceMatrix.count||(r.updateMatrix(),C.setMatrixAt(C.count++,r.matrix))};function m(C,b,M,R=d){C.distanceToSquared(M)<b*b*.86||(r.position.copy(C),r.lookAt(M),r.scale.setScalar(b),p(R))}function _(C,b,M,R){r.quaternion.setFromUnitVectors(t_,b),r.position.copy(C).addScaledVector(b,-R*.5),r.scale.set(M,M,R),p(h),r.scale.set(M*2.18,M*2.18,R*1.06),p(u)}let x=new Map,y=new Map,S=-1,w=[];function T(C,b,M,R,O){if(i.visible=!!C,!((!C||M-S>.22)&&(x.clear(),w.length=0,y.clear(),!C))){S=M;for(let D of v)D.count=0;for(let D of C.shots){let N=$e(D.v).normalize(),G=$e(D),V=G.distanceTo(b);if(D.m){r.position.copy(G),r.quaternion.setFromUnitVectors(t_,N),r.scale.setScalar(1),p(l);let H=G.clone().addScaledVector(N,-3.61),W=4+.48*Math.sin(M*93+D.k);_(H,N,.278,W),m(H,3.6,b),m(H.clone().addScaledVector(N,-1.5),2.6,b);let Y=x.get(D.k);Y||x.set(D.k,Y=[]);let te=Y.at(-1);(!te||te.point.distanceToSquared(H)>17)&&(te&&te.point.distanceToSquared(H)>1e4&&(Y.length=0),Y.push({point:H,time:M}))}else{if(V<4)continue;let H=Math.min(19,Math.max(1,(1.23-D.life)*900),V*.64),W=Math.min(.27,.072+V*.00115);if(_(G,N,W,H),m(G,W*11,b),D.life>1.174){let Y=C.planes[D.k];if(!Y||Y.dead||Y.out)continue;let te=G.clone().sub(Y).applyQuaternion(Wt(Y).invert()).x<0?-1:1,$=Y.i*2+(te>0?1:0);y.has($)||y.set($,{side:te,p:Y,life:D.life})}}}for(let{side:D,p:N,life:G}of y.values()){let V=lr[N.j],H=R&&N.i===O,W=new P(D*V.gun,-.25,-V.nose-.35).applyQuaternion(Wt(N)).add(N),Y=$t.smoothstep(G,1.174,1.23);m(W,(H?1.55:4.6)*Y,b);let te=Si(N);_(W.clone().addScaledVector(te,2*Y),te,.09*Y,2*Y)}y.clear();for(let[D,N]of x){for(;N.length&&M-N[0].time>.71;)N.shift();N.length||x.delete(D);for(let{point:G,time:V}of N){let H=M-V;if(H<.018)continue;let W=(3.4+H*13)*(1-$t.smoothstep(H,.37,.71));G.distanceToSquared(b)<225||m(G,W,b,g)}}for(let D=w.length-1;D>=0;D--){let N=w[D],G=M-N.time;if(G>N.life){w.splice(D,1);continue}let V=1-G/N.life,H=N.origin.clone().addScaledVector(N.d,G*N.speed);H.y-=G*G*20,H.distanceToSquared(b)>36&&_(H,N.d,.118*V,4.4*V)}for(let D of v)D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0)}}return T.impact=(C,b)=>{for(let M=0;M<11&&w.length<72;M++)w.push({origin:$e(C),time:b,d:new P().randomDirection(),speed:39+Math.random()*65,life:.12+.17*Math.random()})},T}function i_(n,e,t){let i=new ns,r=new sr(-1,1,1,-1,0,1),s=new Le,a=new P(.32,.23,-.89).normalize(),o=new P,l={style:{value:new Le},picture:{value:null},zbuf:{value:null},pixel:{value:new Le},light:{value:new P},toneMappingExposure:{value:.86},planes:{value:new Le}},c=new Yt({uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});i.add(new at(new nn(2,2),c));let h=e.getObjectByName("Sun"),u,f,d=!1,g=n.extensions.has("EXT_color_buffer_float");return n.shadowMap.type=Hu,n.shadowMap.autoUpdate=!1,(v,p,m,_)=>{if(v&&f!==h.userData.arena&&(n.shadowMap.needsUpdate=!0,f=h.userData.arena),v!==d&&(d=v,h.castShadow=n.shadowMap.enabled=d,n.shadowMap.needsUpdate=d,d||(u?.dispose(),u=null)),!d){n.render(e,t);return}l.style.value.set(m?1:0,_&&p?1:0),n.getDrawingBufferSize(s);let x=Math.min(1,Math.sqrt((p?415e4:235e4)/(s.x*s.y)));if(s.multiplyScalar(x).floor(),!u){let S=g?Tr:Vi,w=n.getContext(),T=w.getInternalformatParameter(w.RENDERBUFFER,g?w.RGBA16F:w.RGBA8,w.SAMPLES);u=new _i(s.x,s.y,{type:S,depthTexture:new Ma(s.x,s.y),samples:Math.min(4,T?.[0]||0)}),l.picture.value=u.texture,l.zbuf.value=u.depthTexture}u.setSize(s.x,s.y),l.pixel.value.set(1/s.x,1/s.y),l.planes.value.set(t.near,t.far),n.setRenderTarget(u);try{n.render(e,t)}finally{n.setRenderTarget(null)}o.copy(a).transformDirection(t.matrixWorldInverse);let y=$t.smoothstep(-o.z,.36,.82);o.applyMatrix4(t.projectionMatrix),l.light.value.set(.5+.5*o.x,.5+.5*o.y,y),n.render(i,r)}}var r_=new Ri(.12,1,1,16,56,!0);r_.translate(0,.5,0).rotateX(Math.PI/2);function s_(n,e,t){let i=[.57,.483,.54,.43][t],r=new ya(new Vs({map:e,color:16750912,blending:pi,depthWrite:!1}));r.position.z=.22,r.scale.setScalar(i*8);let s=new at(new ss(i*.24,16,8),new Mt({color:16775629}));s.scale.z=.55;let a=new at(r_,new Yt({transparent:!0,blending:pi,depthWrite:!1,side:It,uniforms:{tick:{value:0},burn:{value:0}},vertexShader:`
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
   }`}));a.material.forceSinglePass=!0,a.scale.set(i,i,1),a.frustumCulled=!1,n.add(a,r,s),n.userData.thrust=(o,l,c)=>{let h=Math.min(1,l/205);a.material.uniforms.tick.value=o,a.material.uniforms.burn.value=c?1:0,a.visible=l>10||c,a.scale.z=(c?9.4:1.6+4.3*h)*(.98+.025*Math.sin(o*42)),r.material.opacity=c?.74:.11+h*.17,r.scale.setScalar(i*(c?6.6:5))}}function a_(n){let e=new ns,t=new sr(-1,1,1,-1,0,1),i={picture:{value:null},power:{value:0},inside:{value:0}},r=new Yt({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});e.add(new at(new nn(2,2),r));let s=new Le,a=null;return(o,l)=>{if(o<.01||n.xr.isPresenting)return;n.getDrawingBufferSize(s),(!a||s.x!==a.image.width||s.y!==a.image.height)&&(a?.dispose(),a=new dc(s.x,s.y),a.minFilter=a.magFilter=Kt,i.picture.value=a),i.power.value=o,i.inside.value=l?1:0,n.copyFramebufferToTexture(a);let c=n.autoClear;n.autoClear=!1;try{n.render(e,t)}finally{n.autoClear=c}}}function ig(n,e){if(e===cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Xo||e===Dc){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Xo)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Pd=class extends wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hg(t)}),this.register(function(t){return new ug(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new dg(t)}),this.register(function(t){return new pg(t)}),this.register(function(t){return new mg(t)}),this.register(function(t){return new gg(t)}),this.register(function(t){return new cg(t)}),this.register(function(t){return new vg(t)}),this.register(function(t){return new fg(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new xg(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new Sg(t)})}load(e,t,i,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=cs.extractUrlBase(e);a=cs.resolveURL(c,this.path)}else a=cs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Vo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===u_){try{a[pt.KHR_BINARY_GLTF]=new Tg(e)}catch(u){r&&r(u);return}s=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new lg;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ag(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new Eg;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new Cg;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function TE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},og=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ra(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ca(h),c.distance=u;break;case"spot":c=new wc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ms(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},lg=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,i){let r=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,tn))}return Promise.all(r)}},cg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},hg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(o,o)}return Promise.all(s)}},ug=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},fg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},dg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,tn)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},pg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},mg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],Yn),Promise.all(s)}},gg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},vg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(o[0],o[1],o[2],Yn),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,tn)),Promise.all(s)}},xg=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},yg=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:wi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},_g=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Mg=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bg=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wg=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},Sg=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Xi.TRIANGLES&&c.mode!==Xi.TRIANGLE_STRIP&&c.mode!==Xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new ke,p=new P,m=new Et,_=new P(1,1,1),x=new Vn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(p,m,_));for(let y in l)if(y==="_COLOR_0"){let S=l[y];x.instanceColor=new bi(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Lt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},u_="glTF",Ah=12,o_={JSON:1313821514,BIN:5130562},Tg=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ah),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ah,s=new DataView(e,Ah),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===o_.JSON){let c=new Uint8Array(e,Ah+a,o);this.content=i.decode(c)}else if(l===o_.BIN){let c=Ah+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ag=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Ig[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ig[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=wl[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(d)},o,c,Yn,f)})})}},Eg=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cg=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Ld=class extends as{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,p=-2*d+3*f,m=d-f,_=1-p,x=m-f+u;for(let y=0;y!==o;y++){let S=a[v+y+o],w=a[v+y+l]*h,T=a[g+y+o],C=a[g+y]*h;s[y]=_*S+x*w+p*T+m*C}return s}},AE=new Et,Rg=class extends Ld{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return AE.fromArray(s).normalize().toArray(s),s}},Xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wl={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l_={9728:Pn,9729:Kt,9984:Qu,9985:Ho,9986:Da,9987:oi},c_={33071:xr,33648:Do,10497:fi},rg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ig={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},EE={CUBICSPLINE:void 0,LINEAR:ga,STEP:ma},sg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function CE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rr})),n.DefaultMaterial}function io(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ms(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function RE(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function IE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PE(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ag(t.attributes):e=n.indices+":"+ag(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+ag(n.targets[i]);return e}function ag(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Pg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function LE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DE=new ke,Lg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new Aa(this.options.manager):this.textureLoader=new Sc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return io(s,o,r),Ms(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){i.load(cs.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=rg[r.type],o=wl[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new ft(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=rg[r.type],c=wl[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,p;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,x=t.cache.get(_);x||(v=new c(o,m*d,r.count*d/h),x=new xa(v,d/h),t.cache.add(_,x)),p=new ks(x,l,f%d/h,g)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),p=new ft(v,l,g);if(r.sparse!==void 0){let m=rg.SCALAR,_=wl[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new _(a[1],x,r.sparse.count*m),w=new c(a[2],y,r.sparse.count*l);o!==null&&(p=new ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let T=0,C=S.length;T<C;T++){let b=S[T];if(p.setX(b,w[T*l]),l>=2&&p.setY(b,w[T*l+1]),l>=3&&p.setZ(b,w[T*l+2]),l>=4&&p.setW(b,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=l_[f.magFilter]||Kt,h.minFilter=l_[f.minFilter]||oi,h.wrapS=c_[f.wrapS]||fi,h.wrapT=c_[f.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pn&&h.minFilter!==Kt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let p=new An(v);p.needsUpdate=!0,f(p)}),t.load(cs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ms(u,a),u.userData.mimeType=a.mimeType||LE(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ko,si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new is,si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ai}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=r[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Yn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,tn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=It);let h=s.alphaMode||sg.OPAQUE;if(h===sg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===sg.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Mt){let u=s.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],Yn)}return s.emissiveTexture!==void 0&&a!==Mt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,tn)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ms(u,s),t.associations.set(u,{materials:e}),s.extensions&&io(r,u,s),u})}createUniqueName(e){let t=Zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return h_(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=PE(c),u=r[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=h_(new Dt,c,t),r[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?CE(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],p=a[d],m,_=c[d];if(p.mode===Xi.TRIANGLES||p.mode===Xi.TRIANGLE_STRIP||p.mode===Xi.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new cc(v,_):new at(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Xi.TRIANGLE_STRIP?m.geometry=ig(m.geometry,Dc):p.mode===Xi.TRIANGLE_FAN&&(m.geometry=ig(m.geometry,Xo));else if(p.mode===Xi.LINES)m=new _a(v,_);else if(p.mode===Xi.LINE_STRIP)m=new rs(v,_);else if(p.mode===Xi.LINE_LOOP)m=new uc(v,_);else if(p.mode===Xi.POINTS)m=new fc(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&IE(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ms(m,s),p.extensions&&io(r,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&io(r,u[0],s),u[0];let f=new fn;s.extensions&&io(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new xn($t.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new sr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ms(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ke;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hc(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],v=d.target,p=v.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,_=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],S=d[_],w=g[_],T=v[_],C=p[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=i._createAnimationTracks(y,S,w,T,C);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new _c(s,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,DE)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Bo:c.length>1?h=new fn:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ms(h,s),s.extensions&&io(i,h,s),s.matrix!==void 0){let u=new ke;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new fn;i.name&&(s.name=r.createUniqueName(i.name)),Ms(s,i),i.extensions&&io(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof si||f instanceof An)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Js[s.path]===Js.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Js[s.path]){case Js.weights:c=_r;break;case Js.rotation:c=Mr;break;case Js.position:case Js.scale:c=br;break;default:i.itemSize===1?c=_r:c=br;break}let h=r.interpolation!==void 0?EE[r.interpolation]:ga,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Js[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pg(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Mr?Rg:Ld;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function UE(n,e,t){let i=e.attributes,r=new Zn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=Pg(wl[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Pg(wl[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let a=new ri;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function h_(n,e,t){let i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Ig[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return vt.workingColorSpace!==Yn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Ms(n,e),UE(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?RE(n,e.targets,t):n})}function f_(n,e){let t=Nc(n),i=new Float32Array(t.length*3),r=new Float32Array(i.length),s=[];for(let c=0;c<t.length;c++){let h=c%301,u=Math.floor(c/301),f=t[c];i[c*3]=h*24-3600,i[c*3+1]=f,i[c*3+2]=u*24-3600;let d=1;if(f>0)for(let g=1;g<56;g=Math.ceil(g*1.46)){let v=t[c+Math.round(g*.36)-g*301]-f-24*g*.25;v>0&&(d=Math.min(d,1-.65*Math.min(1,v/(15+g*2))))}r.set([d,.14+.86*d,.32+.68*d],3*c),h<300&&u<300&&Math.max(f,t[c+1],t[c+301],t[c+301+1])>-12&&s.push(c,c+301,c+1,c+1,c+301,c+301+1)}let a=new Dt;a.setAttribute("position",new ft(i,3)),a.setAttribute("color",new ft(r,3)),a.setIndex(s),a.computeVertexNormals();let o=e.clone();o.customProgramCacheKey=()=>"island-"+n,o.onBeforeCompile=c=>{e.onBeforeCompile(c),c.uniforms.vents={value:zm.map(h=>new xt(...h))},c.fragmentShader=`uniform vec4 vents[4];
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
   `)};let l=new at(a,o);return l.castShadow=l.receiveShadow=!0,l}function d_(n,e){let t=ps(426),i=[],r=[];for(let h=0;h<56;h++){let u=h<24?0:h<44?1:2,f=Mn*(h+t()*.73)/[24,20,12][u],d=[5300,3050,1570][u]+t()*790,g=(.65+t()*.65)*[2250,1430,990][u];i.push(Math.cos(f)*d,[1250,880,1320][u]+t()*[640,470,360][u],Math.sin(f)*d),r.push(g,g*(.33+.19*t()),Math.floor(6*t()),t()*Mn)}let s=new nn(1,1),a=new Ia;a.index=s.index,a.attributes=s.attributes,a.setAttribute("base",new bi(new Float32Array(i),3)),a.setAttribute("sizeTile",new bi(new Float32Array(r),4)),a.instanceCount=i.length/3;let o={arena:{value:0},atlas:{value:e},time:{value:0},eye:{value:new P}},l=new Yt({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),c=new at(a,l);return c.frustumCulled=!1,c.renderOrder=-10,n.add(c),(h,u,f)=>{o.arena.value=f,o.time.value=h,o.eye.value.copy(u)}}var Sl=$t.smoothstep;function NE(n,e,t=0){if(n.dead||n.out||n.y>65||n.speed<85||Cn(n.x,n.z,t)>0)return 0;let i=Math.max(0,n.y-e);return(1-Sl(i,4,57))*Sl(n.speed,85,293)}function p_(n,e,t){let a=new Dt,o=new ft(new Float32Array(5888*3),3),l=new ft(new Float32Array(5888*2),2);a.setAttribute("position",o.setUsage(gi)),a.setAttribute("spray",l.setUsage(gi)),a.setIndex(new ft(new Uint16Array(5888*6),1).setUsage(gi));let c=new Yt({uniforms:e,transparent:!0,side:It,depthWrite:!1,defines:{WAKE:1},vertexShader:t,fragmentShader:`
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
      }`}),h=new at(a,c);h.frustumCulled=!1,h.visible=!1,n.add(h);let u=FE(n,e),f=Array.from({length:8},()=>[]),d=[0,.18,.33,.43,.53,.66,.81,1],g=-1;return(v,p,m)=>{if(!v||p<g||p-g>.2)for(let S of f)S.length=0;if(g=p,h.visible=!1,!v){u.flush();return}let _=0,x=0,y=a.index.array;for(let S of v){let w=f[S.i];for(;w.length&&p-w[0].t>1.45;)w.shift();let T=NE(S,S.y<65?m(S.x,S.z,p):0,e.arena?.value),C=w.at(-1);if(T>.005){let b=Si(S).setY(0);if(b.lengthSq()>.12){b.normalize();let M={x:S.x+b.x*9,z:S.z+b.z*9,dx:-b.z,dz:b.x,t:p,s:T};C&&Math.hypot(M.x-C.x,M.z-C.z)>Math.max(65,S.speed*.18)&&(w.length=0),w.length<2||p-w.at(-2).t>=.035?w.push(M):w[w.length-1]=M,w.length>46&&w.shift()}}if(!(w.length<2))for(let b of[-1,1]){let M;for(let R of w){let O=p-R.t,D=Math.sqrt(O),N=R.s,G=2.8+D*(8+14*N),V=2.4+D*(6+10*N),H=(1-Math.exp(-O*23))*Math.exp(-O*3.7)*N*12,W=Math.sqrt(N)*(1-Sl(O,.16,1.45))*Sl(O,0,.07);if(O<.67&&Math.hypot(R.x-e.centre.value.x,R.z-e.centre.value.y)<650){let Y=m(R.x,R.z,p),te=Math.abs(Math.sin(Math.floor(R.t*23)*373+b*17)*9001);for(let $=0;$<15;$++){let le=te*($+1)*1.73%1,ue=te*($+4)*7.31%1,X=b*(G+(le-.25)*(3+D*10)),ne=Y+H*(.23+ue)*(.5+.5*le)+N*(.27+le*.86),se=$<6?(2.35+ue*3.7+D*2)*(.4+.6*N):.12+.31*ue,Q=(ue-.5)*9;u.emit(R.x+R.dx*X+R.dz*Q,ne,R.z+R.dz*X-R.dx*Q,se,Math.sqrt(N)*(1-Sl(O,.08,.56))*($<6?.24:.96),le)}}if(M&&R.t-M.t<.16)for(let Y=0;Y<7;Y++){let te=_-8+Y;y[x++]=te,y[x++]=te+8,y[x++]=te+1,y[x++]=te+1,y[x++]=te+8,y[x++]=te+8+1}for(let Y of d){let te=(G+V*(Y-.43)*2)*b,$=.18+Math.exp(-Math.abs(Y-.43)*12)*N*.78+Sl(Y,.44,1)*H*(.38+.17*Math.cos(R.z*1.4+R.x));o.setXYZ(_,R.x+R.dx*te,R.z+R.dz*te,$),l.setXY(_++,Y,W)}M=R}}}u.flush(),x&&(a.setDrawRange(0,x),a.index.needsUpdate=o.needsUpdate=l.needsUpdate=!0,h.visible=!0)}}function FE(n,e){let t=new Ia;t.copy(new nn(1,1));let i=4096,r=new bi(new Float32Array(i*4),4),s=new bi(new Float32Array(i*2),2);t.setAttribute("at",r.setUsage(gi)),t.setAttribute("style",s.setUsage(gi));let a=new at(t,new Yt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
      }`}));a.frustumCulled=!1,a.renderOrder=1,n.add(a);let o=0;return{emit(l,c,h,u,f,d){o>=i||f<.012||(r.setXYZW(o,l,c,h,u),s.setXY(o++,f,d))},flush(){a.visible=o>0,t.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0),o=0}}}var v_=[[.41,148,1.18,.21],[1.02,83,.76,.19],[-.29,54,.49,.16],[1.83,32,.31,.15],[.64,19,.19,.13]].map(([n,e,t,i])=>{let r=Mn/e;return{x:Math.cos(n),z:Math.sin(n),k:r,h:t,s:i,w:Math.sqrt(9.81*r)}});function Ch(n,e,t){let i=n,r=e,s;for(let a=0;a<4;a++){let o=0,l=0;s=0;for(let c of v_){let h=(i*c.x+r*c.z)*c.k-t*c.w,u=c.s/c.k*Math.cos(h);o+=c.x*u,l+=c.z*u,s+=c.h*Math.sin(h)}i=n-o,r=e-l}return s}function m_(n,e,t){let i=Float32Array.from(n,a=>a>=0?0:450);for(let a of[1,-1])for(let o=a>0?0:i.length-1;o>=0&&o<i.length;o+=a)if(i[o])for(let l of[1,e,e-1,e+1]){let c=o-l*a;if(c<0||c>=i.length||Math.abs(c%e-o%e)>1)continue;let h=n[c]>0?n[o]/(n[o]-n[c]):1;i[o]=Math.min(i[o],i[c]+h*t*(l===1||l===e?1:Math.SQRT2))}let r=new Uint8Array(i.length*4);i.forEach((a,o)=>{r[4*o]=ye(128-n[o]*3,0,255),r[4*o+1]=Math.min(255,a*.6),r[4*o+2]=Math.min(255,a*4)});let s=new Mi(r,e,e);return s.magFilter=s.minFilter=Kt,s.needsUpdate=!0,s}function OE(){let e=ps(822),t=new Float32Array(256*256),i=new Uint8Array(256*256*4);for(let a=4;a<=128;a*=2){let o=Float32Array.from({length:a*a},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=c*a/256,u=l*a/256,f=Math.floor(h),d=Math.floor(u),g=h-f,v=u-d,p=g*g*(3-2*g),m=v*v*(3-2*v),_=(f+1)%a,x=(d+1)%a;t[l*256+c]+=((1-m)*((1-p)*o[d*a+f]+p*o[d*a+_])+m*((1-p)*o[x*a+f]+p*o[x*a+_]))*(4/a)**.62}}let r=(a,o)=>t[(a&255)+256*(o&255)];for(let a=0;a<256*256;a++){let o=a%256,l=a>>8;i[a*4]=ye(128+820*(r(o+1,l)-r(o-1,l)),0,255),i[a*4+1]=ye(128+820*(r(o,l+1)-r(o,l-1)),0,255),i[a*4+2]=ye(128+t[a]*178,0,255),i[a*4+3]=ye(128+550*(r(o,l)-r(o+4,l+3)),0,255)}let s=new Mi(i,256,256);return s.wrapS=s.wrapT=fi,s.generateMipmaps=!0,s.magFilter=Kt,s.minFilter=Qp,s.needsUpdate=!0,s}var g_=`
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
 ${v_.map(({x:n,z:e,k:t,h:i,s:r,w:s})=>"wave(vec2("+n+","+e+"),"+[t,i,r,s].join(",")+",p,v,dx,dz);").join(`
`)}
 float fade=1.-smoothstep(320.,970.,length(p-centre));
 worldPos=mix(vec3(p.x,0.,p.y),v,fade);
 #ifdef WAKE
 worldPos.y+=position.z;
 #endif
 normalSea=mix(vec3(0.,1.,0.),cross(dz,dx),fade);
 compression=fade*(1.-(dx.x*dz.z-dx.z*dz.x));
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`,BE=`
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
}`;function x_(n){let e=new nn(2,2,192,192),t=e.attributes.position;function i(l){return l*242+l**7*1190+l**21*8500}for(let l=0;l<t.count;l++)t.setXY(l,i(t.getX(l)),i(t.getY(l)));let r=[m_(_n,dn,or)],s={arena:{value:0},time:{value:0},centre:{value:new Le},coast:{value:r[0]},detail:{value:OE()},washData:{value:Ti.map(()=>new Le)},vessels:{value:Ti.map(([l,c,h])=>new xt(l,c,Math.sin(h),Math.cos(h)))}},a=new at(e,new Yt({uniforms:s,vertexShader:g_,fragmentShader:BE,side:It}));a.frustumCulled=!1,n.add(a);let o=p_(n,s,g_);return(l,c,h,u,f=Er(l),d=l,g=0)=>{s.arena.value=g,s.coast.value=r[g]??=m_(Nc(g),301,24),u!==void 0&&o(u,l,Ch),s.time.value=l,s.centre.value.set(c.x,c.z),!g&&h.forEach((v,p)=>{let[m,_,x,y=0]=f[p],S=Math.sin(x),w=Math.cos(x);s.vessels.value[p].set(m,_,S,w);let T=s.washData.value[p];if(y){let[O,D,N]=Wm(p,d-6),G=(O+28*Math.sin(N)-m)*w-(D+28*Math.cos(N)-_)*S;T.set(y,ye(G/(6*y)**2,-.005,.005))}else T.set(0,0);let C=Ch(m-23*S,_-23*w,l),b=Ch(m+23*S,_+23*w,l),M=Ch(m-8*w,_+8*S,l),R=Ch(m+8*w,_-8*S,l);v.position.set(m,(C+b+M+R)*.25,_),v.rotation.set(Math.atan((C-b)/46),x,Math.atan((R-M)/16),"YXZ")})}}var Ui=Uint8Array,Tl=Uint16Array,zE=Int32Array,y_=new Ui([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),__=new Ui([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kE=new Ui([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),M_=function(n,e){for(var t=new Tl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new zE(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},b_=M_(y_,2),w_=b_.b,VE=b_.r;w_[28]=258,VE[258]=28;var S_=M_(__,0),GE=S_.b,G4=S_.r,Ng=new Tl(32768);for(Nt=0;Nt<32768;++Nt)bs=(Nt&43690)>>1|(Nt&21845)<<1,bs=(bs&52428)>>2|(bs&13107)<<2,bs=(bs&61680)>>4|(bs&3855)<<4,Ng[Nt]=((bs&65280)>>8|(bs&255)<<8)>>1;var bs,Nt,Rh=(function(n,e,t){for(var i=n.length,r=0,s=new Tl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Tl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Tl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Ng[u]>>l]=c}else for(o=new Tl(i),r=0;r<i;++r)n[r]&&(o[r]=Ng[a[n[r]-1]++]>>15-n[r]);return o}),Ih=new Ui(288);for(Nt=0;Nt<144;++Nt)Ih[Nt]=8;var Nt;for(Nt=144;Nt<256;++Nt)Ih[Nt]=9;var Nt;for(Nt=256;Nt<280;++Nt)Ih[Nt]=7;var Nt;for(Nt=280;Nt<288;++Nt)Ih[Nt]=8;var Nt,T_=new Ui(32);for(Nt=0;Nt<32;++Nt)T_[Nt]=5;var Nt;var HE=Rh(Ih,9,1);var WE=Rh(T_,5,1),Dg=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},hr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Ug=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},XE=function(n){return(n+7)/8|0},qE=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ui(n.subarray(e,t))};var YE=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ur=function(n,e,t){var i=new Error(e||YE[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ur),!t)throw i;return i},ZE=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ui(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ui(r*3));var c=function(Ot){var kt=t.length;if(Ot>kt){var it=new Ui(Math.max(kt*2,Ot));it.set(t),t=it}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,p=e.n,m=r*8;do{if(!d){h=hr(n,u,1);var _=hr(n,u+1,3);if(u+=3,_)if(_==1)d=HE,g=WE,v=9,p=5;else if(_==2){var w=hr(n,u,31)+257,T=hr(n,u+10,15)+4,C=w+hr(n,u+5,31)+1;u+=14;for(var b=new Ui(C),M=new Ui(19),R=0;R<T;++R)M[kE[R]]=hr(n,u+R*3,7);u+=T*3;for(var O=Dg(M),D=(1<<O)-1,N=Rh(M,O,1),R=0;R<C;){var G=N[hr(n,u,D)];u+=G&15;var x=G>>4;if(x<16)b[R++]=x;else{var V=0,H=0;for(x==16?(H=3+hr(n,u,3),u+=2,V=b[R-1]):x==17?(H=3+hr(n,u,7),u+=3):x==18&&(H=11+hr(n,u,127),u+=7);H--;)b[R++]=V}}var W=b.subarray(0,w),Y=b.subarray(w);v=Dg(W),p=Dg(Y),d=Rh(W,v,1),g=Rh(Y,p,1)}else ur(1);else{var x=XE(u)+4,y=n[x-4]|n[x-3]<<8,S=x+y;if(S>r){l&&ur(0);break}o&&c(f+y),t.set(n.subarray(x,S),f),e.b=f+=y,e.p=u=S*8,e.f=h;continue}if(u>m){l&&ur(0);break}}o&&c(f+131072);for(var te=(1<<v)-1,$=(1<<p)-1,le=u;;le=u){var V=d[Ug(n,u)&te],ue=V>>4;if(u+=V&15,u>m){l&&ur(0);break}if(V||ur(2),ue<256)t[f++]=ue;else if(ue==256){le=u,d=null;break}else{var X=ue-254;if(ue>264){var R=ue-257,ne=y_[R];X=hr(n,u,(1<<ne)-1)+w_[R],u+=ne}var se=g[Ug(n,u)&$],Q=se>>4;se||ur(3),u+=se&15;var Y=GE[Q];if(Q>3){var ne=__[Q];Y+=Ug(n,u)&(1<<ne)-1,u+=ne}if(u>m){l&&ur(0);break}o&&c(f+131072);var pe=f+X;if(f<Y){var He=s-Y,Te=Math.min(Y,pe);for(He+f<0&&ur(3);f<Te;++f)t[f]=i[He+f]}for(;f<pe;++f)t[f]=t[f-Y]}}e.l=d,e.p=le,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=p)}while(!h);return f!=t.length&&a?qE(t,0,f):t.subarray(0,f)};var KE=new Ui(0);var $E=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ur(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},jE=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function A_(n,e){var t=$E(n);return t+8>n.length&&ur(6,"invalid gzip data"),ZE(n.subarray(t,-8),{i:2},e&&e.out||new Ui(jE(n)),e&&e.dictionary)}var JE=typeof TextDecoder<"u"&&new TextDecoder,QE=0;try{JE.decode(KE,{stream:!0}),QE=1}catch{}async function E_(n){let e={},t=new Aa().loadAsync("assets/bay/Cumulus.webp?v=060");return await Promise.all(["Baia","Ponte","Mata","Base","Workshop","Cidade","Relevo"].map(async i=>{let r=await fetch("assets/bay/"+i+".bin?v=060");if(!r.ok)throw Error("Ba\xEDa / "+i+" "+r.status);let s=new Uint8Array(await r.arrayBuffer()),a=s[0]===31?A_(s):s,o=a.buffer.slice(a.byteOffset,a.byteOffset+a.length);if(i==="Relevo"){e.relief=o;return}let{scene:l}=await n.parseAsync(o,"");l.traverse(c=>{c.isMesh&&(e[c.name]=c,["BridgeLights","Lamp","Taxi"].includes(c.name)&&(c.material=new Mt({vertexColors:!0})))})})),e.clouds=await t,e}function e3(n,e,t){let i=["Palm","Fir","Canopy","Grove","Distant0","Distant1"],r=qf.map(([l,c,h,u,f],d)=>{let g=c-u*.44<50?0:c-u*.44>220?1:d%7===0?3:2,v=new ke().makeRotationY(d*2.39996).scale(new In(u,u,u)).setPosition(l,c,h),p=new Ee().setScalar((t[f]||1)*(.78+.42*(d*37%71)/71));return{x:l,y:c,z:h,m:v,tint:p,species:g}}),s=new Map;function a(l,c){let h=l<4?"near":Math.floor(c.x/1200)+","+Math.floor(c.z/1200),u=l+"/"+h,f=s.get(u);return f||(f={i:l,limit:0,bounds:new Zn},s.set(u,f)),f.limit++,f.bounds.expandByPoint(new In(c.x,c.y,c.z)),f}for(let l of r)l.near=a(l.species,l),l.far=a(l.species===1?5:4,l);for(let l of s.values()){let c=e[i[l.i]];l.mesh=new Vn(c.geometry,c.material,l.limit),l.mesh.boundingSphere=l.bounds.expandByScalar(40).getBoundingSphere(new ri),l.mesh.instanceMatrix.setUsage(gi),n.add(l.mesh)}let o=new In(1e6,0,0);return l=>{if(!(l.distanceToSquared(o)<42**2)){o.copy(l);for(let c of s.values())c.mesh.count=0;for(let c of r){let h=(l.x-c.x)**2+(l.z-c.z)**2+(l.y-c.y)**2;if(h>4750**2)continue;let u=(h<550**2?c.near:c.far).mesh;u.setMatrixAt(u.count,c.m),u.setColorAt(u.count++,c.tint)}for(let{mesh:c}of s.values())c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0)}}}var In=P,Al=new ki,El=new ss(1,16,10),t3=n=>new ai({color:n,roughness:.68}),kr=n=>new Mt({color:n}),pn=(n,e=0,t=0,i=0)=>{let r=new fn;return n.add(r),r.position.set(e,t,i),r};function sn(n,e,t,i=0,r=0,s=0,a=1,o=a,l=a){let c=new at(e,typeof t=="number"?t3(t):t);return n.add(c),c.position.set(i,r,s),c.scale.set(a,o,l),c}function C_(n,e){Kf(e.Hangar);let t=new Ra(16767134,3.2);t.name="Sun",t.position.set(320,230,-890).multiplyScalar(5),Object.assign(t.shadow.camera,{left:-3220,right:3220,bottom:-2350,top:2350,near:40,far:10100}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(3072,3072),t.shadow.bias=-11e-5,t.shadow.normalBias=1.45;for(let[$,le,ue]of[["Suspenders",.34,.53],["Road",.68,.22],["Pylons",.45,.42],["GlassCity",.22,.39],["Skyline",.58,.14],["Beacon",.49,.18],["Hangar",.51,.26],["Ship",.37,.31],["Taxi",.89,.02]]){let X=e[$];X.material=X.material.clone(),Object.assign(X.material,{roughness:le,metalness:ue}),X.castShadow=$!=="Ship",X.receiveShadow=!0}let i=new Mc(11063039,7891321,1.27),r=pn(n);n.add(t,i),n.background=new Ee(11193590),n.fog=new lc(12240097,31e-5);let s=[];function a($){let[le,ue,X,ne,se,Q]=[[16770756,4481909,4361702,599878,.72,.34],[15334143,9614793,3305129,4221058,.94,1.08],[16756343,9982016,5388136,2957365,.39,.13]][$],pe=new Uint16Array(256*128*4);for(let Te=0;Te<pe.length/4;Te++){let Ot=(Te%256/256-.5)*Mn,kt=(Math.floor(Te/256)/128-.5)*Math.PI,it=Math.sin(kt),U=Math.max(0,(Math.cos(kt)*(Math.cos(Ot)*.32-Math.sin(Ot)*.89)+.23*it)/.974),ei=new Ee(it>0?le:ue).lerp(new Ee(it>0?X:ne),Math.sqrt(Math.abs(it))),ut=32*U**540+1.6*U**18;[ei.r+ut,ei.g+se*ut,ei.b+Q*ut,1].forEach((gt,Ne)=>pe[Te*4+Ne]=ic.toHalfFloat(gt))}let He=new Mi(pe,256,128,mi,Tr);return He.mapping=Go,He.needsUpdate=!0,He}n.environmentIntensity=.72;let o=ps(725),l=sn(n,new ss(11e3,48,32),new Yt({side:En,depthWrite:!1,uniforms:{arena:{value:0},time:{value:0}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float arena,time;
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
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c,1.)));}`}));l.renderOrder=2;let c=x_(n),h=d_(n,e.clouds),u=new Dt,f=e.relief,d=new Uint32Array(f,0,2),g=new DataView(f),v=new Float32Array(d[0]*3),p=[],m=new Float32Array(_n.length);for(let $=0;$<d[0];$++){let le=g.getUint16(8+$*8,!0),ue=g.getUint16(10+$*8,!0),X=le*or-3600,ne=ue*or-3600,se=g.getFloat32(12+$*8,!0);v.set([X,se,ne],3*$);let Q=1;if(se>0)for(let pe=16;pe<1200;pe*=1.19){let He=Cn(X+pe*.32,ne-pe*.89)-se-.23*pe;Q=Math.min(Q,1-.57*ye(He/(15+pe*.032),0,1))}m[ue*dn+le]=Q,p.push(Q,Q*.89+.11,Q*.68+.32)}let _=e3(r,e,m);u.setAttribute("position",new ft(v,3)),u.setIndex(new ft(new Uint16Array(f,8+8*d[0],3*d[1]),1)),u.computeVertexNormals(),u.setAttribute("color",new At(p,3));let x=new ai({vertexColors:!0,roughness:.92,metalness:0}),y=new Mi(Uint8Array.from({length:256*256*4},()=>o()*255),256,256);y.wrapS=y.wrapT=fi,y.magFilter=Kt,y.minFilter=oi,y.generateMipmaps=!0,y.needsUpdate=!0;let S=document.createElement("canvas");S.width=S.height=1536;let w=S.getContext("2d");w.fillStyle="white",w.fillRect(0,0,1536,1536),w.scale(1536/7200,1536/7200),w.translate(3600,3600),w.fillStyle="rgba(12,21,49,.36)";for(let[$,le,ue,X]of qf)w.beginPath(),w.ellipse($-X*.21,ue+X*.56,X*.91,X*1.44,.35,0,Mn),w.fill();w.fillStyle="rgba(22,32,65,.49)";for(let[$,le,ue,X]of zc){let ne=Math.max(8,X-Cn($,le))*.73;w.beginPath(),w.moveTo($-ue,le-ue),w.lineTo($+ue,le+ue),w.lineTo($+ue-.34*ne,le+ue+ne),w.lineTo($-ue-.34*ne,le+ue+ne),w.lineTo($-ue-.34*ne,le-ue+ne),w.fill()}let T=new di(S);T.flipY=!1;let C=new Uint8Array(256*256*4),b=($,le)=>y.image.data[4*(($&255)+256*(le&255))]/255;for(let $=0;$<65536;$++){let le=$%256,ue=$>>8,X=new In(b(le-1,ue)-b(le+1,ue),b(le,ue-1)-b(le,ue+1),1.1).normalize();C.set([127.5*(1+X.x),127.5*(1+X.y),127.5*(1+X.z),255],4*$)}let M=new Mi(C,256,256);M.wrapS=M.wrapT=fi,M.generateMipmaps=!0,M.minFilter=oi,M.magFilter=Kt,M.needsUpdate=!0,x.onBeforeCompile=$=>{$.uniforms.stoneNormals={value:M},$.uniforms.bayShade={value:T},$.uniforms.grain={value:y},$.vertexShader=`varying vec3 loc;varying float slopeY;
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
    `)};let R=sn(r,u,x);R.castShadow=R.receiveShadow=!0,e.Arch.castShadow=e.Arch.receiveShadow=!0;let O=e.GlassCity.material.clone();O.onBeforeCompile=$=>{$.vertexShader=`varying vec3 wp; varying vec3 norm;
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
 `)},e.GlassCity.material=O;let D=e.Arch.geometry,N=D.getAttribute("color");for(let $=0;$<N.count;$++){let le=.72+N.getX($)*.55;N.setXYZ($,le,le,le)}e.Arch.material=x.clone(),e.Arch.material.side=It,e.Arch.material.onBeforeCompile=x.onBeforeCompile,r.add(e.Skyline,e.GlassCity,e.Arch),pn(r,0,0,1650).add(e.Pylons,e.Road,e.Suspenders,e.BridgeLights),pn(r,895,0,2214).add(e.Beacon,e.Lamp);let H=Ti.map(([$,le,ue])=>{let X=e.Ship.clone();return r.add(X),X.position.set($,0,le),X.rotation.y=ue,X});for(let $=0;$<8;$++){let le=Pr($),ue=pn(n,le.x,le.y,le.z);ue.rotation.y=le.yaw,ue.add(e.Hangar.clone(),e.Taxi.clone())}let W=sn(n,new ss(4e3,128,64,0,Mn,0,Math.PI/2),new Yt({transparent:!0,depthWrite:!1,side:En,uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;uniform float time;
 void main(){vec3 dir=normalize(p);vec2 uv=48.*dir.xz/(1.+dir.y);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(.19,.91,1.,(.044+.68*k)*edge+.009+k*(.1+.07*sin(time*5.-uv.y*2.)))));}`})),Y=-1,te=[];return($,le,ue,X,ne,se=0)=>{Y!==se&&(Y=se,se&&!te[se]&&(te[se]=f_(se,x),n.add(te[se])),r.visible=!se,te.forEach((Q,pe)=>Q.visible=se===pe),t.userData.arena=se,n.environment=s[se]??=a(se),i.groundColor.setHex([7891321,8891837,11556660][se]),t.color.setHex([16767134,14479359,16750676][se]),i.color.setHex([11063039,10213631,14856943][se]),n.fog.color.setHex([12240097,10144224,13208185][se]),n.fog.density=[31e-5,27e-5,33e-5][se],l.material.uniforms.arena.value=se),l.material.uniforms.time.value=$,c($,le,H,ue,X,ne,se),h($,le,se),W.material.uniforms.time.value=$,se||_(le),l.position.copy(le)}}function R_(n){let e=pn(n),t=kr(16762149);sn(e,new Ri(15,12,9,20,1,!0),t);for(let i=0;i<8;i++){let r=i*Mn/8;sn(e,new wa(7,14,4),t,14*Math.sin(r),9,14*Math.cos(r)).rotation.y=r,sn(e,El,kr(16775853),14*Math.sin(r),15,14*Math.cos(r),1.8)}return sn(e,new Ta(13,1.8,6,28),kr(16774559),0,-4,0).rotation.x=1.57,e}var Pl=e_(),kg=0,na=!1,Lh=!1,Bd=!1,Vg=!1,Ph=!1,zl=n=>document.getElementById(n),zn=zl("hud"),F_=zn.getContext("2d"),qt=new zf({canvas:zl("view"),antialias:!0,alpha:!1}),Bn=new ns,Ft=new xn(72,1,.046,15500),mn=pn(Bn),mr=pn(mn),oo=pn(mr),n3=new Tc;oo.add(Ft);qt.xr.enabled=!0;qt.xr.setReferenceSpaceType("local");var i3=new URLSearchParams(location.search),Ps=matchMedia("(pointer:coarse)").matches,O_="coroa-1",oe={j:0,volume:.6,engines:.3,ghost:!0,ultra:!1,cinema:!Ps&&!/OculusBrowser|Quest|Android/i.test(navigator.userAgent),effects:.8,soft:!0,free:!0,motion:!0,left:!1,sens:1,inv:!1,third:!1,tap:!1,gasAuto:!0,scale:1,seat:[{},{},{},{}],...JSON.parse(localStorage.getItem(O_)||"{}")};oe.directFlight||(oe.directFlight=!0,oe.free=!0,Ki());oe.arena=ka(oe.arena);var lo="home",Qs=0;function Dd(){lo=kl,Qs=oe.arena,Xt("arenas")}function r3(n,e){ce("COROA DO C\xC9U    /    SELE\xC7\xC3O DE ARENA",n,55,17,nt),ce("Arenas",n,122,62,Ze,"left","italic 900");let t=[["Ponte, cidade e ilhas tropicais","Passe sob a ponte e siga a frota."],["Montanhas de gelo e canais estreitos","Use os vales para despistar rivais."],["Ilhas vulc\xE2nicas ao p\xF4r do sol","Contorne as crateras e corte pela costa."]];ar.forEach((i,r)=>_t("0"+(r+1)+"    "+i,n,204+r*78,385,65,()=>{Qs=r,Qn=3},r===Qs)),_t(lo==="training"?"Decolar":"Confirmar arena",n,480,385,60,()=>{oe.arena=Qs,Ki(),lo==="training"?Oh(!1,!0):Xt(lo)},!0),_t("Voltar",n,610,240,57,ia),Ke(e-530,516,530,151,"#061a2bee"),Ke(e-530,516,5,151,Qe),ce(ar[Qs].toUpperCase(),e-506,551,26,Qe,"left","italic 900"),ce(t[Qs][0],e-506,597,22,Ze),ce(t[Qs][1],e-506,632,20,nt)}var s3=a_(qt),Ud=0;function Ki(){localStorage.setItem(O_,JSON.stringify(oe))}var Ss=null,uo,Nd,Vh=()=>{qt.xr.isPresenting||Ss||(Ft.aspect=innerWidth/innerHeight,Ft.updateProjectionMatrix(),qt.setPixelRatio(Math.min(devicePixelRatio,Ps?1.28:1.65)*oe.scale),qt.setSize(innerWidth,innerHeight,!1),zn.width=Math.round(720*Ft.aspect),zn.height=720)};Vh();addEventListener("resize",Vh);var zd,B_,xP=pn(Bn),xi=pn(Bn),$i=pn(mn),z_=pn($i),fr=pn(z_),Fl=pn(z_),k_,q,cn=0,kl="home",Qn=-1,ci=[],V_="",Gg=0,dt=0,a3=!1,Oe=!1,tp=!1,Cs,Nn,jn,dr=i3.get("sala")||"",ws=localStorage.piloto||"",ea=!1,kd=!0,Ll="home",Uh=0,G_=!1,o3=0,co=[],mt,Xd={},vn=.85,$n={},Rs={},Gr={x:0,y:0},Gh=!1,Vd=0,Hg=-1,Gd=0,Wg=0,np=!1,Wn=0,Xn=0,Ts=!1,Dl=[],qd=[],$g=[],ip=[],H_=[],jg,Is=[],Jg=[],Ul=Qy(),l3=0,tt=n=>n===kl,pr=()=>q?.planes[cn],Jn=()=>tt("fly")&&!!q,On=n=>{V_=n,Gg=dt+3.2};function Qg(n,e,t,i,r,s){let a=document.createElement("canvas");a.width=n,a.height=e;let o=new di(a);return o.colorSpace=tn,o.minFilter=Kt,o.generateMipmaps=!1,{m:sn(i,new nn(t,t*e/n),new Mt({map:o,transparent:!0,depthWrite:!1}),0,s,r),c:a,x:a.getContext("2d"),tex:o}}var I_=Qg(960,248,.866,$i,-.635,-.36),P_=Qg(960,600,1.12,$i,-1.16,0),Zi=Qg(1280,720,2.34,mn,-1.64,0);Zi.m.visible=!1;Zi.m.material.depthTest=!1;Zi.m.renderOrder=50;var ev=[],tv=[],Yd=new Ca(16774636,440,32);Yd.position.set(1.2,6,-4);mn.add(Yd);var Cl=R_(Bn),Fg=sn(Bn,new Ri(2,12,650,10),new Mt({color:16764985,transparent:!0,opacity:.32,depthWrite:!1})),L_=Ox();var c3=[16740675,4976127,16768583,8060818,12289535];for(let n=0;n<16;n++){let e=pn(Bn),t=c3[n%5];sn(e,L_.geometry,L_.material,0,0,0,19,19,19),e.add(new _a(new mc(new ki(21,21,21)),new is({color:t})));for(let i=0;i<4;i++){let r=pn(e);r.rotation.y=i*Math.PI/2,sn(r,Al,kr(t),0,0,9.7,12,3,1),sn(r,Al,kr(t),0,0,9.7,3,12,1)}sn(e,new Ta(27,1.05,5,40),kr(t)).rotation.x=1.57,H_.push(e)}for(let n=0;n<8;n++){let e=pn(Bn),t=pn(e),i=sn(e,El,new Mt({color:4841471,transparent:!0,opacity:.23,depthWrite:!1}),0,0,0,9),r=pn(e);ip.push({root:e,hull:t,shield:i,fire:r,j:-1});for(let s=0;s<2;s++){let a=new Dt,o=new Float32Array(90);a.setAttribute("position",new ft(o,3));let l=new rs(a,new is({color:16777215,opacity:.66,transparent:!0}));l.frustumCulled=!1,Bn.add(l),Jg.push({arr:o,line:l})}}function h3(n,e){let t=ip[n];if(e!==t.j){t.j=e,t.hull.clear(),t.fire.clear(),t.controls=Zf(e),t.hull.add(Dl[e].clone()),t.mist=sn(t.hull,new wa(6,5,32,1,!0),new Mt({map:Nh,transparent:!0,opacity:.32,depthWrite:!1,side:It}),0,0,1),t.mist.rotation.x=-Math.PI/2;for(let i of e?[1,-1]:[1]){let[r,s,a]=lr[e].engine;s_(pn(t.fire,r*i,s,a+.05),Nh,e)}}}var ro=new Vn(new gc(1),kr(16777215),400),Vr=new Lt;ro.frustumCulled=!1;Bn.add(ro);var Zd=document.createElement("canvas");Zd.width=Zd.height=128;var nv=Zd.getContext("2d"),W_=nv.createRadialGradient(64,64,0,64,64,64);["#ffffffff","#ffffffe0","#ffffff72","#ffffff20","#ffffff00"].forEach((n,e)=>W_.addColorStop(e/4,n));nv.fillStyle=W_;nv.fillRect(0,0,128,128);var Nh=new di(Zd),X_=Array.from({length:7},()=>{let n=new ya(new Vs({map:Nh,transparent:!0,depthWrite:!1,blending:pi}));return Bn.add(n),n.visible=!1,n}),u3=new nn(1,1),so=new Vn(u3,new Mt({map:Nh,transparent:!0,depthWrite:!1,opacity:.8,side:It}),400);so.frustumCulled=!1;Bn.add(so);var ao=sn(Bn,new Sa(.93,1,64),new Mt({color:16764006,transparent:!0,depthWrite:!1,side:It,blending:pi}));ao.visible=!1;var Ni=9;function Kd(n,e=1){e===1&&(Ni=0,ao.position.copy(n),X_.forEach((t,i)=>{t.position.copy(n).addScaledVector(new In().randomDirection(),i*1.7),t.material.color.set(i===0?16742688:i%2?16757805:16732176)}));for(let t=0;t<(e===1?92:10);t++)Is.push({v:new In().randomDirection().multiplyScalar(Math.random()*74*e),p:$e(n),size:e,t:0,life:(.32+Math.random()*1.56)*e,ash:t%4===0})}function f3(n,e){let t=0;ao.visible=Ni<.75,ao.visible&&(ao.lookAt(e),ao.scale.setScalar(5+Ni*55),ao.material.opacity=.52*Math.max(0,1-Ni/.75)**2),Ni+=n,X_.forEach((r,s)=>{r.visible=Ni<1.85,r.visible&&(r.position.y+=n*s*1.9,r.scale.setScalar((s?27:85)*(1+Ni*.62)),r.material.opacity=Math.max(0,1-Ni/1.85)**1.45*(s?1.6:.9))});let i=0;Is=Is.filter(r=>{if(r.t+=n,r.t>r.life||i>=400)return!1;let s=r.t/r.life;return Vr.position.copy(r.p).addScaledVector(r.v,r.t*(1-s*.52)),Vr.position.y+=r.ash?-16*r.t*r.t:r.t*8,r.ash?(Vr.scale.set(.74,.27,2.56).multiplyScalar(r.size*(1-s)),Vr.rotation.set(s*8,s*11,s*6),Vr.updateMatrix(),ro.setMatrixAt(i,Vr.matrix),ro.setColorAt(i++,new Ee(s<.32?16757806:2240580))):t<400&&(Vr.scale.setScalar(r.size*(4+19*Math.sin(s*2.9))*(1-s**3)),Vr.lookAt(e),Vr.updateMatrix(),so.setMatrixAt(t,Vr.matrix),so.setColorAt(t++,new Ee(s<.15?16775083:s<.36?16747793:s<.55?16726289:s<.78?6503222:3422275))),!0}),so.count=t,so.instanceMatrix.needsUpdate=!0,t&&(so.instanceColor.needsUpdate=!0),ro.count=i,ro.instanceMatrix.needsUpdate=!0,i&&(ro.instanceColor.needsUpdate=!0)}var Og=new Pd;async function d3(){let[n,e,t]=await Promise.all([E_(Og),Promise.all(["Jet","Cabin"].flatMap(i=>[0,1,2,3].map(async r=>{let s=i==="Cabin"&&r!==1?"0111":i==="Jet"?"0160":"0110";return(await Og.loadAsync("assets/"+i+r+".glb?v="+s)).scene}))),Og.loadAsync("assets/Lanca.glb?v=071")]);jg=n_(Bn,t.scene,Nh),zd=C_(Bn,n),k_=i_(qt,Bn,Ft),B_=Gx(Bn,n),Dl=e.slice(0,4),qd=e.slice(4),e.forEach((i,r)=>zx(i,r>=4));for(let i=0;i<4;i++){for(let[r,s]of[["Grip",ev],["Power",tv]]){let a=qd[i].getObjectByName(r);a.userData.mount=a.position.clone(),a.removeFromParent(),a.position.set(0,0,0),s.push(a)}Dl[i].traverse(r=>{r.material?.name==="Visor"&&(r.material.envMapIntensity=1.65,r.material.roughness=.115)})}for(let i=0;i<4;i++){let r=Dl[i].clone();r.position.set(0,-1.23,[1.52,2.21,1.9,1.62][i]),r.traverse(s=>{if(!s.isMesh||s.userData.hinge||s.userData.fan)return;let a=s.geometry.clone(),o=a.attributes.position,l=[];for(let c=0;c<a.index.count;c+=3){let h=[0,1,2].map(u=>a.index.getX(c+u));(h.some(u=>Math.abs(o.getX(u))>1.35)||h.every(u=>o.getZ(u)>1.6))&&l.push(...h)}a.setIndex(l),s.geometry=a}),$g.push(r),$i.add(r)}a3=!0,iv(oe.j),zl("boot").remove(),dr&&(kl="online"),qt.setAnimationLoop(L3),navigator.xr?.isSessionSupported("immersive-vr").then(i=>tp=i).catch(()=>{})}function iv(n){oe.j=(n+4)%4,Ki(),xi.clear(),xi.add(Dl[oe.j].clone()),$g.forEach((e,t)=>e.visible=t===oe.j);for(let e of qd)$i.remove(e);$i.add(qd[oe.j]),fr.clear(),Fl.clear(),fr.add(ev[oe.j]),Fl.add(tv[oe.j]),Uh=0,Fh()}function Fh(){let n=oe.seat[oe.j],e=oe.left?-1:1,t=ev[oe.j].userData.mount,i=tv[oe.j].userData.mount;$i.position.set(-(n.x||0),-(n.y||0),-(n.z||0)),fr.position.set(e*t.x,t.y+(n.h||0),t.z+(n.d||0)),Fl.position.set(e*i.x,i.y+(n.h||0),i.z+(n.d||0))}function Xt(n){Wn=Xn=0,kl=n,Qn=-1,ci=[],$n={},Gr={x:0,y:0},Rs={},Hr(),n!=="fly"&&document.exitPointerLock?.()}function Ol(){Ul.reset(),jn&&(jn.onclose=null,jn.close(),jn=null),Nn=null,q=null,cn=0,mt=null,co=[],Is=[],Xt("home")}function Oh(n=!1,e=!1,t=null){n||(q=Px(ea,e||t!=null,t==null,t==null?oe.arena:Wr),cn=0,q.planes[0]=Gc(0,oe.j,ws||"Voc\xEA"),t!=null&&(jy(q,t),rv=qy(q.trial.course,oe.j),uo=Vy(q.trial.course),ho=oe.ghost?wh(q.trial.course):null),e&&(q.planes[0].miss=1,q.planes[0].item=1)),!(Jn()&&n)&&(Xt("fly"),vn=oe.gasAuto?.84:0,Gd=Vd=0,co=[],mt=null,Hg=-1,Wn=Xn=0,o3=0,l3=0,Is=[],Ni=9,on(),!Ps&&!Oe&&!Cs&&navigator.userActivation.isActive&&zl("hud").requestPointerLock?.()?.catch(()=>{}))}var Rl=0;function Xg(n,e){e||(Xt("wait"),Rl=0);let t=jn=new WebSocket(location.hostname==="localhost"||location.hostname==="127.0.0.1"?"ws://"+location.hostname+":8080":"wss://coroa-do-ceu.onrender.com");t.onopen=()=>t.send(JSON.stringify({code:n,session:e,j:oe.j,bots:kd,shared:ea,arena:oe.arena,name:ws})),t.onclose=()=>{if(t===jn){if(Nn?.live&&q&&q.win<0&&(Rl||(Rl=Date.now()+4800),Date.now()<Rl)){On("Reconectando \xE0 sala\u2026"),setTimeout(()=>{t===jn&&Xg(Nn.code,Nn.session)},400);return}Ol(),On("Conex\xE3o encerrada. Tente novamente.")}},t.onerror=()=>On("Servidor indispon\xEDvel"),t.onmessage=i=>{if(t!==jn)return;let r=JSON.parse(i.data);if(r.error){Ol(),On(r.error);return}if(r.code&&(Rl&&(Rl=0,On("Conex\xE3o recuperada")),Nn=r,cn=r.i,Nn.live?tt("score")&&Xt("room"):Xt("room")),r.s){let s=q;q=r.s,Jn()||Ul.reset(),Ul.receive(q,s,cn,performance.now()/1e3),(!s||tt("room"))&&Oh(!0)}}}function $d(n){jn?.readyState===1&&jn.send(JSON.stringify(n))}function Hr(){Pl.reset(),na=Lh=Bd=Vg=!1,kg=0,Ph=!!pr()?.lock,pr()&&(pr().lock=0,pr().target=-1);for(let n of Bl)n.hold=!1,n.trackStart=null,n.armed=!1;Gh=!1,np=!1,Ts=!1,Xd={cancel:!0},$d({c:Xd})}function q_(){Xt("fly"),!Ps&&!Oe&&!Cs&&zl("hud").requestPointerLock?.()?.catch(()=>{})}function ia(){Jn()?(Xt("pause"),Ll="pause"):tt("pause")?q_():tt("arenas")?Xt(lo==="training"?"home":lo):tt("finish")?jd(gn):tt("home")||(["options","calibrate","controls"].includes(kl)?Xt(Ll):Ol())}var Ze="#f5f6ed",Qe="#ffcc48",nt="#68efff",qg="#071a2a",As="#a4c2d2",Nl="#ff7454",be=F_,Ct=1280,Fi=720,Be=640,Fn=360;function Ke(n,e,t,i,r){be.fillStyle=r,be.fillRect(n,e,t,i)}function ce(n,e,t,i=24,r=Ze,s="left",a=750,o="Arial"){be.fillStyle=r,be.textAlign=s,be.textBaseline="middle",be.font=a+" "+i+"px "+o,be.fillText(String(n),e,t)}function bn(n,e,t,i,r,s=2){be.strokeStyle=r,be.lineWidth=s,be.beginPath(),be.moveTo(n,e),be.lineTo(t,i),be.stroke()}function wn(n,e,t,i,r=2,s=0,a=Mn){be.beginPath(),be.arc(n,e,t,s,a),be.lineWidth=r,be.strokeStyle=i,be.stroke()}function _t(n,e,t,i,r,s,a=!1,o=!1){let l=ci.length,c=Qn===l;ci.push({x:e,y:t,w:i,h:r,fn:s,label:n}),Ke(e,t,i,r,c?nt:a?Qe:"#102d41ef"),Ke(e,t,4,r,c?Ze:a?"#fff2a4":"#36728b"),ce(n,o?e+i/2:e+21,t+r/2+1,o?19:24,c||a?qg:Ze,o?"center":"left",800),o||ce("\u203A",e+i-24,t+r/2-1,29,c||a?qg:nt,"center")}function Bh(n){let e=ci[n];e&&(Rd(),on(470,810,.095,.11),e.fn())}var p3=Gy(Bn),m3=$y(Bn),rv,ho,Fd,Yg=-1,Wr=0,zh=Sh(0);function Y_(){return Wr?(oe.extraRuns??={})[Wr]??={}:oe.runs??={}}var Es=Y_();function Z_(n){Wr=n,zh=Sh(n),Es=Y_(),gn=Math.min(9,zh.filter(e=>Es[e.i]?.stars).length),Qn=-1}var Il=n=>String(n+1).padStart(2,"0"),g3=()=>zh.reduce((n,e)=>n+(Es[e.i]?.stars||0),0),gn=0;function Hd(n){n>0&&!Es[n-1]?.stars||(gn=n,Oh(!1,!1,n))}function jd(n){Ol(),n==null?Z_(oe.arena):gn=n,Xt("trials")}var Yi=ky(n=>{Nd={s:q,gas:vn},Ss=uo.player(q,uo.splits,ho),Ss.third=n,q=Ss.state,Xt("clip"),qt.setPixelRatio(1),qt.setSize(1280,720,!1),zn.width=1280,zn.height=720,Ft.aspect=16/9,Ft.fov=n?72:84,Ft.updateProjectionMatrix(),Is=[],Ni=9;for(let e of Bl)e.glove.visible=e.arm.visible=e.laser.visible=!1;return Ss},()=>{q=Nd.s,vn=Nd.gas,Nd=Ss=null,Ft.fov=72,Is=[],Ni=9,Vh(),Xt("finish")},oe);async function v3(){let n=q.trial;if(Oe)try{await qt.xr.getSession().end()}catch{On("Saia do VR para abrir o replay");return}Yi.show(uo,n.course.name+"  /  "+cr(n.time),"Coroa-do-Ceu-"+(Wr+1)+"-"+Il(gn))}function x3(n){let e=n.course.i,t=Es[e];n.stars&&(n.fast=!t||n.time<t.time,Es[e]={time:Math.min(t?.time??1/0,n.time),stars:Math.max(t?.stars||0,n.stars),points:Math.max(t?.points||0,n.points)},Ki(),n.time<(wh(n.course)?.time??1/0)&&(n.saved=Ky(n.course,rv.finish(n.time)),Yg=-1)),on(n.stars?650:380,n.stars?1400:115,.5,.26),Xt("finish")}function Wd(n,e,t,i){for(let r=0;r<3;r++){be.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,o=i*(s%2?.48:1);be.lineTo(n+r*i*2.45+o*Math.cos(a),e+o*Math.sin(a))}be.closePath(),be.fillStyle=r<t?Qe:"#416077",be.fill()}}function y3(){let n=q?.trial,e=tt("finish"),t=zh[gn],i=Es[gn],r=56,s=Ct-480;if(Yg!==t.key&&(Yg=t.key,Fd=wh(t)),ce("CONTRARREL\xD3GIO     /     "+ar[Wr].toUpperCase(),r,51,17,nt),e||_t("Trocar arena   \u2022   "+ar[Wr],s-39,85,463,56,()=>{Z_((Wr+1)%3),oe.arena=Wr,Ki()},!1,!0),ce(e?n.done:"Circuito de aros",r,110,49,Ze,"left","italic 900"),ce(g3()+" / 30",Ct-96,65,28,Qe,"right"),ce("\u2605",Ct-69,65,31,Qe,"center"),e)uo?.available&&_t(Oe?"Sair do VR e gravar replay":"Gravar replay",s,86,424,55,v3,!1,!0),ce(Il(gn)+"    /    "+t.name.toUpperCase(),r,199,23,nt),Wd(r+42,296,n.stars,43),ce(cr(n.time),r,407,70,Ze,"left","italic 900"),ce(n.points+" pts    /    "+n.index+" de "+t.gates.length+" aros",r,482,28,Qe),ce(n.stars?n.fast?"Novo recorde de tempo!":"Percurso completo!":"Recomece no hangar para tentar novamente.",r,544,23,nt),n.stars&&gn<9&&_t("Pr\xF3xima fase",r,610,313,63,()=>Hd(gn+1),!0),_t("Tentar de novo",r+(n.stars&&gn<9?326:0),610,311,63,()=>Hd(gn),!n.stars||gn===9),_t("Percursos",s,610,424,63,()=>jd(gn)),gn===9&&n.stars&&ce("10 / 10   \u2022   Circuito completo",r+335,296,24,Qe);else{let u=(s-r-44)/2;zh.forEach((d,g)=>{let v=r+g%2*(u+12),p=173+Math.floor(g/2)*83,m=g===gn,_=Es[g],x=!g||Es[g-1]?.stars,y=x&&Qn===ci.length;x&&ci.push({x:v,y:p,w:u,h:73,label:d.name,fn:()=>{gn=g,Qn=f}}),Ke(v,p,u,73,y?"#225770":m?"#20435b":"#0c283bd9"),Ke(v,p,4,73,y?Ze:m?Qe:x?nt:"#315068"),ce(Il(g),v+16,p+25,21,x?Qe:As),ce(d.name,v+59,p+25,21,x?Ze:As),x?(Wd(v+68,p+51,_?.stars||0,10),ce(_?cr(_.time):"Sem tempo",v+u-16,p+51,16,nt,"right")):ce("Conclua a fase "+Il(g-1),v+59,p+51,16,"#83a1b1")});let f=ci.length;_t("Decolar   /   "+Il(gn),s,610,424,63,()=>Hd(gn),!0),_t("Voltar",r,610,194,63,Ol),_t(Ir[oe.j]+"   \u2022   Trocar avi\xE3o",r+208,610,322,63,()=>iv(oe.j+1),!1,!0)}Ke(s,173,424,405,"#0b2c43f5"),ce(Il(gn)+"   /   "+t.name,s+22,205,24,Ze),ce(t.gates.length+" AROS    \u2022    "+(t.length/1e3).toFixed(1).replace(".",",")+" KM",s+22,238,16,nt);let a=s+302,o=332;wn(a,o,83,"#29526a",2),bn(a-83,o,a+83,o,"#1a415a"),bn(a,o-83,a,o+83,"#1a415a");let l=a,c=o+74;for(let u of t.gates){let f=a+u.x*.023,d=o+u.z*.023;bn(l,c,f,d,nt,2.5),l=f,c=d}wn(a,o+74,4,Qe,4),wn(l,c,4,"#63ffc8",4),t.targets.forEach((u,f)=>{Wd(s+31,286+f*44,3-f,10),ce(cr(u),s+108,286+f*44,20,Ze)}),ce("Recorde   "+(i?cr(i.time)+"   /   "+i.points+" pts":"\u2014"),s+22,445,20,Qe),bn(s+22,469,s+400,469,"#28536a");let h=n?.saved==="session"?"Salvo s\xF3 nesta sess\xE3o":Fd?Ir[Fd.j]+"   /   "+cr(Fd.time):"Conclua para gravar seu primeiro voo";_t("Fantasma   \u2022   "+(oe.ghost?"Ligado":"Desligado"),s+20,480,384,50,()=>{oe.ghost=!oe.ghost,Ki()},oe.ghost,!0),ce(h,s+212,554,18,nt,"center"),e||ce("100 pts por aro   \u2022   150 pelo centro   \u2022   +10 por segundo restante",r,145,16,As)}function K_(n,e){let t=q.trial,i=t.course.gates[t.index];if(!i)return;let r=t.course.targets[2]-q.time,s=t.course.targets.findIndex(g=>g>=q.time-1e-7),a=$e(i).sub(n).applyQuaternion(Wt(n).invert());e||a.applyQuaternion(oo.quaternion.clone().invert()).sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let o=e?960*1.16/1.12:Fi/(2*Math.tan(Ft.fov*Math.PI/360)),l=a.x*o/Math.max(1,-a.z),c=-a.y*o/Math.max(1,-a.z);a.z>=0&&(l=a.x<0?-Ct:Ct,c=0);let h=Math.max(Math.abs(l)/(Be-80),Math.abs(c)/(Fn-135),1),f=t.index===t.course.gates.length-1?"#67ffc3":Qe;if(h>1&&(be.save(),be.translate(Be+l/h,Fn+c/h),be.rotate(Math.atan2(c,l)),be.beginPath(),be.moveTo(19,0),be.lineTo(-12,-14),be.lineTo(-5,0),be.lineTo(-12,14),be.closePath(),be.fillStyle=f,be.fill(),be.restore()),Ke(Be-290,20,580,62,"#041928e8"),ce("ARO  "+(t.index+1)+" / "+t.course.gates.length,Be-270,40,19,f),ce(Math.round(Qt(i,n))+" m",Be-270,64,19,Ze),ce(cr(q.time),Be,50,33,r<10?Nl:Ze,"center"),ce(t.points+" PTS",Be+267,40,19,Qe,"right"),Wd(Be+135,63,3-s,9),ce(Qd(t.course.targets[s]??0),Be+267,64,19,nt,"right"),Ke(Be-290,82,580,4,"#316079"),Ke(Be-290,82,580*t.index/t.course.gates.length,4,f),q.time<1&&(ce(q.time<0?Math.ceil(-q.time):"V\xC1",Be,Fn-85,57,Qe,"center"),ce(t.course.name.toUpperCase()+"   /   "+Qd(t.course.targets[2])+" PARA CONCLUIR",Be,119,20,Ze,"center")),q.time-t.last<.85&&ce(t.bonus===150?"CENTRO   +150":"+100",Be,133,23,nt,"center"),ho&&q.time>=1){let g=t.delta,v=g==null?"FANTASMA   "+cr(ho.time):"FANTASMA   "+(g>0?"+":"\u2212")+Math.abs(g).toFixed(2).replace(".",",")+" s";Ke(Be-132,88,264,28,"#021523cc"),ce(v,Be,102,17,g>0?Qe:nt,"center")}let d=e?478:Ss?.third??oe.third?Fi-52:165;Ke(Be-147,d-17,294,34,"#031727df"),ce(Math.round(n.speed*3.6)+" km/h",Be-133,d,17,Ze),ce("NITRO",Be-25,d,15,nt),Ke(Be+38,d-3,95,6,"#476375"),Ke(Be+38,d-3,n.nitro*95,6,n.turbo?Qe:nt),wn(Be,Fn,4,Ze,2)}function _3(){ci=[];let n=be.createLinearGradient(0,0,Ct,0);n.addColorStop(0,"#041425fc"),n.addColorStop(.33,"#062239e6"),n.addColorStop(.74,"#0d2d4612"),n.addColorStop(1,"#0d2d4600"),Ke(0,0,Ct,Fi,tt("home")||tt("jets")||tt("arenas")?n:Oe?"#061828f5":"#061828ef");let e=56,t=Ct-56;if(tt("arenas"))return r3(e,t);if(tt("trials")||tt("finish"))return y3();if(tt("home")||tt("jets")){for(let l=0;l<3;l++)bn(e+9+l*11,48,e+l*11,63,Qe,6);ce("T W I N   T A I L S",e+48,57,16,Ze),tt("home")?(ce("COROA",e-4,132,87,Ze,"left","italic 1000"),ce("DO C\xC9U",e-4,209,83,Qe,"left","italic 1000"),ce(ar[oe.arena].toUpperCase()+"    /    COMBATE A\xC9REO",e,276,16,nt),[["Jogar",()=>Xt("play")],["Multiplayer",()=>Xt("online")],["Circuito de aros",()=>jd()],["Aeronaves",()=>Xt("jets")],["Treino livre",()=>{Dd(),lo="training"}],["Op\xE7\xF5es",()=>{Ll="home",Xt("options")}]].forEach(([l,c],h)=>_t(l,e,302+h*55,332,48,c,h===0)),_t("Arenas   /   "+ar[oe.arena],t-485,482,485,54,Dd,!1,!0),tp||Oe?_t(Oe?"Sair do VR":"Entrar em VR",e,639,332,47,b3,!0,!0):ce(Ps?"TOQUE    /    GAMEPAD":"MOUSE + TECLADO    /    GAMEPAD",e,662,16,As)):(ce("HANGAR",e,122,60,Ze,"left","italic 900"),Ir.forEach((l,c)=>_t("0"+(c+1)+"    "+l,e,190+c*72,339,61,()=>iv(c),c===oe.j)),_t("Experimentar cabine",e,510,339,56,()=>{Ll="jets",Xt("calibrate")}),_t("Confirmar",e,579,339,56,()=>Xt("home"),!0),_t("\u2039  Girar",t-283,88,130,46,()=>Uh-=.55,!1,!0),_t("Girar  \u203A",t-140,88,140,46,()=>Uh+=.55,!1,!0)),Ke(t-485,549,485,132,"#061a2bee"),Ke(t-485,549,5,132,Qe);let o=oe.j;ce("0"+(o+1)+"   /   "+Ir[o].toUpperCase(),t-459,582,28,Ze,"left","italic 900"),ce(["AGILIDADE","INTERCEPTA\xC7\xC3O","RESIST\xCANCIA","EQUIL\xCDBRIO"][o],t-20,582,15,nt,"right"),["KM/H","CASCO","ROLAGEM"].forEach((l,c)=>{let h=t-458+c*150;ce(l,h,620,14,As),ce([Bc[o]*3.6,kc[o],Rr[o]+"\xB0/s"][c],h,652,25)}),Oe||(Ke(t-177,35,177,35,"#071c2ddd"),ce("ALFA     /     0.14.0",t-88,53,16,Ze,"center"));return}let i={play:"Disputa da coroa",wait:"Conectando\u2026",pause:"Menu de voo",options:"Op\xE7\xF5es",online:"Multiplayer",room:"Sala  /  "+Nn?.code,score:"Resultado",controls:"Como pilotar"}[kl];ce("TWIN TAILS     /     COROA DO C\xC9U",e,54,17,nt),ce(i,e,116,52,Ze,"left","italic 900");let r=(o,l,c,h=!1)=>_t(o,e,189+l*76,421,62,c,h),s=(o,l,c=As)=>ce(o,530,216+l*42,22,c),a=()=>ea?"Tempo herdado":"5 min seguidos";if(tt("play")&&(r("Decolar",0,()=>Oh(),!0),r(a(),1,()=>ea=!ea),r("Controles",2,()=>{Ll="play",Xt("controls")}),r("Arena   /   "+ar[oe.arena],3,Dd),s("01    Atravesse a coroa dourada.",0,Qe),s("02    Sobreviva at\xE9 o fim da contagem.",1,Ze),s("03    O tiro fatal transfere a coroa.",2,Ze),s(ea?"O pr\xF3ximo piloto herda o tempo restante.":"Cada roubo reinicia os cinco minutos.",4),s("Voc\xEA e 7 rivais \u2022 "+Ir[oe.j],6,nt),s("Pegue caixas para obter armas e defesa.",7)),tt("online")&&(r("Criar sala",0,()=>Xg(""),!0),r("Entrar  /  "+dr.padEnd(4,"_"),1,()=>dr.length===4?Xg(dr):On("Digite os quatro caracteres")),r(a(),2,()=>ea=!ea),r("Bots    "+(kd?"Sim":"N\xE3o"),3,()=>kd=!kd),r("Piloto    "+(ws||"Autom\xE1tico"),4,()=>{Oe?ws=Xf[(Xf.indexOf(ws)+1)%8]:(ws=(prompt("Nome do piloto",ws)??ws).slice(0,14),localStorage.piloto=ws)}),_t("Arena   /   "+ar[oe.arena],530,553,484,58,Dd),s("C\xF3digo da sala",0,nt),[..."0123456789ABCDEF","\u232B"].forEach((o,l)=>_t(o,530+l%6*82,255+Math.floor(l/6)*66,74,57,()=>dr=o==="\u232B"?dr.slice(0,-1):(dr+o).slice(-4),!1,!0)),s("A primeira conex\xE3o pode demorar.",7)),tt("wait")&&s("Aguardando o servidor no Render\u2026",0),tt("room")&&(r(Nn.host?"Iniciar partida":"Aguardando anfitri\xE3o",0,()=>Nn.host&&$d({start:!0}),Nn.host),r("Copiar convite",1,()=>navigator.clipboard.writeText(location.href.split("?")[0]+"?sala="+Nn.code).then(()=>On("Convite copiado")).catch(()=>On(Nn.code))),s((Nn.shared?"Tempo herdado":"5 min seguidos")+(Nn.bots?"  \u2022  Com bots":"  \u2022  S\xF3 jogadores"),0,nt),ce("ARENA",e,401,17,nt),ce(ar[ka(Nn.arena)],e,439,29,Qe),Nn.players.forEach((o,l)=>s("0"+(l+1)+"     "+o,l+1,Ze))),tt("pause")){if(r("Continuar",0,q_,!0),r("Ajustar assento",1,()=>Xt("calibrate")),r("Op\xE7\xF5es",2,()=>Xt("options")),r("Controles",3,()=>Xt("controls")),q.trial){r("Reiniciar no hangar",4,()=>Hd(gn)),r("Percursos",5,()=>jd(gn)),s(q.trial.course.name,0,Qe),s(q.trial.index+" aros   /   "+q.trial.points+" pontos",1),s("Voe pelo centro e ganhe 50 pontos extras.",3),s("Tempo limite   "+cr(q.trial.course.targets[2]),4,nt);return}r("Sair da partida",4,Ol),s(jn?"A partida online continua em andamento.":"Simula\xE7\xE3o pausada.",0,nt),s("Casco  "+Math.ceil(pr().hp)+"     \u2022     Abates  "+pr().kills,2)}tt("options")&&([["M\xFAsica","volume"],["Efeitos","effects"],["Motores","engines"],["Sensibilidade","sens"],["Inverter dire\xE7\xE3o Y","inv"],["M\xE3o esquerda","left"],["Reten\xE7\xE3o por clique","tap"],["Decolagem assistida","gasAuto"],["C\xE2mera externa","third"],["Suavizar curvas assistidas","soft"],["Rolagem livre","free"],["Resolu\xE7\xE3o","scale"],["Pular replay","noReplay"],...Oe?[]:[["Desfoque no turbo","motion"]]].forEach(([l,c],h)=>{let u=oe[c],f=typeof u=="number";if(["engines","effects","volume"].includes(c)){let d=e+h%2*536,g=155+Math.floor(h/2)*61,v=p=>{oe[c]=ye(Math.round(oe[c]*10)+p,0,10)/10,Ki()};Ke(d,g,516,55,"#102d41ef"),ce(l,d+18,g+24,19,Ze),ce(Math.round(u*100)+"%",d+332,g+24,19,nt,"right"),Ke(d+18,g+42,314,4,"#355569"),Ke(d+18,g+42,314*u,4,nt),_t("\u2212",d+350,g,78,55,()=>v(-1),!1,!0),_t("+",d+438,g,78,55,()=>v(1),!1,!0);return}_t(l+"    "+(f?Math.round(u*100)+"%":u?"Sim":"N\xE3o"),e+h%2*536,155+Math.floor(h/2)*61,516,55,()=>{oe[c]=f?c==="scale"?u>=1?.65:u<.8?.85:1:c==="sens"?u>=1.8?.6:u+.2:u>.95?0:u+.2:!u,c==="scale"&&Vh(),Ki(),Fh()},!1,!0)}),Oe||_t("Luz e sombras    "+(oe.cinema?oe.ultra?"Ultra":"Cinema":"Leve"),e+315,619,390,55,()=>{oe.cinema?oe.ultra?oe.ultra=oe.cinema=!1:oe.ultra=!0:oe.cinema=!0,Ki()},!1,!0),_t("Controles",e+(Oe?536:723),619,Oe?516:329,55,()=>Xt("controls"),!1,!0)),tt("controls")&&(Oe?["Grip perto do manche e da manete para pegar. Y abre o menu. X ativa o turbo.","Com reten\xE7\xE3o, aperte o grip novamente para soltar.","B persegue o rival \xE0 frente. B de novo ou mova o manche para cancelar.","Gatilho do manche dispara a metralhadora. O outro controla o m\xEDssil.","M\xEDssil \u2022 segure a menos de 850 m at\xE9 TRAVADO e solte para lan\xE7ar.","A usa o utilit\xE1rio. Segure B ao cruzar uma caixa para trocar o utilit\xE1rio.","Para recentralizar, use o comando do Quest."]:["Mouse ou setas   /   inclinar e rolar      \u2022      W S   /   pot\xEAncia      \u2022      A D   /   leme","Clique esquerdo   /   atirar      \u2022      Direito   /   segurar para travar e soltar para lan\xE7ar","Espa\xE7o   /   utilit\xE1rio      \u2022      E   /   trocar caixa      \u2022      V   /   c\xE2mera      \u2022      Esc   /   menu","GameSir    \u2022    esquerdo pilota, direito ajusta pot\xEAncia e leme, LB olha ao redor.","RT atira, LT mira, RB usa o item, X troca, Y muda a c\xE2mera, Start abre o menu.","Perseguir e cancelar \u2022 T no teclado, B no GameSir ou SEGUIR na tela.","Toque    \u2022    arraste \xE0 esquerda para pilotar. Arraste a barra para ajustar pot\xEAncia.","Turbo \u2022 segure Shift, A no GameSir ou TURBO na tela. Solte para recarregar."]).forEach((l,c)=>ce(l,e,214+c*54,23,c%3===0?nt:Ze)),tt("score")&&(ce("Vit\xF3ria de "+q.planes[q.win].name,e,177,29,Qe),ce("PILOTO                               POSSE            ROUBOS          ABATES           MORTES",e,229,20,nt),q.planes.filter(o=>!o.out).sort((o,l)=>l.hold-o.hold).forEach((o,l)=>[o.name,Qd(o.hold),o.steals,o.kills,o.deaths].forEach((c,h)=>ce(c,e+[0,316,494,690,870][h],268+l*40,23,o.i===cn?Qe:Ze))),_t(jn&&!Nn.host?"Aguardar revanche":"Revanche",e+327,619,340,57,()=>jn?Nn.host&&$d({start:!0}):Oh(),!0)),tt("pause")||_t(tt("score")?"Hangar":"Voltar",e,619,296,57,ia)}var Bl=[],Bg=new Ac,M3=new In(0,0,-1),kh=!1,zg={};function b3(){if(Oe)return qt.xr.getSession().end();if(!tp)return On("Abra no navegador do Quest para entrar em VR");navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}).then(async n=>{n.addEventListener("end",()=>{Oe=!1,Ft.fov=72,Ft.updateProjectionMatrix(),Zi.m.visible=!1,zn.style.display="",mr.position.set(0,0,0),mr.rotation.set(0,0,0),Hr(),Vh()}),n.addEventListener("visibilitychange",()=>Hr()),n.addEventListener("inputsourceschange",()=>Hr()),mn.rotation.set(0,0,0),await qt.xr.setSession(n),qt.xr.setFoveation(.65),Oe=!0,kh=!0,zn.style.display="none",Xt("home"),qt.xr.getReferenceSpace()?.addEventListener("reset",()=>{kh=!0,Hr()})}).catch(()=>On("N\xE3o foi poss\xEDvel abrir a sess\xE3o XR"))}for(let n=0;n<2;n++){let e=qt.xr.getControllerGrip(n),t=qt.xr.getController(n),i=pn($i),r=[];mr.add(e,t),sn(i,El,1451318,0,0,0,.046,.065,.045),sn(i,Al,4290443,0,0,.028,.074,.073,.027),sn(i,Al,kr(16760122),0,0,.044,.064,.012,.003);for(let c=0;c<4;c++)r.push(sn(i,El,3423303,0,.038-.024*c,-.034,.049,.012,.019));let s=sn(i,El,5268858,0,.025,0,.015,.045,.021),a=sn($i,new Ri(.047,.065,1,10),2111047),o=sn(t,Al,kr(8257535),0,0,-.78,.002,.002,1.55),l={pose:e,aim:t,glove:i,fingers:r,thumb:s,arm:a,laser:o,hold:!1,buttons:[],stick:!1};t.addEventListener("connected",c=>l.src=c.data),t.addEventListener("disconnected",()=>{l.src=null,l.hold=!1,l.trackStart=null,l.buttons=[],Hr()}),Bl.push(l),i.visible=a.visible=!1}function w3(){if(!Oe)return;let n=qt.xr.getFrame()?.getViewerPose(qt.xr.getReferenceSpace())?.transform;if(!n){kh=!0;return}let e=new yn().setFromQuaternion(new Et().copy(n.orientation),"YXZ");mr.rotation.set(0,-e.y,0),mr.position.copy(n.position).applyQuaternion(mr.quaternion).negate(),Hr()}function Dh(n){n.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,55)}function S3(n,e){if(!Oe)return;kh&&qt.xr.getFrame()&&(kh=!1,w3());let t=!1,i=-1;for(let r of Bl){let s=r.src,a=s?.gamepad;if(!a){r.trackStart=null,r.hold&&(n.cancel=!0),r.hold=!1,r.glove.visible=r.arm.visible=r.laser.visible=!1;continue}let o=s.handedness==="left",l=o?-1:1,c=o===oe.left,h=a.buttons.map(v=>v.pressed),u=v=>h[v]&&!r.buttons[v],f=Zg(a.axes[2]),d=Zg(a.axes[3]);if(o&&u(5)&&ia(),o&&Jn()&&!mt&&(n.turbo=!!h[4]),r.laser.visible=Zi.m.visible&&(!Jn()||!!mt),r.laser.visible){r.aim.updateWorldMatrix(!0,!1),Zi.m.updateWorldMatrix(!0,!1);let v=r.aim.matrixWorld;Bg.ray.origin.setFromMatrixPosition(v),Bg.ray.direction.copy(M3).transformDirection(v);let p=Bg.intersectObject(Zi.m)[0]?.uv;if(p){let m=sv(p.x*1280,(1-p.y)*720);m>=0&&(i=m,u(0)&&(Dh(r),Bh(m)))}Math.abs(d)>.6&&!r.scroll&&Jd(d>0?1:-1),r.scroll=Math.abs(d)>.6,!o&&u(4)&&!tt("calibrate")&&Bh(Qn<0?0:Qn),!o&&u(5)&&ia()}let g=$i.visible&&(Jn()&&!mt||tt("calibrate"));if(r.pose.visible||(r.hold=!1),r.glove.visible=r.arm.visible=g&&r.pose.visible,g){let v=r.pose.position.clone().applyQuaternion(mr.quaternion).add(mr.position).sub($i.position),p=c?fr:Fl,m=c?new In(0,.234,0).applyQuaternion(fr.quaternion).add(fr.position):Fl.position.clone().add(new In(0,.113,0)),_=r.pose.visible&&v.distanceTo(m)<.115;oe.tap&&u(1)&&r.hold?(r.hold=!1,r.latched=!1):!r.hold&&_&&u(1)&&(r.hold=!0,r.pitch=fr.rotation.x/.46,r.roll=-fr.rotation.z/.46,r.latched=oe.tap,r.start=v.clone(),r.val=c?[fr.rotation.z,fr.rotation.x]:[vn],Dh(r)),r.hold&&(!h[1]&&!r.latched||v.distanceTo(m)>.44)&&(r.hold=!1,Dh(r)),r.glove.position.copy(r.hold?m:v),r.glove.quaternion.copy(mr.quaternion).multiply(r.pose.quaternion),r.hold&&r.glove.quaternion.copy(p.quaternion),r.thumb.position.x=-l*.041,r.fingers[0].position.z=h[0]?-.023:-.048;let x=new In(l*.29,-.39,.12),y=r.glove.position.clone().sub(x);if(r.arm.position.copy(x).addScaledVector(y,.5),r.arm.scale.y=y.length(),r.arm.quaternion.setFromUnitVectors(new In(0,1,0),y.normalize()),r.glove.children[2].material.color.set(r.hold?4456377:_?16777215:16760122),c)if(n.fire=h[0],r.hold){let S=v.sub(r.start),w=C=>Math.abs(C)<.04?0:Math.sign(C)*Math.pow((Math.abs(C)-.04)/.96,1.24),T=1-Math.exp(-e*30);r.roll=(r.roll||0)*(1-T)+T*w(ye(S.x*8*oe.sens-r.val[0]/.46)),r.pitch=(r.pitch||0)*(1-T)+T*w(ye(S.z*8*oe.sens+r.val[1]/.46)),n.roll=r.roll,n.pitch=r.pitch}else n.roll=f,n.pitch=d;else t=!0,n.aim=h[0]||a.buttons[0]?.value>.35,n.yaw=f,r.hold?vn=ye(r.val[0]+(r.start.z-v.z)*4.2,0,1):vn=ye(vn-d*e*.7,0,1);o||(n.use=h[4],Jn()&&!mt&&(u(5)&&(r.trackStart=dt),r.trackStart!=null&&(n.swap=h[5]&&dt-r.trackStart>=.38,h[5]||(dt-r.trackStart<.38&&(na=!0),r.trackStart=null))))}r.buttons=h}!t&&Lh&&(n.cancel=!0),i>=0&&(Qn=i)}function sv(n,e){return ci.findIndex(t=>n>=t.x&&n<=t.x+t.w&&e>=t.y&&e<=t.y+t.h)}function Jd(n){ci.length&&(Qn=(Qn+n+ci.length)%ci.length,on(520,600,.06,.08))}var Zg=n=>Math.abs(n||0)<.09?0:n;function T3(n){let e={roll:0,pitch:0,yaw:0,soft:oe.soft,free:oe.free,manual:!oe.gasAuto};if(Oe)S3(e,n);else{let t=[...navigator.getGamepads()].find(i=>i?.connected);if(t){let i=t.axes.map(Zg),r=t.buttons.map(a=>a.pressed),s=a=>r[a]&&!zg[a];if(Cs=!0,s(9)&&ia(),!Jn()||mt){let a=r[13]||i[1]>.5||r[15]?1:r[12]||i[1]<-.5||r[14]?-1:0;a&&!zg.dir&&Jd(a),r.dir=a,s(0)&&Bh(Qn<0?0:Qn),s(1)&&ia()}else e.roll=i[0],e.pitch=i[1],r[4]?(Wn=-i[2]*2,Xn=-i[3]):(Wn=Xn=0,e.yaw=i[2],vn-=i[3]*n*.68),e.turbo=r[0],e.fire=r[7],e.aim=r[6],e.use=r[5],e.swap=r[2],s(1)&&(na=!0),s(3)&&av();zg=r}else Cs=!1;if(Jn()){for(let i of Object.values(Rs))i.k==="joy"?(e.roll=ye((i.x-i.a)/82),e.pitch=ye((i.y-i.b)/82)):i.k==="gas"?vn=ye((562-i.y)/250,0,1):i.k==="rudder"?e.yaw=ye((i.x-i.a)/85):i.k==="look"?(Wn=ye((i.x-i.a)/160)*2,Xn=ye((i.y-i.b)/170)):e[i.k]=!0;e.turbo=!!(e.turbo||$n.ShiftLeft||$n.ShiftRight),e.fire=!!(e.fire||Gh||$n.KeyF),e.aim=!!(e.aim||np),e.use=!!(e.use||$n.Space),e.swap=!!(e.swap||$n.KeyE),vn=ye(vn+(($n.KeyW||0)-($n.KeyS||0))*n*.75,0,1),e.yaw=ye(e.yaw+($n.KeyD||0)-($n.KeyA||0)),e.pitch=ye(e.pitch+Gr.y+($n.ArrowDown||0)-($n.ArrowUp||0)),e.roll=ye(e.roll+Gr.x+($n.ArrowRight||0)-($n.ArrowLeft||0)),Gr.x*=Math.exp(-n*(oe.free?10:2.8)),Gr.y*=Math.exp(-n*(oe.free?10:2.8))}}if(e.gas=vn,oe.inv&&(e.pitch*=-1),Jn()&&q.trial)return na=!1,e.fire=e.aim=e.use=e.swap=!1,e;if(Jn()&&!mt&&!pr().dead){let t=pr(),i=Pl.update(q,t,e,n,na);i&&On(i),e.cancel&&(Ph||(Wg=0),Ph=!0,t.lock=0,t.target=-1),Ph&&(e.aim||(Ph=!1),e.aim=!1,e.cancel=!0),e.use&&!Bd&&t.item<1&&On(t.miss?"M\xEDssil \u2022 segure "+ep():"Sem item \u2022 colete uma caixa"),e.aim&&!Lh&&!t.miss&&On("Sem m\xEDssil \u2022 procure a caixa vermelha"),!e.aim&&Lh&&t.miss&&t.lock<1&&!e.cancel&&!i&&On(t.lock?"Segure at\xE9 completar o c\xEDrculo":"Mire em um rival a menos de 850 m"),Lh=!!e.aim,e.use&&!Bd&&t.item>0&&(kg=dt+.1),Bd=!!e.use,dt<kg&&(e.use=!0)}return na=!1,e}function av(){oe.third=!oe.third,Ki()}addEventListener("keydown",n=>{if(Yi.open){n.code==="Escape"&&(n.preventDefault(),Yi.close());return}if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){ia();return}if(!Jn()){tt("online")&&/^[a-f0-9]$/i.test(n.key)&&(dr=(dr+n.key.toUpperCase()).slice(-4)),n.code==="Backspace"&&(dr=dr.slice(0,-1)),["ArrowUp","ArrowLeft"].includes(n.code)&&Jd(-1),["ArrowDown","ArrowRight"].includes(n.code)&&Jd(1),n.code==="Enter"&&Bh(Qn<0?0:Qn);return}mt&&n.code==="Enter"&&!n.repeat&&dt-mt.start>.48&&(mt.skip=!0),!Oe&&!n.repeat&&n.code==="KeyT"&&(na=!0),!Oe&&n.code==="KeyV"&&av(),!Oe&&n.code==="KeyC"&&(Wn=Xn=0),$n[n.code]=1,n.altKey&&(Ts=!0)}});addEventListener("keyup",n=>{$n[n.code]=0,!n.altKey&&Ts&&(Ts=!1,Wn=Xn=0)});addEventListener("blur",()=>{Hr(),$n={},Rs={},Gr={x:0,y:0}});zn.oncontextmenu=n=>n.preventDefault();var $_=n=>{let e=Jn()?1:Math.max(1,1220/zn.width);return[n.clientX/innerWidth*zn.width*e,n.clientY/innerHeight*720*e]};zn.onpointerdown=n=>{Rd();let[e,t]=$_(n),i=sv(e,t);if(Ps&&!Oe&&!document.fullscreenElement&&(!tp||!tt("home"))&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),i>=0){Bh(i);return}if(Jn())if(n.pointerType==="touch"){if(zn.setPointerCapture(n.pointerId),!q.trial&&Math.hypot(e-(Ct-236),t-290)<54){na=!0;return}let r=e<113?"gas":e<Be?"joy":Math.hypot(e-(Ct-96),t-290)<62?"turbo":q.trial?"rudder":e>Ct-180&&t>487?"fire":e>Ct-318&&t>488?"aim":e>Ct-165&&t>350?"use":e>Ct-319&&t>350?"swap":"look";Rs[n.pointerId]={k:r,x:e,y:t,a:e,b:t}}else document.pointerLockElement||zn.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(Gh=!0),n.button===2&&(np=!0)};zn.onpointermove=n=>{let[e,t]=$_(n),i=Rs[n.pointerId];if(i){i.x=e,i.y=t;return}if(!Jn()){Qn=sv(e,t),zn.style.cursor=Qn>=0?"pointer":"default";return}n.pointerType!=="touch"&&(Ts?(Wn=ye(Wn-n.movementX*.005,-2.55,2.55),Xn=ye(Xn-n.movementY*.005)):(document.pointerLockElement||Gh)&&(Gr.x=ye(Gr.x+n.movementX*.013*oe.sens),Gr.y=ye(Gr.y+n.movementY*.013*oe.sens)))};zn.onpointerup=zn.onpointercancel=n=>{Rs[n.pointerId]?.k==="look"&&(Wn=Xn=0),delete Rs[n.pointerId],n.button===0&&(Gh=!1),n.button===2&&(np=!1)};function A3(){ci=[];let n=oe.seat[oe.j];for(let[e,t,i]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"],[3,"h","Manche \u2195"],[4,"d","Manche \u2194"]]){let r=100+e*74;Ke(28,r,314,64,"#081f30ed"),ce(i,42,r+32,19),ce(Math.round((n[t]||0)*100)+" cm",208,r+32,16,nt,"right");for(let s of[-1,1])_t(s>0?"+":"\u2212",219+(s+1)*30,r+5,54,54,()=>{n[t]=ye((n[t]||0)+.01*s,-.14,.14),Fh(),Ki()},!1,!0)}_t("Restaurar ajustes da cabine",28,487,314,46,()=>{oe.seat[oe.j]={},Ki(),Fh()},!1,!0),ce("Quest \u2022 centraliza\xE7\xE3o pelo sistema",28,550,15,As),_t("Concluir",28,565,314,58,()=>Xt(Ll),!0)}function Qd(n){return Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0")}function E3(n){be=I_.x;let e=n.j,t=["#72dbff","#ff654a","#ffd04b","#38fdd2"][e],i=["#081c32","#210e1a","#18160c","#021e22"][e];Ke(0,0,960,248,i);let r=480,s=124,a=q?.trial,o=n.nitro,l=["KM/H","ALT M",a?"AROS":"CASCO",a?"SEG":"CALOR"];for(let c=0;c<4;c++){let h=c<2?17:672,u=c%2?122:10,f=[n.speed*3.6,Math.max(0,n.y-Cn(n.x,n.z,q?.arena)),a?a.index:n.hp,a?Math.ceil(a.course.targets[2]-Math.max(0,q.time)):100*n.heat][c],d=ye(f/[Bc[e]*3.6,1500,a?a.course.gates.length:kc[e],a?a.course.targets[2]:100][c],0,1),g=a?c===3&&f<10?Nl:t:c===3&&d>.78||c===2&&d<.3?Nl:t;if(e===2){let v=c<2?1:-1,p=h+(c<2?41:222),m=u+52,_=2.4+4.62*d;Ke(h,u,270,104,"#070805"),wn(p,m,36,"#5e4b2f",7,2.4,7.02),wn(p,m,36,g,7,2.4,_),bn(p,m,p+Math.cos(_)*27,m+Math.sin(_)*27,Ze,4),ce(l[c],p+v*(c===3?77:103),m-26,21,g,"center"),ce(Math.round(f),p+v*(c===3?76:103),m+18,48,Ze,"center",900,"monospace")}else{let v=c===3?39:8;if(e===3){let p=c<2?1:-1;bn(h+139-p*119,u+77,h+139+p*119,u+77,"#24545c",5),bn(h+139-p*119,u+77,h+139-p*119+p*238*d,u+77,g,7),wn(h+139-p*119+p*238*d,u+77,8,Ze,4)}else if(e===1){for(let p=0;p<16;p++)bn(h+v+4+p*14,u+86,h+v+13+p*14,u+68,p<Math.round(16*d)?g:"#562733",8);Ke(h+v,u+14,4,37,g)}else{Ke(h,u,271,99,"#000711aa"),Ke(h+v,u+73,218,10,"#23405c"),Ke(h+v,u+73,218*d,10,g);for(let p=0;p<=10;p++)Ke(h+v+21.8*p,u+70,2,16,Ze)}ce(l[c],h+v+9,u+33,24,g),ce(Math.round(f),h+261,u+33,51,Ze,"right",900,"monospace")}}for(let c of[-1,1]){let h=r+c*151;if(e===2||e===0){wn(h,121,28,"#627381",4),wn(h,121,25,t,5,2.35,2.36+(c<0?vn:o)*4.72);let u=2.35+(c<0?vn:o)*4.72;bn(h,121,h+20*Math.cos(u),121+20*Math.sin(u),Ze,4)}else for(let u=0;u<13;u++)Ke(h-10,190-u*12,20,8,u<(c<0?vn:o)*13?t:"#48535d");ce(c<0?"POT":"NITRO",h,30,c<0?20:15,t,"center"),ce(Math.round((c<0?vn:o)*100),h,215,22,Ze,"center")}for(let c of[48,86,113])wn(r,s,c,t+"76",2);for(let c=0;c<32;c++){let h=c*Mn/32,u=Math.sin(h),f=-Math.cos(h);bn(r+u*105,s+f*105,r+u*112,s+f*112,t,2)}if(bn(r-111,s,r+111,s,t+"65"),bn(r,s-111,r,s+111,t+"65"),ce("\u25B2",r,s,28,Ze,"center"),q)for(let c of q.trial?q.trial.course.gates.slice(q.trial.index,q.trial.index+3):[...q.planes,...q.king<0?[q.crown]:[]]){if(n.i===c.i||c.out||c.dead)continue;let h=$e(c).sub(n).applyAxisAngle(new In(0,1,0),-n.yaw);h.y=0,h.multiplyScalar(.052).clampLength(0,107);let u=q.trial?c===q.trial.course.gates[q.trial.index]:c.i===q.king||c.i===void 0;wn(r+h.x,s+h.z,u?10:6,u?Qe:q.trial?nt:Nl,6)}I_.tex.needsUpdate=!0}function ep(){return Oe?oe.left?"GAT. DIR.":"GAT. ESQ.":Ps&&!Cs?"SEGURE":Cs?"LT":"MOUSE DIR."}function D_(n,e){if(q.trial)return K_(n,e);let t=q.king===cn,i=q.planes[q.king]||q.crown,r=Qt(i,n),s=Be,a=e||!oe.third?Fn:Fn-66;e||(be.shadowColor="#00111e",be.shadowBlur=5),wn(s,a,19,nt,2),wn(s,a,2,Ze);for(let x of[-1,1])bn(s+x*12,a,s+x*31,a,nt,2);if(n.vx!=null&&n.speed>15&&!Ts&&!Xn&&!Wn){let x=Va(n).applyQuaternion(Wt(n).invert());e||x.applyQuaternion(oo.quaternion.clone().invert()).applyQuaternion(Ft.quaternion.clone().invert());let y=e?994:Fi/(2*Math.tan(Ft.fov*Math.PI/360));if(x.z<-.5){let S=Be-y*x.x/x.z,w=Fn+y*x.y/x.z;if(Math.hypot(S-s,w-a)>27&&w>95&&w<Fi-82){wn(S,w,7,Qe,2);for(let T of[-1,1])bn(S+T*7,w,S+T*16,w,Qe,2);bn(S,w-7,S,w-13,Qe,2)}}Math.abs(n.load-1)>.35&&ce(n.load.toFixed(1)+" G",s+52,a-36,16,Qe)}if(Xd.aim&&n.miss){let x=n.lock>=1?"TRAVADO \u2022 SOLTE PARA LAN\xC7AR":n.lock?"SEGURE \u2022 "+Math.floor(n.lock*100)+"%":Pl.id>=0&&Qt(n,q.planes[Pl.id])>=850?"APROXIME-SE \u2022 850 m":"ALINHE A MIRA \u2022 AT\xC9 850 m";Ke(s-173,a+44,346,33,"#03162bea"),ce(x,s,a+61,19,n.lock>=1?Qe:Ze,"center")}if(n.lock&&wn(s,a,36,Qe,5,-Math.PI/2,-Math.PI/2+Mn*n.lock),e||!Ts&&!Xn&&!Wn){be.save(),be.translate(s,a),be.globalAlpha*=ye(Math.cos(n.pitch)*4,0,1),be.rotate(-n.bank);let x=ye(n.pitch*145,-108,108);for(let y of[-1,1]){bn(y*52,x,y*121,x,"#85fff5c9",1.5),bn(y*121,x,y*121,x+7,"#85fff5c9",1.5);for(let S=-1;S<=1;S+=2)bn(y*73,x+35*S,y*91,x+35*S,"#85fff5aa",1.5)}be.restore()}let o=t?"VOC\xCA \xC9 O REI":q.king<0?"COROA LIVRE":i.name.toUpperCase();Ke(Be-189,18,378,56,"#041b2ce6"),ce(o,Be-173,47,22,Qe),ce(Qd(q.left),Be+167,47,30,Ze,"right");let l=q.planes[Pl.id],c=(x,y,S)=>{let w=$e(x).sub(n).applyQuaternion(Wt(n).invert());e||w.applyQuaternion(oo.quaternion.clone().invert()).sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let T=e?960*1.16/1.12:Fi/(2*Math.tan(Ft.fov*Math.PI/360)),C=w.x*T/Math.max(1,-w.z),b=-w.y*T/Math.max(1,-w.z);w.z>=0&&y&&(C=(w.x>=0?1:-1)*Ct,b=Fi*.4);let M=Math.max(Math.abs(C)/(Be-76),Math.abs(b)/(Fn-110),1);if(M>1&&!y)return;let R=Be+C/M,O=Fn+b/M,D=x===l?"#66ffad":y?Qe:x.type!==void 0?nt:Nl;if(M>1)be.save(),be.translate(R,O),be.rotate(Math.atan2(b,C)),be.fillStyle=Qe,be.beginPath(),be.moveTo(16,0),be.lineTo(-11,-11),be.lineTo(-5,0),be.lineTo(-11,11),be.fill(),be.restore();else{let N=y?20:13;for(let G of[-1,1])bn(R+G*N,O-8,R+G*N,O+8,D,2),bn(R+G*N,O-8,R+G*(N-6),O-8,D,2)}S&&ce(S,R,O-27,18,D,"center")};if(q.time>1)for(let x of q.boxes)!x.cd&&Qt(x,n)<475&&Si(n).dot($e(x).sub(n).normalize())>.86&&c(x,!1,Vc[x.type]);if(!t&&q.time>1&&i!==l&&c(i,!0,Math.round(r)+" m"),l){c(l,!0,"");let x=e?147:182;Ke(Be-222,x-17,444,34,"#041b2cee"),ce("SEGUINDO  \u2022  "+l.name+"  \u2022  "+Math.round(Qt(n,l))+" m",Be,x,20,"#66ffad","center")}if(!Ts&&!Xn&&!Wn){let x=.91,y=l;if(!l){for(let S of q.planes)if(!S.dead&&!S.out&&S!==n&&Qt(S,n)<1040){let w=Si(n).dot($e(S).sub(n).normalize());w>x&&(y=S,x=w)}}if(y){let S=$e(y).sub(n).addScaledVector(Va(y),y.speed*Qt(y,n)/900).applyQuaternion(Wt(n).invert());e||S.sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let w=e?994:Fi/(2*Math.tan(Ft.fov*Math.PI/360));if(S.z<0){let T=Be-S.x*w/S.z,C=Fn+S.y*w/S.z;wn(T,C,8,"#f8ffbe",2),wn(T,C,2,"#f8ffbe")}}}for(let x of q.planes)!x.out&&!x.dead&&x!==l&&x.i!==cn&&x.i!==q.king&&Qt(x,n)<1800&&c(x,!1,Qt(x,n)<700?x.name:"");let h=q.shots.some(x=>x.target===cn)?"\u26A0 M\xCDSSIL":n.hot?"RESFRIANDO":$e(n).length()>3510?"DOMO \u2022 RETORNE":n.shield?"ESCUDO":n.boost?"IMPULSO":n.heal?"REPARANDO":n.stall&&!n.dead?"ESTOL \u2022 ALIVIE E ACELERE":n.speed<46&&n.age>5?"ACELERE":n.protect?"PROTE\xC7\xC3O DE SA\xCDDA":"";h&&ce(h,Be,e?106:145,21,n.protect?nt:Nl,"center");let u=e?435:oe.third?Fi-48:105,f=Oe?"A":Ps&&!Cs?"ITEM":Cs?"RB":"ESPA\xC7O",d=n.item>0?Vc[n.item].toUpperCase():"SEM ITEM",g=n.miss?"M\xCDSSIL \xD71":"SEM M\xCDSSIL";for(let[x,y,S,w]of[[Be-143,f,d,n.item>0],[Be+143,ep(),g,!!n.miss]]){let T=w?x<Be?nt:Qe:As;Ke(x-139,u-22,278,44,"#031729ec"),Ke(x-139,u-22,4,44,T),ce(y+"  \u2022  "+S,x,u,e?20:17,T,"center")}e||oe.third&&(Ke(19,21,245,103,"#061929dc"),ce(Math.round(n.speed*3.6)+" km/h",35,49,26),ce(Math.round(n.hp)+" HP",248,49,21,nt,"right"),ce("ALT "+Math.round(n.y)+" m",35,85,19,As),ce("POT "+Math.round(vn*100)+"%",248,85,19,Ze,"right"),Ke(35,105,n.heat*214,6,Qe));let v=ye(n.nitro??1,0,1),p=n.turbo?Qe:nt,m=e?Be-120:30,_=e?486:oe.third?150:54;Ke(m-10,_-18,234,36,"#051b30dd"),ce(n.turbo?"TURBO":n.exhausted?"SOLTE":"NITRO",m,_,17,p),Ke(m+72,_-4,143,8,"#375267"),Ke(m+72,_-4,143*v,8,p),q.time<1&&ce(q.time<0?Math.ceil(-q.time):"V\xC1",Be,Fn-90,62,Qe,"center"),Oe&&q.time<0&&ce("Grip para pegar \u2022 X ativa o turbo \u2022 Y abre o menu",Be,Fn+75,19,Ze,"center"),!l&&q.training&&q.time<15&&q.time>1&&ce(q.time<4?"TREINO  \u2022  ACELERE E PUXE PARA SUBIR":q.time<9?"ATRAVESSE O ALVO DOURADO":Oe?"B PERSEGUE  \u2022  SEGURE "+ep()+" AT\xC9 TRAVAR E SOLTE":"SIGA OS RIVAIS E DISPARE",Be,180,19,Ze,"center"),e||(be.shadowBlur=0)}function C3(){if(ci=[],Ps&&!Cs){let n=Object.values(Rs).find(i=>i.k==="joy"),e=n?.a||225,t=n?.b||549;wn(e,t,84,"#eaffff88",4),wn(e+(n?ye((n.x-e)/82)*82:0),t+(n?ye((n.y-t)/82)*82:0),31,"#b5efffab",12),Ke(37,312,34,250,"#041323a1"),Ke(42,562-250*vn,24,vn*250,nt),ce("POT",54,288,17,Ze,"center"),q.trial&&ce("\u2039   LEME   \u203A",Ct-137,533,21,Ze,"center");for(let[i,r,s,a]of[[Pl.id>=0?"SOLTAR":"SEGUIR",Ct-236,290,48],["TURBO",Ct-96,290,50],["FOGO",Ct-95,568,72],["M\xCDSSIL",Ct-240,562,57],["ITEM",Ct-94,415,52],["TROCAR",Ct-236,415,47]]){if(q.trial&&i!=="TURBO")continue;let o=Object.values(Rs).some(l=>l.k==={TURBO:"turbo",FOGO:"fire",ITEM:"use",M\u00CDSSIL:"aim",TROCAR:"swap"}[i]);i==="SOLTAR"&&(o=!0),be.fillStyle=o?"#ffce4dc0":"#051a2eb5",be.beginPath(),be.arc(r,s,a,0,Mn),be.fill(),wn(r,s,a,o?Qe:"#e1faffbb",3),ce(i,r,s,18,o?qg:Ze,"center")}}_t("II",Ct-81,18,61,48,ia,!1,!0),_t("CAM",Ct-151,18,59,48,av,!1,!0)}var j_=new _i(960,540),Kg=sn(mn,new nn(2.34,1.316),new Mt({map:j_.texture}),0,0,-1.66),ta=new xn(58,16/9,.2,15e3);Kg.visible=!1;var Od=0;function R3(n){q.shots.some(e=>e.target===cn)&&dt>Od&&(on(1220,870,.18,.29,"square"),Od=dt+.43),n.y<Cn(n.x,n.z,q?.arena)+65&&n.pitch<-.1&&dt>Od&&(on(660,340,.26,.22),Od=dt+.47),(q.time>=Hg+.048||n.dead)&&!mt&&(Hg=q.time,co.push({t:q.time,planes:q.planes.map(e=>({...e})),shots:q.shots.map(e=>({...e}))}),co.length>75&&co.shift()),n.dead&&!mt&&!q.events.some(e=>e.t==="death"&&e.i===cn&&e.id>Vd)&&U_({...$e(n),i:cn,k:-1,extra:"Impacto"});for(let e of q.events)if(e.id>Vd){Vd=e.id;let t=e.i===cn;e.t==="death"&&(t?n.dead&&!mt&&U_(e):(Kd(e),Qt(n,e)<900&&on(740,51,1.4,.65,"noise")),e.k===cn&&On("Abate  \u2022  "+q.planes[e.i].name)),e.t==="hit"&&((!t||!Oe&&oe.third)&&(Kd(e,.19),jg.impact(e,dt)),t?(on(95,25,.3,.24,"square"),G_=dt+.13):e.k===cn&&on(1250,1850,.04,.12)),e.t==="crown"&&(On(t?"Coroa capturada":q.planes[e.i].name+" pegou a coroa"),on(370,1100,.6,.26)),(e.t==="use"||e.t==="item")&&t&&(On(e.t==="use"?Vc[e.k]+" ativado":e.k===0?"M\xEDssil \u2022 segure "+ep()+" e solte":Vc[e.k]+" equipado"),on(470,1450,.33,.2)),e.t==="missile"&&t&&On("M\xEDssil lan\xE7ado"),e.t==="missile"&&e.k===cn&&on(1480,430,.71,.48,"square")}!n.dead&&mt&&(mt=null,Is=[],Ni=9,vn=oe.gasAuto?.84:0,Xn=Wn=0,Hr())}function U_(n){mt={start:dt,e:n,frames:co.slice(),boom:!1,skip:oe.noReplay},co=[],Is=[],Ni=9,Hr(),Xn=Wn=0,on(440,30,.65,.93,"noise")}function N_(n,e,t){let i=$e(n),r=Si(n).negate(),s=new In(-r.z,0,r.x);s.length()<.1&&s.set(1,0,0),s.normalize();let a=new In(0,1,0);for(let o of[e,e*.6,12])for(let l of[.72,-.72,0,1.6,-1.6,3,-3]){let c=r.clone().addScaledVector(s,l).addScaledVector(a,.34).normalize().multiplyScalar(o).add(i);if(c.y=Math.max(Cn(c.x,c.z,q.arena)+5,c.y),!Xs(c,t,q.arena)&&Cr(c,i,t,q.arena))return c}return i.addScaledVector(a,e)}function I3(){let{frames:n,e,start:t}=mt,i=Math.max(dt-t,5-pr().dead),r=n.length-1;if(r<0)return q;let s=n[r].t,a=Math.max(n[0].t,s-Math.max(0,2.65-i)**1.65*.52),o=r;for(;o>0&&n[o-1].t>=a;)o--;let l=n[Math.max(o-1,0)],c=n[o],h=ye((a-l.t)/(c.t-l.t||1),0,1),u=l.planes.map((v,p)=>{let m={...v,...$e(v).lerp(c.planes[p],h)};return ds(m,Wt(v).slerp(Wt(c.planes[p]),h)),m}),f=u[cn],d=q.patrol?Er(a):Ti;f.dead=i<2.65?0:5,f.dead&&!mt.boom&&(Kd($e(e).lerp(N_(f,34,d),.17)),mt.boom=!0,on(780,44,1.4,.84,"noise"));let g=N_(f,29+ye((i-2.1)*1.2,0,1)*26,d);return ta.position.copy(g),ta.lookAt($e(f).add(new In(0,f.dead?Math.min(7,(i-2.65)*5):0,0))),{...l,planes:u,fleet:d,time:a}}function P3(n,e,t,i,r){for(let s of n.planes){let a=ip[s.i];if(h3(s.i,s.j),a.root.position.copy(s),a.root.quaternion.copy(Wt(s)),a.root.visible=!(s.dead||s.out||t&&s.i===cn),!s.dead&&!s.out){let l=s.i===cn,c=a.controls(a.root.quaternion,s.speed,r,l?i:null);Jo(a.hull.children[0],c),l&&t&&Jo($g[s.j],c)}a.shield.visible=s.shield>0||s.protect;let o=!!(s.boost||s.turbo);a.mist.visible=o&&s.speed>281&&s.speed<360;for(let l of a.fire.children)l.userData.thrust(dt+s.i,s.speed,o);for(let l=0;l<2;l++){let{arr:c,line:h}=Jg[s.i*2+l],u=new In(...lr[s.j].tip).multiply(new In(l?1:-1,1,1)).applyQuaternion(a.root.quaternion).add(s);if(Math.abs(c[0]-u.x)+Math.abs(c[2]-u.z)>80||!h.visible)for(let f=0;f<30;f++)u.toArray(c,f*3);c.copyWithin(3,0,87),u.toArray(c),h.geometry.attributes.position.needsUpdate=!0,h.visible=a.root.visible&&s.speed>115&&(Math.abs(s.bank)>.24||o)}}}function L3(){let n=Math.min(.12,n3.getDelta());if(Yi.open&&(!Ss||Yi.waiting))return;let e=Yi.time!=null?1/30:n;dt+=e;let t=Ss,i=t?t.cmd:T3(e);if(t){let C=performance.now();t.start??=C;let b=Yi.time??(C-t.start)/1e3,M=t.seek(b);vn=i.gas,M&&Yi.time==null&&on(680,q.trial.bonus===150?1450:950,.16,.17),b>=q.trial.time&&!t.ended&&(t.ended=!0,q.trial.done==="Impacto"?(Kd($e(pr())),Yi.time==null&&on(780,44,1.4,.84,"noise")):Yi.time==null&&on(q.trial.stars?650:380,q.trial.stars?1400:115,.5,.26))}Xd=i;let r=pr(),s=Jn(),a=!s&&!tt("calibrate");if(s&&Jn()){if(jn){let C=performance.now()/1e3;dt>=Wg&&jn.readyState===1&&jn.bufferedAmount<4096&&($d({c:i,stamp:C}),Ul.record(i,C),Wg=dt+.03),Ul.frame(q,i,C,e)}else for(Gd+=e;Gd>=1/60;){if(q.trial){let C=q.trial.index;Jy(q,i),rv.sample(q);let b=Oe?qt.xr.getFrame()?.getViewerPose(qt.xr.getReferenceSpace())?.transform:null;if(uo.capture(q,i,b,mr,Wn,Xn),q.trial.index!==C&&(uo.splits.push({time:q.trial.split,bonus:q.trial.bonus}),ho&&(q.trial.delta=q.trial.split-ho.splits[C]),on(680,q.trial.bonus===150?1450:950,.16,.17),Oe))for(let M of Bl)Dh(M)}else Yf(q,[i]);Gd-=1/60}if(r.lock>=1&&!Vg&&(on(920,1530,.13,.2),Oe))for(let C of Bl)C.src?.handedness===(oe.left?"right":"left")&&Dh(C);Vg=r.lock>=1,R3(r),q.trial?.done?(x3(q.trial),mt=null,a=!0,s=!1):q.win>=0&&(Xt("score"),mt=null,a=!0,s=!1)}let o=q&&(t||s||tt("pause")||tt("calibrate")||tt("options")||tt("controls")),l=tt("calibrate"),c=o&&mt&&!mt.skip,h=l||o&&(t?!t.third:Oe||!oe.third)&&!c,u=o?jn&&s?Ul.time??q.time:q.time:dt,f=o?ka(q.arena):tt("arenas")?Qs:tt("room")?ka(Nn.arena):tt("trials")||tt("finish")?Wr:oe.arena,d=f?[]:o&&!q.patrol?Ti:Er(u),g=o?r:{...Gc(0,oe.j,"Teste"),gas:0};xi.visible=!o&&!l&&!tt("arenas"),$i.visible=!!h;let v=tt("jets");xi.visible&&Ux(xi.children[0],dt,v);let p=v||!o&&l?0:o&&(!c||Oe)?Vx(u,t?0:g.dead):1;oo.position.set(0,0,0),oo.rotation.set(0,0,0),Oe||(Ft.position.set(0,0,0),Ft.rotation.set(0,0,0));let m=!1;if(Yd.intensity=xi.visible?440:0,v)mn.position.set(0,125.55,3214),mn.rotation.set(Oe?0:-.12,0,0),xi.position.set(Oe?3.4:4.45,123.45,3200),xi.scale.setScalar([1,.874,.875,.91][oe.j]),xi.rotation.set(-.06,2.21+Uh+.11*Math.sin(dt*.33),.035,"YXZ");else if(tt("arenas"))mn.position.set(50,990,3100),mn.rotation.set(Oe?0:-.23,0,0);else if(xi.visible)mn.position.set(0,f?1180:790,1400),mn.rotation.set(Oe?0:-.165,0,0),xi.position.copy(mn.position).add(new In(Oe?3.45:4.38,Oe?0:.39,Oe?-16:-13.78).applyQuaternion(mn.quaternion)),xi.scale.setScalar([1,.874,.875,.91][oe.j]),xi.rotation.set(-.47,2.21+Uh+.11*Math.sin(dt*.33),.39,"YXZ");else{let C=c&&Oe||mt?.skip?{...g,...Pr(cn),q:null,pitch:0,bank:0}:g;if(mn.position.copy(C),mn.quaternion.copy(Wt(C)),!h&&!Oe&&!c){Ft.position.set(0,4.9,18);let b=Ft.position.clone().applyQuaternion(mn.quaternion);for(let M=.1;M<=1.01;M+=.1)if(Xs($e(g).addScaledVector(b,M),d,q.arena)){Ft.position.multiplyScalar(Math.max(.04,M-.12)),M<.55&&(m=!0);break}Ft.rotation.x=-.147}t&&h?(Ft.position.copy(t.position),Ft.quaternion.copy(t.rotation)):!Oe&&(Ts||Wn||Xn)&&oo.rotation.set(Xn,Wn,0,"YXZ")}h&&(Fh(),fr.rotation.set((i.pitch||0)*.46,0,-(i.roll||0)*.46),Fl.position.z+=.117-vn*.234,E3(g),be=P_.x,be.clearRect(0,0,960,600),Oe&&s&&!mt||t&&!t.ended?(Ct=960,Fi=600,Be=480,Fn=300,D_(r,!0)):l&&(wn(480,300,18,nt),ce("POSI\xC7\xC3O NEUTRA",480,244,18,nt,"center")),P_.tex.needsUpdate=!0);let _=!!o&&!mt?.skip,x=_?c?I3():q:null;if(_)P3(x,dt,h||m||t?.ended&&q.trial.done==="Impacto",c?null:i,c?x.time:u),c&&!Oe&&(mn.position.copy(ta.position),mn.quaternion.copy(ta.quaternion));else{for(let C of ip)C.root.visible=!1;for(let C of Jg)C.line.visible=!1}if(p3(_&&q.trial,dt),m3(_&&q.trial&&!c&&!r.dead?ho:null,u,r,Dl),Cl.visible=!!_&&!q.trial&&!c&&(q.king!==cn||!h),Fg.visible=!!_&&!q.trial&&!c&&q.king<0,Cl.visible){let C=q.planes[q.king]||q.crown;Cl.position.copy(C),Cl.position.y+=q.king>=0?21:Math.sin(dt*2)*4,Cl.scale.setScalar(q.king>=0?.46:1),Cl.rotation.y=dt,Fg.position.copy(C),Fg.position.y+=325}H_.forEach((C,b)=>{C.visible=!!_&&!q.trial&&!q.boxes[b].cd,C.visible&&(C.position.copy(q.boxes[b]),C.rotation.y=dt,C.position.y+=Math.sin(dt*2+b)*3)});let y=c?ta.position:Ft.getWorldPosition(new In),S=B_(y,x?.planes,cn,g.j,o?u:dt,p,v,xi);xi.visible||(Yd.intensity=S*188);let w=c&&x.fleet||d,T=c?x.time:u;if(zd(dt,mn.position,x?x.planes:null,w,T,f),jg(x,y,dt,h,cn),f3(e,c?ta.position:mn.position),Fy(s||t&&Yi.time==null&&!t.ended?r:null,q,i,oe.volume,oe.effects,oe.engines),Kg.visible=!1,Zi.m.visible=!1,c&&Oe){let C=qt.getRenderTarget();try{qt.xr.enabled=!1,zd(dt,ta.position,void 0,w,T,f),qt.setRenderTarget(j_),qt.render(Bn,ta)}finally{qt.setRenderTarget(C),qt.xr.enabled=!0,zd(dt,mn.position,void 0,w,T,f)}Kg.visible=!0}be=Oe?Zi.x:F_,Ct=Oe?1280:zn.width,Fi=720,Be=Ct/2,Fn=360,be.setTransform(1,0,0,1,0,0),be.clearRect(0,0,Ct,Fi),!Oe&&!s&&Ct<1220&&(be.scale(Ct/1220,Ct/1220),Ct=1220,Be=610),t?(!h&&!t.ended&&K_(r,!1),t.ended&&(Ke(Be-317,Fn-77,634,154,"#041928ed"),Ke(Be-317,Fn-77,634,4,Qe),ce(q.trial.done.toUpperCase(),Be,Fn-38,24,Qe,"center"),ce(cr(q.trial.time)+"    /    "+q.trial.points+" PTS",Be,Fn+4,32,Ze,"center"),ce(q.trial.course.name+"    \u2022    "+Ir[r.j],Be,Fn+48,21,nt,"center")),Ke(24,22,216,40,"#041928df"),ce("COROA DO C\xC9U",132,42,21,Qe,"center","italic 900")):l?A3():s?mt?(ci=[],Ke(Be-302,35,604,71,"#081828ee"),ce("REPLAY     /     "+(q.planes[mt.e.k]?.name||"Terreno")+"    \u2022    "+mt.e.extra,Be,71,23,Qe,"center"),_t(mt.skip?"Preparando\u2026":"Pular replay",Be-151,601,302,55,()=>{mt&&dt-mt.start>.48&&(mt.skip=!0)},!1,!0),ce((q.trial?"Resultado em ":"Decolagem em ")+Math.ceil(r.dead)+" s",Be,684,21,Ze,"center")):Oe?ci=[]:(D_(r,!1),C3(),G_>dt&&(be.strokeStyle="#ff492d99",be.lineWidth=24,be.strokeRect(0,0,Ct,Fi))):_3(),!t&&dt<Gg&&!mt&&(Ke(Be-230,509,460,45,"#081b2dfa"),ce(V_,Be,532,21,Qe,"center")),Oe&&(Zi.m.visible=!s||!!mt||dt<Gg,Zi.m.visible&&(Zi.tex.needsUpdate=!0)),k_(!t&&!Oe&&oe.cinema,oe.ultra,!h,!o&&!h),t&&Yi.frame(qt.domElement,zn,t.elapsed,t.duration),Oe||!oe.motion||!s||mt||r.dead?Ud=0:(Ud+=((r.turbo||r.boost?1:0)-Ud)*(1-Math.exp(-e*9)),s3(Ud,h))}d3().catch(n=>{zl("msg").textContent=n.message,console.error(n)});})();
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
