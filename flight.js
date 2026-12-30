(()=>{var $M=Object.defineProperty;var Hv=(n,e)=>{for(var t in e)$M(n,t,{get:e[t],enumerable:!0})};var Do=["Azul","Laranja"],nr=["#55dfff","#ff924b"],Fp=n=>n.mode==="squad"?"Esquadr\xE3o":n.mode==="last"?"\xDAltimo Sobrevivente":n.shared?"Tempo herdado":"5 min seguidos",ir=(n,e,t)=>n.mode==="squad"&&n.teams[e.i]===n.teams[t.i],Cr=n=>!n.out&&!n.dead,Op=(n,e)=>n.planes.filter(t=>Cr(t)&&(n.mode==="last"||ir(n,n.planes[e],t))&&t.i!==e);function Wv(n,e){if(e!=="squad"&&e!=="last")return;n.mode=e,n.teams=[],n.planes.filter(i=>!i.out).sort((i,r)=>Number(i.bot)-Number(r.bot)).forEach((i,r)=>n.teams[i.i]=r%2),n.points=[0,0],n.radius=4e3}function Xv(n){return n>60?2200+1800*Math.min(1,Math.max(0,(n-150)/30)):450+1750*Math.max(0,n)/60}var os=n=>Math.hypot(n.x,n.y,n.z);function Bp(n,e){return(n.dead?1:0)-(e.dead?1:0)||(e.fell||0)-(n.fell||0)||e.kills-n.kills||e.integrity-n.integrity||os(n)-os(e)||n.i-e.i}function qv(n,e){let t=n.planes.filter(Cr);if(n.mode==="last"){if(t.length>1&&n.left>0)return;let i=n.planes.filter(r=>!r.out);for(let r of i)r.integrity=Math.max(0,r.hp)/e[r.j];n.win=i.sort(Bp)[0]?.i??0,n.result=t.length===1?"Sobreviv\xEAncia":t.length?"Tempo esgotado":"Queda simult\xE2nea"}else{let i=new Set(t.map(s=>n.teams[s.i]));if(i.size===2&&n.left>0)return;let r=n.points[0]-n.points[1];n.winner=i.size===1?[...i][0]:r===0?-1:r>0?0:1,n.result=i.size===1?"Elimina\xE7\xE3o total":i.size?"Tempo esgotado":"Queda simult\xE2nea",n.win=n.planes.find(s=>!s.out&&n.teams[s.i]===n.winner)?.i??0}}var U1=0,Em=1,N1=2;var Cm=1,df=2,Or=3,cr=0,bn=1,Pt=2,As=0,Ia=1,yi=2,Rm=3,Im=4,F1=5,ea=100,O1=101,B1=102,z1=103,k1=104,V1=200,G1=201,H1=202,W1=203,Yu=204,Zu=205,X1=206,q1=207,Y1=208,Z1=209,K1=210,j1=211,$1=212,J1=213,Q1=214,pf=0,mf=1,gf=2,Pa=3,vf=4,xf=5,yf=6,_f=7,Mf=0,ex=1,tx=2,Es=0,nx=1,ix=2,rx=3,sx=4,ax=5,ox=6,lx=7,mm="attached",cx="detached",Pm=300,Ya=301,Za=302,cl=303,bf=304,Kc=306,vi=1e3,Pr=1001,Qo=1002,Fn=1003,wf=1004;var Ka=1005;var Xt=1006,hl=1007;var fi=1008,Lm=1008,Hi=1009,Dm=1010,Um=1011,ul=1012,Sf=1013,sa=1014,Wi=1015,Br=1016,Tf=1017,Af=1018,ja=1020,Nm=35902,Fm=1021,Om=1022,_i=1023,Bm=1024,zm=1025,Ra=1026,La=1027,fl=1028,Ef=1029,jc=1030,Cf=1031;var Rf=1033,$c=33776,Jc=33777,Qc=33778,eh=33779,If=35840,Pf=35841,Lf=35842,Df=35843,Uf=36196,Nf=37492,Ff=37496,Of=37808,Bf=37809,zf=37810,kf=37811,Vf=37812,Gf=37813,Hf=37814,Wf=37815,Xf=37816,qf=37817,Yf=37818,Zf=37819,Kf=37820,jf=37821,th=36492,$f=36494,Jf=36495,km=36283,Qf=36284,ed=36285,td=36286;var Da=2300,Ua=2301,qu=2302,gm=2400,vm=2401,xm=2402,hx=2500;var Vm=0,nh=1,dl=2,ux=3200,fx=3201;var nd=0,dx=1,Cs="",rn="srgb",Qn="srgb-linear",bc="linear",jt="srgb";var Ca=7680;var ym=519,px=512,mx=513,gx=514,Gm=515,vx=516,xx=517,yx=518,_x=519,Ku=35044,Mi=35048;var Hm="300 es",Lr=2e3,wc=2001;var vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yv=1234567,$o=Math.PI/180,Na=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function Wm(n,e){return(n%e+e)%e}function JM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function QM(n,e,t){return n!==e?(t-n)/(e-n):0}function Mc(n,e,t){return(1-t)*n+t*e}function eb(n,e,t,i){return Mc(n,e,1-Math.exp(-t*i))}function tb(n,e=1){return e-Math.abs(Wm(n,e*2)-e)}function nb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ib(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sb(n,e){return n+Math.random()*(e-n)}function ab(n){return n*(.5-Math.random())}function ob(n){n!==void 0&&(Yv=n);let e=Yv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lb(n){return n*$o}function cb(n){return n*Na}function hb(n){return(n&n-1)===0&&n!==0}function ub(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function db(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:$o,RAD2DEG:Na,generateUUID:lr,clamp:ut,euclideanModulo:Wm,mapLinear:JM,inverseLerp:QM,lerp:Mc,damp:eb,pingpong:tb,smoothstep:nb,smootherstep:ib,randInt:rb,randFloat:sb,randFloatSpread:ab,seededRandom:ob,degToRad:lb,radToDeg:cb,isPowerOfTwo:hb,ceilPowerOfTwo:ub,floorPowerOfTwo:fb,setQuaternionFromProperEuler:db,normalize:Kt,denormalize:or},De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],_=r[1],x=r[4],y=r[7],S=r[2],w=r[5],T=r[8];return s[0]=a*v+o*_+l*S,s[3]=a*m+o*x+l*w,s[6]=a*p+o*y+l*T,s[1]=c*v+h*_+u*S,s[4]=c*m+h*x+u*w,s[7]=c*p+h*y+u*T,s[2]=f*v+d*_+g*S,s[5]=f*m+d*x+g*w,s[8]=f*p+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zp.makeScale(e,t)),this}rotate(e){return this.premultiply(zp.makeRotation(-e)),this}translate(e,t){return this.premultiply(zp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zp=new lt;function Xm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mx(){let n=el("canvas");return n.style.display="block",n}var Zv={};function aa(n){n in Zv||(Zv[n]=!0,console.warn(n))}function bx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function wx(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Kv=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jv=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pb(){let n={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(r.r=Jo(r.r),r.g=Jo(r.g),r.b=Jo(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cs?bc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qn]:{primaries:e,whitePoint:i,transfer:bc,toXYZ:Kv,fromXYZ:jv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:Kv,fromXYZ:jv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Mt=pb();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Uo,ju=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Uo===void 0&&(Uo=el("canvas")),Uo.width=e.width,Uo.height=e.height;let i=Uo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Uo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=el("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gs(t[i]/255)*255):t[i]=gs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mb=0,tl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(kp(r[a].image)):s.push(kp(r[a]))}else s=kp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function kp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ju.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gb=0,Ln=class n extends vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pr,r=Pr,s=Xt,a=fi,o=_i,l=Hi,c=n.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=lr(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Pm;Ln.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,S=(p+1)/2,w=(h+f)/4,T=(u+v)/4,E=(g+m)/4;return x>y&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=T/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=T/s,r=E/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$u=class extends vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ln(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends $u{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sc=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),w=Math.atan2(S,p*_);m=Math.sin(m*w)/S,o=Math.sin(o*w)/S}let y=o*_;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($v.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($v.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vp.copy(this).projectOnVector(e),this.sub(Vp)}reflect(e){return this.sub(Vp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vp=new I,$v=new wt,ei=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rr):rr.fromBufferAttribute(s,a),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mu.copy(i.boundingBox)),mu.applyMatrix4(e.matrixWorld),this.union(mu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hc),gu.subVectors(this.max,hc),No.subVectors(e.a,hc),Fo.subVectors(e.b,hc),Oo.subVectors(e.c,hc),Zs.subVectors(Fo,No),Ks.subVectors(Oo,Fo),Sa.subVectors(No,Oo);let t=[0,-Zs.z,Zs.y,0,-Ks.z,Ks.y,0,-Sa.z,Sa.y,Zs.z,0,-Zs.x,Ks.z,0,-Ks.x,Sa.z,0,-Sa.x,-Zs.y,Zs.x,0,-Ks.y,Ks.x,0,-Sa.y,Sa.x,0];return!Gp(t,No,Fo,Oo,gu)||(t=[1,0,0,0,1,0,0,0,1],!Gp(t,No,Fo,Oo,gu))?!1:(vu.crossVectors(Zs,Ks),t=[vu.x,vu.y,vu.z],Gp(t,No,Fo,Oo,gu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ls=[new I,new I,new I,new I,new I,new I,new I,new I],rr=new I,mu=new ei,No=new I,Fo=new I,Oo=new I,Zs=new I,Ks=new I,Sa=new I,hc=new I,gu=new I,vu=new I,Ta=new I;function Gp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ta.fromArray(n,s);let o=r.x*Math.abs(Ta.x)+r.y*Math.abs(Ta.y)+r.z*Math.abs(Ta.z),l=e.dot(Ta),c=t.dot(Ta),h=i.dot(Ta);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vb=new ei,uc=new I,Hp=new I,li=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uc.subVectors(e,this.center);let t=uc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(uc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uc.copy(e.center).add(Hp)),this.expandByPoint(uc.copy(e.center).sub(Hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},cs=new I,Wp=new I,xu=new I,js=new I,Xp=new I,yu=new I,qp=new I,ta=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wp.copy(e).add(t).multiplyScalar(.5),xu.copy(t).sub(e).normalize(),js.copy(this.origin).sub(Wp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xu),o=js.dot(this.direction),l=-js.dot(xu),c=js.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wp).addScaledVector(xu,f),d}intersectSphere(e,t){cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),r=cs.dot(cs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,r,s){Xp.subVectors(t,e),yu.subVectors(i,e),qp.crossVectors(Xp,yu);let a=this.direction.dot(qp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;js.subVectors(this.origin,e);let l=o*this.direction.dot(yu.crossVectors(js,yu));if(l<0)return null;let c=o*this.direction.dot(Xp.cross(js));if(c<0||l+c>a)return null;let h=-o*js.dot(qp);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,i,r,s,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Bo.setFromMatrixColumn(e,0).length(),s=1/Bo.setFromMatrixColumn(e,1).length(),a=1/Bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xb,e,yb)}lookAt(e,t,i){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),$s.crossVectors(i,Ci),$s.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),$s.crossVectors(i,Ci)),$s.normalize(),_u.crossVectors(Ci,$s),r[0]=$s.x,r[4]=_u.x,r[8]=Ci.x,r[1]=$s.y,r[5]=_u.y,r[9]=Ci.y,r[2]=$s.z,r[6]=_u.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],x=i[7],y=i[11],S=i[15],w=r[0],T=r[4],E=r[8],M=r[12],b=r[1],R=r[5],B=r[9],D=r[13],F=r[2],W=r[6],H=r[10],X=r[14],q=r[3],Z=r[7],ie=r[11],ce=r[15];return s[0]=a*w+o*b+l*F+c*q,s[4]=a*T+o*R+l*W+c*Z,s[8]=a*E+o*B+l*H+c*ie,s[12]=a*M+o*D+l*X+c*ce,s[1]=h*w+u*b+f*F+d*q,s[5]=h*T+u*R+f*W+d*Z,s[9]=h*E+u*B+f*H+d*ie,s[13]=h*M+u*D+f*X+d*ce,s[2]=g*w+v*b+m*F+p*q,s[6]=g*T+v*R+m*W+p*Z,s[10]=g*E+v*B+m*H+p*ie,s[14]=g*M+v*D+m*X+p*ce,s[3]=_*w+x*b+y*F+S*q,s[7]=_*T+x*R+y*W+S*Z,s[11]=_*E+x*B+y*H+S*ie,s[15]=_*M+x*D+y*X+S*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*f+i*c*f+r*o*d-i*l*d)+v*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*h-s*l*h)+m*(+t*c*u-t*o*d-s*a*u+i*a*d+s*o*h-i*c*h)+p*(-r*o*h-t*l*u+t*o*f+r*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,S=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,w=t*_+i*x+r*y+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*T,e[2]=(o*m*s-v*l*s+v*r*c-i*m*c-o*r*p+i*l*p)*T,e[3]=(u*l*s-o*f*s-u*r*c+i*f*c+o*r*d-i*l*d)*T,e[4]=x*T,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*T,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*T,e[7]=(a*f*s-h*l*s+h*r*c-t*f*c-a*r*d+t*l*d)*T,e[8]=y*T,e[9]=(g*u*s-h*v*s-g*i*d+t*v*d+h*i*p-t*u*p)*T,e[10]=(a*v*s-g*o*s+g*i*c-t*v*c-a*i*p+t*o*p)*T,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*d-t*o*d)*T,e[12]=S*T,e[13]=(h*v*r-g*u*r+g*i*f-t*v*f-h*i*m+t*u*m)*T,e[14]=(g*o*r-a*v*r-g*i*l+t*v*l+a*i*m-t*o*m)*T,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*f+t*o*f)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,v=a*h,m=a*u,p=o*u,_=l*c,x=l*h,y=l*u,S=i.x,w=i.y,T=i.z;return r[0]=(1-(v+p))*S,r[1]=(d+y)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(f+p))*w,r[6]=(m+_)*w,r[7]=0,r[8]=(g+x)*T,r[9]=(m-_)*T,r[10]=(1-(f+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Bo.set(r[0],r[1],r[2]).length(),a=Bo.set(r[4],r[5],r[6]).length(),o=Bo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],sr.copy(this);let c=1/s,h=1/a,u=1/o;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=h,sr.elements[5]*=h,sr.elements[6]*=h,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Lr){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(o===Lr)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===wc)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Lr){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),f=(t+e)*c,d=(i+r)*h,g,v;if(o===Lr)g=(a+s)*u,v=-2*u;else if(o===wc)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bo=new I,sr=new We,xb=new I(0,0,0),yb=new I(1,1,1),$s=new I,_u=new I,Ci=new I,Jv=new We,Qv=new wt,Mn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qv.setFromEuler(this),this.setFromQuaternion(Qv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_b=0,e1=new I,zo=new wt,hs=new We,Mu=new I,fc=new I,Mb=new I,bb=new wt,t1=new I(1,0,0),n1=new I(0,1,0),i1=new I(0,0,1),r1={type:"added"},wb={type:"removed"},ko={type:"childadded",child:null},Yp={type:"childremoved",child:null},Ot=class n extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Mn,i=new wt,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new lt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.multiply(zo),this}rotateOnWorldAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.premultiply(zo),this}rotateX(e){return this.rotateOnAxis(t1,e)}rotateY(e){return this.rotateOnAxis(n1,e)}rotateZ(e){return this.rotateOnAxis(i1,e)}translateOnAxis(e,t){return e1.copy(e).applyQuaternion(this.quaternion),this.position.add(e1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(t1,e)}translateY(e){return this.translateOnAxis(n1,e)}translateZ(e){return this.translateOnAxis(i1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mu.copy(e):Mu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),fc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(fc,Mu,this.up):hs.lookAt(Mu,fc,this.up),this.quaternion.setFromRotationMatrix(hs),r&&(hs.extractRotation(r.matrixWorld),zo.setFromRotationMatrix(hs),this.quaternion.premultiply(zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r1),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wb),Yp.child=e,this.dispatchEvent(Yp),Yp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r1),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fc,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fc,bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new I(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ar=new I,us=new I,Zp=new I,fs=new I,Vo=new I,Go=new I,s1=new I,Kp=new I,jp=new I,$p=new I,Jp=new gt,Qp=new gt,em=new gt,Ir=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ar.subVectors(e,t),r.cross(ar);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ar.subVectors(r,t),us.subVectors(i,t),Zp.subVectors(e,t);let a=ar.dot(ar),o=ar.dot(us),l=ar.dot(Zp),c=us.dot(us),h=us.dot(Zp),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Jp.setScalar(0),Qp.setScalar(0),em.setScalar(0),Jp.fromBufferAttribute(e,t),Qp.fromBufferAttribute(e,i),em.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jp,s.x),a.addScaledVector(Qp,s.y),a.addScaledVector(em,s.z),a}static isFrontFacing(e,t,i,r){return ar.subVectors(i,t),us.subVectors(e,t),ar.cross(us).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),us.subVectors(this.a,this.b),ar.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Vo.subVectors(r,i),Go.subVectors(s,i),Kp.subVectors(e,i);let l=Vo.dot(Kp),c=Go.dot(Kp);if(l<=0&&c<=0)return t.copy(i);jp.subVectors(e,r);let h=Vo.dot(jp),u=Go.dot(jp);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vo,a);$p.subVectors(e,s);let d=Vo.dot($p),g=Go.dot($p);if(g>=0&&d<=g)return t.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Go,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return s1.subVectors(s,r),o=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(s1,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Vo,a).addScaledVector(Go,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},bu={h:0,s:0,l:0};function tm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=Wm(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=tm(a,s,e+1/3),this.g=tm(a,s,e),this.b=tm(a,s,e-1/3)}return Mt.toWorkingColorSpace(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Tx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Jo(e.r),this.g=Jo(e.g),this.b=Jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Mt.fromWorkingColorSpace(oi.copy(this),e),Math.round(ut(oi.r*255,0,255))*65536+Math.round(ut(oi.g*255,0,255))*256+Math.round(ut(oi.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,s=oi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=rn){Mt.fromWorkingColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Js),this.setHSL(Js.h+e,Js.s+t,Js.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Js),e.getHSL(bu);let i=Mc(Js.h,bu.h,t),r=Mc(Js.s,bu.s,t),s=Mc(Js.l,bu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new be;be.NAMES=Tx;var Sb=0,ci=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=Ia,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Zu,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(i.blending=this.blending),this.side!==cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yu&&(i.blendSrc=this.blendSrc),this.blendDst!==Zu&&(i.blendDst=this.blendDst),this.blendEquation!==ea&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=Tb();function Tb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Ab(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ut(n,-65504,65504),ps.floatView[0]=n;let e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function Eb(n){let e=n>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(n&1023)]+ps.exponentTable[e],ps.floatView[0]}var Tc=class{static toHalfFloat(e){return Ab(e)}static fromHalfFloat(e){return Eb(e)}},Pn=new I,wu=new De,Cb=0,vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wu.fromBufferAttribute(this,t),wu.applyMatrix3(e),this.setXY(t,wu.x,wu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=or(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=or(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=or(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ku&&(e.usage=this.usage),e}};var Ac=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ec=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rb=0,ki=new We,nm=new Ot,Ho=new I,Ri=new ei,dc=new ei,Hn=new I,Bt=class n extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Ec:Ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,i){return ki.makeTranslation(e,t,i),this.applyMatrix4(ki),this}scale(e,t,i){return ki.makeScale(e,t,i),this.applyMatrix4(ki),this}lookAt(e){return nm.lookAt(e),nm.updateMatrix(),this.applyMatrix4(nm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];dc.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors(Ri.min,dc.min),Ri.expandByPoint(Hn),Hn.addVectors(Ri.max,dc.max),Ri.expandByPoint(Hn)):(Ri.expandByPoint(dc.min),Ri.expandByPoint(dc.max))}Ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hn.fromBufferAttribute(o,c),l&&(Ho.fromBufferAttribute(e,c),Hn.add(Ho)),r=Math.max(r,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,f=new De,d=new De,g=new De,v=new I,m=new I;function p(E,M,b){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[E].add(v),o[M].add(v),o[b].add(v),l[E].add(m),l[M].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,M=_.length;E<M;++E){let b=_[E],R=b.start,B=b.count;for(let D=R,F=R+B;D<F;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new I,y=new I,S=new I,w=new I;function T(E){S.fromBufferAttribute(r,E),w.copy(S);let M=o[E];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(w,M);let R=y.dot(l[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,R)}for(let E=0,M=_.length;E<M;++E){let b=_[E],R=b.start,B=b.count;for(let D=R,F=R+B;D<F;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new vt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},a1=new We,Aa=new ta,Su=new li,o1=new I,Tu=new I,Au=new I,Eu=new I,im=new I,Cu=new I,l1=new I,Ru=new I,st=class extends Ot{constructor(e=new Bt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Cu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(im.fromBufferAttribute(u,e),a?Cu.addScaledVector(im,h):Cu.addScaledVector(im.sub(t),h))}t.add(Cu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Su.copy(i.boundingSphere),Su.applyMatrix4(s),Aa.copy(e.ray).recast(e.near),!(Su.containsPoint(Aa.origin)===!1&&(Aa.intersectSphere(Su,o1)===null||Aa.origin.distanceToSquared(o1)>(e.far-e.near)**2))&&(a1.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(a1),!(i.boundingBox!==null&&Aa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Aa)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let w=o.getX(y),T=o.getX(y+1),E=o.getX(y+2);r=Iu(this,p,e,i,c,h,u,w,T,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);r=Iu(this,a,e,i,c,h,u,_,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let w=y,T=y+1,E=y+2;r=Iu(this,p,e,i,c,h,u,w,T,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,x=m+1,y=m+2;r=Iu(this,a,e,i,c,h,u,_,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ib(n,e,t,i,r,s,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===cr,o),l===null)return null;Ru.copy(o),Ru.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ru);return c<t.near||c>t.far?null:{distance:c,point:Ru.clone(),object:n}}function Iu(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Tu),n.getVertexPosition(l,Au),n.getVertexPosition(c,Eu);let h=Ib(n,e,t,i,Tu,Au,Eu,l1);if(h){let u=new I;Ir.getBarycoord(l1,Tu,Au,Eu,u),r&&(h.uv=Ir.getInterpolatedAttribute(r,o,l,c,u,new De)),s&&(h.uv1=Ir.getInterpolatedAttribute(s,o,l,c,u,new De)),a&&(h.normal=Ir.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Ir.getNormal(Tu,Au,Eu,f.normal),h.face=f,h.barycoord=u}return h}var Vi=class n extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(v,m,p,_,x,y,S,w,T,E,M){let b=y/T,R=S/E,B=y/2,D=S/2,F=w/2,W=T+1,H=E+1,X=0,q=0,Z=new I;for(let ie=0;ie<H;ie++){let ce=ie*R-D;for(let Ne=0;Ne<W;Ne++){let Fe=Ne*b-B;Z[v]=Fe*_,Z[m]=ce*x,Z[p]=F,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ne/T),u.push(1-ie/E),X+=1}}for(let ie=0;ie<E;ie++)for(let ce=0;ce<T;ce++){let Ne=f+ce+W*ie,Fe=f+ce+W*(ie+1),z=f+(ce+1)+W*(ie+1),$=f+(ce+1)+W*ie;l.push(Ne,Fe,$),l.push(Fe,z,$),q+=6}o.addGroup(d,q,M),d+=q,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $a(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function di(n){let e={};for(let t=0;t<n.length;t++){let i=$a(n[t]);for(let r in i)e[r]=i[r]}return e}function Pb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Ax={clone:$a,merge:di},Lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lb,this.fragmentShader=Db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$a(e.uniforms),this.uniformsGroups=Pb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Cc=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Lr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new I,c1=new De,h1=new De,_n=class extends Cc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,c1,h1),t.subVectors(h1,c1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wo=-90,Xo=1,Ju=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(Wo,Xo,e,t);r.layers=this.layers,this.add(r);let s=new _n(Wo,Xo,e,t);s.layers=this.layers,this.add(s);let a=new _n(Wo,Xo,e,t);a.layers=this.layers,this.add(a);let o=new _n(Wo,Xo,e,t);o.layers=this.layers,this.add(o);let l=new _n(Wo,Xo,e,t);l.layers=this.layers,this.add(l);let c=new _n(Wo,Xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Lr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rc=class extends Ln{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ya,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qu=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:$a(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:As});s.uniforms.tEquirect.value=t;let a=new st(r,s),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=Xt),new Ju(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},pn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ub={type:"move"},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ub)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ic=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gi=new I,na=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=or(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=or(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=or(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=or(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ia=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qo,pc=new I,Yo=new I,Zo=new I,Ko=new De,mc=new De,Ex=new We,Pu=new I,gc=new I,Lu=new I,u1=new De,rm=new De,f1=new De,Oa=class extends Ot{constructor(e=new ia){if(super(),this.isSprite=!0,this.type="Sprite",qo===void 0){qo=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fa(t,5);qo.setIndex([0,1,2,0,2,3]),qo.setAttribute("position",new na(i,3,0,!1)),qo.setAttribute("uv",new na(i,2,3,!1))}this.geometry=qo,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yo.setFromMatrixScale(this.matrixWorld),Ex.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yo.multiplyScalar(-Zo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Du(Pu.set(-.5,-.5,0),Zo,a,Yo,r,s),Du(gc.set(.5,-.5,0),Zo,a,Yo,r,s),Du(Lu.set(.5,.5,0),Zo,a,Yo,r,s),u1.set(0,0),rm.set(1,0),f1.set(1,1);let o=e.ray.intersectTriangle(Pu,gc,Lu,!1,pc);if(o===null&&(Du(gc.set(-.5,.5,0),Zo,a,Yo,r,s),rm.set(0,1),o=e.ray.intersectTriangle(Pu,Lu,gc,!1,pc),o===null))return;let l=e.ray.origin.distanceTo(pc);l<e.near||l>e.far||t.push({distance:l,point:pc.clone(),uv:Ir.getInterpolation(pc,Pu,gc,Lu,u1,rm,f1,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Du(n,e,t,i,r,s){Ko.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(mc.x=s*Ko.x-r*Ko.y,mc.y=r*Ko.x+s*Ko.y):mc.copy(Ko),n.copy(e),n.x+=mc.x,n.y+=mc.y,n.applyMatrix4(Ex)}var d1=new I,p1=new gt,m1=new gt,Nb=new I,g1=new We,Uu=new I,sm=new li,v1=new We,am=new ta,Pc=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mm,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Uu),this.boundingBox.expandByPoint(Uu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Uu),this.boundingSphere.expandByPoint(Uu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sm.copy(this.boundingSphere),sm.applyMatrix4(r),e.ray.intersectsSphere(sm)!==!1&&(v1.copy(r).invert(),am.copy(e.ray).applyMatrix4(v1),!(this.boundingBox!==null&&am.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,am)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;p1.fromBufferAttribute(r.attributes.skinIndex,e),m1.fromBufferAttribute(r.attributes.skinWeight,e),d1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=m1.getComponent(s);if(a!==0){let o=p1.getComponent(s);g1.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Nb.copy(d1).applyMatrix4(g1),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},sl=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Ln{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Fn,h=Fn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x1=new We,Fb=new We,Lc=class n{constructor(e=[],t=[]){this.uuid=lr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new We;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Fb;x1.multiplyMatrices(o,t[s]),x1.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new hi(t,e,e,_i,Wi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new sl),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},ti=class extends vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jo=new We,y1=new We,Nu=[],_1=new ei,Ob=new We,vc=new st,xc=new li,Wn=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ob)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jo),_1.copy(e.boundingBox).applyMatrix4(jo),this.boundingBox.union(_1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jo),xc.copy(e.boundingSphere).applyMatrix4(jo),this.boundingSphere.union(xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(i),e.ray.intersectsSphere(xc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jo),y1.multiplyMatrices(i,jo),vc.matrixWorld=y1,vc.raycast(e,Nu);for(let a=0,o=Nu.length;a<o;a++){let l=Nu[a];l.instanceId=s,l.object=this,t.push(l)}Nu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,fl,Wi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},om=new I,Bb=new I,zb=new lt,Rr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=om.subVectors(i,t).cross(Bb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(om),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zb.getNormalMatrix(e),r=this.coplanarPoint(om).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ea=new li,Fu=new I,al=class{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Lr){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],_=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,m-d,y-p).normalize(),i[1].setComponents(l+s,f+c,m+d,y+p).normalize(),i[2].setComponents(l+a,f+h,m+g,y+_).normalize(),i[3].setComponents(l-a,f-h,m-g,y-_).normalize(),i[4].setComponents(l-o,f-u,m-v,y-x).normalize(),t===Lr)i[5].setComponents(l+o,f+u,m+v,y+x).normalize();else if(t===wc)i[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ea)}intersectsSprite(e){return Ea.center.set(0,0,0),Ea.radius=.7071067811865476,Ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ea)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Fu.x=r.normal.x>0?e.max.x:e.min.x,Fu.y=r.normal.y>0?e.max.y:e.min.y,Fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ys=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ef=new I,tf=new I,M1=new We,yc=new ta,Ou=new li,lm=new I,b1=new I,_s=class extends Ot{constructor(e=new Bt,t=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ef.fromBufferAttribute(t,r-1),tf.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ef.distanceTo(tf);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ou.copy(i.boundingSphere),Ou.applyMatrix4(r),Ou.radius+=s,e.ray.intersectsSphere(Ou)===!1)return;M1.copy(r).invert(),yc.copy(e.ray).applyMatrix4(M1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),x=Bu(this,e,yc,l,p,_,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=Bu(this,e,yc,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=Bu(this,e,yc,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Bu(this,e,yc,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bu(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(ef.fromBufferAttribute(o,r),tf.fromBufferAttribute(o,s),t.distanceSqToSegment(ef,tf,lm,b1)>i)return;lm.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lm);if(!(c<e.near||c>e.far))return{distance:c,point:b1.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var w1=new I,S1=new I,Ba=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)w1.fromBufferAttribute(t,r),S1.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+w1.distanceTo(S1);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dc=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ol=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T1=new We,_m=new ta,zu=new li,ku=new I,Uc=class extends Ot{constructor(e=new Bt,t=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zu.copy(i.boundingSphere),zu.applyMatrix4(r),zu.radius+=s,e.ray.intersectsSphere(zu)===!1)return;T1.copy(r).invert(),_m.copy(e.ray).applyMatrix4(T1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);ku.fromBufferAttribute(u,m),A1(ku,m,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)ku.fromBufferAttribute(u,g),A1(ku,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function A1(n,e,t,i,r,s,a){let o=_m.distanceSqToPoint(n);if(o<t){let l=new I;_m.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nc=class extends Ln{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Fn,this.minFilter=Fn,this.generateMipmaps=!1,this.needsUpdate=!0}};var xi=class extends Ln{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends Ln{constructor(e,t,i,r,s,a,o,l,c,h=Ra){if(h!==Ra&&h!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ra&&(i=sa),i===void 0&&h===La&&(i=ja),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nf=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new De:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],s=[],a=[],o=new I,l=new We;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ut(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ym(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Vu=new I,cm=new Ym,hm=new Ym,um=new Ym,ka=class extends nf{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Vu.subVectors(r[0],r[1]).add(r[0]),c=Vu);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Vu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),cm.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),hm.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),um.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(cm.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hm.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),um.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(cm.calc(l),hm.calc(l),um.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Gi=class n extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(d,2));function _(){let y=new I,S=new I,w=0,T=(t-e)/i;for(let E=0;E<=s;E++){let M=[],b=E/s,R=b*(t-e)+e;for(let B=0;B<=r;B++){let D=B/r,F=D*l+o,W=Math.sin(F),H=Math.cos(F);S.x=R*W,S.y=-b*i+m,S.z=R*H,u.push(S.x,S.y,S.z),y.set(W,T,H).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-b),M.push(g++)}v.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let b=v[M][E],R=v[M+1][E],B=v[M+1][E+1],D=v[M][E+1];(e>0||M!==0)&&(h.push(b,R,D),w+=3),(t>0||M!==s-1)&&(h.push(R,B,D),w+=3)}c.addGroup(p,w,0),p+=w}function x(y){let S=g,w=new De,T=new I,E=0,M=y===!0?e:t,b=y===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let B=0;B<=r;B++){let F=B/r*l+o,W=Math.cos(F),H=Math.sin(F);T.x=M*H,T.y=m*b,T.z=M*W,u.push(T.x,T.y,T.z),f.push(0,b,0),w.x=W*.5+.5,w.y=H*.5*b+.5,d.push(w.x,w.y),g++}for(let B=0;B<r;B++){let D=S+B,F=R+B;y===!0?h.push(F,F+1,D):h.push(F+1,F,D),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class n extends Gi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fc=class n extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new I,y=new I,S=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],y),d(t[w+2],S),l(x,y,S,_)}function l(_,x,y,S){let w=S+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let M=_.clone().lerp(y,E/w),b=x.clone().lerp(y,E/w),R=w-E;for(let B=0;B<=R;B++)B===0&&E===w?T[E][B]=M:T[E][B]=M.clone().lerp(b,B/R)}for(let E=0;E<w;E++)for(let M=0;M<2*(w-E)-1;M++){let b=Math.floor(M/2);M%2===0?(f(T[E][b+1]),f(T[E+1][b]),f(T[E][b])):(f(T[E][b+1]),f(T[E+1][b+1]),f(T[E+1][b]))}}function c(_){let x=new I;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(_),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){let _=new I;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let y=m(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;a.push(y,1-S)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],y=a[_+2],S=a[_+4],w=Math.max(x,y,S),T=Math.min(x,y,S);w>.9&&T<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let _=new I,x=new I,y=new I,S=new I,w=new De,T=new De,E=new De;for(let M=0,b=0;M<s.length;M+=9,b+=6){_.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),w.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),S.copy(_).add(x).add(y).divideScalar(3);let R=m(S);v(w,b+0,_,R),v(T,b+2,x,R),v(E,b+4,y,R)}}function v(_,x,y,S){S<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Gu=new I,Hu=new I,fm=new I,Wu=new Ir,Oc=class extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos($o*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:m,c:p}=Wu;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Wu.getNormal(fm),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],S=u[x],w=Wu[h[_]],T=Wu[h[x]],E=`${y}_${S}`,M=`${S}_${y}`;M in f&&f[M]?(fm.dot(f[M].normal)<=s&&(d.push(w.x,w.y,w.z),d.push(T.x,T.y,T.z)),f[M]=null):E in f||(f[E]={index0:c[_],index1:c[x],normal:fm.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];Gu.fromBufferAttribute(o,v),Hu.fromBufferAttribute(o,m),d.push(Gu.x,Gu.y,Gu.z),d.push(Hu.x,Hu.y,Hu.z)}this.setAttribute("position",new It(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Bc=class n extends Fc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zc=class n extends Fc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sn=class n extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let x=0;x<c;x++){let y=x*u-s;g.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+c*p,y=_+c*(p+1),S=_+1+c*(p+1),w=_+1+c*p;d.push(x,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ga=class n extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/r,d=new I,g=new De;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let p=s+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,x=_,y=_+i+1,S=_+i+2,w=_+1;o.push(x,y,w),o.push(y,S,w)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ii=class n extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],x=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-x),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let x=h[p][_+1],y=h[p][_],S=h[p+1][_],w=h[p+1][_+1];(p!==0||a>0)&&d.push(x,y,w),(p!==i-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ra=class n extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,_=(r+1)*d+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ui=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},kc=class extends ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rf=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sf=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xu(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vb(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function E1(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function Cx(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}var Ms=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},af=class extends Ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gm,endingEnd:gm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vm:s=e,o=2*t-i;break;case xm:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vm:a=e,l=2*i-t;break;case xm:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==o;++S)s[S]=p*a[h+S]+_*a[c+S]+x*a[l+S]+y*a[u+S];return s}},of=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},lf=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xu(t,this.TimeBufferType),this.values=Xu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xu(e.times,Array),values:Xu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new af(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case qu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&kb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ua;var bs=class extends Pi{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Da;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Pi{};Vc.prototype.ValueTypeName="color";var Dr=class extends Pi{};Dr.prototype.ValueTypeName="number";var cf=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)wt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ur=class extends Pi{InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Pi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Da;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Pi{};Nr.prototype.ValueTypeName="vector";var Gc=class{constructor(e="",t=-1,i=[],r=hx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=lr(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Hb(i[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Pi.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Vb(l);l=E1(l,1,h),c=E1(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Dr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];Cx(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new Dr(".morphTargetInfluence["+v+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";i(Nr,d+".position",f,"pos",r),i(Ur,d+".quaternion",f,"rot",r),i(Nr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Gb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return Nr;case"color":return Vc;case"quaternion":return Ur;case"bool":case"boolean":return bs;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Hb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gb(n.type);if(n.times===void 0){let t=[],i=[];Cx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ms={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},hf=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Rx=new hf,Fr=class{constructor(e){this.manager=e!==void 0?e:Rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},Mm=class extends Error{constructor(e,t){super(e),this.response=t}},ll=class extends Fr{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ms.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:i,onError:r});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ds[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,T=h.length;w<T;w++){let E=h[w];E.onProgress&&E.onProgress(S)}p.enqueue(y),_()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Mm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ms.add(e,c);let h=ds[e];delete ds[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete ds[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uf=class extends Fr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ms.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=el("img");function l(){h(),ms.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ha=class extends Fr{constructor(e){super(e)}load(e,t,i,r){let s=new Ln,a=new uf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Wa=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hc=class extends Wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dm=new We,C1=new I,R1=new I,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;C1.setFromMatrixPosition(e.matrixWorld),t.position.copy(C1),R1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(R1),t.updateMatrixWorld(),dm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dm),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bm=class extends Wc{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Na*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xc=class extends Wa{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new bm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},I1=new We,_c=new I,pm=new I,wm=class extends Wc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),_c.setFromMatrixPosition(e.matrixWorld),i.position.copy(_c),pm.copy(i.position),pm.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(pm),i.updateMatrixWorld(),r.makeTranslation(-_c.x,-_c.y,-_c.z),I1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I1)}},Xa=class extends Wa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hr=class extends Cc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sm=class extends Wc{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Sm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ts=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qc=class extends Fr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ms.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ms.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ms.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ms.add(e,l),s.manager.itemStart(e)}};var ff=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},Yc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=P1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=P1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function P1(){return performance.now()}var Zm="\\[\\]\\.:\\/",Wb=new RegExp("["+Zm+"]","g"),Km="[^"+Zm+"]",Xb="[^"+Zm.replace("\\.","")+"]",qb=/((?:WC+[\/:])*)/.source.replace("WC",Km),Yb=/(WCOD+)?/.source.replace("WCOD",Xb),Zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Km),Kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Km),jb=new RegExp("^"+qb+Yb+Zb+Kb+"$"),$b=["material","materials","bones","map"],Tm=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wb,"")}static parseTrackName(e){let t=jb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);$b.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Tm;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FC=new Float32Array(1);var L1=new We,Zc=class{constructor(e,t,i=0,r=1/0){this.ray=new ta(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return L1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(L1),this}intersectObject(e,t=!0,i=[]){return Am(e,this,i,t),i.sort(D1),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Am(e[r],this,i,t);return i.sort(D1),i}};function D1(n,e){return n.distance-e.distance}function Am(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Am(s[a],e,t,!0)}}function jm(n,e,t,i){let r=Jb(i);switch(t){case Fm:return n*e;case Bm:return n*e;case zm:return n*e*2;case fl:return n*e/r.components*r.byteLength;case Ef:return n*e/r.components*r.byteLength;case jc:return n*e*2/r.components*r.byteLength;case Cf:return n*e*2/r.components*r.byteLength;case Om:return n*e*3/r.components*r.byteLength;case _i:return n*e*4/r.components*r.byteLength;case Rf:return n*e*4/r.components*r.byteLength;case $c:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pf:case Df:return Math.max(n,16)*Math.max(e,8)/4;case If:case Lf:return Math.max(n,8)*Math.max(e,8)/2;case Uf:case Nf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ff:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Of:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case th:case $f:case Jf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case km:case Qf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ed:case td:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jb(n){switch(n){case Hi:case Dm:return{byteLength:1,components:1};case ul:case Um:case Br:return{byteLength:2,components:1};case Tf:case Af:return{byteLength:2,components:4};case sa:case Sf:case Wi:return{byteLength:4,components:1};case Nm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Qx(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ew(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var tw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nw=`#ifdef USE_ALPHAHASH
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
#endif`,iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ow=`#ifdef USE_AOMAP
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
#endif`,lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cw=`#ifdef USE_BATCHING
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
#endif`,hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pw=`#ifdef USE_IRIDESCENCE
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
#endif`,mw=`#ifdef USE_BUMPMAP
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
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_w=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ww=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sw=`#define PI 3.141592653589793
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
} // validated`,Tw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dw=`#ifdef USE_ENVMAP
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
#endif`,Uw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gw=`#ifdef USE_GRADIENTMAP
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
}`,Hw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ww=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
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
#endif`,Yw=`#ifdef USE_ENVMAP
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
#endif`,Zw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jw=`PhysicalMaterial material;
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
#endif`,Qw=`struct PhysicalMaterial {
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
}`,eS=`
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
#endif`,tS=`#if defined( RE_IndirectDiffuse )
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hS=`#if defined( USE_POINTS_UV )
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
#endif`,uS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wS=`#ifdef USE_NORMALMAP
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
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ES=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,US=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zS=`float getShadowMask() {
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
}`,kS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,GS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,WS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,KS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`#include <common>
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
}`,o2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,c2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,v2=`#define LAMBERT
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
}`,x2=`#define MATCAP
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
}`,y2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,M2=`#define NORMAL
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
}`,b2=`#define PHONG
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
}`,w2=`#define PHONG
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
}`,S2=`#define STANDARD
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
}`,T2=`#define STANDARD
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
}`,A2=`#define TOON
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
}`,E2=`#define TOON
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
}`,C2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:tw,alphahash_pars_fragment:nw,alphamap_fragment:iw,alphamap_pars_fragment:rw,alphatest_fragment:sw,alphatest_pars_fragment:aw,aomap_fragment:ow,aomap_pars_fragment:lw,batching_pars_vertex:cw,batching_vertex:hw,begin_vertex:uw,beginnormal_vertex:fw,bsdfs:dw,iridescence_fragment:pw,bumpmap_pars_fragment:mw,clipping_planes_fragment:gw,clipping_planes_pars_fragment:vw,clipping_planes_pars_vertex:xw,clipping_planes_vertex:yw,color_fragment:_w,color_pars_fragment:Mw,color_pars_vertex:bw,color_vertex:ww,common:Sw,cube_uv_reflection_fragment:Tw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:Ew,displacementmap_vertex:Cw,emissivemap_fragment:Rw,emissivemap_pars_fragment:Iw,colorspace_fragment:Pw,colorspace_pars_fragment:Lw,envmap_fragment:Dw,envmap_common_pars_fragment:Uw,envmap_pars_fragment:Nw,envmap_pars_vertex:Fw,envmap_physical_pars_fragment:Yw,envmap_vertex:Ow,fog_vertex:Bw,fog_pars_vertex:zw,fog_fragment:kw,fog_pars_fragment:Vw,gradientmap_pars_fragment:Gw,lightmap_pars_fragment:Hw,lights_lambert_fragment:Ww,lights_lambert_pars_fragment:Xw,lights_pars_begin:qw,lights_toon_fragment:Zw,lights_toon_pars_fragment:Kw,lights_phong_fragment:jw,lights_phong_pars_fragment:$w,lights_physical_fragment:Jw,lights_physical_pars_fragment:Qw,lights_fragment_begin:eS,lights_fragment_maps:tS,lights_fragment_end:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:aS,map_fragment:oS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:hS,metalnessmap_fragment:uS,metalnessmap_pars_fragment:fS,morphinstance_vertex:dS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:gS,morphtarget_vertex:vS,normal_fragment_begin:xS,normal_fragment_maps:yS,normal_pars_fragment:_S,normal_pars_vertex:MS,normal_vertex:bS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:TS,clearcoat_pars_fragment:AS,iridescence_pars_fragment:ES,opaque_fragment:CS,packing:RS,premultiplied_alpha_fragment:IS,project_vertex:PS,dithering_fragment:LS,dithering_pars_fragment:DS,roughnessmap_fragment:US,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:FS,shadowmap_pars_vertex:OS,shadowmap_vertex:BS,shadowmask_pars_fragment:zS,skinbase_vertex:kS,skinning_pars_vertex:VS,skinning_vertex:GS,skinnormal_vertex:HS,specularmap_fragment:WS,specularmap_pars_fragment:XS,tonemapping_fragment:qS,tonemapping_pars_fragment:YS,transmission_fragment:ZS,transmission_pars_fragment:KS,uv_pars_fragment:jS,uv_pars_vertex:$S,uv_vertex:JS,worldpos_vertex:QS,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:r2,cube_frag:s2,depth_vert:a2,depth_frag:o2,distanceRGBA_vert:l2,distanceRGBA_frag:c2,equirect_vert:h2,equirect_frag:u2,linedashed_vert:f2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:v2,meshmatcap_vert:x2,meshmatcap_frag:y2,meshnormal_vert:_2,meshnormal_frag:M2,meshphong_vert:b2,meshphong_frag:w2,meshphysical_vert:S2,meshphysical_frag:T2,meshtoon_vert:A2,meshtoon_frag:E2,points_vert:C2,points_frag:R2,shadow_vert:I2,shadow_frag:P2,sprite_vert:L2,sprite_frag:D2},de={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},zr={basic:{uniforms:di([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:di([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:di([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:di([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:di([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:di([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:di([de.points,de.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:di([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:di([de.common,de.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:di([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:di([de.sprite,de.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:di([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:di([de.lights,de.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};zr.physical={uniforms:di([zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var id={r:0,b:0,g:0},Ja=new Mn,U2=new We;function N2(n,e,t,i,r,s,a){let o=new be(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,S=g(x);S===null?p(o,l):S&&S.isColor&&(p(S,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Kc)?(h===void 0&&(h=new st(new Vi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:$a(zr.backgroundCube.uniforms),vertexShader:zr.backgroundCube.vertexShader,fragmentShader:zr.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ja.copy(y.backgroundRotation),Ja.x*=-1,Ja.y*=-1,Ja.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ja.y*=-1,Ja.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U2.makeRotationFromEuler(Ja)),h.material.toneMapped=Mt.getTransfer(S.colorSpace)!==jt,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new st(new sn(2,2),new Ut({name:"BackgroundMaterial",uniforms:$a(zr.background.uniforms),vertexShader:zr.background.vertexShader,fragmentShader:zr.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(S.colorSpace)!==jt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(id,qm(n)),i.buffers.color.setClear(id.r,id.g,id.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m,dispose:_}}function F2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(b,R,B,D,F){let W=!1,H=u(D,B,R);s!==H&&(s=H,c(s.object)),W=d(b,D,B,F),W&&g(b,D,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(b,R,B,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,R,B){let D=B.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let W=F[R.id];W===void 0&&(W={},F[R.id]=W);let H=W[D];return H===void 0&&(H=f(l()),W[D]=H),H}function f(b){let R=[],B=[],D=[];for(let F=0;F<t;F++)R[F]=0,B[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,R,B,D){let F=s.attributes,W=R.attributes,H=0,X=B.getAttributes();for(let q in X)if(X[q].location>=0){let ie=F[q],ce=W[q];if(ce===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function g(b,R,B,D){let F={},W=R.attributes,H=0,X=B.getAttributes();for(let q in X)if(X[q].location>=0){let ie=W[q];ie===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),F[q]=ce,H++}s.attributes=F,s.attributesNum=H,s.index=D}function v(){let b=s.newAttributes;for(let R=0,B=b.length;R<B;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let B=s.newAttributes,D=s.enabledAttributes,F=s.attributeDivisors;B[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),F[b]!==R&&(n.vertexAttribDivisor(b,R),F[b]=R)}function _(){let b=s.newAttributes,R=s.enabledAttributes;for(let B=0,D=R.length;B<D;B++)R[B]!==b[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function x(b,R,B,D,F,W,H){H===!0?n.vertexAttribIPointer(b,R,B,F,W):n.vertexAttribPointer(b,R,B,D,F,W)}function y(b,R,B,D){v();let F=D.attributes,W=B.getAttributes(),H=R.defaultAttributeValues;for(let X in W){let q=W[X];if(q.location>=0){let Z=F[X];if(Z===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let ie=Z.normalized,ce=Z.itemSize,Ne=e.get(Z);if(Ne===void 0)continue;let Fe=Ne.buffer,z=Ne.type,$=Ne.bytesPerElement,ne=z===n.INT||z===n.UNSIGNED_INT||Z.gpuType===Sf;if(Z.isInterleavedBufferAttribute){let J=Z.data,fe=J.stride,pe=Z.offset;if(J.isInstancedInterleavedBuffer){for(let _e=0;_e<q.locationSize;_e++)p(q.location+_e,J.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<q.locationSize;_e++)m(q.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let _e=0;_e<q.locationSize;_e++)x(q.location+_e,ce/q.locationSize,z,ie,fe*$,(pe+ce/q.locationSize*_e)*$,ne)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<q.locationSize;J++)p(q.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<q.locationSize;J++)m(q.location+J);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let J=0;J<q.locationSize;J++)x(q.location+J,ce/q.locationSize,z,ie,ce*$,ce/q.locationSize*J*$,ne)}}else if(H!==void 0){let ie=H[X];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(q.location,ie);break;case 3:n.vertexAttrib3fv(q.location,ie);break;case 4:n.vertexAttrib4fv(q.location,ie);break;default:n.vertexAttrib1fv(q.location,ie)}}}}_()}function S(){E();for(let b in i){let R=i[b];for(let B in R){let D=R[B];for(let F in D)h(D[F].object),delete D[F];delete R[B]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let B in R){let D=R[B];for(let F in D)h(D[F].object),delete D[F];delete R[B]}delete i[b.id]}function T(b){for(let R in i){let B=i[R];if(B[b.id]===void 0)continue;let D=B[b.id];for(let F in D)h(D[F].object),delete D[F];delete B[b.id]}}function E(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function O2(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function B2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Hi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wi&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function z2(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Rr,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,x=_*4,y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function k2(n){let e=new WeakMap;function t(a,o){return o===cl?a.mapping=Ya:o===bf&&(a.mapping=Za),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===cl||o===bf)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qu(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ml=4,Ix=[.125,.215,.35,.446,.526,.582],to=20,$m=new hr,Px=new be,Jm=null,Qm=0,e0=0,t0=!1,eo=(1+Math.sqrt(5))/2,pl=1/eo,Lx=[new I(-eo,pl,0),new I(eo,pl,0),new I(-pl,0,eo),new I(pl,0,eo),new I(0,eo,-pl),new I(0,eo,pl),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],V2=new I,ad=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=V2}=s;Jm=this._renderer.getRenderTarget(),Qm=this._renderer.getActiveCubeFace(),e0=this._renderer.getActiveMipmapLevel(),t0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ux(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jm,Qm,e0),this._renderer.xr.enabled=t0,e.scissorTest=!1,rd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ya||e.mapping===Za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jm=this._renderer.getRenderTarget(),Qm=this._renderer.getActiveCubeFace(),e0=this._renderer.getActiveMipmapLevel(),t0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Br,format:_i,colorSpace:Qn,depthBuffer:!1},r=Dx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dx(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G2(s)),this._blurMaterial=H2(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,$m)}_sceneToCubeUV(e,t,i,r,s){let l=new _n(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Px),u.toneMapping=Es,u.autoClear=!1;let g=new St({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),v=new st(new Vi,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Px),m=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let y=this._cubeSize;rd(r,x*y,_>2?y:0,y,y),u.setRenderTarget(r),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ya||e.mapping===Za;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ux());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;rd(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$m)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lx[(r-s-1)%Lx.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*to-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):to;m>to&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${to}`);let p=[],_=0;for(let T=0;T<to;++T){let E=T/v,M=Math.exp(-E*E/2);p.push(M),T===0?_+=M:T<m&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let y=this._sizeLods[r],S=3*y*(r>x-ml?r-x+ml:0),w=4*(this._cubeSize-y);rd(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,$m)}};function G2(n){let e=[],t=[],i=[],r=n,s=n-ml+1+Ix.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ml?l=Ix[a-n+ml-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,E=w>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(M,v*g*w),x.set(f,m*g*w);let b=[w,w,w,w,w,w];y.set(b,p*g*w)}let S=new Bt;S.setAttribute("position",new vt(_,v)),S.setAttribute("uv",new vt(x,m)),S.setAttribute("faceIndex",new vt(y,p)),e.push(S),r>ml&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dx(n,e,t){let i=new Si(n,e,t);return i.texture.mapping=Kc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rd(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H2(n,e,t){let i=new Float32Array(to),r=new I(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:to,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:u0(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Ux(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:u0(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Nx(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:u0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function u0(){return`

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
	`}function W2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===cl||l===bf,h=l===Ya||l===Za;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ad(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new ad(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function X2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&aa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function q2(n,e,t,i){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let S=_[x+0],w=_[x+1],T=_[x+2];f.push(S,w,w,T,T,S)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let S=x+0,w=x+1,T=x+2;f.push(S,w,w,T,T,S)}}else return;let m=new(Xm(f)?Ec:Ac)(f,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Y2(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function K2(n,e,t){let i=new WeakMap,r=new gt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),T=new Sc(w,y,S,u);T.type=Wi,T.needsUpdate=!0;let E=x*4;for(let b=0;b<u;b++){let R=m[b],B=p[b],D=_[b],F=y*S*4*b;for(let W=0;W<R.count;W++){let H=W*E;d===!0&&(r.fromBufferAttribute(R,W),w[F+H+0]=r.x,w[F+H+1]=r.y,w[F+H+2]=r.z,w[F+H+3]=0),g===!0&&(r.fromBufferAttribute(B,W),w[F+H+4]=r.x,w[F+H+5]=r.y,w[F+H+6]=r.z,w[F+H+7]=0),v===!0&&(r.fromBufferAttribute(D,W),w[F+H+8]=r.x,w[F+H+9]=r.y,w[F+H+10]=r.z,w[F+H+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:T,size:new De(y,S)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function j2(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var ey=new Ln,Fx=new za(1,1),ty=new Sc,ny=new nl,iy=new Rc,Ox=[],Bx=[],zx=new Float32Array(16),kx=new Float32Array(9),Vx=new Float32Array(4);function vl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ox[r];if(s===void 0&&(s=new Float32Array(r),Ox[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function On(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ld(n,e){let t=Bx[e];t===void 0&&(t=new Int32Array(e),Bx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function eT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function tT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;Vx.set(i),n.uniformMatrix2fv(this.addr,!1,Vx),Bn(t,i)}}function nT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;kx.set(i),n.uniformMatrix3fv(this.addr,!1,kx),Bn(t,i)}}function iT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;zx.set(i),n.uniformMatrix4fv(this.addr,!1,zx),Bn(t,i)}}function rT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function aT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function oT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function lT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function hT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function uT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function fT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Fx.compareFunction=Gm,s=Fx):s=ey,t.setTexture2D(e||s,r)}function dT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ny,r)}function pT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||iy,r)}function mT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ty,r)}function gT(n){switch(n){case 5126:return $2;case 35664:return J2;case 35665:return Q2;case 35666:return eT;case 35674:return tT;case 35675:return nT;case 35676:return iT;case 5124:case 35670:return rT;case 35667:case 35671:return sT;case 35668:case 35672:return aT;case 35669:case 35673:return oT;case 5125:return lT;case 36294:return cT;case 36295:return hT;case 36296:return uT;case 35678:case 36198:case 36298:case 36306:case 35682:return fT;case 35679:case 36299:case 36307:return dT;case 35680:case 36300:case 36308:case 36293:return pT;case 36289:case 36303:case 36311:case 36292:return mT}}function vT(n,e){n.uniform1fv(this.addr,e)}function xT(n,e){let t=vl(e,this.size,2);n.uniform2fv(this.addr,t)}function yT(n,e){let t=vl(e,this.size,3);n.uniform3fv(this.addr,t)}function _T(n,e){let t=vl(e,this.size,4);n.uniform4fv(this.addr,t)}function MT(n,e){let t=vl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bT(n,e){let t=vl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wT(n,e){let t=vl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ST(n,e){n.uniform1iv(this.addr,e)}function TT(n,e){n.uniform2iv(this.addr,e)}function AT(n,e){n.uniform3iv(this.addr,e)}function ET(n,e){n.uniform4iv(this.addr,e)}function CT(n,e){n.uniform1uiv(this.addr,e)}function RT(n,e){n.uniform2uiv(this.addr,e)}function IT(n,e){n.uniform3uiv(this.addr,e)}function PT(n,e){n.uniform4uiv(this.addr,e)}function LT(n,e,t){let i=this.cache,r=e.length,s=ld(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ey,s[a])}function DT(n,e,t){let i=this.cache,r=e.length,s=ld(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ny,s[a])}function UT(n,e,t){let i=this.cache,r=e.length,s=ld(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||iy,s[a])}function NT(n,e,t){let i=this.cache,r=e.length,s=ld(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ty,s[a])}function FT(n){switch(n){case 5126:return vT;case 35664:return xT;case 35665:return yT;case 35666:return _T;case 35674:return MT;case 35675:return bT;case 35676:return wT;case 5124:case 35670:return ST;case 35667:case 35671:return TT;case 35668:case 35672:return AT;case 35669:case 35673:return ET;case 5125:return CT;case 36294:return RT;case 36295:return IT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return LT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return NT}}var i0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gT(t.type)}},r0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FT(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},n0=/(\w+)(\])?(\[|\.)?/g;function Gx(n,e){n.seq.push(e),n.map[e.id]=e}function OT(n,e,t){let i=n.name,r=i.length;for(n0.lastIndex=0;;){let s=n0.exec(i),a=n0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Gx(t,c===void 0?new i0(o,n,e):new r0(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new s0(o),Gx(t,u)),t=u}}}var gl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);OT(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Hx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var BT=37297,zT=0;function kT(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Wx=new lt;function VT(n){Mt._getMatrix(Wx,Mt.workingColorSpace,n);let e=`mat3( ${Wx.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case bc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kT(n.getShaderSource(e),a)}else return r}function GT(n,e){let t=VT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function HT(n,e){let t;switch(e){case nx:t="Linear";break;case ix:t="Reinhard";break;case rx:t="Cineon";break;case sx:t="ACESFilmic";break;case ox:t="AgX";break;case lx:t="Neutral";break;case ax:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sd=new I;function WT(){Mt.getLuminanceCoefficients(sd);let n=sd.x.toFixed(4),e=sd.y.toFixed(4),t=sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ih).join(`
`)}function qT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ih(n){return n!==""}function qx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZT=/^[ \t]*#include +<([\w\d./]+)>/gm;function a0(n){return n.replace(ZT,jT)}var KT=new Map;function jT(n,e){let t=ft[e];if(t===void 0){let i=KT.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return a0(t)}var $T=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zx(n){return n.replace($T,JT)}function JT(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function QT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Or&&(e="SHADOWMAP_TYPE_VSM"),e}function eA(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ya:case Za:e="ENVMAP_TYPE_CUBE";break;case Kc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tA(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Za&&(e="ENVMAP_MODE_REFRACTION"),e}function nA(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case ex:e="ENVMAP_BLENDING_MIX";break;case tx:e="ENVMAP_BLENDING_ADD";break}return e}function iA(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function rA(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=QT(t),c=eA(t),h=tA(t),u=nA(t),f=iA(t),d=XT(t),g=qT(s),v=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ih).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ih).join(`
`),p.length>0&&(p+=`
`)):(m=[Kx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ih).join(`
`),p=[Kx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?ft.tonemapping_pars_fragment:"",t.toneMapping!==Es?HT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,GT("linearToOutputTexel",t.outputColorSpace),WT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ih).join(`
`)),a=a0(a),a=qx(a,t),a=Yx(a,t),o=a0(o),o=qx(o,t),o=Yx(o,t),a=Zx(a),o=Zx(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+m+a,y=_+p+o,S=Hx(r,r.VERTEX_SHADER,x),w=Hx(r,r.FRAGMENT_SHADER,y);r.attachShader(v,S),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(R){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(S).trim(),F=r.getShaderInfoLog(w).trim(),W=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,S,w);else{let X=Xx(r,S,"vertex"),q=Xx(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||F==="")&&(H=!1);H&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}r.deleteShader(S),r.deleteShader(w),E=new gl(r,v),M=YT(r,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,BT)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zT++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var sA=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new l0(e),t.set(e,i)),i}},l0=class{constructor(e){this.id=sA++,this.code=e,this.usedTimes=0}};function aA(n,e,t,i,r,s,a){let o=new il,l=new o0,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,B,D){let F=B.fog,W=D.geometry,H=M.isMeshStandardMaterial?B.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),q=X&&X.mapping===Kc?X.image.height:null,Z=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=ie!==void 0?ie.length:0,Ne=0;W.morphAttributes.position!==void 0&&(Ne=1),W.morphAttributes.normal!==void 0&&(Ne=2),W.morphAttributes.color!==void 0&&(Ne=3);let Fe,z,$,ne;if(Z){let Zt=zr[Z];Fe=Zt.vertexShader,z=Zt.fragmentShader}else Fe=M.vertexShader,z=M.fragmentShader,l.update(M),$=l.getVertexShaderID(M),ne=l.getFragmentShaderID(M);let J=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,ot=!!M.map,xt=!!M.matcap,nt=!!X,N=!!M.aoMap,pi=!!M.lightMap,pt=!!M.bumpMap,yt=!!M.normalMap,Oe=!!M.displacementMap,Yt=!!M.emissiveMap,Be=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,Y=M.clearcoat>0,re=M.dispersion>0,oe=M.iridescence>0,te=M.sheen>0,ze=M.transmission>0,ve=A&&!!M.anisotropyMap,Re=Y&&!!M.clearcoatMap,Ct=Y&&!!M.clearcoatNormalMap,he=Y&&!!M.clearcoatRoughnessMap,Ie=oe&&!!M.iridescenceMap,et=oe&&!!M.iridescenceThicknessMap,it=te&&!!M.sheenColorMap,Pe=te&&!!M.sheenRoughnessMap,Tt=!!M.specularMap,ht=!!M.specularColorMap,nn=!!M.specularIntensityMap,k=ze&&!!M.transmissionMap,me=ze&&!!M.thicknessMap,Q=!!M.gradientMap,se=!!M.alphaMap,we=M.alphaTest>0,Me=!!M.alphaHash,ct=!!M.extensions,fn=Es;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(fn=n.toneMapping);let si={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:z,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qn,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:xt,envMap:nt,envMapMode:nt&&X.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:pi,bumpMap:pt,normalMap:yt,displacementMap:f&&Oe,emissiveMap:Yt,normalMapObjectSpace:yt&&M.normalMapType===dx,normalMapTangentSpace:yt&&M.normalMapType===nd,metalnessMap:Be,roughnessMap:L,anisotropy:A,anisotropyMap:ve,clearcoat:Y,clearcoatMap:Re,clearcoatNormalMap:Ct,clearcoatRoughnessMap:he,dispersion:re,iridescence:oe,iridescenceMap:Ie,iridescenceThicknessMap:et,sheen:te,sheenColorMap:it,sheenRoughnessMap:Pe,specularMap:Tt,specularColorMap:ht,specularIntensityMap:nn,transmission:ze,transmissionMap:k,thicknessMap:me,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Ia&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:we,alphaHash:Me,combine:M.combine,mapUv:ot&&v(M.map.channel),aoMapUv:N&&v(M.aoMap.channel),lightMapUv:pi&&v(M.lightMap.channel),bumpMapUv:pt&&v(M.bumpMap.channel),normalMapUv:yt&&v(M.normalMap.channel),displacementMapUv:Oe&&v(M.displacementMap.channel),emissiveMapUv:Yt&&v(M.emissiveMap.channel),metalnessMapUv:Be&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:ve&&v(M.anisotropyMap.channel),clearcoatMapUv:Re&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:it&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(M.sheenRoughnessMap.channel),specularMapUv:Tt&&v(M.specularMap.channel),specularColorMapUv:ht&&v(M.specularColorMap.channel),specularIntensityMapUv:nn&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:me&&v(M.thicknessMap.channel),alphaMapUv:se&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(ot||se),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:fn,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===jt,decodeVideoTextureEmissive:Yt&&M.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(M.emissiveMap.colorSpace)===jt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ct&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&M.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return si.vertexUv1s=c.has(1),si.vertexUv2s=c.has(2),si.vertexUv3s=c.has(3),c.clear(),si}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(b,M),x(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let b=g[M.type],R;if(b){let B=zr[b];R=Ax.clone(B.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let B=0,D=h.length;B<D;B++){let F=h[B];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new rA(n,b,M,s),h.push(R)),R}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function oA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $x(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||lA),i.length>1&&i.sort(f||jx),r.length>1&&r.sort(f||jx)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function cA(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new $x,n.set(i,[a])):r>=s.length?(a=new $x,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function hA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new be};break;case"SpotLight":t={position:new I,direction:new I,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function uA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var fA=0;function dA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pA(n){let e=new hA,t=uA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let r=new I,s=new We,a=new We;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,x=0,y=0,S=0,w=0,T=0;c.sort(dA);for(let M=0,b=c.length;M<b;M++){let R=c[M],B=R.color,D=R.intensity,F=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*D,u+=B.g*D,f+=B.b*D;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],D);T++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=H,d++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(B).multiplyScalar(D),H.distance=F,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[v]=H;let X=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,X.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,y++}v++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(B).multiplyScalar(D),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let X=R.shadow,q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(D),H.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==x||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=x,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=T,i.version=fA++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let x=c[p];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Jx(n){let e=new pA(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function mA(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Jx(n),e.set(r,[o])):s>=a.length?(o=new Jx(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var gA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vA=`uniform sampler2D shadow_pass;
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
}`;function xA(n,e,t){let i=new al,r=new De,s=new De,a=new gt,o=new rf({depthPacking:fx}),l=new sf,c={},h=t.maxTextureSize,u={[cr]:bn,[bn]:cr,[Pt]:Pt},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:gA,fragmentShader:vA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cm;let p=this.type;this.render=function(w,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(As),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=p!==Or&&this.type===Or,F=p===Or&&this.type!==Or;for(let W=0,H=w.length;W<H;W++){let X=w[W],q=X.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let Z=q.getFrameExtents();if(r.multiply(Z),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,q.mapSize.y=s.y)),q.map===null||D===!0||F===!0){let ce=this.type!==Or?{minFilter:Fn,magFilter:Fn}:{};q.map!==null&&q.map.dispose(),q.map=new Si(r.x,r.y,ce),q.map.texture.name=X.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ie=q.getViewportCount();for(let ce=0;ce<ie;ce++){let Ne=q.getViewport(ce);a.set(s.x*Ne.x,s.y*Ne.y,s.x*Ne.z,s.y*Ne.w),B.viewport(a),q.updateMatrices(X,ce),i=q.getFrustum(),y(T,E,q.camera,X,this.type)}q.isPointLightShadow!==!0&&this.type===Or&&_(q,E),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,R)};function _(w,T){let E=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Si(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,d,v,null)}function x(w,T,E,M){let b=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=b.uuid,D=T.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let W=F[D];W===void 0&&(W=b.clone(),F[D]=W,T.addEventListener("dispose",S)),b=W}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Or?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=n.properties.get(b);B.light=E}return b}function y(w,T,E,M,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Or)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=e.update(w),F=w.material;if(Array.isArray(F)){let W=D.groups;for(let H=0,X=W.length;H<X;H++){let q=W[H],Z=F[q.materialIndex];if(Z&&Z.visible){let ie=x(w,Z,M,b);w.onBeforeShadow(n,w,T,E,D,ie,q),n.renderBufferDirect(E,null,D,ie,w,q),w.onAfterShadow(n,w,T,E,D,ie,q)}}}else if(F.visible){let W=x(w,F,M,b);w.onBeforeShadow(n,w,T,E,D,W,null),n.renderBufferDirect(E,null,D,W,w,null),w.onAfterShadow(n,w,T,E,D,W,null)}}let B=w.children;for(let D=0,F=B.length;D<F;D++)y(B[D],T,E,M,b)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var yA={[pf]:mf,[gf]:yf,[vf]:_f,[Pa]:xf,[mf]:pf,[yf]:gf,[_f]:vf,[xf]:Pa};function _A(n,e){function t(){let k=!1,me=new gt,Q=null,se=new gt(0,0,0,0);return{setMask:function(we){Q!==we&&!k&&(n.colorMask(we,we,we,we),Q=we)},setLocked:function(we){k=we},setClear:function(we,Me,ct,fn,si){si===!0&&(we*=fn,Me*=fn,ct*=fn),me.set(we,Me,ct,fn),se.equals(me)===!1&&(n.clearColor(we,Me,ct,fn),se.copy(me))},reset:function(){k=!1,Q=null,se.set(-1,0,0,0)}}}function i(){let k=!1,me=!1,Q=null,se=null,we=null;return{setReversed:function(Me){if(me!==Me){let ct=e.get("EXT_clip_control");me?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let fn=we;we=null,this.setClear(fn)}me=Me},getReversed:function(){return me},setTest:function(Me){Me?J(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Me){Q!==Me&&!k&&(n.depthMask(Me),Q=Me)},setFunc:function(Me){if(me&&(Me=yA[Me]),se!==Me){switch(Me){case pf:n.depthFunc(n.NEVER);break;case mf:n.depthFunc(n.ALWAYS);break;case gf:n.depthFunc(n.LESS);break;case Pa:n.depthFunc(n.LEQUAL);break;case vf:n.depthFunc(n.EQUAL);break;case xf:n.depthFunc(n.GEQUAL);break;case yf:n.depthFunc(n.GREATER);break;case _f:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Me}},setLocked:function(Me){k=Me},setClear:function(Me){we!==Me&&(me&&(Me=1-Me),n.clearDepth(Me),we=Me)},reset:function(){k=!1,Q=null,se=null,we=null,me=!1}}}function r(){let k=!1,me=null,Q=null,se=null,we=null,Me=null,ct=null,fn=null,si=null;return{setTest:function(Zt){k||(Zt?J(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Zt){me!==Zt&&!k&&(n.stencilMask(Zt),me=Zt)},setFunc:function(Zt,er,as){(Q!==Zt||se!==er||we!==as)&&(n.stencilFunc(Zt,er,as),Q=Zt,se=er,we=as)},setOp:function(Zt,er,as){(Me!==Zt||ct!==er||fn!==as)&&(n.stencilOp(Zt,er,as),Me=Zt,ct=er,fn=as)},setLocked:function(Zt){k=Zt},setClear:function(Zt){si!==Zt&&(n.clearStencil(Zt),si=Zt)},reset:function(){k=!1,me=null,Q=null,se=null,we=null,Me=null,ct=null,fn=null,si=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,S=null,w=null,T=new be(0,0,0),E=0,M=!1,b=null,R=null,B=null,D=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=X>=2);let Z=null,ie={},ce=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Fe=new gt().fromArray(ce),z=new gt().fromArray(Ne);function $(k,me,Q,se){let we=new Uint8Array(4),Me=n.createTexture();n.bindTexture(k,Me),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<Q;ct++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(me+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Me}let ne={};ne[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Pa),pt(!1),yt(Em),J(n.CULL_FACE),N(As);function J(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function fe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function pe(k,me){return u[k]!==me?(n.bindFramebuffer(k,me),u[k]=me,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function _e(k,me){let Q=d,se=!1;if(k){Q=f.get(me),Q===void 0&&(Q=[],f.set(me,Q));let we=k.textures;if(Q.length!==we.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,ct=we.length;Me<ct;Me++)Q[Me]=n.COLOR_ATTACHMENT0+Me;Q.length=we.length,se=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,se=!0);se&&n.drawBuffers(Q)}function ot(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let xt={[ea]:n.FUNC_ADD,[O1]:n.FUNC_SUBTRACT,[B1]:n.FUNC_REVERSE_SUBTRACT};xt[z1]=n.MIN,xt[k1]=n.MAX;let nt={[V1]:n.ZERO,[G1]:n.ONE,[H1]:n.SRC_COLOR,[Yu]:n.SRC_ALPHA,[K1]:n.SRC_ALPHA_SATURATE,[Y1]:n.DST_COLOR,[X1]:n.DST_ALPHA,[W1]:n.ONE_MINUS_SRC_COLOR,[Zu]:n.ONE_MINUS_SRC_ALPHA,[Z1]:n.ONE_MINUS_DST_COLOR,[q1]:n.ONE_MINUS_DST_ALPHA,[j1]:n.CONSTANT_COLOR,[$1]:n.ONE_MINUS_CONSTANT_COLOR,[J1]:n.CONSTANT_ALPHA,[Q1]:n.ONE_MINUS_CONSTANT_ALPHA};function N(k,me,Q,se,we,Me,ct,fn,si,Zt){if(k===As){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),k!==F1){if(k!==m||Zt!==M){if((p!==ea||y!==ea)&&(n.blendEquation(n.FUNC_ADD),p=ea,y=ea),Zt)switch(k){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case Rm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Im:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Im:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,x=null,S=null,w=null,T.set(0,0,0),E=0,m=k,M=Zt}return}we=we||me,Me=Me||Q,ct=ct||se,(me!==p||we!==y)&&(n.blendEquationSeparate(xt[me],xt[we]),p=me,y=we),(Q!==_||se!==x||Me!==S||ct!==w)&&(n.blendFuncSeparate(nt[Q],nt[se],nt[Me],nt[ct]),_=Q,x=se,S=Me,w=ct),(fn.equals(T)===!1||si!==E)&&(n.blendColor(fn.r,fn.g,fn.b,si),T.copy(fn),E=si),m=k,M=!1}function pi(k,me){k.side===Pt?fe(n.CULL_FACE):J(n.CULL_FACE);let Q=k.side===bn;me&&(Q=!Q),pt(Q),k.blending===Ia&&k.transparent===!1?N(As):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let se=k.stencilWrite;o.setTest(se),se&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function yt(k){k!==U1?(J(n.CULL_FACE),k!==R&&(k===Em?n.cullFace(n.BACK):k===N1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),R=k}function Oe(k){k!==B&&(H&&n.lineWidth(k),B=k)}function Yt(k,me,Q){k?(J(n.POLYGON_OFFSET_FILL),(D!==me||F!==Q)&&(n.polygonOffset(me,Q),D=me,F=Q)):fe(n.POLYGON_OFFSET_FILL)}function Be(k){k?J(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+W-1),Z!==k&&(n.activeTexture(k),Z=k)}function A(k,me,Q){Q===void 0&&(Z===null?Q=n.TEXTURE0+W-1:Q=Z);let se=ie[Q];se===void 0&&(se={type:void 0,texture:void 0},ie[Q]=se),(se.type!==k||se.texture!==me)&&(Z!==Q&&(n.activeTexture(Q),Z=Q),n.bindTexture(k,me||ne[k]),se.type=k,se.texture=me)}function Y(){let k=ie[Z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(k){Fe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Fe.copy(k))}function Pe(k){z.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function Tt(k,me){let Q=c.get(me);Q===void 0&&(Q=new WeakMap,c.set(me,Q));let se=Q.get(k);se===void 0&&(se=n.getUniformBlockIndex(me,k.name),Q.set(k,se))}function ht(k,me){let se=c.get(me).get(k);l.get(me)!==se&&(n.uniformBlockBinding(me,se,k.__bindingPointIndex),l.set(me,se))}function nn(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,ie={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,x=null,y=null,S=null,w=null,T=new be(0,0,0),E=0,M=!1,b=null,R=null,B=null,D=null,F=null,Fe.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:fe,bindFramebuffer:pe,drawBuffers:_e,useProgram:ot,setBlending:N,setMaterial:pi,setFlipSided:pt,setCullFace:yt,setLineWidth:Oe,setPolygonOffset:Yt,setScissorTest:Be,activeTexture:L,bindTexture:A,unbindTexture:Y,compressedTexImage2D:re,compressedTexImage3D:oe,texImage2D:Ie,texImage3D:et,updateUBOMapping:Tt,uniformBlockBinding:ht,texStorage2D:Ct,texStorage3D:he,texSubImage2D:te,texSubImage3D:ze,compressedTexSubImage2D:ve,compressedTexSubImage3D:Re,scissor:it,viewport:Pe,reset:nn}}function MA(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):el("canvas")}function v(L,A,Y){let re=1,oe=Be(L);if((oe.width>Y||oe.height>Y)&&(re=Y/Math.max(oe.width,oe.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(re*oe.width),ze=Math.floor(re*oe.height);u===void 0&&(u=g(te,ze));let ve=A?g(te,ze):u;return ve.width=te,ve.height=ze,ve.getContext("2d").drawImage(L,0,0,te,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+ze+")."),ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,Y,re,oe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=A;if(A===n.RED&&(Y===n.FLOAT&&(te=n.R32F),Y===n.HALF_FLOAT&&(te=n.R16F),Y===n.UNSIGNED_BYTE&&(te=n.R8)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.R8UI),Y===n.UNSIGNED_SHORT&&(te=n.R16UI),Y===n.UNSIGNED_INT&&(te=n.R32UI),Y===n.BYTE&&(te=n.R8I),Y===n.SHORT&&(te=n.R16I),Y===n.INT&&(te=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(te=n.RG32F),Y===n.HALF_FLOAT&&(te=n.RG16F),Y===n.UNSIGNED_BYTE&&(te=n.RG8)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RG8UI),Y===n.UNSIGNED_SHORT&&(te=n.RG16UI),Y===n.UNSIGNED_INT&&(te=n.RG32UI),Y===n.BYTE&&(te=n.RG8I),Y===n.SHORT&&(te=n.RG16I),Y===n.INT&&(te=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Y===n.UNSIGNED_INT&&(te=n.RGB32UI),Y===n.BYTE&&(te=n.RGB8I),Y===n.SHORT&&(te=n.RGB16I),Y===n.INT&&(te=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Y===n.UNSIGNED_INT&&(te=n.RGBA32UI),Y===n.BYTE&&(te=n.RGBA8I),Y===n.SHORT&&(te=n.RGBA16I),Y===n.INT&&(te=n.RGBA32I)),A===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),A===n.RGBA){let ze=oe?bc:Mt.getTransfer(re);Y===n.FLOAT&&(te=n.RGBA32F),Y===n.HALF_FLOAT&&(te=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(te=ze===jt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(L,A){let Y;return L?A===null||A===sa||A===ja?Y=n.DEPTH24_STENCIL8:A===Wi?Y=n.DEPTH32F_STENCIL8:A===ul&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===sa||A===ja?Y=n.DEPTH_COMPONENT24:A===Wi?Y=n.DEPTH_COMPONENT32F:A===ul&&(Y=n.DEPTH_COMPONENT16),Y}function S(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fn&&L.minFilter!==Xt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),b(A)}function E(L){let A=i.get(L);if(A.__webglInit===void 0)return;let Y=L.source,re=f.get(Y);if(re){let oe=re[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(L),Object.keys(re).length===0&&f.delete(Y)}i.remove(L)}function M(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let Y=L.source,re=f.get(Y);delete re[A.__cacheKey],a.memory.textures--}function b(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let oe=0;oe<A.__webglFramebuffer[re].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[re][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)n.deleteFramebuffer(A.__webglFramebuffer[re]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=L.textures;for(let re=0,oe=Y.length;re<oe;re++){let te=i.get(Y[re]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(Y[re])}i.remove(L)}let R=0;function B(){R=0}function D(){let L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function F(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function W(L,A){let Y=i.get(L);if(L.isVideoTexture&&Oe(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){let re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,L,A);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function H(L,A){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){z(Y,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function X(L,A){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){z(Y,L,A);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function q(L,A){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){$(Y,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let Z={[vi]:n.REPEAT,[Pr]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},ie={[Fn]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},ce={[px]:n.NEVER,[_x]:n.ALWAYS,[mx]:n.LESS,[Gm]:n.LEQUAL,[gx]:n.EQUAL,[yx]:n.GEQUAL,[vx]:n.GREATER,[xx]:n.NOTEQUAL};function Ne(L,A){if(A.type===Wi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Xt||A.magFilter===hl||A.magFilter===Ka||A.magFilter===fi||A.minFilter===Xt||A.minFilter===hl||A.minFilter===Ka||A.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Z[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Z[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Z[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ie[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ce[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fn||A.minFilter!==Ka&&A.minFilter!==fi||A.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Fe(L,A){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let re=A.source,oe=f.get(re);oe===void 0&&(oe={},f.set(re,oe));let te=F(A);if(te!==L.__cacheKey){oe[te]===void 0&&(oe[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[te].usedTimes++;let ze=oe[L.__cacheKey];ze!==void 0&&(oe[L.__cacheKey].usedTimes--,ze.usedTimes===0&&M(A)),L.__cacheKey=te,L.__webglTexture=oe[te].texture}return Y}function z(L,A,Y){let re=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=n.TEXTURE_3D);let oe=Fe(L,A),te=A.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+Y);let ze=i.get(te);if(te.version!==ze.__version||oe===!0){t.activeTexture(n.TEXTURE0+Y);let ve=Mt.getPrimaries(Mt.workingColorSpace),Re=A.colorSpace===Cs?null:Mt.getPrimaries(A.colorSpace),Ct=A.colorSpace===Cs||ve===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let he=v(A.image,!1,r.maxTextureSize);he=Yt(A,he);let Ie=s.convert(A.format,A.colorSpace),et=s.convert(A.type),it=x(A.internalFormat,Ie,et,A.colorSpace,A.isVideoTexture);Ne(re,A);let Pe,Tt=A.mipmaps,ht=A.isVideoTexture!==!0,nn=ze.__version===void 0||oe===!0,k=te.dataReady,me=S(A,he);if(A.isDepthTexture)it=y(A.format===La,A.type),nn&&(ht?t.texStorage2D(n.TEXTURE_2D,1,it,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,it,he.width,he.height,0,Ie,et,null));else if(A.isDataTexture)if(Tt.length>0){ht&&nn&&t.texStorage2D(n.TEXTURE_2D,me,it,Tt[0].width,Tt[0].height);for(let Q=0,se=Tt.length;Q<se;Q++)Pe=Tt[Q],ht?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pe.width,Pe.height,Ie,et,Pe.data):t.texImage2D(n.TEXTURE_2D,Q,it,Pe.width,Pe.height,0,Ie,et,Pe.data);A.generateMipmaps=!1}else ht?(nn&&t.texStorage2D(n.TEXTURE_2D,me,it,he.width,he.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,Ie,et,he.data)):t.texImage2D(n.TEXTURE_2D,0,it,he.width,he.height,0,Ie,et,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&nn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,it,Tt[0].width,Tt[0].height,he.depth);for(let Q=0,se=Tt.length;Q<se;Q++)if(Pe=Tt[Q],A.format!==_i)if(Ie!==null)if(ht){if(k)if(A.layerUpdates.size>0){let we=jm(Pe.width,Pe.height,A.format,A.type);for(let Me of A.layerUpdates){let ct=Pe.data.subarray(Me*we/Pe.data.BYTES_PER_ELEMENT,(Me+1)*we/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Me,Pe.width,Pe.height,1,Ie,ct)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Pe.width,Pe.height,he.depth,Ie,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,it,Pe.width,Pe.height,he.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Pe.width,Pe.height,he.depth,Ie,et,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,it,Pe.width,Pe.height,he.depth,0,Ie,et,Pe.data)}else{ht&&nn&&t.texStorage2D(n.TEXTURE_2D,me,it,Tt[0].width,Tt[0].height);for(let Q=0,se=Tt.length;Q<se;Q++)Pe=Tt[Q],A.format!==_i?Ie!==null?ht?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,it,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pe.width,Pe.height,Ie,et,Pe.data):t.texImage2D(n.TEXTURE_2D,Q,it,Pe.width,Pe.height,0,Ie,et,Pe.data)}else if(A.isDataArrayTexture)if(ht){if(nn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,it,he.width,he.height,he.depth),k)if(A.layerUpdates.size>0){let Q=jm(he.width,he.height,A.format,A.type);for(let se of A.layerUpdates){let we=he.data.subarray(se*Q/he.data.BYTES_PER_ELEMENT,(se+1)*Q/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,he.width,he.height,1,Ie,et,we)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ie,et,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,he.width,he.height,he.depth,0,Ie,et,he.data);else if(A.isData3DTexture)ht?(nn&&t.texStorage3D(n.TEXTURE_3D,me,it,he.width,he.height,he.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ie,et,he.data)):t.texImage3D(n.TEXTURE_3D,0,it,he.width,he.height,he.depth,0,Ie,et,he.data);else if(A.isFramebufferTexture){if(nn)if(ht)t.texStorage2D(n.TEXTURE_2D,me,it,he.width,he.height);else{let Q=he.width,se=he.height;for(let we=0;we<me;we++)t.texImage2D(n.TEXTURE_2D,we,it,Q,se,0,Ie,et,null),Q>>=1,se>>=1}}else if(Tt.length>0){if(ht&&nn){let Q=Be(Tt[0]);t.texStorage2D(n.TEXTURE_2D,me,it,Q.width,Q.height)}for(let Q=0,se=Tt.length;Q<se;Q++)Pe=Tt[Q],ht?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ie,et,Pe):t.texImage2D(n.TEXTURE_2D,Q,it,Ie,et,Pe);A.generateMipmaps=!1}else if(ht){if(nn){let Q=Be(he);t.texStorage2D(n.TEXTURE_2D,me,it,Q.width,Q.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,et,he)}else t.texImage2D(n.TEXTURE_2D,0,it,Ie,et,he);m(A)&&p(re),ze.__version=te.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $(L,A,Y){if(A.image.length!==6)return;let re=Fe(L,A),oe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let te=i.get(oe);if(oe.version!==te.__version||re===!0){t.activeTexture(n.TEXTURE0+Y);let ze=Mt.getPrimaries(Mt.workingColorSpace),ve=A.colorSpace===Cs?null:Mt.getPrimaries(A.colorSpace),Re=A.colorSpace===Cs||ze===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,he=A.image[0]&&A.image[0].isDataTexture,Ie=[];for(let se=0;se<6;se++)!Ct&&!he?Ie[se]=v(A.image[se],!0,r.maxCubemapSize):Ie[se]=he?A.image[se].image:A.image[se],Ie[se]=Yt(A,Ie[se]);let et=Ie[0],it=s.convert(A.format,A.colorSpace),Pe=s.convert(A.type),Tt=x(A.internalFormat,it,Pe,A.colorSpace),ht=A.isVideoTexture!==!0,nn=te.__version===void 0||re===!0,k=oe.dataReady,me=S(A,et);Ne(n.TEXTURE_CUBE_MAP,A);let Q;if(Ct){ht&&nn&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Tt,et.width,et.height);for(let se=0;se<6;se++){Q=Ie[se].mipmaps;for(let we=0;we<Q.length;we++){let Me=Q[we];A.format!==_i?it!==null?ht?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,Me.width,Me.height,it,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,Tt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,Me.width,Me.height,it,Pe,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,Tt,Me.width,Me.height,0,it,Pe,Me.data)}}}else{if(Q=A.mipmaps,ht&&nn){Q.length>0&&me++;let se=Be(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Tt,se.width,se.height)}for(let se=0;se<6;se++)if(he){ht?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ie[se].width,Ie[se].height,it,Pe,Ie[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Tt,Ie[se].width,Ie[se].height,0,it,Pe,Ie[se].data);for(let we=0;we<Q.length;we++){let ct=Q[we].image[se].image;ht?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,ct.width,ct.height,it,Pe,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,Tt,ct.width,ct.height,0,it,Pe,ct.data)}}else{ht?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,it,Pe,Ie[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Tt,it,Pe,Ie[se]);for(let we=0;we<Q.length;we++){let Me=Q[we];ht?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,it,Pe,Me.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,Tt,it,Pe,Me.image[se])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),te.__version=oe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,Y,re,oe,te){let ze=s.convert(Y.format,Y.colorSpace),ve=s.convert(Y.type),Re=x(Y.internalFormat,ze,ve,Y.colorSpace),Ct=i.get(A),he=i.get(Y);if(he.__renderTarget=A,!Ct.__hasExternalTextures){let Ie=Math.max(1,A.width>>te),et=Math.max(1,A.height>>te);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,Re,Ie,et,A.depth,0,ze,ve,null):t.texImage2D(oe,te,Re,Ie,et,0,ze,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,oe,he.__webglTexture,0,pt(A)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,oe,he.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function J(L,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let re=A.depthTexture,oe=re&&re.isDepthTexture?re.type:null,te=y(A.stencilBuffer,oe),ze=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=pt(A);yt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,te,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,te,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,L)}else{let re=A.textures;for(let oe=0;oe<re.length;oe++){let te=re[oe],ze=s.convert(te.format,te.colorSpace),ve=s.convert(te.type),Re=x(te.internalFormat,ze,ve,te.colorSpace),Ct=pt(A);Y&&yt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Re,A.width,A.height):yt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,Re,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Re,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(A.depthTexture);re.__renderTarget=A,(!re.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let oe=re.__webglTexture,te=pt(A);if(A.depthTexture.format===Ra)yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(A.depthTexture.format===La)yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function pe(L){let A=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",oe)};re.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=re}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");fe(A.__webglFramebuffer,L)}else if(Y){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=n.createRenderbuffer(),J(A.__webglDepthbuffer[re],L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),J(A.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(L,A,Y){let re=i.get(L);A!==void 0&&ne(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&pe(L)}function ot(L){let A=L.texture,Y=i.get(L),re=i.get(A);L.addEventListener("dispose",T);let oe=L.textures,te=L.isWebGLCubeRenderTarget===!0,ze=oe.length>1;if(ze||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=A.version,a.memory.textures++),te){Y.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[ve]=[];for(let Re=0;Re<A.mipmaps.length;Re++)Y.__webglFramebuffer[ve][Re]=n.createFramebuffer()}else Y.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ve=0;ve<A.mipmaps.length;ve++)Y.__webglFramebuffer[ve]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ze)for(let ve=0,Re=oe.length;ve<Re;ve++){let Ct=i.get(oe[ve]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&yt(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){let Re=oe[ve];Y.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ve]);let Ct=s.convert(Re.format,Re.colorSpace),he=s.convert(Re.type),Ie=x(Re.internalFormat,Ct,he,Re.colorSpace,L.isXRRenderTarget===!0),et=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Ie,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),J(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,A);for(let ve=0;ve<6;ve++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ne(Y.__webglFramebuffer[ve][Re],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re);else ne(Y.__webglFramebuffer[ve],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let ve=0,Re=oe.length;ve<Re;ve++){let Ct=oe[ve],he=i.get(Ct);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),Ne(n.TEXTURE_2D,Ct),ne(Y.__webglFramebuffer,L,Ct,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),m(Ct)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),Ne(ve,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ne(Y.__webglFramebuffer[Re],L,A,n.COLOR_ATTACHMENT0,ve,Re);else ne(Y.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ve,0);m(A)&&p(ve),t.unbindTexture()}L.depthBuffer&&pe(L)}function xt(L){let A=L.textures;for(let Y=0,re=A.length;Y<re;Y++){let oe=A[Y];if(m(oe)){let te=_(L),ze=i.get(oe).__webglTexture;t.bindTexture(te,ze),p(te),t.unbindTexture()}}}let nt=[],N=[];function pi(L){if(L.samples>0){if(yt(L)===!1){let A=L.textures,Y=L.width,re=L.height,oe=n.COLOR_BUFFER_BIT,te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(L),ve=A.length>1;if(ve)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Re]);let Ct=i.get(A[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,Y,re,0,0,Y,re,oe,n.NEAREST),l===!0&&(nt.length=0,N.length=0,nt.push(n.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(te),N.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Re]);let Ct=i.get(A[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(L){return Math.min(r.maxSamples,L.samples)}function yt(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Oe(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Yt(L,A){let Y=L.colorSpace,re=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Qn&&Y!==Cs&&(Mt.getTransfer(Y)===jt?(re!==_i||oe!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=_e,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=pi,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=yt}function bA(n,e){function t(i,r=Cs){let s,a=Mt.getTransfer(r);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Tf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Af)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dm)return n.BYTE;if(i===Um)return n.SHORT;if(i===ul)return n.UNSIGNED_SHORT;if(i===Sf)return n.INT;if(i===sa)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Br)return n.HALF_FLOAT;if(i===Fm)return n.ALPHA;if(i===Om)return n.RGB;if(i===_i)return n.RGBA;if(i===Bm)return n.LUMINANCE;if(i===zm)return n.LUMINANCE_ALPHA;if(i===Ra)return n.DEPTH_COMPONENT;if(i===La)return n.DEPTH_STENCIL;if(i===fl)return n.RED;if(i===Ef)return n.RED_INTEGER;if(i===jc)return n.RG;if(i===Cf)return n.RG_INTEGER;if(i===Rf)return n.RGBA_INTEGER;if(i===$c||i===Jc||i===Qc||i===eh)if(a===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$c)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$c)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===If||i===Pf||i===Lf||i===Df)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===If)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Df)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uf||i===Nf||i===Ff)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Uf||i===Nf)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ff)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Of||i===Bf||i===zf||i===kf||i===Vf||i===Gf||i===Hf||i===Wf||i===Xf||i===qf||i===Yf||i===Zf||i===Kf||i===jf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Of)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===$f||i===Jf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===th)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$f)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===km||i===Qf||i===ed||i===td)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===th)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ed)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===td)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SA=`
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

}`,c0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ln,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:wA,fragmentShader:SA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h0=class extends vs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new c0,m=t.getContextAttributes(),p=null,_=null,x=[],y=[],S=new De,w=null,T=new _n;T.viewport=new gt;let E=new _n;E.viewport=new gt;let M=[T,E],b=new ff,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=x[z];return $===void 0&&($=new rl,x[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=x[z];return $===void 0&&($=new rl,x[z]=$),$.getGripSpace()},this.getHand=function(z){let $=x[z];return $===void 0&&($=new rl,x[z]=$),$.getHandSpace()};function D(z){let $=y.indexOf(z.inputSource);if($===-1)return;let ne=x[$];ne!==void 0&&(ne.update(z.inputSource,z.frame,c||a),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let z=0;z<x.length;z++){let $=y[z];$!==null&&(y[z]=null,x[z].disconnect($))}R=null,B=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,J=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?La:Ra,J=m.stencil?ja:sa);let pe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Si(f.textureWidth,f.textureHeight,{format:_i,type:Hi,depthTexture:new za(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Si(d.framebufferWidth,d.framebufferHeight,{format:_i,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(z){for(let $=0;$<z.removed.length;$++){let ne=z.removed[$],J=y.indexOf(ne);J>=0&&(y[J]=null,x[J].disconnect(ne))}for(let $=0;$<z.added.length;$++){let ne=z.added[$],J=y.indexOf(ne);if(J===-1){for(let pe=0;pe<x.length;pe++)if(pe>=y.length){y.push(ne),J=pe;break}else if(y[pe]===null){y[pe]=ne,J=pe;break}if(J===-1)break}let fe=x[J];fe&&fe.connect(ne)}}let H=new I,X=new I;function q(z,$,ne){H.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(ne.matrixWorld);let J=H.distanceTo(X),fe=$.projectionMatrix.elements,pe=ne.projectionMatrix.elements,_e=fe[14]/(fe[10]-1),ot=fe[14]/(fe[10]+1),xt=(fe[9]+1)/fe[5],nt=(fe[9]-1)/fe[5],N=(fe[8]-1)/fe[0],pi=(pe[8]+1)/pe[0],pt=_e*N,yt=_e*pi,Oe=J/(-N+pi),Yt=Oe*-N;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Yt),z.translateZ(Oe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),fe[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Be=_e+Oe,L=ot+Oe,A=pt-Yt,Y=yt+(J-Yt),re=xt*ot/L*Be,oe=nt*ot/L*Be;z.projectionMatrix.makePerspective(A,Y,re,oe,Be,L),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let $=z.near,ne=z.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),b.near=E.near=T.near=$,b.far=E.far=T.far=ne,(R!==b.near||B!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,B=b.far),T.layers.mask=z.layers.mask|2,E.layers.mask=z.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;let J=z.parent,fe=b.cameras;Z(b,J);for(let pe=0;pe<fe.length;pe++)Z(fe[pe],J);fe.length===2?q(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),ie(z,b,J)};function ie(z,$,ne){ne===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Na*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ce=null;function Ne(z,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let J=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let _e=0;_e<ne.length;_e++){let ot=ne[_e],xt=null;if(d!==null)xt=d.getViewport(ot);else{let N=u.getViewSubImage(f,ot);xt=N.viewport,_e===0&&(e.setRenderTargetTextures(_,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(_))}let nt=M[_e];nt===void 0&&(nt=new _n,nt.layers.enable(_e),nt.viewport=new gt,M[_e]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xt.x,xt.y,xt.width,xt.height),_e===0&&(b.matrix.copy(nt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(nt)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let _e=u.getDepthInformation(ne[0]);_e&&_e.isValid&&_e.texture&&v.init(e,_e,r.renderState)}}for(let ne=0;ne<x.length;ne++){let J=y[ne],fe=x[ne];J!==null&&fe!==void 0&&fe.update(J,$,c||a)}ce&&ce(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let Fe=new Qx;Fe.setAnimationLoop(Ne),this.setAnimationLoop=function(z){ce=z},this.dispose=function(){}}},Qa=new Mn,TA=new We;function AA(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,Qa.copy(y),Qa.x*=-1,Qa.y*=-1,Qa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qa.y*=-1,Qa.z*=-1),m.envMapRotation.value.setFromMatrix4(TA.makeRotationFromEuler(Qa)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function EA(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let y=x.program;i.uniformBlockBinding(_,y)}function c(_,x){let y=r[_.id];y===void 0&&(g(_),y=h(_),r[_.id]=y,_.addEventListener("dispose",m));let S=x.program;i.updateUBOMapping(_,S);let w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function h(_){let x=u();_.__bindingPointIndex=x;let y=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=r[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=y.length;w<T;w++){let E=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,b=E.length;M<b;M++){let R=E[M];if(d(R,w,M,S)===!0){let B=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],F=0;for(let W=0;W<D.length;W++){let H=D[W],X=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,B+F,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,y,S){let w=_.value,T=x+"_"+y;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{let E=S[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(_){let x=_.uniforms,y=0,S=16;for(let T=0,E=x.length;T<E;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,R=M.length;b<R;b++){let B=M[b],D=Array.isArray(B.value)?B.value:[B.value];for(let F=0,W=D.length;F<W;F++){let H=D[F],X=v(H),q=y%S,Z=q%X.boundary,ie=q+Z;y+=Z,ie!==0&&S-ie<X.storage&&(y+=S-ie),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=X.storage}}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var od=class{constructor(e={}){let{canvas:t=Mx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Es,this.toneMappingExposure=1;let y=this,S=!1,w=0,T=0,E=null,M=-1,b=null,R=new gt,B=new gt,D=null,F=new be(0),W=0,H=t.width,X=t.height,q=1,Z=null,ie=null,ce=new gt(0,0,H,X),Ne=new gt(0,0,H,X),Fe=!1,z=new al,$=!1,ne=!1;this.transmissionResolutionScale=1;let J=new We,fe=new We,pe=new I,_e=new gt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function nt(){return E===null?q:1}let N=i;function pi(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let V="webgl2";if(N=pi(V,C),N===null)throw pi(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pt,yt,Oe,Yt,Be,L,A,Y,re,oe,te,ze,ve,Re,Ct,he,Ie,et,it,Pe,Tt,ht,nn,k;function me(){pt=new X2(N),pt.init(),ht=new bA(N,pt),yt=new B2(N,pt,e,ht),Oe=new _A(N,pt),yt.reverseDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),Yt=new Z2(N),Be=new oA,L=new MA(N,pt,Oe,Be,yt,ht,Yt),A=new k2(y),Y=new W2(y),re=new ew(N),nn=new F2(N,re),oe=new q2(N,re,Yt,nn),te=new j2(N,oe,re,Yt),it=new K2(N,yt,L),he=new z2(Be),ze=new aA(y,A,Y,pt,yt,nn,he),ve=new AA(y,Be),Re=new cA,Ct=new mA(pt),et=new N2(y,A,Y,Oe,te,d,l),Ie=new xA(y,te,yt),k=new EA(N,Yt,yt,Oe),Pe=new O2(N,pt,Yt),Tt=new Y2(N,pt,Yt),Yt.programs=ze.programs,y.capabilities=yt,y.extensions=pt,y.properties=Be,y.renderLists=Re,y.shadowMap=Ie,y.state=Oe,y.info=Yt}me();let Q=new h0(y,N);this.xr=Q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(H,X,!1))},this.getSize=function(C){return C.set(H,X)},this.setSize=function(C,V,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,X=V,t.width=Math.floor(C*q),t.height=Math.floor(V*q),K===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(H*q,X*q).floor()},this.setDrawingBufferSize=function(C,V,K){H=C,X=V,q=K,t.width=Math.floor(C*K),t.height=Math.floor(V*K),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,V,K,j){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,V,K,j),Oe.viewport(R.copy(ce).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(Ne)},this.setScissor=function(C,V,K,j){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,V,K,j),Oe.scissor(B.copy(Ne).multiplyScalar(q).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){Oe.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,K=!0){let j=0;if(C){let G=!1;if(E!==null){let le=E.texture.format;G=le===Rf||le===Cf||le===Ef}if(G){let le=E.texture.type,ge=le===Hi||le===sa||le===ul||le===ja||le===Tf||le===Af,Ce=et.getClearColor(),Le=et.getClearAlpha(),rt=Ce.r,at=Ce.g,qe=Ce.b;ge?(g[0]=rt,g[1]=at,g[2]=qe,g[3]=Le,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=rt,v[1]=at,v[2]=qe,v[3]=Le,N.clearBufferiv(N.COLOR,0,v))}else j|=N.COLOR_BUFFER_BIT}V&&(j|=N.DEPTH_BUFFER_BIT),K&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),et.dispose(),Re.dispose(),Ct.dispose(),Be.dispose(),A.dispose(),Y.dispose(),te.dispose(),nn.dispose(),k.dispose(),ze.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Fv),Q.removeEventListener("sessionend",Ov),ba.stop()};function se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Yt.autoReset,V=Ie.enabled,K=Ie.autoUpdate,j=Ie.needsUpdate,G=Ie.type;me(),Yt.autoReset=C,Ie.enabled=V,Ie.autoUpdate=K,Ie.needsUpdate=j,Ie.type=G}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let V=C.target;V.removeEventListener("dispose",ct),fn(V)}function fn(C){si(C),Be.remove(C)}function si(C){let V=Be.get(C).programs;V!==void 0&&(V.forEach(function(K){ze.releaseProgram(K)}),C.isShaderMaterial&&ze.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,K,j,G,le){V===null&&(V=ot);let ge=G.isMesh&&G.matrixWorld.determinant()<0,Ce=XM(C,V,K,j,G);Oe.setMaterial(j,ge);let Le=K.index,rt=1;if(j.wireframe===!0){if(Le=oe.getWireframeAttribute(K),Le===void 0)return;rt=2}let at=K.drawRange,qe=K.attributes.position,Rt=at.start*rt,Ht=(at.start+at.count)*rt;le!==null&&(Rt=Math.max(Rt,le.start*rt),Ht=Math.min(Ht,(le.start+le.count)*rt)),Le!==null?(Rt=Math.max(Rt,0),Ht=Math.min(Ht,Le.count)):qe!=null&&(Rt=Math.max(Rt,0),Ht=Math.min(Ht,qe.count));let In=Ht-Rt;if(In<0||In===1/0)return;nn.setup(G,j,Ce,K,Le);let dn,Dt=Pe;if(Le!==null&&(dn=re.get(Le),Dt=Tt,Dt.setIndex(dn)),G.isMesh)j.wireframe===!0?(Oe.setLineWidth(j.wireframeLinewidth*nt()),Dt.setMode(N.LINES)):Dt.setMode(N.TRIANGLES);else if(G.isLine){let Ye=j.linewidth;Ye===void 0&&(Ye=1),Oe.setLineWidth(Ye*nt()),G.isLineSegments?Dt.setMode(N.LINES):G.isLineLoop?Dt.setMode(N.LINE_LOOP):Dt.setMode(N.LINE_STRIP)}else G.isPoints?Dt.setMode(N.POINTS):G.isSprite&&Dt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)aa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Jn=G._multiDrawCounts,Wt=G._multiDrawCount,tr=Le?re.get(Le).bytesPerElement:1,Lo=Be.get(j).currentProgram.getUniforms();for(let Ei=0;Ei<Wt;Ei++)Lo.setValue(N,"_gl_DrawID",Ei),Dt.render(Ye[Ei]/tr,Jn[Ei])}else if(G.isInstancedMesh)Dt.renderInstances(Rt,In,G.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Jn=Math.min(K.instanceCount,Ye);Dt.renderInstances(Rt,In,Jn)}else Dt.render(Rt,In)};function Zt(C,V,K){C.transparent===!0&&C.side===Pt&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,pu(C,V,K),C.side=cr,C.needsUpdate=!0,pu(C,V,K),C.side=Pt):pu(C,V,K)}this.compile=function(C,V,K=null){K===null&&(K=C),p=Ct.get(K),p.init(V),x.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==K&&C.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let j=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Ce=le[ge];Zt(Ce,K,G),j.add(Ce)}else Zt(le,K,G),j.add(le)}),p=x.pop(),j},this.compileAsync=function(C,V,K=null){let j=this.compile(C,V,K);return new Promise(G=>{function le(){if(j.forEach(function(ge){Be.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){G(C);return}setTimeout(le,10)}pt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let er=null;function as(C){er&&er(C)}function Fv(){ba.stop()}function Ov(){ba.start()}let ba=new Qx;ba.setAnimationLoop(as),typeof self<"u"&&ba.setContext(self),this.setAnimationLoop=function(C){er=C,Q.setAnimationLoop(C),C===null?ba.stop():ba.start()},Q.addEventListener("sessionstart",Fv),Q.addEventListener("sessionend",Ov),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,V,E),p=Ct.get(C,x.length),p.init(V),x.push(p),fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z.setFromProjectionMatrix(fe),ne=this.localClippingEnabled,$=he.init(this.clippingPlanes,ne),m=Re.get(C,_.length),m.init(),_.push(m),Q.enabled===!0&&Q.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&Up(le,V,-1/0,y.sortObjects)}Up(C,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,ie),xt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,xt&&et.addToRenderList(m,C),this.info.render.frame++,$===!0&&he.beginShadows();let K=p.state.shadowsArray;Ie.render(K,C,V),$===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let le=V.cameras;if(G.length>0)for(let ge=0,Ce=le.length;ge<Ce;ge++){let Le=le[ge];zv(j,G,C,Le)}xt&&et.render(C);for(let ge=0,Ce=le.length;ge<Ce;ge++){let Le=le[ge];Bv(m,C,Le,Le.viewport)}}else G.length>0&&zv(j,G,C,V),xt&&et.render(C),Bv(m,C,V);E!==null&&T===0&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(y,C,V),nn.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],$===!0&&he.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Up(C,V,K,j){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||z.intersectsSprite(C)){j&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let ge=te.update(C),Ce=C.material;Ce.visible&&m.push(C,ge,Ce,K,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||z.intersectsObject(C))){let ge=te.update(C),Ce=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),_e.copy(ge.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(Ce)){let Le=ge.groups;for(let rt=0,at=Le.length;rt<at;rt++){let qe=Le[rt],Rt=Ce[qe.materialIndex];Rt&&Rt.visible&&m.push(C,ge,Rt,K,_e.z,qe)}}else Ce.visible&&m.push(C,ge,Ce,K,_e.z,null)}}let le=C.children;for(let ge=0,Ce=le.length;ge<Ce;ge++)Up(le[ge],V,K,j)}function Bv(C,V,K,j){let G=C.opaque,le=C.transmissive,ge=C.transparent;p.setupLightsView(K),$===!0&&he.setGlobalState(y.clippingPlanes,K),j&&Oe.viewport(R.copy(j)),G.length>0&&du(G,V,K),le.length>0&&du(le,V,K),ge.length>0&&du(ge,V,K),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function zv(C,V,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Si(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Br:Hi,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let le=p.state.transmissionRenderTarget[j.id],ge=j.viewport||R;le.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget();y.setRenderTarget(le),y.getClearColor(F),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),xt&&et.render(K);let Le=y.toneMapping;y.toneMapping=Es;let rt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),$===!0&&he.setGlobalState(y.clippingPlanes,j),du(C,K,j),L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le),pt.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let qe=0,Rt=V.length;qe<Rt;qe++){let Ht=V[qe],In=Ht.object,dn=Ht.geometry,Dt=Ht.material,Ye=Ht.group;if(Dt.side===Pt&&In.layers.test(j.layers)){let Jn=Dt.side;Dt.side=bn,Dt.needsUpdate=!0,kv(In,K,j,dn,Dt,Ye),Dt.side=Jn,Dt.needsUpdate=!0,at=!0}}at===!0&&(L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le))}y.setRenderTarget(Ce),y.setClearColor(F,W),rt!==void 0&&(j.viewport=rt),y.toneMapping=Le}function du(C,V,K){let j=V.isScene===!0?V.overrideMaterial:null;for(let G=0,le=C.length;G<le;G++){let ge=C[G],Ce=ge.object,Le=ge.geometry,rt=j===null?ge.material:j,at=ge.group;Ce.layers.test(K.layers)&&kv(Ce,V,K,Le,rt,at)}}function kv(C,V,K,j,G,le){C.onBeforeRender(y,V,K,j,G,le),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(y,V,K,j,C,le),G.transparent===!0&&G.side===Pt&&G.forceSinglePass===!1?(G.side=bn,G.needsUpdate=!0,y.renderBufferDirect(K,V,j,G,C,le),G.side=cr,G.needsUpdate=!0,y.renderBufferDirect(K,V,j,G,C,le),G.side=Pt):y.renderBufferDirect(K,V,j,G,C,le),C.onAfterRender(y,V,K,j,G,le)}function pu(C,V,K){V.isScene!==!0&&(V=ot);let j=Be.get(C),G=p.state.lights,le=p.state.shadowsArray,ge=G.state.version,Ce=ze.getParameters(C,G.state,le,V,K),Le=ze.getProgramCacheKey(Ce),rt=j.programs;j.environment=C.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(C.isMeshStandardMaterial?Y:A).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,rt===void 0&&(C.addEventListener("dispose",ct),rt=new Map,j.programs=rt);let at=rt.get(Le);if(at!==void 0){if(j.currentProgram===at&&j.lightsStateVersion===ge)return Gv(C,Ce),at}else Ce.uniforms=ze.getUniforms(C),C.onBeforeCompile(Ce,y),at=ze.acquireProgram(Ce,Le),rt.set(Le,at),j.uniforms=Ce.uniforms;let qe=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=he.uniform),Gv(C,Ce),j.needsLights=YM(C),j.lightsStateVersion=ge,j.needsLights&&(qe.ambientLightColor.value=G.state.ambient,qe.lightProbe.value=G.state.probe,qe.directionalLights.value=G.state.directional,qe.directionalLightShadows.value=G.state.directionalShadow,qe.spotLights.value=G.state.spot,qe.spotLightShadows.value=G.state.spotShadow,qe.rectAreaLights.value=G.state.rectArea,qe.ltc_1.value=G.state.rectAreaLTC1,qe.ltc_2.value=G.state.rectAreaLTC2,qe.pointLights.value=G.state.point,qe.pointLightShadows.value=G.state.pointShadow,qe.hemisphereLights.value=G.state.hemi,qe.directionalShadowMap.value=G.state.directionalShadowMap,qe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qe.spotShadowMap.value=G.state.spotShadowMap,qe.spotLightMatrix.value=G.state.spotLightMatrix,qe.spotLightMap.value=G.state.spotLightMap,qe.pointShadowMap.value=G.state.pointShadowMap,qe.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=at,j.uniformsList=null,at}function Vv(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=gl.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Gv(C,V){let K=Be.get(C);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function XM(C,V,K,j,G){V.isScene!==!0&&(V=ot),L.resetTextureUnits();let le=V.fog,ge=j.isMeshStandardMaterial?V.environment:null,Ce=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Qn,Le=(j.isMeshStandardMaterial?Y:A).get(j.envMap||ge),rt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qe=!!K.morphAttributes.position,Rt=!!K.morphAttributes.normal,Ht=!!K.morphAttributes.color,In=Es;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(In=y.toneMapping);let dn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=dn!==void 0?dn.length:0,Ye=Be.get(j),Jn=p.state.lights;if($===!0&&(ne===!0||C!==b)){let mi=C===b&&j.id===M;he.setState(j,C,mi)}let Wt=!1;j.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Jn.state.version||Ye.outputColorSpace!==Ce||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==Le||j.fog===!0&&Ye.fog!==le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==he.numPlanes||Ye.numIntersection!==he.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==at||Ye.morphTargets!==qe||Ye.morphNormals!==Rt||Ye.morphColors!==Ht||Ye.toneMapping!==In||Ye.morphTargetsCount!==Dt)&&(Wt=!0):(Wt=!0,Ye.__version=j.version);let tr=Ye.currentProgram;Wt===!0&&(tr=pu(j,V,G));let Lo=!1,Ei=!1,cc=!1,on=tr.getUniforms(),Bi=Ye.uniforms;if(Oe.useProgram(tr.program)&&(Lo=!0,Ei=!0,cc=!0),j.id!==M&&(M=j.id,Ei=!0),Lo||b!==C){Oe.buffers.depth.getReversed()?(J.copy(C.projectionMatrix),wx(J),Sx(J),on.setValue(N,"projectionMatrix",J)):on.setValue(N,"projectionMatrix",C.projectionMatrix),on.setValue(N,"viewMatrix",C.matrixWorldInverse);let wi=on.map.cameraPosition;wi!==void 0&&wi.setValue(N,pe.setFromMatrixPosition(C.matrixWorld)),yt.logarithmicDepthBuffer&&on.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&on.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Ei=!0,cc=!0)}if(G.isSkinnedMesh){on.setOptional(N,G,"bindMatrix"),on.setOptional(N,G,"bindMatrixInverse");let mi=G.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),on.setValue(N,"boneTexture",mi.boneTexture,L))}G.isBatchedMesh&&(on.setOptional(N,G,"batchingTexture"),on.setValue(N,"batchingTexture",G._matricesTexture,L),on.setOptional(N,G,"batchingIdTexture"),on.setValue(N,"batchingIdTexture",G._indirectTexture,L),on.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&on.setValue(N,"batchingColorTexture",G._colorsTexture,L));let zi=K.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&it.update(G,K,tr),(Ei||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,on.setValue(N,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Bi.envMap.value=Le,Bi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Bi.envMapIntensity.value=V.environmentIntensity),Ei&&(on.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&qM(Bi,cc),le&&j.fog===!0&&ve.refreshFogUniforms(Bi,le),ve.refreshMaterialUniforms(Bi,j,q,X,p.state.transmissionRenderTarget[C.id]),gl.upload(N,Vv(Ye),Bi,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(gl.upload(N,Vv(Ye),Bi,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&on.setValue(N,"center",G.center),on.setValue(N,"modelViewMatrix",G.modelViewMatrix),on.setValue(N,"normalMatrix",G.normalMatrix),on.setValue(N,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let mi=j.uniformsGroups;for(let wi=0,Np=mi.length;wi<Np;wi++){let wa=mi[wi];k.update(wa,tr),k.bind(wa,tr)}}return tr}function qM(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function YM(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,V,K){Be.get(C.texture).__webglTexture=V,Be.get(C.depthTexture).__webglTexture=K;let j=Be.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let K=Be.get(C);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let ZM=N.createFramebuffer();this.setRenderTarget=function(C,V=0,K=0){E=C,w=V,T=K;let j=!0,G=null,le=!1,ge=!1;if(C){let Le=Be.get(C);if(Le.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Le.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Le.__hasExternalTextures)L.rebindTextures(C,Be.get(C.texture).__webglTexture,Be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qe=C.depthTexture;if(Le.__boundDepthTexture!==qe){if(qe!==null&&Be.has(qe)&&(C.width!==qe.image.width||C.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let rt=C.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(ge=!0);let at=Be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[V])?G=at[V][K]:G=at[V],le=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?G=Be.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?G=at[K]:G=at,R.copy(C.viewport),B.copy(C.scissor),D=C.scissorTest}else R.copy(ce).multiplyScalar(q).floor(),B.copy(Ne).multiplyScalar(q).floor(),D=Fe;if(K!==0&&(G=ZM),Oe.bindFramebuffer(N.FRAMEBUFFER,G)&&j&&Oe.drawBuffers(C,G),Oe.viewport(R),Oe.scissor(B),Oe.setScissorTest(D),le){let Le=Be.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,K)}else if(ge){let Le=Be.get(C.texture),rt=V;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.__webglTexture,K,rt)}else if(C!==null&&K!==0){let Le=Be.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Le.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(C,V,K,j,G,le,ge){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(Ce=Ce[ge]),Ce){Oe.bindFramebuffer(N.FRAMEBUFFER,Ce);try{let Le=C.texture,rt=Le.format,at=Le.type;if(!yt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-j&&K>=0&&K<=C.height-G&&N.readPixels(V,K,j,G,ht.convert(rt),ht.convert(at),le)}finally{let Le=E!==null?Be.get(E).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,V,K,j,G,le,ge){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(Ce=Ce[ge]),Ce){let Le=C.texture,rt=Le.format,at=Le.type;if(!yt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-j&&K>=0&&K<=C.height-G){Oe.bindFramebuffer(N.FRAMEBUFFER,Ce);let qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),N.readPixels(V,K,j,G,ht.convert(rt),ht.convert(at),0);let Rt=E!==null?Be.get(E).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,Rt);let Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await bx(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.deleteBuffer(qe),N.deleteSync(Ht),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,K=0){C.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let j=Math.pow(2,-K),G=Math.floor(C.image.width*j),le=Math.floor(C.image.height*j),ge=V!==null?V.x:0,Ce=V!==null?V.y:0;L.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ge,Ce,G,le),Oe.unbindTexture()};let KM=N.createFramebuffer(),jM=N.createFramebuffer();this.copyTextureToTexture=function(C,V,K=null,j=null,G=0,le=null){C.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],V=arguments[2],le=arguments[3]||0,K=null),le===null&&(G!==0?(aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ge,Ce,Le,rt,at,qe,Rt,Ht,In,dn=C.isCompressedTexture?C.mipmaps[le]:C.image;if(K!==null)ge=K.max.x-K.min.x,Ce=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,rt=K.min.x,at=K.min.y,qe=K.isBox3?K.min.z:0;else{let zi=Math.pow(2,-G);ge=Math.floor(dn.width*zi),Ce=Math.floor(dn.height*zi),C.isDataArrayTexture?Le=dn.depth:C.isData3DTexture?Le=Math.floor(dn.depth*zi):Le=1,rt=0,at=0,qe=0}j!==null?(Rt=j.x,Ht=j.y,In=j.z):(Rt=0,Ht=0,In=0);let Dt=ht.convert(V.format),Ye=ht.convert(V.type),Jn;V.isData3DTexture?(L.setTexture3D(V,0),Jn=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Jn=N.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Jn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let Wt=N.getParameter(N.UNPACK_ROW_LENGTH),tr=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Lo=N.getParameter(N.UNPACK_SKIP_PIXELS),Ei=N.getParameter(N.UNPACK_SKIP_ROWS),cc=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,dn.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dn.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rt),N.pixelStorei(N.UNPACK_SKIP_ROWS,at),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let on=C.isDataArrayTexture||C.isData3DTexture,Bi=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let zi=Be.get(C),mi=Be.get(V),wi=Be.get(zi.__renderTarget),Np=Be.get(mi.__renderTarget);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,wi.__webglFramebuffer),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Np.__webglFramebuffer);for(let wa=0;wa<Le;wa++)on&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(C).__webglTexture,G,qe+wa),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(V).__webglTexture,le,In+wa)),N.blitFramebuffer(rt,at,ge,Ce,Rt,Ht,ge,Ce,N.DEPTH_BUFFER_BIT,N.NEAREST);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||Be.has(C)){let zi=Be.get(C),mi=Be.get(V);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,KM),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,jM);for(let wi=0;wi<Le;wi++)on?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zi.__webglTexture,G,qe+wi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zi.__webglTexture,G),Bi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mi.__webglTexture,le,In+wi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mi.__webglTexture,le),G!==0?N.blitFramebuffer(rt,at,ge,Ce,Rt,Ht,ge,Ce,N.COLOR_BUFFER_BIT,N.NEAREST):Bi?N.copyTexSubImage3D(Jn,le,Rt,Ht,In+wi,rt,at,ge,Ce):N.copyTexSubImage2D(Jn,le,Rt,Ht,rt,at,ge,Ce);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Jn,le,Rt,Ht,In,ge,Ce,Le,Dt,Ye,dn.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Jn,le,Rt,Ht,In,ge,Ce,Le,Dt,dn.data):N.texSubImage3D(Jn,le,Rt,Ht,In,ge,Ce,Le,Dt,Ye,dn):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,le,Rt,Ht,ge,Ce,Dt,Ye,dn.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,le,Rt,Ht,dn.width,dn.height,Dt,dn.data):N.texSubImage2D(N.TEXTURE_2D,le,Rt,Ht,ge,Ce,Dt,Ye,dn);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tr),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Lo),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ei),N.pixelStorei(N.UNPACK_SKIP_IMAGES,cc),le===0&&V.generateMipmaps&&N.generateMipmap(Jn),Oe.unbindTexture()},this.copyTextureToTexture3D=function(C,V,K=null,j=null,G=0){return C.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,C=arguments[2],V=arguments[3],G=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,K,j,G)},this.initRenderTarget=function(C){Be.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Oe.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,Oe.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function ry(n){let e=new Ii(1,24,16),t=nr.map(r=>new Ut({transparent:!0,depthWrite:!1,uniforms:{ink:{value:new be(r)}},vertexShader:`
     varying vec3 localDir;
     varying vec3 N;
     varying vec3 V;
     void main(){
       localDir=position;
       N=normalMatrix*normal;
       vec4 v=modelViewMatrix*vec4(position,1.);
       V=-v.xyz;
       gl_Position=projectionMatrix*v;
     }`,fragmentShader:`
     varying vec3 localDir;
     varying vec3 N;
     varying vec3 V;
     uniform vec3 ink;
     void main(){
       float rim=pow(1.-max(0.,dot(normalize(N),normalize(V))),2.);
       vec3 p=normalize(localDir);
       vec2 uv=7.*p.xz/(1.+abs(p.y));
       vec2 cell=vec2(1.,1.73205);
       vec2 a=mod(uv,cell)-cell*.5,b=mod(uv-cell*.5,cell)-cell*.5;
       vec2 g=abs(dot(a,a)<dot(b,b)?a:b);
       float h=max(dot(g,vec2(.5,.866)),g.x);
       float edge=smoothstep(.435,.5,h)*(1.-smoothstep(.04,.21,fwidth(h)));
       gl_FragColor=vec4(ink,.055+rim*.88+.15*edge);
       #include <colorspace_fragment>
     }`})),i=Array.from({length:8},()=>{let r=new st(e,t[0]);return r.visible=!1,n.add(r),r});return(r,s,a,o)=>{for(let[l,c]of i.entries()){let h=r?.planes[l];if(c.visible=r?.mode==="squad"&&l!==s&&Cr(h)&&!o(a,h,r.time,r.arena),!c.visible)continue;c.material=t[r.teams[l]],c.position.copy(h);let u=a.distanceTo(c.position);c.visible=u>10,c.scale.setScalar(Math.max(8.4,u*.017))}}}function sy(n){let e=new Map,t=new Map,i=n.clone();return ay(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function ay(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ay(n.children[i],e.children[i],t)}var f0=new Map;function rh(n){if(f0.has(n))return f0.get(n);let e=256,t=new Float32Array(e*e),i=new Uint8Array(e*e*4),r=new Uint8Array(i.length),s=37491,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296-.5,o=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=a();for(let g=0;g<e;g++){let v=f*e+g,m=a(),p=0,_=.83;if(n==="weave"){let x=((g>>4)+(f>>4))%4<2,y=x?g:f,S=x?f:g,w=o((y%16+.5)/16),T=o(y/2),E=w*o((S%16+.5)/16);p=.85*w+.09*T,_=.39+.29*w+.19*E+.08*T+(x?.14:0)+.06*m}else if(n==="tread"){let x=(g+f)%64-32,y=(g-f+288)%64-32;p=Math.max(0,1-Math.hypot(x/23,y/7))*3+.12*m,_=.54+.13*p+.24*m}else if(n==="hide")p=.21*m+.12*Math.sin((g+3*o(f/8))*Math.PI/4)*o(f/4),_=.75+.35*m+.3*p;else if(n==="skin"){let x=Math.min(g,f),y=g===6&&f%32===6||f===6&&g%32===6;p=x===0?-1.15:y?-.6:.045*m,_=x===0?.51:y?.29:.91+.065*m+.028*d}else p=.13*d+.06*m,_=.81+.23*d+.15*m+.045*o(f/32);t[v]=p,i.fill(Math.round(255*zt.clamp(_,0,1)),4*v,4*v+3),i[4*v+3]=255}}let l=(f,d)=>t[(d&255)*e+(f&255)],c=new I;for(let f=0;f<e;f++)for(let d=0;d<e;d++){c.set(l(d-1,f)-l(d+1,f),l(d,f-1)-l(d,f+1),1).normalize();let g=(f*e+d)*4;r.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function h(f){let d=new hi(f,e,e);return d.wrapS=d.wrapT=vi,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=fi,d.magFilter=Xt,d.needsUpdate=!0,d}let u={map:h(i),normalMap:h(r)};return f0.set(n,u),u}function oy(n,e){n.traverse(t=>{if(!t.isMesh)return;let i=t.material,r=e?{Carbon:"weave",Leather:"hide",Rubber:"hide",Gunmetal:"brushed",Nickel:"brushed",Tread:"tread"}[i.name]:{Enamel:"skin",Ceramic:"skin",Gunmetal:"brushed",Nickel:"brushed"}[i.name];if(!r)return;let s=t.geometry;if(!s.attributes.uv){let{position:o,normal:l}=s.attributes,c=new Float32Array(o.count*2);for(let h=0;h<o.count;h++){let u=Math.abs(l.getX(h)),f=Math.abs(l.getY(h)),d=Math.abs(l.getZ(h));c[2*h]=(u>Math.max(f,d)?o.getZ(h):o.getX(h))*.56,c[2*h+1]=(f>=Math.max(u,d)?o.getZ(h):o.getY(h))*.56}s.setAttribute("uv",new vt(c,2))}let a=rh(r);if(Object.assign(i,a),i.roughnessMap=a.map,i.normalScale.setScalar({weave:.52,brushed:.55,hide:.57,skin:.24,tread:.85}[r]),i.roughness={weave:.54,brushed:.44,hide:.83,skin:.37,tread:.64}[r],e){let o={Carbon:4478312,Leather:3490899,Rubber:1647922,Gunmetal:6648962};o[i.name]&&i.color.setHex(o[i.name])}})}var ly=new I(0,0,1),no=Math.PI/180,cy=new I(0,0,-1),cd=new I,hy=new I,uy=new wt;function fy(n,e,t,i,r){cd.copy(cy).applyQuaternion(t.quaternion),hy.copy(cy).applyQuaternion(i.quaternion),uy.setFromUnitVectors(cd,hy),n.quaternion.copy(e.quaternion).multiply(uy).multiply(t.quaternion),cd.set(.046*r,0,.024).applyQuaternion(n.quaternion),n.position.copy(t.position).applyQuaternion(e.quaternion).add(e.position).sub(cd)}function dy(n,e,t){let i=sy(n),r=i.getObjectByName("Jacket"),s=r.position.clone();r.removeFromParent(),r.position.set(0,0,0),t.add(r),e.add(i);for(let f of[i,r])f.traverse(d=>{if(!d.isMesh)return;d.frustumCulled=!1,d.receiveShadow=d.castShadow=!0;let g=d.material;if(g.normalMap)return;let v={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(v){if(Object.assign(g,rh(v)),v==="weave"){let m=g.name==="Nomex"?6:2;for(let p of["map","normalMap"])g[p]=g[p].clone(),g[p].repeat.set(m,m*.36)}g.normalScale.setScalar(v==="weave"?.48:v==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let a=Array.from({length:4},(f,d)=>[0,1,2].map(g=>i.getObjectByName("Digit"+d+"_"+g))),o=[0,1,2].map(f=>i.getObjectByName("Thumb"+f)),l=[0,0,0,0,0],c=new I,h=new I,u=i.getObjectByName("Gauntlet").children.find(f=>f.material.name==="Rescue");return u.material=u.material.clone(),function(d,g,v,m,p,_,x,y){e.scale.x=d;let S=1-Math.exp(-y*27);for(let T=0;T<4;T++){let E=T===0?p?_?.88+.12*g:.78+.22*g:.035+.965*g:p?1:.18+T*.055+(.82-T*.055)*v;l[T]+=(E-l[T])*S;let M=a[T],b=l[T];M[0].rotation.set((1.4-T)*.045*(1-b),0,no*b*(T===0?31:39)),M[1].rotation.z=no*b*(T===0?44:48),M[2].rotation.z=no*b*(T===3?40:44)}l[4]+=((p?_?.55+.25*m:.88+.12*m:m*.66+v*.34)-l[4])*S,o[0].rotation.z=no*(-38+38*l[4]),o[0].rotation.x=no*(p?-16:-42)*(1-l[4]),o[1].rotation.x=no*(-9+8*l[4]),o[2].rotation.z=no*(-17+14*l[4]),u.material.emissive.setHex(p?21560:x?7421960:0),t.position.copy(s),t.position.x*=d,t.position.applyQuaternion(e.quaternion).add(e.position),h.set(d*.295,-.414,.128),c.subVectors(h,t.position);let w=c.length();w<.015&&c.copy(ly),t.quaternion.setFromUnitVectors(ly,c.normalize()),t.scale.set(d,1,Math.max(.2,Math.min(1.85,w/.268)))}}function py(n,e){let t={value:0};return n.traverse(i=>{if(!i.isMesh)return;let r=i.material=i.material.clone();r.onBeforeCompile=s=>{s.uniforms.palmContact=t,s.vertexShader=`varying vec3 atGrip;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 atGrip=position;`),s.fragmentShader=`uniform float palmContact; varying vec3 atGrip;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
        float gap=length((atGrip-vec3(0.,${e?".115":".202"},0.))*vec3(${e?"1.,.6":".7,1."},.7));
        outgoingLight*=1.-palmContact*.59*(1.-smoothstep(.034,.085,gap));
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>e?"power-contact":"stick-contact"}),t}function my(n){let e={value:Array.from({length:4},()=>new I(0,-10,0))};return n.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=t.material=t.material.clone();i.onBeforeCompile=r=>{r.uniforms.sleeves=e,r.vertexShader=`varying vec3 cockpitPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 cockpitPoint=position;`),r.fragmentShader=`
    varying vec3 cockpitPoint;
    uniform vec3 sleeves[4];
    float shadeBelow(vec3 a,vec3 b){
      vec2 axis=b.xz-a.xz;
      float u=clamp(dot(cockpitPoint.xz-a.xz,axis)/max(.0001,dot(axis,axis)),0.,1.);
      vec3 gap=mix(a,b,u)-cockpitPoint;
      float soft=.05+.29*max(0.,gap.y);
      float r=length(gap.xz+vec2(.14,.21)*gap.y);
      return (1.-smoothstep(.026,.047+soft,r))*smoothstep(-.04,.035,gap.y)*(1.-smoothstep(.14,.52,gap.y));
    }
    `+r.fragmentShader.replace("#include <opaque_fragment>",`
     outgoingLight*=1.-.47*max(shadeBelow(sleeves[0],sleeves[1]),shadeBelow(sleeves[2],sleeves[3]));
     #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"cockpit-contact"}),(t,i)=>{t.forEach((r,s)=>{let a=e.value[s*2],o=e.value[s*2+1];if(!r.glove.visible){a.set(0,-10,0),o.copy(a);return}a.set(.04*r.glove.scale.x,0,0).applyQuaternion(r.glove.quaternion).add(r.glove.position).sub(i),o.set(0,0,.245*r.arm.scale.z).applyQuaternion(r.arm.quaternion).add(r.arm.position).sub(i)})}}var CA=new I(0,1,0),gy=new I(0,125.55,3214),sh=new I(3.4,121.55,3200);function vy(){let n=gy.clone(),e=new I,t=new I,i=0,r=null,s=0,a=!1;function o(){n.copy(gy),i=0,r=null,a=!1}function l(u,f,d,g,v,m){!a&&Math.abs(g)>.72&&(i-=Math.sign(g)*Math.PI/6,a=!0),Math.abs(g)<.36&&(a=!1),e.copy(v).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(i),0,-Math.cos(i)),e.normalize(),t.crossVectors(e,CA);let p=Math.min(.055,m)*3.6/Math.max(1,Math.hypot(u,f));n.addScaledVector(e,-f*p).addScaledVector(t,u*p),n.x=zt.clamp(n.x,-16,18),n.z=zt.clamp(n.z,3183,3220),n.y=zt.clamp(n.y-d*p*.7,121.99,133)}function c(u){(u===void 0||r===u)&&(r=null)}function h(u,f,d,g){f||c(u);let v=g.direction,m=g.origin,p=v.y<-.015?(sh.y-m.y)/v.y:-1,_=m.x+p*v.x-sh.x,x=m.z+p*v.z-sh.z,y=Math.hypot(_,x),S=p>0&&p<40&&y<5.48,w=Math.atan2(_,x);d&&f&&S&&r===null&&(r=u,s=w);let T=0;return r===u&&p>0&&y>.18&&(T=Math.atan2(Math.sin(w-s),Math.cos(w-s)),Math.abs(T)>.75&&(T=0),s=w),{over:S,delta:T,holding:r===u,distance:p}}return{position:n,reset:o,move:l,drag:h,release:c,get yaw(){return i}}}var{sin:oa,cos:la,abs:RA,min:d0,max:hd}=Math;function kr(n,e,t){let i=d0(1,hd(0,(t-n)/(e-n)));return i*i*(3-2*i)}var Vr=[[-330,64,1650,520,75,1],[690,96,1730,510,90,1],[-850,172,570,625,115,1],[-980,56,-1440,710,94,1],[1140,85,-430,840,110,1],[230,55,-2330,660,78,1],[-1410,82,1960,530,110,1],[1850,135,1250,710,135,1],[-965,395,1470,560,155,0],[915,510,1010,665,188,0],[-170,620,-855,615,199,0],[1530,350,-1380,645,166,0],[-1410,560,-300,720,220,0],[460,730,2170,505,159,0],[-1580,380,-1900,760,180,0],[2120,560,130,790,236,0]];for(let n=0;n<32;n++){let e=n*2.39996,t=490+Math.sqrt(n/32)*2800;Vr.push([la(e)*t,1060+oa(n*3.4)*150+la(n)*103,oa(e)*t,588+147*oa(n*1.87),200+45*la(n),0])}function ud(n,e=0){let t=n*.022+e*1.8;return{x:310*oa(t),z:180*oa(.79*t+.36),strength:.68+.29*oa(t*1.45-.6)+.03*la(t*4),dx:6.82*la(t),dz:3.1284*la(.79*t+.36)}}function fd(n,e){let t=0,i=n.x-e.x,r=n.z-e.z;for(let s=0;s<Vr.length;s++){let a=Vr[s],o=(n.y-a[1])/a[4];if(RA(o)>=1)continue;let l=(i-a[0])/a[3],c=(r-a[2])/a[3],h=1-l*l-c*c-o*o;h>0&&(t+=h*h*(a[5]?.62:1))}return d0(1,t*(.65+.5*e.strength))}function ur(n,e,t,i){let r=e.x-n.x,s=e.y-n.y,a=e.z-n.z,o=Math.sqrt(r*r+s*s+a*a);if(o<170)return!1;let l=ud(t,i),c=Math.ceil(o/95),h=0;for(let u=0;u<c;u++){let f=(u+.5)/c;if(h+=fd({x:n.x+r*f,y:n.y+s*f,z:n.z+a*f},l),h*o>170*c)return!0}return!1}function xy(n,e,t,i){let r=ud(e,t),s=i(n.x,n.z,t),a=n.y-s,o=.28+.72*kr(12,1100,n.y),l=oa(.76*e+n.z*.006+n.x*.003)*la(.32*e-.009*n.y),c=o*(.68+.64*r.strength),h=r.dx*c,u=r.dz*c,f=(s-i(n.x-h*14,n.z-u*14,t))/14,d=d0(3,hd(0,f))*(1-kr(50,405,a)),g=([1,.77,.43,.84][n.j]||1)*(fd(n,r)*2.5+(n.wake||0)*4.2),m=kr(2,7,n.age)*(n.tookControl||n.bot?1:.16+.84*kr(18,23,n.age))*kr(2,42,a);n.wx=m*(h+2*l+g*oa(e*4.8+n.z*.026)),n.wz=m*(u+l),n.wy=m*(d+g*la(e*5.5+n.x*.031)+.38*l)}function yy(n,e){let t=0;for(let i of e){if(i.i===n.i)continue;let r=i.x-n.x,s=i.y-n.y,a=i.z-n.z,o=r*i.f.x+s*i.f.y+a*i.f.z;if(o<6||o>205)continue;let l=Math.sqrt(hd(0,r*r+s*s+a*a-o*o));t=hd(t,kr(6,26,o)*(1-kr(65,205,o))*(1-kr(6,15+o*.09,l)))}return t}var IA=[[3650,23,5.4,.095,65],[5600,28,4.2,.135,76],[9200,55,6.1,.245,49],[4900,31,3.8,.165,60]],p0=9.80665,PA=1.225,ca=zt.clamp,dd=n=>n.vx==null?null:new I(n.vx,n.vy,n.vz);function m0(n,e){n.vx=e.x,n.vy=e.y,n.vz=e.z,n.speed=e.length()}function LA(n){let e=Math.abs(n);return Math.sign(n)*(e<=.28?5.4*e:1.512*Math.max(.28,1-4*(e-.28)))}function _y(n,e,t,i,r,s,a){let[o,l,c,h,u]=IA[n.j],f=n.speed,d=dd(n)??new I(0,0,-f).applyQuaternion(i),g=d.lengthSq()>1e-4?d.normalize():new I(0,0,-1).applyQuaternion(i),v=new I(0,0,-1).applyQuaternion(i),m=new wt().setFromUnitVectors(v,g).multiply(i),p=ca(e.roll||0,-1,1);Math.abs(p)>.88&&(n.acro=!0),Math.abs(p)<.09&&(n.acro=!1);let _=e.free!==!1||n.acro,x=new I(1,0,0).applyQuaternion(m).y,y=r*(_?-p:ca((-p*(e.soft?.72:1.13)-x)*4,-1,1)),S=1-Math.exp(-t/h),w=y*t+(n.omega-y)*h*S;n.omega+=(y-n.omega)*S,m.multiply(new wt().setFromAxisAngle(new I(0,0,1),w));let T=new I(0,1,0).applyQuaternion(m),E=new I(1,0,0).applyQuaternion(m),M=Math.hypot(g.x,g.z),b=.5*PA*f*f*l/o,R=ca(e.pitch||0,-1,1),B=ca(e.yaw||0,-1,1);(p||R||B)&&(n.tookControl=!0);let D=p0*M*(_?1:1/Math.max(.55,T.y)),F=Math.min(.34,D/Math.max(.01,5.4*b)),H=!e.manual&&!n.tookControl&&n.age<4.3?ca((.105-Math.asin(ca(g.y,-1,1)))*4,-.3,.32):R*r*.4,X=ca(H*f/Math.max(1,5.4*b),-.34,.34);n.alpha+=(X-n.alpha)*S,n.beta+=(B*Math.min(.19,r*.34*f/Math.max(1,4.5*b))-n.beta)*S;let q=F+n.alpha,Z=LA(q),ie=n.beta*4.5;n.stall=Math.abs(q)>.28||f<24&&g.y>0;let ce=b*Z;n.load=ce/p0;let Ne=.023+Z*Z/(Math.PI*c*.8)+ie*ie*.06+.32*Math.max(0,Math.abs(q)-.28),Fe=b*Ne,z=b*(.023+Math.min(1.5,F*5.4)**2/(Math.PI*c*.8)),$=ca((s-f)*(a?1.55:.34)+z,-30,a?152:u),ne=T.multiplyScalar(ce).addScaledVector(E,b*ie);ne.y-=p0;let J=ne.dot(g);f<24&&g.y>.985&&ne.addScaledVector(new I(0,-1,0).applyQuaternion(m),2*(1-f/24)),ne.addScaledVector(g,-J);let fe=Math.max(.1,f+($-Fe+J)*t),pe=new I().crossVectors(g,ne),_e=Math.min(1.6,pe.length()/Math.max(1,(f+fe)/2))*t;if(_e>1e-10){let ot=new wt().setFromAxisAngle(pe.normalize(),_e);m.premultiply(ot),g.applyQuaternion(ot)}return m0(n,g.multiplyScalar(fe)),m.multiply(new wt().setFromEuler(new Mn(n.alpha,-n.beta,0,"YXZ")))}var qi=["Ba\xEDa da Coroa","Fiordes da Aurora","Caldeira Rubra"],io=n=>Number.isInteger(n)&&n>0&&n<qi.length?n:0;var g0=[],Xi=n=>n<0?0:n>1?1:n*n*(3-2*n),xl=new Float32Array(65536),v0=191;for(let n=0;n<xl.length;n++)v0=Math.imul(1664525,v0)+1013904223>>>0,xl[n]=v0/2147483648-1;function pd(n,e){let t=Math.floor(n),i=Math.floor(e),r=t+i*256&65535,s=Xi(n-t),a=Xi(e-i);return(xl[r]*(1-s)+xl[r+1&65535]*s)*(1-a)+(xl[r+256&65535]*(1-s)+xl[r+257&65535]*s)*a}var x0=[[-1390,-1050,1140,1030],[1310,590,890,735],[990,-1700,650,490],[-1170,1500,710,470]];function DA(n,e,t){let i=Math.sqrt(e*e+t*t);if(i>2840||i<280)return-60;let r=pd(e/510,t/510),s=pd((e+t)/324,(t-e)/324),a=pd(e/106,t/106),o=pd(e/49,t/49),l=80*s+47*a+18*o,c=-120;if(n===1){let d=Math.abs(e-355*Math.sin(t/575)-130*r-68*a),g=Math.min(Math.abs(t+640+210*Math.cos(e/465)+105*s),Math.abs(t-1230-250*Math.sin(e/420)+80*a)),v=Xi((d-260)/580)*Xi((g-110)/490)*Xi((2680-d)/900);c=(590+355*r+195*s+178*(1-Math.abs(a))+l)*v-87,c=Math.max(c,136-1.45*Math.abs(d-326+56*s)+l*.74-90*Math.abs(r),260-Math.abs(d-2120+s*120)*1.3+l),c=Math.max(c,125-2.1*Math.abs(d-285+60*r)+l*.58-105*Xi((g-30)/450))}else{for(let[g,v,m,p]of x0){let _=e-g,x=t-v,y=Math.sqrt(_*_+x*x)/m+.055*s+.029*a,S=p*(1.18-1.34*y+.08*r)-p*.26*(1-Xi((y-.09)/.13));c=Math.max(c,S+l*.68)}let d=Math.abs(i-2220-238*r-96*s);c=Math.max(c,375-1.5*d+l+160*r-650*Xi((Math.cos(Math.atan2(e,t)*5+.65)+.12)*1.2))}let h=Math.round(Math.atan2(e,t)*4/Math.PI)*Math.PI/4,u=Math.abs(e*Math.cos(h)-t*Math.sin(h)),f=Xi((i-1630)/650)*(1-Xi((u-120)/450));return Math.max(-95,(c+65)*Xi((2840-i)/450)*Xi((i-280)/350)*(1-f)-65)}function ah(n){if(!g0[n]){let e=new Float32Array(90601);for(let t=0;t<e.length;t++)e[t]=DA(n,t%301*24-3600,Math.floor(t/301)*24-3600);g0[n]=e}return g0[n]}function My(n,e,t){let i=ah(n),r=(e+3600)/24,s=(t+3600)/24;if(r<0||s<0||r>=300||s>=300)return 0;let a=Math.floor(r)+301*Math.floor(s);r%=1,s%=1;let o=i[a],l=i[a+1],c=i[a+301],h=i[a+301+1];return Math.max(0,r+s<=1?o+(l-o)*r+(c-o)*s:h+(c-h)*(1-r)+(l-h)*(1-s))}function y0(n,e){let t=new ka(e.map(([i,r])=>new I(i,0,r)),!0);return t.arcLengthDivisions=e.length*384,{line:t,speed:n,period:t.getLength()/n}}var by=[y0(15,[[185,2100],[205,1630],[185,1100],[-35,781],[-270,1050],[-192,1610],[-174,2040],[-82,2340],[128,2350]]),y0(11,[[534,2170],[814,2035],[1205,2170],[1440,2350],[1250,2540],[740,2510],[465,2400]]),y0(13,[[-425,2580],[-989,2650],[-1520,2490],[-1750,2230],[-1890,2400],[-1540,2770],[-848,2900],[-278,2820],[-139,2640]])],b0=[.02,.44,.18,.67,.06,.58],T4=b0.map((n,e)=>by[e>>1].period),_0=new I,M0=new I;function w0(n,e){let{line:t,speed:i,period:r}=by[n>>1],s=b0[n]+e/r,a=s-Math.floor(s);return t.getPointAt(a,_0),t.getTangentAt(a,M0),[_0.x,_0.z,Math.atan2(-M0.x,-M0.z),i]}var Gr=n=>b0.map((e,t)=>w0(t,n));var Yi=["Andorinha","Falc\xE3o","Condor","Arraia"],ha=[85,95,130,105],_l=[215,255,185,220],dr=[155,115,85,125],hh=["M\xEDssil","Escudo","Impulso","Reparo","Flares"];var xd=["Vega","Fal\xE9sia","Brisa","\xCDcaro","Lua","Raio","Nimbo","Trov\xE3o"],xe=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n)),Sn=Math.PI*2,lh=n=>Math.atan2(Math.sin(n),Math.cos(n)),qt=n=>n.q?new wt().fromArray(n.q).normalize():new wt().setFromEuler(new Mn(n.pitch,n.yaw,n.bank,"YXZ")),je=n=>new I(n.x,n.y,n.z),qn=n=>new I(0,0,-1).applyQuaternion(qt(n)),ro=n=>(dd(n)??qn(n).multiplyScalar(n.speed)).add(new I(n.wx||0,n.wy||0,n.wz||0)),E0=n=>n.speed?ro(n).normalize():qn(n),Qt=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Hr=n=>({x:3200*Math.sin(n*Sn/8),z:3200*Math.cos(n*Sn/8),y:124,yaw:n*Sn/8});function Is(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var wy=Is(32),UA=[[-1400,-500,870,580],[-1550,450,700,600],[-2200,50,880,720],[-710,-1800,660,690],[680,-1700,580,520],[1180,1430,620,450],[-900,1980,600,350],[2350,-880,480,260],[1800,420,670,120],[-250,0,200,345],[250,0,200,345]],T0=450,pr=16,mn=T0+1,wn=new Float32Array(mn**2),Sy=Is(4291),NA=Float32Array.from({length:65536},()=>Sy()*2-1);function oh(n,e){let t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i;r*=r*(3-2*r),s*=s*(3-2*s);let a=(o,l)=>NA[(o&255)+((l&255)<<8)];return(1-s)*(a(t,i)*(1-r)+a(t+1,i)*r)+s*(a(t,i+1)*(1-r)+a(t+1,i+1)*r)}function gd(n){return n=xe(n,0,1),n*n*(3-2*n)}for(let n=0;n<wn.length;n++){let e=n%mn*pr-3600,t=Math.floor(n/mn)*pr-3600,i=-38,r=oh(e/168,t/168),s=oh(e/55,t/55),a=Math.abs(oh(e/104+r*.45,t/192)),o=oh(t/242,e/273),l=1-Math.abs(oh(e/119+o*.71,t/142+r*.86));for(let[h,u,f,d]of UA){let g=((e-h)**2+(t-u)**2)/f**2;if(g<1.5){if(d>=350){let p=Math.sqrt(g)+.135*r+.074*o+.033*s,_=gd((1.05-p)/.48),x=gd((.86-p)/.83),y=1-l*l;i=Math.max(i,d*(_*(.42+.12*o+.068*r+.044*s-.17*y)+x*(.66-.22*a))-36+18*r);continue}let m=1-Math.max(0,g+.12*r+.05*s+(d===345?.24*o+.13*a:0))**1.72;i=Math.max(i,d*(m+.16*r-.19*a+.05*s)-12)}}t<-800&&(i=Math.min(i,(Math.abs(e-170*Math.sin(t/260))-115)*3));let c=Math.min(Math.abs(e),Math.abs(t),Math.abs(Math.abs(e)-Math.abs(t))*.707);if(e*e+t*t>42e4&&i>45){let h=45+Math.max(0,c-69)*2.65;e>1100&&t>0&&t<1e3&&e>t+450?i=Math.min(i,h):i=45+(i-45)*gd((c-54)/(260+r*85+o*42))}wn[n]=Math.max(-38,i)}for(let n=0;n<2;n++){let e=wn.slice();for(let t=mn+1;t<e.length-mn-1;t++){let i=gd((e[t]-90)/120);if(!i)continue;let r=(e[t-mn]+e[t+mn]+e[t-1]+e[t+1])*.25;wn[t]+=(r-e[t])*i*.72}}for(let n=0;n<35e3;n++){let e=Math.floor(Sy()*wn.length),t=0;for(let i=0;i<32&&wn[e]>12;i++){let r=e;for(let a of[-1,1,mn,-mn,mn+1,mn-1,1-mn,-mn-1])wn[e+a]<wn[r]&&(r=e+a);let s=xe(((wn[e]-wn[r])*.19-t)*.33,-2,2.8);if(wn[e]-=s,t+=s,r===e)break;e=r}}function Tn(n,e,t=0){if(t)return My(t,n,e);let i=(n+3600)/pr,r=(e+3600)/pr;if(i<0||r<0||i>=T0||r>=T0)return 0;let s=Math.floor(i)+mn*Math.floor(r);i%=1,r%=1;let a=wn[s],o=wn[s+1],l=wn[s+mn],c=wn[s+mn+1];return Math.max(0,i+r<=1?a+(o-a)*i+(l-a)*r:c+(l-c)*(1-i)+(o-c)*(1-r))}var ch=[];for(let n=0;n<9;n++)for(let e=0;e<9;e++){let t=1370+n*104,i=24+e*112,r=Tn(t,i);r>35&&n!==4&&e!==4&&i>105&&ch.push([t,i,25+wy()*14,r+60+wy()**2*420])}var Ai=Array.from({length:6},(n,e)=>[(-1)**e*(230+173*e),1910+97*e,.21*e]),yd=[],vd=new Map,md=Is(725);for(let n=0;n<wn.length;n++){let e=wn[n],t=n%mn*pr-3600,i=Math.floor(n/mn)*pr-3600;if(e>20&&e<520&&Math.abs(e-Tn(t+11,i+9))<9&&Math.abs(e-Tn(t-9,i+11))<10&&md()<.53&&!(t>1300&&i>80&&t<2360&&i<990)){let r=6+md()*9;for(let s=0;s<2;s++){let a=t+md()*18-9,o=i+md()*18-9,l=Tn(a,o);if(l<12||Math.abs(l-e)>10)continue;let c=[a,l+r*.44,o,r,n];yd.push(c);for(let h=Math.floor((a-r)/32);h<=Math.floor((a+r)/32);h++)for(let u=Math.floor((o-r)/32);u<=Math.floor((o+r)/32);u++){let f=h*512+u;vd.has(f)||vd.set(f,[]),vd.get(f).push(c)}}}}var S0=Array.from({length:49},(n,e)=>297+21*Math.cos(e*.287)+11*Math.sin(e*.64)+5*Math.sin(1.53*e)+27*Math.abs(e/24-1));function FA(n){let e=(n+252)/10.5,t=Math.floor(e);return S0[t]+(S0[t+1]-S0[t])*(e-t)}function Ps(n,e=Ai,t=0){let{x:i,y:r,z:s}=n,a=Math.abs(i),o=Math.abs(s-1650);if(t){if(r<=Tn(i,s,t))return!0;if(r>150)return!1}else{if(r>920)return!1;if(r<=Tn(i,s))return!0;if(r<560){let l=vd.get(Math.floor(i/32)*512+Math.floor(s/32));if(l)for(let[c,h,u,f]of l){let d=(r-h)/f,g=((i-c)**2+(s-u)**2)/(f*f),v=h-f*.44;if(!(d<-.8||d>1.34)){if(g<.014&&d<.65)return!0;if(v<50){if(d>.39&&d<1.1&&g<.8)return!0}else if(v>220){if(d>-.16&&g<(.84-.55*d)**2)return!0}else if(g+((d-.3)*.92)**2<.75)return!0}}}if(r<21)for(let[l,c,h]of e){if(Math.abs(i-l)>33||Math.abs(s-c)>33)continue;let u=Math.abs((i-l)*Math.cos(h)-(s-c)*Math.sin(h)),f=(s-c)*Math.cos(h)+(i-l)*Math.sin(h);if(u<9.5&&Math.abs(f)<30&&r<=6||u<7.5&&Math.abs(f-6)<12.5&&r<=13.5||u<4&&Math.abs(f-8)<3&&r<=19.5)return!0}if(r<206.5&&Math.abs(i-895)<39&&Math.abs(s-2214)<39){let l=r<10?35:r<15?29:r<164?24-r/16:r<180?22:r<195?15:r<199?18:18-(r-199)*2;if((i-895)**2+(s-2214)**2<l**2)return!0}if(a<252&&Math.abs(s)<50&&r<FA(i)&&r>220-a*a*.0024)return!0;if(i>1300&&i<2400&&s>-50&&s<1040)for(let l=0;l<ch.length;l++){let[c,h,u,f]=ch[l],d=Math.abs(c-i),g=Math.abs(h-s),v=l%4,m=v===1&&r>f*.66?u*.84:u;if(d<=m+1&&g<=m+1&&d+g<=m*(2-[.15,.2,.31,.49][v])+2&&r<f+4||Math.max(d,g)<u*.51&&r<f+17)return!0}if(o<41&&a<=801&&r<346){let l=Math.abs(a-404);if(o<=18&&r>=140&&r<=159||l<28&&o<40.5&&r<16||l<20&&o<32&&r<28||l<=13.5&&Math.abs(o-21)<=7.5&&r<=341)return!0;if(l<=11.5&&o<=16){if([66,126,268,311].some(c=>Math.abs(r-c)<6))return!0;if(l<=3.1){for(let[c,h]of[[32,60],[72,120],[274,305]])if(r>=c&&r<=h&&Math.abs(o-Math.abs((r-c)/(h-c)*30-15))<3.4)return!0}}if(Math.abs(o-17)<2.4&&r>156){let c=f=>178+153*(1-Math.abs(f-404)/404)**2,h=Math.floor(a/20)*20,u=c(h)+(c(h+20)-c(h))*(a-h)/20;if(Math.abs(r-u)<2.5||Math.abs(o-17)<1&&Math.abs(a-Math.round(a/20)*20)<1&&r<u)return!0}}}if(r<=150&&Math.hypot(i,s)>2870){let l=Math.round(Math.atan2(i,s)*8/Sn)*Sn/8,c=Math.abs(i*Math.cos(l)-s*Math.sin(l)),h=s*Math.cos(l)+i*Math.sin(l)-3200;if(c<49&&Math.abs(h)<82&&r<120.5||c<32.5&&h>-308&&h<72&&r>119&&r<121||c>24&&c<28&&h<-80&&h>-302&&r>106&&r<120||c>=29&&c<34&&h>-33&&h<37&&r>121&&r<145||c<36.5&&h>-37&&h<47&&r>=121&&(c>=33.5||h>=43.5||r>=146.5))return!0}return!1}function fr(n,e,t=Ai,i=0){let r=Math.ceil(Qt(n,e)/4);for(let s=1;s<r;s++)if(Ps(je(n).lerp(e,s/r),t,i))return!1;return!0}var C0=()=>({x:0,y:450,z:0});function Ty(n=!1,e=!1,t=!0,i=0){i=io(i);let r={arena:i,time:-3,patrol:!0,king:-1,left:300,shared:n,training:e,win:-1,crown:C0(),drop:0,planes:[],boxes:[],shots:[],events:[],seq:0};for(let s=0;s<8;s++){let a=uh(s,s%4,xd[s],!0);a.out=!t,r.planes.push(a)}for(let s=0;s<16;s++){let a=s*Sn/16,o=s%2?960:2040,l=o*Math.sin(a),c=o*Math.cos(a);r.boxes.push({x:l,z:c,y:Math.max(Tn(l,c,i)+100,s%2?510:320),type:s%5,cd:0})}return r}function uh(n,e,t,i=!1){return{i:n,j:e,name:t,bot:i,...Hr(n),q:null,acro:!1,pitch:0,bank:0,speed:0,wx:0,wy:0,wz:0,wake:0,weatherTime:null,region:0,vx:null,vy:0,vz:0,omega:0,alpha:0,beta:0,load:0,stall:!1,hp:ha[e],heat:0,cool:0,hot:!1,dead:0,age:0,miss:0,item:-1,shield:0,boost:0,nitro:1,turbo:!1,recharge:0,exhausted:!1,tookControl:!1,heal:0,lock:0,target:-1,kills:0,deaths:0,steals:0,hold:0,best:0,streak:0,hits:0,fired:0,assists:0}}function yl(n,e,t,i=-1,r=0){n.events.push({id:++n.seq,t:e,x:t.x,y:t.y,z:t.z,i:t.i,k:i,extra:r,time:n.time}),n.events.length>36&&n.events.shift()}function R0(n,e){n.king=e,n.shared||(n.left=300);for(let t of n.planes)t.streak=0;if(e>=0){let t=n.planes[e];t.steals++,yl(n,"crown",t)}}function OA(n,e){e.i===n.king&&(R0(n,-1),n.crown=je(e),n.crown.y=Math.max(250,Tn(e.x,e.z,n.arena)+100,e.y),(Ps(n.crown,n.patrol?Gr(n.time):Ai,n.arena)||n.crown.length()>2950)&&(n.crown=C0()),n.drop=n.time)}function A0(n,e,t,i){e.hp=0,e.deaths++,e.dead=n.mode==="squad"?Math.min(20,2+3*e.deaths):n.mode==="last"?1:5,n.mode==="last"&&(e.fell=n.time),n.mode==="squad"&&t>=0&&n.points[n.teams[t]]++,e.protect=!1;let r=n.planes[t];r&&r.kills++;for(let[s,a]of Object.entries(e.damage||{}))+s!==t&&n.time-a<8&&n.planes[s].assists++;e.damage={},yl(n,"death",e,t,i),n.king===e.i&&(r&&!r.dead&&!r.out?R0(n,t):OA(n,e))}function BA(n,e,t,i,r){if(!(e.dead||e.protect)){if(e.shield>0){let s=Math.min(i,e.armor);e.armor-=s,i-=s,e.armor||(e.shield=0)}e.hp-=i,(e.damage??={})[t]=n.time,e.heal=0,n.planes[t].hits++,yl(n,"hit",e,t),e.hp<=0&&A0(n,e,t,r)}}function zA(n,e,t){let i=n.king===e.i,r=n.planes[n.king]||n.crown,s=n.time*.144+e.i,a=i?{x:2020*Math.sin(s),z:2e3*Math.cos(s),y:910+175*Math.cos(s*4)}:r;if(n.training&&(a={x:1450*Math.cos(s),z:1430*Math.sin(s),y:760}),!i&&n.king>=0&&!e.miss&&e.item<0&&e.i%2){let d=n.boxes.find(g=>!g.cd&&Qt(e,g)<510&&qn(e).dot(je(g).sub(e).normalize())>.76);d&&(a=d)}if(n.mode){let d=1/0;a=null;for(let v of n.planes){if(v===e||!Cr(v)||ir(n,e,v))continue;let m=Qt(e,v)+(v.protect?300:0);m<d&&(d=m,a=v)}let g={x:0,y:Math.min(1050,n.radius*.39),z:0};(e.age<7||!a||n.mode==="last"&&os(e)>n.radius*.79&&qn(e).dot(je(e))>0)&&(a=g)}let o=Qt(e,a),l=qn(e),c=je(a).sub(e);!i&&a.speed&&c.addScaledVector(ro(a),o/900);let h=lh(Math.atan2(-c.x,-c.z)-e.yaw),u=Math.atan2(c.y,Math.hypot(c.x,c.z));for(let d=1;d<=5;d++){let g=je(e).addScaledVector(l,85*d);(Ps(g,t,n.arena)||Tn(g.x,g.z,n.arena)>g.y-60)&&(u=Math.max(u,.83))}n.mode&&e.y<Math.min(560,n.radius*.36)&&(u=Math.max(u,.36));let f=!n.training&&!i&&(n.mode?a.i!=null:n.king>=0)&&o<950&&!ur(e,a,n.time,n.arena)&&l.dot(c.normalize())>.982&&Math.sin(n.time*3+e.i*8)>(n.mode==="last"?.84:.05);return{gas:i?.98:.84+.15*Math.cos(e.i*3),pitch:xe((u-e.pitch)*3),roll:xe(-h*1.4),yaw:xe(-h*2),fire:f,use:e.hp<70||i,aim:(!n.mode||a.i!=null)&&e.lock<1&&o<830&&l.dot(c.normalize())>.952}}function Rs(n,e){n.q=e.normalize().toArray();let t=new Mn().setFromQuaternion(e,"YXZ");n.yaw=t.y,n.pitch=t.x,n.bank=t.z}var mr=[{tip:[5.57,.105,-.73],engine:[0,.06,4.98],nose:6.73,wing:[3.4,.15,-.45],fin:[1.37,2.19,3.9],gun:1.65},{tip:[5.12,.105,3.31],engine:[.815,.04,5.12],nose:8.56,wing:[3,.15,1.71],fin:[1.97,2.59,3.69],gun:1.78},{tip:[7.45,.105,.85],engine:[1.63,1.42,4.31],nose:6.13,wing:[4.5,.15,-.4],fin:[3.23,1.93,4.22],gun:2.41},{tip:[6.92,.105,2.29],engine:[1.34,.11,3.63],nose:7.08,wing:[3.5,.15,.63],fin:[4.88,.93,2.47],gun:2.1}],kA=mr.map(({tip:n,engine:e,nose:t,wing:i,fin:r},s)=>[[0,-.8,0],[0,-.15,-t],[0,0,[4.98,4.6,4.2,3.28][s]],[0,[1.54,1.37,1.71,1.3][s],-1.7],...[-1,1].flatMap(a=>[n,i,r,e,...s===2?[[1.63,2.22,1.65],[5.27,-.865,-.25]]:s===0?[[5.65,.91,-1]]:[]].map(([o,l,c])=>[o*a,l,c]))]);function VA(n,e,t,i,r){let s=qt(n),a=Math.max(1,Math.ceil(Qt(n,e)/1.8));for(let o=1;o<=a;o++){let l=o/a,c=t.clone().slerp(s,l),h=e.clone().lerp(n,l);for(let[u,f,d]of kA[n.j])if(Ps(new I(u,f,d).applyQuaternion(c).add(h),i,r))return Object.assign(n,h),n.bot||Rs(n,c),!0}return!1}function I0(n,e,t){let i=n.j,r=xe(e.roll||0),s=xe(e.pitch||0);n.age+=t,n.bot&&(n.bank+=xe(lh(-r*(e.soft?.72:1.13)-n.bank)*5)*dr[i]*t*.01745),e.turbo||(n.exhausted=!1),n.turbo=!!(e.turbo&&!n.exhausted&&!n.boost&&n.nitro>0&&n.speed>=68),n.turbo?(n.nitro=Math.max(0,n.nitro-t/3),n.recharge=1,n.nitro<1e-6&&(n.nitro=0,n.exhausted=!0)):n.recharge>0?n.recharge=Math.max(0,n.recharge-t):n.nitro=Math.min(1,n.nitro+t/8);let a=n.turbo||n.boost>0,o=dr[i]/135,l=a?_l[i]+(n.boost?120:103):xe(e.gas||0,0,1)*_l[i];if(!n.bot&&(n.q||n.speed>=68||Math.abs(n.y-124)>.01))Rs(n,_y(n,e,t,qt(n),dr[i]*Math.PI/180,l,a));else if(n.speed+=xe((l-n.speed)*(a?2.4:1.35)-23*Math.sin(n.pitch)-8*Math.abs(Math.sin(n.bank)),-85,a?169:82)*t,!n.bot||n.speed<68&&n.age<6&&n.y<=124.01&&!n.q)n.pitch=0,n.bank=0,n.y=124;else{let v=(n.speed>45?1:.45)*o;n.yaw=lh(n.yaw+t*v*(Math.sin(n.bank)*1.22-(e.yaw||0)*.62+Math.sin(n.bank)*s*.62)),n.pitch=xe(n.pitch+t*(v*s*1.14*Math.cos(n.bank)-(n.speed<46?.65:0)),-1.54,1.54),n.age<4.3&&!e.manual&&n.pitch<.105&&s>=0&&(n.pitch=Math.min(.105,n.pitch+t*.43))}n.weatherTime!=null&&(n.weatherTime+=t,(n.q||n.bot)&&xy(n,n.weatherTime,n.region,Tn));let c=ro(n),h=c.clone().normalize(),u=je(n).addScaledVector(c,t),f=u.length(),d=u.clone().normalize(),g=d.dot(h);if(f>3550&&g>0){let v=xe((f-3550)/430,0,1);if(n.yaw=lh(n.yaw+xe(lh(Math.atan2(u.x,u.z)-n.yaw))*t*v*3),(n.bot||n.y>2800)&&(n.pitch+=xe(-Math.asin(d.y)*.3-n.pitch)*t*v*2),n.q){let m=qt(n);Rs(n,qt({...n,q:null})),m0(n,dd(n).applyQuaternion(qt(n).multiply(m.invert())))}!n.bot&&n.y<2800&&d.setY(0).normalize(),u.addScaledVector(d,-g*v*n.speed*t)}f>3990&&u.clampLength(0,3990),Object.assign(n,{x:u.x,y:u.y,z:u.z})}function _d(n,e,t=1/60){if(n.win>=0||(n.time+=t,n.time<0))return;n.mode&&(n.left=Math.max(0,300-n.time),n.left<1e-7&&(n.left=0),n.mode==="last"&&(n.radius=Xv(n.left)));let i=n.arena?[]:n.patrol?Gr(n.time):Ai,r=1e9,s=-1;n.king<0&&n.time-n.drop>15&&(n.crown=C0());let a=n.planes.filter(o=>!o.out&&!o.dead&&o.speed>90).map(o=>({i:o.i,x:o.x,y:o.y,z:o.z,f:E0(o)}));for(let o of n.boxes)o.cd=Math.max(0,o.cd-t);for(let o of n.planes){if(o.out)continue;if(o.dead){if(n.mode==="last")continue;if(o.dead=Math.max(0,o.dead-t),!o.dead){let p={...o};o.aggressive=!1,Object.assign(o,uh(o.i,o.j,o.name,o.bot));for(let _ of["kills","deaths","steals","best","hold","hits","fired","assists"])o[_]=p[_]}continue}let l=o.bot?zA(n,o,i):e[o.i]||{},c=je(o),h=qt(o);if(o.weatherTime=n.time-t,o.region=n.arena,o.wake=yy(o,a),I0(o,l,t),VA(o,c,h,i,n.arena)){A0(n,o,-1,"Impacto");continue}if(n.mode==="last"&&os(o)>n.radius&&(o.hp-=ha[o.j]*(n.left<=60?.2:.09)*t,o.hp<=0)){A0(n,o,-1,"Domo");continue}o.protect=o.age<3&&!l.fire&&!o.aggressive,l.fire&&(o.aggressive=!0);for(let p of["boost","shield","cool","heal"])o[p]=Math.max(0,o[p]-t);if(o.heal&&(o.hp=Math.min(ha[o.j],o.hp+6.25*t)),!o.protect){if(!n.mode&&n.king<0){let p=je(o).sub(c),_=c.sub(n.crown),x=p.lengthSq(),y=p.dot(_),S=y*y-x*(_.lengthSq()-625);if(x&&S>=0){let w=(-y-Math.sqrt(S))/x;(w>=0&&w<=1&&w<r||_.lengthSq()<625&&r>0)&&(r=Math.max(0,w),s=o.i)}}for(let p of n.boxes)if(!p.cd&&Qt(p,o)<48){if(p.type===0){if(o.miss)continue;o.miss=1}else{if(o.item>=0&&!l.swap)continue;o.item=p.type}p.cd=25,yl(n,"item",o,p.type)}}if(l.use&&o.item>0&&!o.used){let p=o.item;if(o.item=-1,yl(n,"use",o,p),p===1&&(o.shield=5,o.armor=50),p===2&&(o.boost=3),p===3&&(o.heal=4),p===4)for(let _ of n.shots)_.target===o.i&&(_.target=-1)}o.used=!!l.use;let u=qn(o),f=-1,d=.94;if(l.aim&&o.miss&&!l.cancel){for(let p of n.planes)if((l.follow==null||p.i===l.follow)&&!p.dead&&!p.out&&o!==p&&!ir(n,o,p)&&!p.protect&&Qt(o,p)<850){let _=u.dot(je(p).sub(o).normalize());_>d&&fr(o,p,i,n.arena)&&!ur(o,p,n.time,n.arena)&&(d=_,f=p.i)}}l.aim&&(o.lock=f<0?0:Math.min(1,o.target===f?o.lock+t/1.3:t),o.target=f);let g=n.planes[o.target],v=!l.aim&&o.lock>=1&&o.miss&&!l.cancel&&g&&(l.follow==null||l.follow===g.i)&&!ir(n,o,g)&&!g.out&&!g.dead&&!g.protect&&Qt(o,g)<850&&u.dot(je(g).sub(o).normalize())>.94&&fr(o,g,i,n.arena)&&!ur(o,g,n.time,n.arena);o.heat<.28&&(o.hot=!1);let m=l.fire&&!o.hot&&!o.cool;if(v||m){let p=je(o).addScaledVector(u,mr[o.j].nose+.35);v||p.add(new I((o.fired%2?1:-1)*mr[o.j].gun,-.25,0).applyQuaternion(qt(o)));let _={...p,v:u,k:o.i,life:v?6:1.23,target:v?o.target:-1,m:!!v};n.shots.push(_),o.fired++,v?(o.miss=0,yl(n,"missile",o,o.target)):(o.cool=.065,o.heat+=1/60,o.heat>=.999&&(o.hot=!0))}l.aim||(o.lock=0,o.target=-1),(!l.fire||o.hot)&&(o.heat=Math.max(0,o.heat-t*.4))}if(s>=0&&n.king<0&&!n.planes[s].dead&&R0(n,s),n.shots=n.shots.filter(o=>{let l=n.planes[o.target];if(l&&!l.dead&&!l.out){let g=je(l).sub(o).normalize();g.dot(o.v)<-.1||!fr(o,l,i,n.arena)?o.target=-1:o.v.lerp(g,t*4).normalize()}let c=(o.m?430:900)*t,h=je(o),u=h.clone().addScaledVector(o.v,c);if(Ps(u,i,n.arena)||!fr(h,u,i,n.arena)||u.length()>4e3)return!1;let f,d=1/0;for(let g of n.planes)if(!g.dead&&!g.out&&!g.protect&&g.i!==o.k&&!ir(n,g,n.planes[o.k])){let v=je(g).sub(h),m=xe(v.dot(o.v),0,c);m<d&&v.addScaledVector(o.v,-m).lengthSq()<(o.m?400:144)&&(f=g,d=m)}return f?(BA(n,f,o.k,o.m?55:6,o.m?"M\xEDssil":"Metralhadora"),!1):(Object.assign(o,u),(o.life-=t)>0)}),n.mode)return qv(n,ha);if(n.king>=0){let o=n.planes[n.king];o.hold+=t,o.streak+=t,o.best=Math.max(o.best,o.streak),!n.training&&(n.left-=t)<1e-7&&(n.left=0,n.win=n.king)}}var Ay=new WeakMap;function GA(n){let e=[];return n.traverse(t=>{let{hinge:i,control:r,side:s,fan:a}=t.userData;a&&e.push({node:t,control:"Fan",side:a}),i&&e.push({node:t,control:r,side:s,axis:new I(...i).normalize()})}),Ay.set(n,e),e}function Ml(n,e){let{bank:t,pitch:i,yaw:r,flap:s}=e;for(let{node:a,control:o,side:l,axis:c}of Ay.get(n)||GA(n)){let h=0;switch(o){case"Fan":a.rotation.z=l*(e.spin??0);continue;case"Flap":h=23*s;break;case"Aileron":h=-l*t*22;break;case"Elevator":h=-i*25;break;case"Canard":h=i*19;break;case"Rudder":h=r*27;break;case"Elevon":h=xe(-l*t*.78-i*.85)*29;break}a.quaternion.setFromAxisAngle(c,h*zt.DEG2RAD)}}function Md(n){let e=new wt,t=new wt,i={bank:0,pitch:0,yaw:0,flap:0,spin:0},r;return(s,a,o,l)=>{if(o===r)return i;let c=o-r,h=r===void 0||c<0||c>.35;r=o,t.copy(e).invert().multiply(s),e.copy(s);let u=h?0:(t.w<0?-2:2)/c;h||(i.spin=(i.spin+Math.min(.21,c*(1.25+4.8*Math.min(a/300,1))))%(2*Math.PI));let f=dr[n]/135,d=h?1:1-Math.exp(-c*(n===2?9:15)),g=1-.28*zt.smoothstep(a,155,315),v=l?.roll??-t.z*u/(dr[n]*zt.DEG2RAD),m=l?.pitch||t.x*u/(1.14*f),p=l?.yaw??-t.y*u/(.75*f);i.bank+=(xe(v)*g-i.bank)*d,i.pitch+=(xe(m)*g-i.pitch)*d,i.yaw+=(xe(p)*g-i.yaw)*d;let _=1-zt.smoothstep(a,62,116);return i.flap+=(_-i.flap)*(h?1:1-Math.exp(-c*2.65)),i}}function Ey(n,e,t=!0){let i=t?e%9:0,r=s=>Math.sin(2*Math.PI*xe((i-s)/2,0,1));Ml(n,{spin:e*1.25,bank:r(0),pitch:r(2),yaw:r(4),flap:.5-.5*Math.cos(Math.PI*xe(i-6,0,2))})}var bl;function Cy(){if(bl)return bl;let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=414,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(c,...h)=>{e.fillStyle=c,e.fillRect(...h)},s=(c,h,u,f,d="#f6ebcc")=>{e.font="900 "+f+"px sans-serif",e.fillStyle=d,e.fillText(c,h,u)},a="#13202b",o="#f7eed8",l="#ffb931";for(let c=0;c<8;c++){if(e.save(),e.translate(c%4*256,c>=4?256:0),e.beginPath(),e.rect(0,0,256,256),e.clip(),r(["#eeeeee","#ff6929","#ffbf34","#174969","#e8e8e8","#89332a","#253f56","#354e5c"][c],0,0,256,256),c===0||c===1){for(let h=0;h<256;h+=4)r("#0613281c",0,h,256,2),r("#fff6",h,0,1,256);for(let h=0;h<9;h++){e.fillStyle="#0a122526",e.beginPath();let u=i()*256;e.moveTo(0,u),e.lineTo(90+i()*160,u+18),e.lineTo(0,u+8),e.fill()}for(let h of c?[122,134]:[38,215]){r("#11233899",h-2,0,5,256);for(let u=0;u<256;u+=7)r("#fff9",h+3,u,2,4)}if(c){r(a,125,0,7,256);for(let h=0;h<256;h+=5)r("#8e9da1",126,h,5,2);r("#651e16",141,77,46,24),s("OPS",146,94,16);for(let h of[54,145])r("#781e12aa",h,112,56,50),r("#ef581d",h+2,114,52,44),r("#ff9b49",h,112,56,14),r("#342926",h+25,118,6,6)}}else if(c===2){for(let h of[88,151])r(a,h,0,17,256),r(o,h+4,0,7,256);r(a,103,110,50,43),s("07",109,143,32)}else if(c===3){for(let h=0;h<256;h++)r(h<138?"hsl(198,62%,"+(73-h*.4)+"%)":"hsl(210,65%,"+(10+(h-138)*.22)+"%)",0,h,256,1);for(let h=0;h<256;h+=22)r("#09152888",h,137-i()*27,20,31);e.transform(1,0,-.32,1,0,0);for(let h of[88,112,206])r("#e8fbff70",h,26,14,99)}else if(c>=5){r("#0a1620",6,6,244,244),r("#96a4a9",11,11,234,234),r(["#a22d1e","#293d4e","#203444"][c-5],13,14,230,229);for(let h of[27,211]){r(a,h,15,20,227),r("#72808a",h+2,16,15,224),r("#bfcccd",h+3,16,3,224);for(let u of[25,222])r("#152331",h+4,u,11,10),r("#ccd4cc",h+6,u+1,6,5)}for(let h of[22,209]){r(a,55,h,146,24);for(let u=60;u<194;u+=24)e.save(),e.translate(u,h+3),e.transform(1,0,.46,1,0,0),r(l,0,0,11,18),e.restore()}if(c!==7){for(let h=0;h<4;h++)r(a,63,59+h*10,70,6),r("#ffffff59",63,65+h*10,70,2);r(a,58,108,140,44),s(c===5?"TOOLS":"TT - 07",67,141,32),r(o,141,161,56,36);for(let h=145;h<194;h+=4)r(a,h,166,i()*3+1,21);s("TT / 04",60,182,18)}else s("TT",155,195,19)}if(c>=4||c===2)for(let h=0;h<330;h++)r(i()<.5?"#fff4":"#1114",i()*256,i()*256,1+i()*7,1);e.restore()}return bl=new xi(n),bl.colorSpace=rn,bl.anisotropy=4,bl}function Ry(n,e,t,i,r){let s=a=>5+246*zt.clamp(a,0,1);n.setXY(e,(256*(t%4)+s(i))/1024,(256*(1-(t>>2))+s(r))/512)}function Iy(){let n=new Vi,e=n.attributes.uv;for(let t=0;t<e.count;t++)Ry(e,t,7,e.getX(t),e.getY(t));return{geometry:n,material:new ui({map:Cy(),metalness:.34,roughness:.51})}}function HA(n){let e=n.attributes.position,t=n.index.array,i=Array.from({length:e.count},(o,l)=>l);function r(o){for(;i[o]!==o;)o=i[o];return o}for(let o=0;o<t.length;o+=3){let l=r(t[o]);i[r(t[o+1])]=l,i[r(t[o+2])]=l}let s=[],a=new I;return i.map((o,l)=>(s[r(l)]??=new ei).expandByPoint(a.fromBufferAttribute(e,l)))}function bd(n){let e=n.geometry,t=n.name,{position:i,normal:r,color:s}=e.attributes,a=["Cart","Gantry","Hangar"].includes(t),o=a?HA(e):null,l=new vt(new Float32Array(i.count*2),2),c=new I;for(let h=0;h<i.count;h++){let u=i.getX(h),f=i.getY(h),d=i.getZ(h),g=r.getZ(h),v=r.getX(h),m=Math.abs(g)>=Math.abs(v),p=m?u*Math.sign(g):-d*Math.sign(v),_=s.getX(h),x=s.getZ(h),y=0,S=.5+p/.25,w=(f+.49)/.58;if(a){y=4;let T=o[h];T.getSize(c);let E=m?c.x:c.z;E>.58&&E<9&&c.y>.36&&E<3.8*c.y&&c.y<6&&Math.max(Math.abs(v),Math.abs(g))>.99?(y=t==="Cart"||_>x?5:6,S=m?(u-T.min.x)/E:(d-T.min.z)/E,(m?g<0:v>0)&&(S=1-S),w=(f-T.min.y)/c.y):(S=(m?u:d)*.11%1/2+.5,w=(Math.abs(r.getY(h))>.8?m?d:u:f)*.11%1/2+.5)}else t==="Vest"?(S=.5+p/.5,w=(f-.08)/.45,_>.95&&s.getY(h)<.25?y=1:(_>.5||x<.04)&&(y=4)):t==="Helmet"&&(S=.5+u/.3,w=(f-.185)/.111,y=4,_>.95&&x<.1?y=2:x>.23&&_<.04&&g>.01&&(y=3,w=(f-.088)/.107));y!==0&&y!==4&&s.setXYZ(h,1,1,1),Ry(l,h,y,S,w)}s.needsUpdate=!0,e.setAttribute("uv",l),n.material=n.material.clone(),n.material.map=Cy(),n.material.metalness=a?.29:t==="Helmet"?.2:.04,n.material.roughness=a?.54:t==="Helmet"?.33:.81}var P0=[["#176ee6","#56dcff","VELOCIDADE","A-01"],["#d32738","#ff7342","INTERCEPTA\xC7\xC3O","F-02"],["#e99512","#ffcf4c","CARGA PESADA","C-03"],["#00a599","#98ffbf","ASA DELTA","AR-04"]];function Py(n){let e=document.createElement("canvas"),t=n==="deck",i=n==="door",r=e.width=i?2048:1024,s=e.height=t?1536:i?1024:512,a=e.getContext("2d",{willReadFrequently:!0}),o=new xi(e);o.colorSpace=rn,o.anisotropy=4;let l=(v,m,p,_,x)=>{a.fillStyle=x,a.fillRect(v,m,p,_)};function c(v,m,p,_,x,y=r){a.fillStyle=x,a.font="italic 1000 "+_+"px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(v,m,p,y)}function h(v,...m){a.fillStyle=v,a.beginPath();for(let p=0;p<m.length;p+=2)a.lineTo(m[p],m[p+1]);a.closePath(),a.fill()}function u(v,m,p,_,x){a.save(),a.translate(v,m),a.scale(p,_);let y=a.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,x),y.addColorStop(1,"transparent"),l(-1,-1,2,2,y),a.restore()}function f(v,m,p,_){a.save(),a.translate(v,m),a.scale(_,_);for(let x=0;x<p;x++)h("#ffc045",x*38,0,x*38+21,0,x*38+4,28,x*38-17,28);a.restore()}function d(v,m,p,_){a.save(),a.translate(m,p);for(let x=0;x<2;x++){if(a.scale(-1,1),h(_,...[[0,-54,32,-24,184,-106,86,0,31,16,55,124,0,59],[0,-106,36,-68,116,-79,187,-38,90,-39,53,42,0,122],[0,-45,52,-28,80,-81,193,-62,159,2,80,12,54,73,0,115],[0,-86,190,65,58,35,18,64,0,145]][v]),v===1&&h("#0e1b31",14,-39,65,-25,22,-16),v===2)for(let S=0;S<3;S++)h("#0c2133",93+S*23,-39,105+S*23,-37,89+S*23,16,81+S*23,16);v===3&&h("#132634",17,-14,98,29,30,10)}a.restore()}function g(v){let[m,p,_,x]=P0[v],y=492,S=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;l(0,0,r,s,"#243449");let w=i?128:t?96:64;for(let M=0;M<s;M+=w)for(let b=0;b<r;b+=w)l(b,M,w,w,"rgba(154,183,198,"+S()*.17+")");if(i){for(let M=0;M<2;M++){a.save(),M&&(a.translate(r,0),a.scale(-1,1)),h(m,0,0,446,0,202,s,0,s),h(p,459,0,482,0,238,s,215,s);for(let b=0;b<6;b++){let R=235+b*89;h("#051628ac",0,R,260-b*20,R-110,247-b*20,R-52,0,R+55)}l(45,0,40,s,"#172536"),l(55,50,13,s-100,p),l(102,800,760,8,p),M||f(320,846,14,.89),a.restore()}l(440,217,1168,23,"#09182a"),c("T W I N    T A I L S     /     A V I A \xC7 \xC3 O",1024,286,38,p),c(Yi[v].toUpperCase(),1024,427,176,"#f4f9fc",1130),c("0"+(v+1),565,655,300,"#e5f1fa"),d(v,1482,638,p),c(_,1464,858,35,"#eafaff"),l(0,938,r,86,"#0b1c2a");for(let M=0;M<23;M++)l(12+90*M,954,68,8,M%4?m:p);l(1019,0,10,s,"#091824")}else if(t){l(0,0,r,s,"#101c2780");for(let M of[-1,1]){a.save(),a.translate(r/2,0),a.scale(M,1),l(177,0,4,s,"#f7eab8"),l(186,0,10,s,m);for(let b=0;b<15;b++)l(207,b*105,278,3,"#8fa6ad"),l(202,b*105+5,5,42,p),f(368,b*105+32,7,.42);for(let b=0;b<8;b++){l(315+b*22,0,13,s,"#0d1726");for(let R=0;R<s;R+=14)l(315+b*22,R,13,3,"#627479")}a.restore()}for(let M=30;M<s;M+=130)l(503,M,18,69,"#d2decf");for(let M of[454,570])for(let b=0;b<53;b++)l(M+S()*27-14,S()*s,1+S()*4,80+S()*325,"#050a101b");for(let M=100;M<s;M+=216)for(let b of[168,856])u(b,M,203,150,m+"90"),u(b,M,130,100,"#b0e4ff54");for(let M of[292,732])c(x,M,625,54,"#d4dfdb",145);for(let M=0;M<4;M++)h(p,465,248+37*M,512,219+37*M,559,248+37*M,559,259+37*M,512,230+37*M,465,259+37*M);u(512,700,215,249,"#000711f2")}else{l(0,48,r,194,m),l(0,247,r,8,p),c(Yi[v].toUpperCase(),513,141,111,"#edf5ff",777);for(let M=0;M<12;M++)l(50+M*81,276,54,32,"#0b1827");for(let M=0;M<4;M++){l(M*256+38,344,183,148,"#121c2d");for(let b=0;b<12;b++)l(M*256+44,350+b*11,171,4,"#425365");u(130+M*256,303,122,175,"#aadbff70")}}for(let M=0;M<s;M+=w)for(let b=0;b<r;b+=w){l(b,M,w,2,"#0007149a"),l(b,M+2,w,1,"#e0fcff48"),l(b,M,1,w,"#040d1760");for(let R of[5,w-6])for(let B of[6,w-5])l(b+R,M+B,3,4,"#bbdeed60"),l(b+R,M+B,3,3,"#000c1be0");t||l(b+S()*w,M+3,2+S()*9,S()*w*.75,"#07132529")}if(i){for(let M of[372,1024,1676])u(M,135,397,670,"#c1edff72");for(let M of[46,2002])u(M,528,230,613,p+"82")}let T=a.createImageData(256,256);for(let M=0;M<T.data.length;M+=4)T.data.fill(S()<.46?244:7,M,M+3),T.data[M+3]=S()*22;let E=document.createElement("canvas");E.width=E.height=256,E.getContext("2d").putImageData(T,0,0),l(0,0,r,s,a.createPattern(E,"repeat")),o.needsUpdate=!0}return{map:o,repaint:g}}var Ls=-2.762,ua=Math.PI,Ly=Array.from({length:8},(n,e)=>Hr(e));function WA(n){let e=-1,t=146**2;return Ly.forEach((i,r)=>{let s=(n.x-i.x)**2+(n.z-i.z)**2+(n.y-i.y)**2;s<t&&(e=r,t=s)}),e}function Dy(n,e=0){return zt.smoothstep(e>0?-e:n,-2.4,0)}function XA(n){let e=["deck","door","wall"].map(Py),t=new sn,i=e.map(({map:l},c)=>{let h=rh(c===0?"tread":"brushed").normalMap.clone();return h.repeat.set(24,c?12:38),h.needsUpdate=!0,new ui({map:l,normalMap:h,normalScale:new De(.19,.19),roughness:c?.58:.69,metalness:c?.24:.17,emissiveMap:l,emissive:16777215,emissiveIntensity:c?.37:.17})});function r(l,c,h,u,f,d,g,v){let m=new st(t,i[l]);return m.position.set(c,h,u),m.scale.set(f,d,1),m.rotation.set(g,v,0),n.add(m),m}r(0,0,Ls,3,52,76,-ua/2,0),r(2,0,9.5,41,59,25,0,ua);for(let l of[-1,1])for(let c of[-15,22])r(2,28.38*l,9.8,c,37,25,0,-l*ua/2);let s=r(1,0,10,-31.4,44.6,23,0,0),a=new St({color:529184}),o=new st(t,a);return o.position.z=-.03,s.add(o),o.scale.set(66/44.6,27/23,1),{shutter:s,paint:l=>e.forEach(c=>c.repaint(l))}}function Uy(n,e){for(let D of["Cart","Gantry","Vest","Sleeve","Thigh","Boot","Glove","Helmet"])bd(e[D]);let t=new pn;n.add(t);let{paint:i,shutter:r}=XA(t);t.add(e.Gantry,e.Strips,e.Lift,e.LiftLight),e.LiftLight.material=e.LiftLight.material.clone(),e.Strips.material=e.Strips.material.clone(),e.Wand.material=e.Wand.material.clone();let s={};function a(D,F){let W=new Wn(e[D].geometry,e[D].material,F);return W.frustumCulled=!1,t.add(W),s[D]=W,W}let o=new Ot,l=new We,c=new We,h=new We,u=new We;function f(D,F,W,H,X,q,Z=0,ie=0,ce=0,Ne=1){o.position.set(H,X,q),o.rotation.set(Z,ie,ce,"YXZ"),o.scale.setScalar(Ne),o.updateMatrix(),W&&o.matrix.premultiply(W);let Fe=s[D];if(Fe.setMatrixAt(F,o.matrix),Fe.instanceMatrix.needsUpdate=!0,D==="Vest")return c.copy(o.matrix);if(D==="Thigh"||D==="Sleeve")return h.copy(o.matrix);if(D==="Glove")return u.copy(o.matrix)}let d=a("Fan",6);a("Cart",8);let g=document.createElement("canvas");g.width=g.height=128;let v=g.getContext("2d"),m=v.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"#000310ed"),m.addColorStop(.6,"#01061586"),m.addColorStop(1,"#01061500"),v.fillStyle=m,v.fillRect(0,0,128,128);let p=new Wn(new sn().rotateX(-ua/2),new St({map:new xi(g),transparent:!0,depthWrite:!1}),23);p.frustumCulled=!1,t.add(p);function _(D,F,W,H,X){l.makeScale(H,1,X).setPosition(F,Ls+.016,W),p.setMatrixAt(D,l),p.instanceMatrix.needsUpdate=!0}let x=6;for(let D of["Vest","Helmet","Sleeve","Glove","Baton","Wand","Thigh","Boot"])a(D,["Vest","Helmet"].includes(D)?x:["Baton","Wand"].includes(D)?4:2*x).instanceMatrix.setUsage(Mi);let y=p.material.map,S=new Wn(new sn,new St({map:y,blending:yi,transparent:!0,depthWrite:!1}),10),w=g.cloneNode(),T=w.getContext("2d");T.fillStyle="white",T.fillRect(0,0,128,128),T.globalCompositeOperation="destination-in",T.drawImage(g,0,0),S.material.map=new xi(w),S.frustumCulled=!1,t.add(S);let E=new be;function M(D){let F=P0[D][1];e.LiftLight.material.emissive.set(F),e.Strips.material.emissive.set(F).multiplyScalar(.48);for(let W=0;W<10;W++){let H=W%2?1:-1,X=Math.floor(W/2);o.position.set(H*[22.18,15.95,15.95,18,18][X],[8,17.34,17.34,Ls+.026,Ls+.026][X],[-31.64,-30.6,-19.6,-25,-6][X]),o.scale.set([4,14,14,14,14][X],[28,2.6,2.6,12,12][X],1),o.rotation.set(X>=3?-ua/2:0,0,0),o.updateMatrix(),S.setMatrixAt(W,o.matrix),S.setColorAt(W,E.set(X===1||X===2?"#ffe4ac":F).multiplyScalar(X>=3?.24:.34))}S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0}function b(D,F,W,H,X,q,Z){let ie=Math.sin(X),ce=f("Vest",D,null,F,Ls+(D<2?1.01:0)+.931+.036*q*Math.abs(ie),W,.03*q,H,.024*ie,1.06);_(D,F,W,D<2?4.2:1.42,D<2?2.74:1.05),f("Helmet",D,ce,0,.558,0,.028*ie,.29*Math.sin(X*.48));for(let Ne=0;Ne<2;Ne++){let Fe=Ne?1:-1,z=D*2+Ne,$=Fe*q*ie,ne=f("Thigh",z,ce,.099*Fe,-.006,0,-.49*$-.075,0,Fe*.087);f("Boot",z,ne,0,-.424,0,.095+.57*q*Math.max(0,Fe*Math.cos(X)));let J=D<2,fe=Z?1.27+Math.sin(X)*.5:2.52+.17*Math.sin(X),pe=f("Sleeve",z,ce,Fe*.22,.43,0,J?-.18:.51*$,0,Fe*(J?fe:.15)),_e=f("Glove",z,pe,0,-.28,0,J?-.11:-.29,0,J?Fe*(Z?.51:1.13):0);J&&(f("Baton",z,_e,0,0,0),f("Wand",z,_e,0,0,0))}}function R(D){i(D),M(D);let F=0;for(let H of[-1,1])for(let X=0;X<4;X++){let q=H*[13.8,20.5,18.8,17][X],Z=[-10,-22,4,20][X];f("Cart",F,null,q,Ls,Z,0,-H*(.24+X*.51)),_(6+F,q,Z,4.8,2.8),F++}let W=[[[-20,-15,1.13],[20,-15,1.13]],[[-19,-16,.98],[-14,-19,.93],[19,-16,.98],[14,-19,.93]],[[-17,-20,1.43],[17,-20,1.43],[-20,10,1.24],[20,10,1.24]],[[-20,-14,.85],[-15,-20,.85],[-20,10,.85],[20,-14,.85],[15,-20,.85],[20,10,.85]]];d.count=W[D].length;for(let H=0;H<6;H++){let[X,q,Z]=W[D][H]??[0,0,0];Z&&f("Fan",H,null,X,Ls,q,0,-Math.sign(X)*(.35+D*.21),0,Z),_(14+H,X,q,7*Z,7*Z)}}let B=-1;return(D,F,W,H,X,q,Z,ie)=>{let ce=WA(D);if(t.visible=ce>=0,ce<0)return 0;let Ne=Ly[ce],Fe=ce===W?H:F?.[ce]?.j??ce%4;t.position.copy(Ne),t.rotation.y=Ne.yaw,B!==Fe&&(R(Fe),B=Fe),e.Lift.visible=e.LiftLight.visible=Z;let z=Z?ie.position.x:0;if(Z)for(let J of[e.Lift,e.LiftLight])J.position.set(z,Ls,0),J.rotation.y=ie.rotation.y;if(_(20,z,0,Z?16:12,Z?14:9),p.count=Z?23:21,Z)for(let J of[0,1])l.makeRotationY(ie.rotation.y),l.scale(o.scale.set(J?10:3.8,1,J?3.4:10)),l.setPosition(z,Ls+.33,0),p.setMatrixAt(21+J,l);let $=W===ce?q:1;r.visible=$<1,r.position.y=8.65+$*28;let ne=$>=1||Z;s.Wand.material.color.set(ne?1179647:16746835),s.Wand.material.emissive.set(ne?3866554:16726292);for(let J=0;J<2;J++){let fe=J?1:-1;b(J,fe*9.35,-18,-fe*.48,X*4.3,0,ne);let pe=X*.44+J*ua;b(2+J,fe*(14.6+3.55*Math.sin(pe)),-13.3,fe*ua/2*Math.tanh(Math.cos(pe)*6),X*6.8+J,Math.min(1,2*Math.abs(Math.cos(pe))),!1);let _e=X*.235+J*2.3;b(4+J,Z?J?12.3:-4.65:fe*15.8,Z?1+2.3*Math.sin(2*_e):2+7*Math.sin(_e),ua*.5*(1-Math.tanh(Math.cos(_e)*6)),X*6+J,Math.min(1,2*Math.abs(Math.cos(_e))),!1)}return zt.smoothstep(115-D.distanceTo(t.position),0,70)}}var eg={};Hv(eg,{ArrayBufferTarget:()=>Vy,FileSystemWritableFileStreamTarget:()=>Gy,Muxer:()=>$E,StreamTarget:()=>X0});var G0=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},O=(n,e,t)=>(G0(n,e,"read from private field"),t?t.call(n):e.get(n)),dt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Zn=(n,e,t,i)=>(G0(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),qA=(n,e,t,i)=>({set _(r){Zn(n,e,r,t)},get _(){return O(n,e,i)}}),bt=(n,e,t)=>(G0(n,e,"access private method"),t),At=new Uint8Array(8),Yr=new DataView(At.buffer),zn=n=>[(n%256+256)%256],kt=n=>(Yr.setUint16(0,n,!1),[At[0],At[1]]),YA=n=>(Yr.setInt16(0,n,!1),[At[0],At[1]]),Fy=n=>(Yr.setUint32(0,n,!1),[At[1],At[2],At[3]]),Ae=n=>(Yr.setUint32(0,n,!1),[At[0],At[1],At[2],At[3]]),ZA=n=>(Yr.setInt32(0,n,!1),[At[0],At[1],At[2],At[3]]),ho=n=>(Yr.setUint32(0,Math.floor(n/2**32),!1),Yr.setUint32(4,n,!1),[At[0],At[1],At[2],At[3],At[4],At[5],At[6],At[7]]),H0=n=>(Yr.setInt16(0,2**8*n,!1),[At[0],At[1]]),Xr=n=>(Yr.setInt32(0,2**16*n,!1),[At[0],At[1],At[2],At[3]]),L0=n=>(Yr.setInt32(0,2**30*n,!1),[At[0],At[1],At[2],At[3]]),Zi=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},Cd=n=>n&&n[n.length-1],W0=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},qr=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Oy=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},By=Oy(0),zy=n=>[Xr(n[0]),Xr(n[1]),L0(n[2]),Xr(n[3]),Xr(n[4]),L0(n[5]),Xr(n[6]),Xr(n[7]),L0(n[8])],ph=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(ph):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,ph(t)])),Al=n=>n>=0&&n<2**32,Dn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),an=(n,e,t,i,r)=>Dn(n,[zn(e),Fy(t),i??[]],r),KA=n=>{let e=512;return n.fragmented?Dn("ftyp",[Zi("iso5"),Ae(e),Zi("iso5"),Zi("iso6"),Zi("mp41")]):Dn("ftyp",[Zi("isom"),Ae(e),Zi("isom"),n.holdsAvc?Zi("avc1"):[],Zi("mp41")])},D0=n=>({type:"mdat",largeSize:n}),jA=n=>({type:"free",size:n}),wd=(n,e,t=!1)=>Dn("moov",null,[$A(e,n),...n.map(i=>JA(i,e)),t?RE(n):null]),$A=(n,e)=>{let t=qr(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=W0(a.samples);return o.presentationTimestamp+o.duration})),F0),i=Math.max(...e.map(a=>a.id))+1,r=!Al(n)||!Al(t),s=r?ho:Ae;return an("mvhd",+r,0,[s(n),s(n),Ae(F0),s(t),Xr(1),H0(1),Array(10).fill(0),zy(By),Array(24).fill(0),Ae(i)])},JA=(n,e)=>Dn("trak",null,[QA(n,e),eE(n,e)]),QA=(n,e)=>{let t=W0(n.samples),i=qr(t?t.presentationTimestamp+t.duration:0,F0),r=!Al(e)||!Al(i),s=r?ho:Ae,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Oy(n.info.rotation):n.info.rotation:a=By,an("tkhd",+r,3,[s(e),s(e),Ae(n.id),Ae(0),s(i),Array(8).fill(0),kt(0),kt(0),H0(n.info.type==="audio"?1:0),kt(0),zy(a),Xr(n.info.type==="video"?n.info.width:0),Xr(n.info.type==="video"?n.info.height:0)])},eE=(n,e)=>Dn("mdia",null,[tE(n,e),nE(n.info.type==="video"?"vide":"soun"),iE(n)]),tE=(n,e)=>{let t=W0(n.samples),i=qr(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!Al(e)||!Al(i),s=r?ho:Ae;return an("mdhd",+r,0,[s(e),s(e),Ae(n.timescale),s(i),kt(21956),kt(0)])},nE=n=>an("hdlr",0,0,[Zi("mhlr"),Zi(n),Ae(0),Ae(0),Ae(0),Zi("mp4-muxer-hdlr",!0)]),iE=n=>Dn("minf",null,[n.info.type==="video"?rE():sE(),aE(),cE(n)]),rE=()=>an("vmhd",0,1,[kt(0),kt(0),kt(0),kt(0)]),sE=()=>an("smhd",0,0,[kt(0),kt(0)]),aE=()=>Dn("dinf",null,[oE()]),oE=()=>an("dref",0,0,[Ae(1)],[lE()]),lE=()=>an("url ",0,1),cE=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Dn("stbl",null,[hE(n),wE(n),SE(n),TE(n),AE(n),EE(n),e?CE(n):null])},hE=n=>an("stsd",0,0,[Ae(1)],[n.info.type==="video"?uE(zE[n.info.codec],n):_E(VE[n.info.codec],n)]),uE=(n,e)=>Dn(n,[Array(6).fill(0),kt(1),kt(0),kt(0),Array(12).fill(0),kt(e.info.width),kt(e.info.height),Ae(4718592),Ae(4718592),Ae(0),kt(1),Array(32).fill(0),kt(24),YA(65535)],[kE[e.info.codec](e),e.info.decoderConfig.colorSpace?mE(e):null]),fE={bt709:1,bt470bg:5,smpte170m:6},dE={bt709:1,smpte170m:6,"iec61966-2-1":13},pE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},mE=n=>Dn("colr",[Zi("nclx"),kt(fE[n.info.decoderConfig.colorSpace.primaries]),kt(dE[n.info.decoderConfig.colorSpace.transfer]),kt(pE[n.info.decoderConfig.colorSpace.matrix]),zn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),gE=n=>n.info.decoderConfig&&Dn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),vE=n=>n.info.decoderConfig&&Dn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),xE=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return an("vpcC",1,0,[zn(i),zn(r),zn(o),zn(2),zn(2),zn(2),kt(0)])},yE=()=>{let t=(1<<7)+1;return Dn("av1C",[t,0,0,0])},_E=(n,e)=>Dn(n,[Array(6).fill(0),kt(1),kt(0),kt(0),Ae(0),kt(e.info.numberOfChannels),kt(16),kt(0),kt(0),Xr(e.info.sampleRate)],[GE[e.info.codec](e)]),ME=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return an("esds",0,0,[Ae(58753152),zn(32+e.byteLength),kt(1),zn(0),Ae(75530368),zn(18+e.byteLength),zn(64),zn(21),Fy(0),Ae(130071),Ae(130071),Ae(92307584),zn(e.byteLength),...e,Ae(109084800),zn(1),zn(2)])},bE=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Dn("dOps",[zn(0),zn(n.info.numberOfChannels),kt(e),Ae(n.info.sampleRate),H0(t),zn(0)])},wE=n=>an("stts",0,0,[Ae(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[Ae(e.sampleCount),Ae(e.sampleDelta)])]),SE=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return an("stss",0,0,[Ae(e.length),e.map(([t])=>Ae(t+1))])},TE=n=>an("stsc",0,0,[Ae(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[Ae(e.firstChunk),Ae(e.samplesPerChunk),Ae(1)])]),AE=n=>an("stsz",0,0,[Ae(0),Ae(n.samples.length),n.samples.map(e=>Ae(e.size))]),EE=n=>n.finalizedChunks.length>0&&Cd(n.finalizedChunks).offset>=2**32?an("co64",0,0,[Ae(n.finalizedChunks.length),n.finalizedChunks.map(e=>ho(e.offset))]):an("stco",0,0,[Ae(n.finalizedChunks.length),n.finalizedChunks.map(e=>Ae(e.offset))]),CE=n=>an("ctts",0,0,[Ae(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[Ae(e.sampleCount),Ae(e.sampleCompositionTimeOffset)])]),RE=n=>Dn("mvex",null,n.map(IE)),IE=n=>an("trex",0,0,[Ae(n.id),Ae(1),Ae(0),Ae(0),Ae(0)]),Ny=(n,e)=>Dn("moof",null,[PE(n),...e.map(LE)]),PE=n=>an("mfhd",0,0,[Ae(n)]),ky=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},LE=n=>Dn("traf",null,[DE(n),UE(n),NE(n)]),DE=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:ky(t)};return an("tfhd",0,e,[Ae(n.id),Ae(i.duration),Ae(i.size),Ae(i.flags)])},UE=n=>an("tfdt",1,0,[ho(qr(n.currentChunk.startTimestamp,n.timescale))]),NE=n=>{let e=n.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(v=>v.size),i=n.currentChunk.samples.map(ky),r=n.currentChunk.samples.map(v=>qr(v.presentationTimestamp-v.decodeTimestamp,n.timescale)),s=new Set(e),a=new Set(t),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],h=s.size>1,u=a.size>1,f=!c&&o.size>1,d=l.size>1||[...l].some(v=>v!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+d,an("trun",1,g,[Ae(n.currentChunk.samples.length),Ae(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?Ae(i[0]):[],n.currentChunk.samples.map((v,m)=>[h?Ae(e[m]):[],u?Ae(t[m]):[],f?Ae(i[m]):[],d?ZA(r[m]):[]])])},FE=n=>Dn("mfra",null,[...n.map(OE),BE()]),OE=(n,e)=>an("tfra",1,0,[Ae(n.id),Ae(63),Ae(n.finalizedChunks.length),n.finalizedChunks.map(i=>[ho(qr(i.startTimestamp,n.timescale)),ho(i.moofOffset),Ae(e+1),Ae(1),Ae(1)])]),BE=()=>an("mfro",0,0,[Ae(0)]),zE={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},kE={avc:gE,hevc:vE,vp9:xE,av1:yE},VE={aac:"mp4a",opus:"Opus"},GE={aac:ME,opus:bE};var Ud=class{},Vy=class extends Ud{constructor(){super(...arguments),this.buffer=null}},X0=class extends Ud{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Gy=class extends Ud{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},so,wl,Hy=class{constructor(){this.pos=0,dt(this,so,new Uint8Array(8)),dt(this,wl,new DataView(O(this,so).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){O(this,wl).setUint32(0,n,!1),this.write(O(this,so).subarray(0,4))}writeU64(n){O(this,wl).setUint32(0,Math.floor(n/2**32),!1),O(this,wl).setUint32(4,n,!1),this.write(O(this,so).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)O(this,wl).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(O(this,so));n.length%8!==0&&this.write(O(this,so).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};so=new WeakMap;wl=new WeakMap;var Sd,co,yh,fh,Td,U0,HE=class extends Hy{constructor(n){super(),dt(this,Td),dt(this,Sd,void 0),dt(this,co,new ArrayBuffer(2**16)),dt(this,yh,new Uint8Array(O(this,co))),dt(this,fh,0),Zn(this,Sd,n)}write(n){bt(this,Td,U0).call(this,this.pos+n.byteLength),O(this,yh).set(n,this.pos),this.pos+=n.byteLength,Zn(this,fh,Math.max(O(this,fh),this.pos))}finalize(){bt(this,Td,U0).call(this,this.pos),O(this,Sd).buffer=O(this,co).slice(0,Math.max(O(this,fh),this.pos))}};Sd=new WeakMap;co=new WeakMap;yh=new WeakMap;fh=new WeakMap;Td=new WeakSet;U0=function(n){let e=O(this,co).byteLength;for(;e<n;)e*=2;if(e===O(this,co).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(O(this,yh),0),Zn(this,co,t),Zn(this,yh,i)};var WE=2**24,XE=2,mh,ao,dh,Us,Di,Rd,N0,q0,Wy,Y0,Xy,gh,Id,Z0=class extends Hy{constructor(n){super(),dt(this,Rd),dt(this,q0),dt(this,Y0),dt(this,gh),dt(this,mh,void 0),dt(this,ao,[]),dt(this,dh,void 0),dt(this,Us,void 0),dt(this,Di,[]),Zn(this,mh,n),Zn(this,dh,n.options?.chunked??!1),Zn(this,Us,n.options?.chunkSize??WE)}write(n){O(this,ao).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(O(this,ao).length===0)return;let n=[],e=[...O(this,ao)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of O(this,ao))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);O(this,dh)?(bt(this,Rd,N0).call(this,t.data,t.start),bt(this,gh,Id).call(this)):O(this,mh).options.onData?.(t.data,t.start)}O(this,ao).length=0}finalize(){O(this,dh)&&bt(this,gh,Id).call(this,!0)}};mh=new WeakMap;ao=new WeakMap;dh=new WeakMap;Us=new WeakMap;Di=new WeakMap;Rd=new WeakSet;N0=function(n,e){let t=O(this,Di).findIndex(o=>o.start<=e&&e<o.start+O(this,Us));t===-1&&(t=bt(this,Y0,Xy).call(this,e));let i=O(this,Di)[t],r=e-i.start,s=n.subarray(0,Math.min(O(this,Us)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(bt(this,q0,Wy).call(this,i,a),i.written[0].start===0&&i.written[0].end===O(this,Us)&&(i.shouldFlush=!0),O(this,Di).length>XE){for(let o=0;o<O(this,Di).length-1;o++)O(this,Di)[o].shouldFlush=!0;bt(this,gh,Id).call(this)}s.byteLength<n.byteLength&&bt(this,Rd,N0).call(this,n.subarray(s.byteLength),e+s.byteLength)};q0=new WeakSet;Wy=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};Y0=new WeakSet;Xy=function(n){let t={start:Math.floor(n/O(this,Us))*O(this,Us),data:new Uint8Array(O(this,Us)),written:[],shouldFlush:!1};return O(this,Di).push(t),O(this,Di).sort((i,r)=>i.start-r.start),O(this,Di).indexOf(t)};gh=new WeakSet;Id=function(n=!1){for(let e=0;e<O(this,Di).length;e++){let t=O(this,Di)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)O(this,mh).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);O(this,Di).splice(e--,1)}}};var qE=class extends Z0{constructor(n){super(new X0({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},F0=1e3,YE=["avc","hevc","vp9","av1"],ZE=["aac","opus"],KE=2082844800,jE=["strict","offset","cross-track-offset"],Ve,Qe,Pd,Li,ni,Yn,Sl,Tl,K0,oo,lo,vh,O0,qy,B0,Yy,j0,Zy,z0,Ky,$0,jy,Ad,k0,Wr,Ds,J0,$y,xh,Ld,Dd,Q0,El,_h,Ed,V0,$E=class{constructor(n){if(dt(this,O0),dt(this,B0),dt(this,j0),dt(this,z0),dt(this,$0),dt(this,Ad),dt(this,Wr),dt(this,J0),dt(this,xh),dt(this,Dd),dt(this,El),dt(this,Ed),dt(this,Ve,void 0),dt(this,Qe,void 0),dt(this,Pd,void 0),dt(this,Li,void 0),dt(this,ni,null),dt(this,Yn,null),dt(this,Sl,Math.floor(Date.now()/1e3)+KE),dt(this,Tl,[]),dt(this,K0,1),dt(this,oo,[]),dt(this,lo,[]),dt(this,vh,!1),bt(this,O0,qy).call(this,n),n.video=ph(n.video),n.audio=ph(n.audio),n.fastStart=ph(n.fastStart),this.target=n.target,Zn(this,Ve,{firstTimestampBehavior:"strict",...n}),n.target instanceof Vy)Zn(this,Qe,new HE(n.target));else if(n.target instanceof X0)Zn(this,Qe,new Z0(n.target));else if(n.target instanceof Gy)Zn(this,Qe,new qE(n.target));else throw new Error(`Invalid target: ${n.target}`);bt(this,z0,Ky).call(this),bt(this,B0,Yy).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,s){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(bt(this,Ed,V0).call(this),!O(this,Ve).video)throw new Error("No video track declared.");if(typeof O(this,Ve).fastStart=="object"&&O(this,ni).samples.length===O(this,Ve).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${O(this,Ve).fastStart.expectedVideoChunks}).`);let a=bt(this,Ad,k0).call(this,O(this,ni),n,e,t,i,r,s);if(O(this,Ve).fastStart==="fragmented"&&O(this,Yn)){for(;O(this,lo).length>0&&O(this,lo)[0].decodeTimestamp<=a.decodeTimestamp;){let o=O(this,lo).shift();bt(this,Wr,Ds).call(this,O(this,Yn),o)}a.decodeTimestamp<=O(this,Yn).lastDecodeTimestamp?bt(this,Wr,Ds).call(this,O(this,ni),a):O(this,oo).push(a)}else bt(this,Wr,Ds).call(this,O(this,ni),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(bt(this,Ed,V0).call(this),!O(this,Ve).audio)throw new Error("No audio track declared.");if(typeof O(this,Ve).fastStart=="object"&&O(this,Yn).samples.length===O(this,Ve).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${O(this,Ve).fastStart.expectedAudioChunks}).`);let s=bt(this,Ad,k0).call(this,O(this,Yn),n,e,t,i,r);if(O(this,Ve).fastStart==="fragmented"&&O(this,ni)){for(;O(this,oo).length>0&&O(this,oo)[0].decodeTimestamp<=s.decodeTimestamp;){let a=O(this,oo).shift();bt(this,Wr,Ds).call(this,O(this,ni),a)}s.decodeTimestamp<=O(this,ni).lastDecodeTimestamp?bt(this,Wr,Ds).call(this,O(this,Yn),s):O(this,lo).push(s)}else bt(this,Wr,Ds).call(this,O(this,Yn),s)}finalize(){if(O(this,vh))throw new Error("Cannot finalize a muxer more than once.");if(O(this,Ve).fastStart==="fragmented"){for(let e of O(this,oo))bt(this,Wr,Ds).call(this,O(this,ni),e);for(let e of O(this,lo))bt(this,Wr,Ds).call(this,O(this,Yn),e);bt(this,Dd,Q0).call(this,!1)}else O(this,ni)&&bt(this,xh,Ld).call(this,O(this,ni)),O(this,Yn)&&bt(this,xh,Ld).call(this,O(this,Yn));let n=[O(this,ni),O(this,Yn)].filter(Boolean);if(O(this,Ve).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=wd(n,O(this,Sl)),s=O(this,Qe).measureBox(r);e=O(this,Qe).measureBox(O(this,Li));let a=O(this,Qe).pos+s+e;for(let o of O(this,Tl)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(O(this,Li).largeSize=!0)}let t=wd(n,O(this,Sl));O(this,Qe).writeBox(t),O(this,Li).size=e,O(this,Qe).writeBox(O(this,Li));for(let i of O(this,Tl))for(let r of i.samples)O(this,Qe).write(r.data),r.data=null}else if(O(this,Ve).fastStart==="fragmented"){let e=O(this,Qe).pos,t=FE(n);O(this,Qe).writeBox(t);let i=O(this,Qe).pos-e;O(this,Qe).seek(O(this,Qe).pos-4),O(this,Qe).writeU32(i)}else{let e=O(this,Qe).offsets.get(O(this,Li)),t=O(this,Qe).pos-e;O(this,Li).size=t,O(this,Li).largeSize=t>=2**32,O(this,Qe).patchBox(O(this,Li));let i=wd(n,O(this,Sl));if(typeof O(this,Ve).fastStart=="object"){O(this,Qe).seek(O(this,Pd)),O(this,Qe).writeBox(i);let r=e-O(this,Qe).pos;O(this,Qe).writeBox(jA(r))}else O(this,Qe).writeBox(i)}bt(this,El,_h).call(this),O(this,Qe).finalize(),Zn(this,vh,!0)}};Ve=new WeakMap;Qe=new WeakMap;Pd=new WeakMap;Li=new WeakMap;ni=new WeakMap;Yn=new WeakMap;Sl=new WeakMap;Tl=new WeakMap;K0=new WeakMap;oo=new WeakMap;lo=new WeakMap;vh=new WeakMap;O0=new WeakSet;qy=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Ud))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!YE.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ZE.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!jE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};B0=new WeakSet;Yy=function(){if(O(this,Qe).writeBox(KA({holdsAvc:O(this,Ve).video?.codec==="avc",fragmented:O(this,Ve).fastStart==="fragmented"})),Zn(this,Pd,O(this,Qe).pos),O(this,Ve).fastStart==="in-memory")Zn(this,Li,D0(!1));else if(O(this,Ve).fastStart!=="fragmented"){if(typeof O(this,Ve).fastStart=="object"){let n=bt(this,j0,Zy).call(this);O(this,Qe).seek(O(this,Qe).pos+n)}Zn(this,Li,D0(!0)),O(this,Qe).writeBox(O(this,Li))}bt(this,El,_h).call(this)};j0=new WeakSet;Zy=function(){if(typeof O(this,Ve).fastStart!="object")return;let n=0,e=[O(this,Ve).fastStart.expectedVideoChunks,O(this,Ve).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};z0=new WeakSet;Ky=function(){if(O(this,Ve).video&&Zn(this,ni,{id:1,info:{type:"video",codec:O(this,Ve).video.codec,width:O(this,Ve).video.width,height:O(this,Ve).video.height,rotation:O(this,Ve).video.rotation??0,decoderConfig:null},timescale:O(this,Ve).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Ve).audio&&(Zn(this,Yn,{id:O(this,Ve).video?2:1,info:{type:"audio",codec:O(this,Ve).audio.codec,numberOfChannels:O(this,Ve).audio.numberOfChannels,sampleRate:O(this,Ve).audio.sampleRate,decoderConfig:null},timescale:O(this,Ve).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Ve).audio.codec==="aac")){let n=bt(this,$0,jy).call(this,2,O(this,Ve).audio.sampleRate,O(this,Ve).audio.numberOfChannels);O(this,Yn).info.decoderConfig={codec:O(this,Ve).audio.codec,description:n,numberOfChannels:O(this,Ve).audio.numberOfChannels,sampleRate:O(this,Ve).audio.sampleRate}}};$0=new WeakSet;jy=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=t,a="";a+=n.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Ad=new WeakSet;k0=function(n,e,t,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,h=bt(this,J0,$y).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,s?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=s.decoderConfig:Object.assign(n.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:qr(c,n.timescale)}};Wr=new WeakSet;Ds=function(n,e){O(this,Ve).fastStart!=="fragmented"&&n.samples.push(e);let t=qr(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=qr(e.decodeTimestamp,n.timescale,!1),s=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=s,n.lastSample.timescaleUnitsToNextSample=s,O(this,Ve).fastStart!=="fragmented"){let a=Cd(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=Cd(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,O(this,Ve).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:qr(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(O(this,Ve).fastStart==="fragmented"){let s=O(this,ni)??O(this,Yn),a=O(this,Ve).minFragmentDuration??1;n===s&&e.type==="key"&&r>=a&&(i=!0,bt(this,Dd,Q0).call(this))}else i=r>=.5}i&&(n.currentChunk&&bt(this,xh,Ld).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};J0=new WeakSet;$y=function(n,e,t){let i=O(this,Ve).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(O(this,Ve).firstTimestampBehavior==="offset"||O(this,Ve).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;O(this,Ve).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(O(this,ni)?.firstDecodeTimestamp??1/0,O(this,Yn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};xh=new WeakSet;Ld=function(n){if(O(this,Ve).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),O(this,Tl).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Cd(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),O(this,Ve).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=O(this,Qe).pos;for(let e of n.currentChunk.samples)O(this,Qe).write(e.data),e.data=null;bt(this,El,_h).call(this)}};Dd=new WeakSet;Q0=function(n=!0){if(O(this,Ve).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[O(this,ni),O(this,Yn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=qA(this,K0)._++;if(t===1){let o=wd(e,O(this,Sl),!0);O(this,Qe).writeBox(o)}let i=O(this,Qe).pos,r=Ny(t,e);O(this,Qe).writeBox(r);{let o=D0(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=O(this,Qe).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=O(this,Qe).measureBox(o)+l),o.size=c,O(this,Qe).writeBox(o)}for(let o of e){o.currentChunk.offset=O(this,Qe).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)O(this,Qe).write(l.data),l.data=null}let s=O(this,Qe).pos;O(this,Qe).seek(O(this,Qe).offsets.get(r));let a=Ny(t,e);O(this,Qe).writeBox(a),O(this,Qe).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),O(this,Tl).push(o.currentChunk),o.currentChunk=null;n&&bt(this,El,_h).call(this)};El=new WeakSet;_h=function(){O(this,Qe)instanceof Z0&&O(this,Qe).flush()};Ed=new WeakSet;V0=function(){if(O(this,vh))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Pg={};Hv(Pg,{ArrayBufferTarget:()=>n_,FileSystemWritableFileStreamTarget:()=>i_,Muxer:()=>c3,StreamTarget:()=>gg,SubtitleEncoder:()=>f3});var pg=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},P=(n,e,t)=>(pg(n,e,"read from private field"),t?t.call(n):e.get(n)),ue=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Je=(n,e,t,i)=>(pg(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Ee=(n,e,t)=>(pg(n,e,"access private method"),t),e_=class{constructor(n){this.value=n}},mg=class{constructor(n){this.value=n}},t_=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,JE=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},Cl=(n,e,t)=>{let i=0;for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},QE=(n,e,t,i)=>{for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7);a&=~(1<<o),a|=(i&1<<t-r-1)>>t-r-1<<o,n[s]=a}};var Jd=class{},n_=class extends Jd{constructor(){super(...arguments),this.buffer=null}},gg=class extends Jd{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},i_=class extends Jd{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},pa,Nt,ng,r_,ig,s_,rg,a_,Nd,sg,ag,o_,l_=class{constructor(){ue(this,ng),ue(this,ig),ue(this,rg),ue(this,Nd),ue(this,ag),this.pos=0,ue(this,pa,new Uint8Array(8)),ue(this,Nt,new DataView(P(this,pa).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,e=JE(n)){let t=0;switch(e){case 1:P(this,Nt).setUint8(t++,128|n);break;case 2:P(this,Nt).setUint8(t++,64|n>>8),P(this,Nt).setUint8(t++,n);break;case 3:P(this,Nt).setUint8(t++,32|n>>16),P(this,Nt).setUint8(t++,n>>8),P(this,Nt).setUint8(t++,n);break;case 4:P(this,Nt).setUint8(t++,16|n>>24),P(this,Nt).setUint8(t++,n>>16),P(this,Nt).setUint8(t++,n>>8),P(this,Nt).setUint8(t++,n);break;case 5:P(this,Nt).setUint8(t++,8|n/2**32&7),P(this,Nt).setUint8(t++,n>>24),P(this,Nt).setUint8(t++,n>>16),P(this,Nt).setUint8(t++,n>>8),P(this,Nt).setUint8(t++,n);break;case 6:P(this,Nt).setUint8(t++,4|n/2**40&3),P(this,Nt).setUint8(t++,n/2**32|0),P(this,Nt).setUint8(t++,n>>24),P(this,Nt).setUint8(t++,n>>16),P(this,Nt).setUint8(t++,n>>8),P(this,Nt).setUint8(t++,n);break;default:throw new Error("Bad EBML VINT size "+e)}this.write(P(this,pa).subarray(0,t))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let e of n)this.writeEBML(e);else if(this.offsets.set(n,this.pos),Ee(this,Nd,sg).call(this,n.id),Array.isArray(n.data)){let e=this.pos,t=n.size===-1?1:n.size??4;n.size===-1?Ee(this,ng,r_).call(this,255):this.seek(this.pos+t);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let r=this.pos-i,s=this.pos;this.seek(e),this.writeEBMLVarInt(r,t),this.seek(s)}}else if(typeof n.data=="number"){let e=n.size??t_(n.data);this.writeEBMLVarInt(e),Ee(this,Nd,sg).call(this,n.data,e)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),Ee(this,ag,o_).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof e_?(this.writeEBMLVarInt(4),Ee(this,ig,s_).call(this,n.data.value)):n.data instanceof mg&&(this.writeEBMLVarInt(8),Ee(this,rg,a_).call(this,n.data.value))}};pa=new WeakMap;Nt=new WeakMap;ng=new WeakSet;r_=function(n){P(this,Nt).setUint8(0,n),this.write(P(this,pa).subarray(0,1))};ig=new WeakSet;s_=function(n){P(this,Nt).setFloat32(0,n,!1),this.write(P(this,pa).subarray(0,4))};rg=new WeakSet;a_=function(n){P(this,Nt).setFloat64(0,n,!1),this.write(P(this,pa))};Nd=new WeakSet;sg=function(n,e=t_(n)){let t=0;switch(e){case 6:P(this,Nt).setUint8(t++,n/2**40|0);case 5:P(this,Nt).setUint8(t++,n/2**32|0);case 4:P(this,Nt).setUint8(t++,n>>24);case 3:P(this,Nt).setUint8(t++,n>>16);case 2:P(this,Nt).setUint8(t++,n>>8);case 1:P(this,Nt).setUint8(t++,n);break;default:throw new Error("Bad UINT size "+e)}this.write(P(this,pa).subarray(0,t))};ag=new WeakSet;o_=function(n){this.write(new Uint8Array(n.split("").map(e=>e.charCodeAt(0))))};var Fd,vo,Uh,Od,og,e3=class extends l_{constructor(n){super(),ue(this,Od),ue(this,Fd,void 0),ue(this,vo,new ArrayBuffer(2**16)),ue(this,Uh,new Uint8Array(P(this,vo))),Je(this,Fd,n)}write(n){Ee(this,Od,og).call(this,this.pos+n.byteLength),P(this,Uh).set(n,this.pos),this.pos+=n.byteLength}finalize(){Ee(this,Od,og).call(this,this.pos),P(this,Fd).buffer=P(this,vo).slice(0,this.pos)}};Fd=new WeakMap;vo=new WeakMap;Uh=new WeakMap;Od=new WeakSet;og=function(n){let e=P(this,vo).byteLength;for(;e<n;)e*=2;if(e===P(this,vo).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(P(this,Uh),0),Je(this,vo,t),Je(this,Uh,i)};var Rl,Zr,Kr,uo,kh=class extends l_{constructor(n){super(),this.target=n,ue(this,Rl,!1),ue(this,Zr,void 0),ue(this,Kr,void 0),ue(this,uo,void 0)}write(n){if(!P(this,Rl))return;let e=this.pos;if(e<P(this,Kr)){if(e+n.byteLength<=P(this,Kr))return;n=n.subarray(P(this,Kr)-e),e=0}let t=e+n.byteLength-P(this,Kr),i=P(this,Zr).byteLength;for(;i<t;)i*=2;if(i!==P(this,Zr).byteLength){let r=new Uint8Array(i);r.set(P(this,Zr),0),Je(this,Zr,r)}P(this,Zr).set(n,e-P(this,Kr)),Je(this,uo,Math.max(P(this,uo),e+n.byteLength))}startTrackingWrites(){Je(this,Rl,!0),Je(this,Zr,new Uint8Array(2**10)),Je(this,Kr,this.pos),Je(this,uo,this.pos)}getTrackedWrites(){if(!P(this,Rl))throw new Error("Can't get tracked writes since nothing was tracked.");let e={data:P(this,Zr).subarray(0,P(this,uo)-P(this,Kr)),start:P(this,Kr),end:P(this,uo)};return Je(this,Zr,void 0),Je(this,Rl,!1),e}};Rl=new WeakMap;Zr=new WeakMap;Kr=new WeakMap;uo=new WeakMap;var t3=2**24,n3=2,fo,Ul,Eh,bh,Os,Ui,qd,lg,vg,c_,xg,h_,Ch,Yd,yg=class extends kh{constructor(n,e){super(n),ue(this,qd),ue(this,vg),ue(this,xg),ue(this,Ch),ue(this,fo,[]),ue(this,Ul,0),ue(this,Eh,void 0),ue(this,bh,void 0),ue(this,Os,void 0),ue(this,Ui,[]),Je(this,Eh,e),Je(this,bh,n.options?.chunked??!1),Je(this,Os,n.options?.chunkSize??t3)}write(n){super.write(n),P(this,fo).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(P(this,fo).length===0)return;let n=[],e=[...P(this,fo)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of P(this,fo))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);if(P(this,bh))Ee(this,qd,lg).call(this,t.data,t.start),Ee(this,Ch,Yd).call(this);else{if(P(this,Eh)&&t.start<P(this,Ul))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data,t.start),Je(this,Ul,t.start+t.data.byteLength)}}P(this,fo).length=0}finalize(){P(this,bh)&&Ee(this,Ch,Yd).call(this,!0)}};fo=new WeakMap;Ul=new WeakMap;Eh=new WeakMap;bh=new WeakMap;Os=new WeakMap;Ui=new WeakMap;qd=new WeakSet;lg=function(n,e){let t=P(this,Ui).findIndex(o=>o.start<=e&&e<o.start+P(this,Os));t===-1&&(t=Ee(this,xg,h_).call(this,e));let i=P(this,Ui)[t],r=e-i.start,s=n.subarray(0,Math.min(P(this,Os)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(Ee(this,vg,c_).call(this,i,a),i.written[0].start===0&&i.written[0].end===P(this,Os)&&(i.shouldFlush=!0),P(this,Ui).length>n3){for(let o=0;o<P(this,Ui).length-1;o++)P(this,Ui)[o].shouldFlush=!0;Ee(this,Ch,Yd).call(this)}s.byteLength<n.byteLength&&Ee(this,qd,lg).call(this,n.subarray(s.byteLength),e+s.byteLength)};vg=new WeakSet;c_=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};xg=new WeakSet;h_=function(n){let t={start:Math.floor(n/P(this,Os))*P(this,Os),data:new Uint8Array(P(this,Os)),written:[],shouldFlush:!1};return P(this,Ui).push(t),P(this,Ui).sort((i,r)=>i.start-r.start),P(this,Ui).indexOf(t)};Ch=new WeakSet;Yd=function(n=!1){for(let e=0;e<P(this,Ui).length;e++){let t=P(this,Ui)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written){if(P(this,Eh)&&t.start+i.start<P(this,Ul))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start),Je(this,Ul,t.start+i.end)}P(this,Ui).splice(e--,1)}}};var i3=class extends yg{constructor(n,e){super(new gg({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:n.options?.chunkSize}),e)}},Vl=1,Nh=2,Zd=3,r3=1,s3=2,a3=17,o3=2**15,Rh=2**13,Jy="https://github.com/Vanilagy/webm-muxer",u_=6,f_=5,l3=["strict","offset","permissive"],$e,Ue,Fh,Oh,Fs,Gl,Pl,xo,Hl,ma,Nl,Fl,$r,Vh,Ol,fa,da,po,Ih,Ph,Bl,zl,Kd,Bh,Lh,cg,d_,hg,p_,_g,m_,Mg,g_,bg,v_,wg,x_,Sg,y_,Qd,Tg,ep,Ag,Eg,__,mo,Ll,go,Dl,ug,M_,fg,b_,wh,Bd,Sh,zd,Cg,w_,jr,Ns,kl,zh,Dh,jd,Rg,S_,$d,Ig,Th,kd,c3=class{constructor(n){ue(this,cg),ue(this,hg),ue(this,_g),ue(this,Mg),ue(this,bg),ue(this,wg),ue(this,Sg),ue(this,Qd),ue(this,ep),ue(this,Eg),ue(this,mo),ue(this,go),ue(this,ug),ue(this,fg),ue(this,wh),ue(this,Sh),ue(this,Cg),ue(this,jr),ue(this,kl),ue(this,Dh),ue(this,Rg),ue(this,$d),ue(this,Th),ue(this,$e,void 0),ue(this,Ue,void 0),ue(this,Fh,void 0),ue(this,Oh,void 0),ue(this,Fs,void 0),ue(this,Gl,void 0),ue(this,Pl,void 0),ue(this,xo,void 0),ue(this,Hl,void 0),ue(this,ma,void 0),ue(this,Nl,void 0),ue(this,Fl,void 0),ue(this,$r,void 0),ue(this,Vh,void 0),ue(this,Ol,0),ue(this,fa,[]),ue(this,da,[]),ue(this,po,[]),ue(this,Ih,void 0),ue(this,Ph,void 0),ue(this,Bl,-1),ue(this,zl,-1),ue(this,Kd,-1),ue(this,Bh,void 0),ue(this,Lh,!1),Ee(this,cg,d_).call(this,n),Je(this,$e,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let e=!!P(this,$e).streaming;if(n.target instanceof n_)Je(this,Ue,new e3(n.target));else if(n.target instanceof gg)Je(this,Ue,new yg(n.target,e));else if(n.target instanceof i_)Je(this,Ue,new i3(n.target,e));else throw new Error(`Invalid target: ${n.target}`);Ee(this,hg,p_).call(this)}addVideoChunk(n,e,t){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,t??n.timestamp,e)}addVideoChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(Ee(this,Th,kd).call(this),!P(this,$e).video)throw new Error("No video track declared.");P(this,Ih)===void 0&&Je(this,Ih,t),i&&Ee(this,ug,M_).call(this,i);let r=Ee(this,Sh,zd).call(this,n,e,t,Vl);for(P(this,$e).video.codec==="V_VP9"&&Ee(this,fg,b_).call(this,r),Je(this,Bl,r.timestamp);P(this,da).length>0&&P(this,da)[0].timestamp<=r.timestamp;){let s=P(this,da).shift();Ee(this,jr,Ns).call(this,s,!1)}!P(this,$e).audio||r.timestamp<=P(this,zl)?Ee(this,jr,Ns).call(this,r,!0):P(this,fa).push(r),Ee(this,wh,Bd).call(this),Ee(this,mo,Ll).call(this)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,e)}addAudioChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(Ee(this,Th,kd).call(this),!P(this,$e).audio)throw new Error("No audio track declared.");P(this,Ph)===void 0&&Je(this,Ph,t),i?.decoderConfig&&(P(this,$e).streaming?Je(this,ma,Ee(this,kl,zh).call(this,i.decoderConfig.description)):Ee(this,Dh,jd).call(this,P(this,ma),i.decoderConfig.description));let r=Ee(this,Sh,zd).call(this,n,e,t,Nh);for(Je(this,zl,r.timestamp);P(this,fa).length>0&&P(this,fa)[0].timestamp<=r.timestamp;){let s=P(this,fa).shift();Ee(this,jr,Ns).call(this,s,!0)}!P(this,$e).video||r.timestamp<=P(this,Bl)?Ee(this,jr,Ns).call(this,r,!P(this,$e).video):P(this,da).push(r),Ee(this,wh,Bd).call(this),Ee(this,mo,Ll).call(this)}addSubtitleChunk(n,e,t){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof e!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(Ee(this,Th,kd).call(this),!P(this,$e).subtitles)throw new Error("No subtitle track declared.");e?.decoderConfig&&(P(this,$e).streaming?Je(this,Nl,Ee(this,kl,zh).call(this,e.decoderConfig.description)):Ee(this,Dh,jd).call(this,P(this,Nl),e.decoderConfig.description));let i=Ee(this,Sh,zd).call(this,n.body,"key",t??n.timestamp,Zd,n.duration,n.additions);Je(this,Kd,i.timestamp),P(this,po).push(i),Ee(this,wh,Bd).call(this),Ee(this,mo,Ll).call(this)}finalize(){if(P(this,Lh))throw new Error("Cannot finalize a muxer more than once.");for(;P(this,fa).length>0;)Ee(this,jr,Ns).call(this,P(this,fa).shift(),!0);for(;P(this,da).length>0;)Ee(this,jr,Ns).call(this,P(this,da).shift(),!0);for(;P(this,po).length>0&&P(this,po)[0].timestamp<=P(this,Ol);)Ee(this,jr,Ns).call(this,P(this,po).shift(),!1);if(P(this,$r)&&Ee(this,$d,Ig).call(this),P(this,Ue).writeEBML(P(this,Fl)),!P(this,$e).streaming){let n=P(this,Ue).pos,e=P(this,Ue).pos-P(this,go,Dl);P(this,Ue).seek(P(this,Ue).offsets.get(P(this,Fh))+4),P(this,Ue).writeEBMLVarInt(e,u_),P(this,Pl).data=new mg(P(this,Ol)),P(this,Ue).seek(P(this,Ue).offsets.get(P(this,Pl))),P(this,Ue).writeEBML(P(this,Pl)),P(this,Fs).data[0].data[1].data=P(this,Ue).offsets.get(P(this,Fl))-P(this,go,Dl),P(this,Fs).data[1].data[1].data=P(this,Ue).offsets.get(P(this,Oh))-P(this,go,Dl),P(this,Fs).data[2].data[1].data=P(this,Ue).offsets.get(P(this,Gl))-P(this,go,Dl),P(this,Ue).seek(P(this,Ue).offsets.get(P(this,Fs))),P(this,Ue).writeEBML(P(this,Fs)),P(this,Ue).seek(n)}Ee(this,mo,Ll).call(this),P(this,Ue).finalize(),Je(this,Lh,!0)}};$e=new WeakMap;Ue=new WeakMap;Fh=new WeakMap;Oh=new WeakMap;Fs=new WeakMap;Gl=new WeakMap;Pl=new WeakMap;xo=new WeakMap;Hl=new WeakMap;ma=new WeakMap;Nl=new WeakMap;Fl=new WeakMap;$r=new WeakMap;Vh=new WeakMap;Ol=new WeakMap;fa=new WeakMap;da=new WeakMap;po=new WeakMap;Ih=new WeakMap;Ph=new WeakMap;Bl=new WeakMap;zl=new WeakMap;Kd=new WeakMap;Bh=new WeakMap;Lh=new WeakMap;cg=new WeakSet;d_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Jd))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!l3.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};hg=new WeakSet;p_=function(){P(this,Ue)instanceof kh&&P(this,Ue).target.options.onHeader&&P(this,Ue).startTrackingWrites(),Ee(this,_g,m_).call(this),P(this,$e).streaming||Ee(this,wg,x_).call(this),Ee(this,Sg,y_).call(this),Ee(this,Mg,g_).call(this),Ee(this,bg,v_).call(this),P(this,$e).streaming||(Ee(this,Qd,Tg).call(this),Ee(this,ep,Ag).call(this)),Ee(this,Eg,__).call(this),Ee(this,mo,Ll).call(this)};_g=new WeakSet;m_=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:P(this,$e).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};P(this,Ue).writeEBML(n)};Mg=new WeakSet;g_=function(){Je(this,Hl,{id:236,size:4,data:new Uint8Array(Rh)}),Je(this,ma,{id:236,size:4,data:new Uint8Array(Rh)}),Je(this,Nl,{id:236,size:4,data:new Uint8Array(Rh)})};bg=new WeakSet;v_=function(){Je(this,xo,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};wg=new WeakSet;x_=function(){let n=new Uint8Array([28,83,187,107]),e=new Uint8Array([21,73,169,102]),t=new Uint8Array([22,84,174,107]);Je(this,Fs,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]}]})};Sg=new WeakSet;y_=function(){let n={id:17545,data:new mg(0)};Je(this,Pl,n);let e={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:Jy},{id:22337,data:Jy},P(this,$e).streaming?null:n]};Je(this,Oh,e)};Qd=new WeakSet;Tg=function(){let n={id:374648427,data:[]};Je(this,Gl,n),P(this,$e).video&&n.data.push({id:174,data:[{id:215,data:Vl},{id:29637,data:Vl},{id:131,data:r3},{id:134,data:P(this,$e).video.codec},P(this,Hl),P(this,$e).video.frameRate?{id:2352003,data:1e9/P(this,$e).video.frameRate}:null,{id:224,data:[{id:176,data:P(this,$e).video.width},{id:186,data:P(this,$e).video.height},P(this,$e).video.alpha?{id:21440,data:1}:null,P(this,xo)]}]}),P(this,$e).audio&&(Je(this,ma,P(this,$e).streaming?P(this,ma)||null:{id:236,size:4,data:new Uint8Array(Rh)}),n.data.push({id:174,data:[{id:215,data:Nh},{id:29637,data:Nh},{id:131,data:s3},{id:134,data:P(this,$e).audio.codec},P(this,ma),{id:225,data:[{id:181,data:new e_(P(this,$e).audio.sampleRate)},{id:159,data:P(this,$e).audio.numberOfChannels},P(this,$e).audio.bitDepth?{id:25188,data:P(this,$e).audio.bitDepth}:null]}]})),P(this,$e).subtitles&&n.data.push({id:174,data:[{id:215,data:Zd},{id:29637,data:Zd},{id:131,data:a3},{id:134,data:P(this,$e).subtitles.codec},P(this,Nl)]})};ep=new WeakSet;Ag=function(){let n={id:408125543,size:P(this,$e).streaming?-1:u_,data:[P(this,$e).streaming?null:P(this,Fs),P(this,Oh),P(this,Gl)]};if(Je(this,Fh,n),P(this,Ue).writeEBML(n),P(this,Ue)instanceof kh&&P(this,Ue).target.options.onHeader){let{data:e,start:t}=P(this,Ue).getTrackedWrites();P(this,Ue).target.options.onHeader(e,t)}};Eg=new WeakSet;__=function(){Je(this,Fl,{id:475249515,data:[]})};mo=new WeakSet;Ll=function(){P(this,Ue)instanceof yg&&P(this,Ue).flush()};go=new WeakSet;Dl=function(){return P(this,Ue).dataOffsets.get(P(this,Fh))};ug=new WeakSet;M_=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let e=n.decoderConfig.colorSpace;if(Je(this,Bh,e),P(this,xo).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[e.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[e.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[e.primaries]},{id:21945,data:[1,2][Number(e.fullRange)]}],!P(this,$e).streaming){let t=P(this,Ue).pos;P(this,Ue).seek(P(this,Ue).offsets.get(P(this,xo))),P(this,Ue).writeEBML(P(this,xo)),P(this,Ue).seek(t)}}n.decoderConfig.description&&(P(this,$e).streaming?Je(this,Hl,Ee(this,kl,zh).call(this,n.decoderConfig.description)):Ee(this,Dh,jd).call(this,P(this,Hl),n.decoderConfig.description))}};fg=new WeakSet;b_=function(n){if(n.type!=="key"||!P(this,Bh))return;let e=0;if(Cl(n.data,0,2)!==2)return;e+=2;let t=(Cl(n.data,e+1,e+2)<<1)+Cl(n.data,e+0,e+1);e+=2,t===3&&e++;let i=Cl(n.data,e+0,e+1);if(e++,i)return;let r=Cl(n.data,e+0,e+1);if(e++,r!==0)return;e+=2;let s=Cl(n.data,e+0,e+24);if(e+=24,s!==4817730)return;t>=2&&e++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[P(this,Bh).matrix];QE(n.data,e+0,e+3,a)};wh=new WeakSet;Bd=function(){let n=Math.min(P(this,$e).video?P(this,Bl):1/0,P(this,$e).audio?P(this,zl):1/0),e=P(this,po);for(;e.length>0&&e[0].timestamp<=n;)Ee(this,jr,Ns).call(this,e.shift(),!P(this,$e).video&&!P(this,$e).audio)};Sh=new WeakSet;zd=function(n,e,t,i,r,s){let a=Ee(this,Cg,w_).call(this,t,i);return{data:n,additions:s,type:e,timestamp:a,duration:r,trackNumber:i}};Cg=new WeakSet;w_=function(n,e){let t=e===Vl?P(this,Bl):e===Nh?P(this,zl):P(this,Kd);if(e!==Zd){let i=e===Vl?P(this,Ih):P(this,Ph);if(P(this,$e).firstTimestampBehavior==="strict"&&t===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);P(this,$e).firstTimestampBehavior==="offset"&&(n-=i)}if(n<t)throw new Error(`Timestamps must be monotonically increasing (went from ${t} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};jr=new WeakSet;Ns=function(n,e){P(this,$e).streaming&&!P(this,Gl)&&(Ee(this,Qd,Tg).call(this),Ee(this,ep,Ag).call(this));let t=Math.floor(n.timestamp/1e3),i=t-P(this,Vh),r=e&&n.type==="key"&&i>=1e3,s=i>=o3;if((!P(this,$r)||r||s)&&(Ee(this,Rg,S_).call(this,t),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};P(this,Ue).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};P(this,Ue).writeEBML(c)}Je(this,Ol,Math.max(P(this,Ol),t))};kl=new WeakSet;zh=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};Dh=new WeakSet;jd=function(n,e){let t=P(this,Ue).pos;P(this,Ue).seek(P(this,Ue).offsets.get(n));let i=6+e.byteLength,r=Rh-i;if(r<0){let s=e.byteLength+r;e instanceof ArrayBuffer?e=e.slice(0,s):e=e.buffer.slice(0,s),r=0}n=[Ee(this,kl,zh).call(this,e),{id:236,size:4,data:new Uint8Array(r)}],P(this,Ue).writeEBML(n),P(this,Ue).seek(t)};Rg=new WeakSet;S_=function(n){P(this,$r)&&Ee(this,$d,Ig).call(this),P(this,Ue)instanceof kh&&P(this,Ue).target.options.onCluster&&P(this,Ue).startTrackingWrites(),Je(this,$r,{id:524531317,size:P(this,$e).streaming?-1:f_,data:[{id:231,data:n}]}),P(this,Ue).writeEBML(P(this,$r)),Je(this,Vh,n);let e=P(this,Ue).offsets.get(P(this,$r))-P(this,go,Dl);P(this,Fl).data.push({id:187,data:[{id:179,data:n},P(this,$e).video?{id:183,data:[{id:247,data:Vl},{id:241,data:e}]}:null,P(this,$e).audio?{id:183,data:[{id:247,data:Nh},{id:241,data:e}]}:null]})};$d=new WeakSet;Ig=function(){if(!P(this,$e).streaming){let n=P(this,Ue).pos-P(this,Ue).dataOffsets.get(P(this,$r)),e=P(this,Ue).pos;P(this,Ue).seek(P(this,Ue).offsets.get(P(this,$r))+4),P(this,Ue).writeEBMLVarInt(n,f_),P(this,Ue).seek(e)}if(P(this,Ue)instanceof kh&&P(this,Ue).target.options.onCluster){let{data:n,start:e}=P(this,Ue).getTrackedWrites();P(this,Ue).target.options.onCluster(n,e,P(this,Vh))}};Th=new WeakSet;kd=function(){if(P(this,Lh))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Mh=/(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,h3=/^WEBVTT.*?\n{2}/,u3=/(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,Qy=/<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g,tg=new TextEncoder,Il,Vd,Gd,Hd,Wd,Ah,Xd,dg,T_,f3=class{constructor(n){ue(this,Ah),ue(this,dg),ue(this,Il,void 0),ue(this,Vd,void 0),ue(this,Gd,!1),ue(this,Hd,void 0),ue(this,Wd,!1),Je(this,Il,n)}configure(n){if(n.codec!=="webvtt")throw new Error("Codec must be 'webvtt'.");Je(this,Vd,n)}encode(n){if(!P(this,Vd))throw new Error("Encoder not configured.");n=n.replace(`\r
`,`
`).replace("\r",`
`),Mh.lastIndex=0;let e;if(!P(this,Gd)){if(!h3.test(n)){let i=new Error("WebVTT preamble incorrect.");throw P(this,Il).error(i),i}e=Mh.exec(n);let t=n.slice(0,e?.index??n.length).trimEnd();if(!t){let i=new Error("No WebVTT preamble provided.");throw P(this,Il).error(i),i}Je(this,Hd,tg.encode(t)),Je(this,Gd,!0),e&&(n=n.slice(e.index),Mh.lastIndex=0)}for(;e=Mh.exec(n);){let t=n.slice(0,e.index),i=e[1]||"",r=e.index+e[0].length,s=n.indexOf(`
`,r)+1,a=n.slice(r,s).trim(),o=n.indexOf(`

`,r);o===-1&&(o=n.length);let l=Ee(this,Ah,Xd).call(this,e[2]),h=Ee(this,Ah,Xd).call(this,e[3])-l,u=n.slice(s,o),f=`${a}
${i}
${t}`;Qy.lastIndex=0,u=u.replace(Qy,v=>{let p=Ee(this,Ah,Xd).call(this,v.slice(1,-1))-l;return`<${Ee(this,dg,T_).call(this,p)}>`}),n=n.slice(o).trimStart(),Mh.lastIndex=0;let d={body:tg.encode(u),additions:f.trim()===""?void 0:tg.encode(f),timestamp:l*1e3,duration:h*1e3},g={};P(this,Wd)||(g.decoderConfig={description:P(this,Hd)},Je(this,Wd,!0)),P(this,Il).output(d,g)}}};Il=new WeakMap;Vd=new WeakMap;Gd=new WeakMap;Hd=new WeakMap;Wd=new WeakMap;Ah=new WeakSet;Xd=function(n){let e=u3.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])};dg=new WeakSet;T_=function(n){let e=Math.floor(n/36e5),t=Math.floor(n%(3600*1e3)/(60*1e3)),i=Math.floor(n%(60*1e3)/1e3),r=n%1e3;return e.toString().padStart(2,"0")+":"+t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+"."+r.toString().padStart(3,"0")};var A_=!1,en,Gh,yo,Wh,Xl,Hh,Lg,Wl,tp,E_=0,Dg="";function np(){if(en){en.resume();return}en=new AudioContext,en.resume(),yo=en.createGain(),yo.connect(en.destination),Wh=en.createGain(),Wh.gain.value=.52,Wh.connect(yo);let n=en.createBuffer(1,en.sampleRate*2,en.sampleRate),e=n.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;Lg=()=>{let r=en.createBufferSource();return r.buffer=n,r.loop=!0,r},Wl=en.createGain(),Wl.gain.value=0,Xl=en.createGain(),Xl.gain.value=0,Xl.connect(yo),Wl.connect(Xl),Hh=en.createOscillator(),Hh.type="triangle",Hh.connect(Wl),Hh.start();let t=Lg(),i=en.createBiquadFilter();i.frequency.value=1250,t.connect(i).connect(Wl),t.start(),fetch("assets/sky.mp3").then(r=>r.arrayBuffer()).then(r=>en.decodeAudioData(r)).then(r=>{tp=r,Dg=""})}function ln(n=540,e=880,t=.11,i=.2,r="sine",s=0,a=!1){if(!en)return;let o=en.currentTime,l=en.createGain(),c=r==="noise"?Lg():en.createOscillator(),h=en.createBiquadFilter(),u=en.createStereoPanner();r!=="noise"?(c.type=r,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(e,o+t)):(h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(e,o+t)),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),u.pan.value=s,c.connect(h).connect(l).connect(u).connect(a?Xl:Wh),c.start(),c.stop(o+t)}function C_(n,e,t,i,r,s=.3){if(!en)return;let a=en.currentTime;Xl.gain.setTargetAtTime(s*.48,a,.045),Wh.gain.setTargetAtTime(r*.6,a,.08);let o=!!(n&&!n.dead&&(n.turbo||n.boost));if(o&&!A_&&(ln(300,3900,.92,.74,"noise",0,!0),ln(72,315,.61,.24,"triangle",0,!0)),A_=o,Wl.gain.setTargetAtTime(n&&!n.dead?.08+n.speed/975:0,a,.1),n&&(Hh.frequency.setTargetAtTime(47+n.j*13+n.speed*.73+(o?90:0),a,.09),t.fire&&!n.hot&&!n.dead&&a>E_&&e.time>0&&(E_=a+.065,ln(1800,170,.14,.68,"noise"),ln(155,38,.12,.42,"sawtooth"))),!tp)return;let l=!n||e.win>=0?0:n.i===e.king||e.left<60?2:1;if(Dg!==l){Gh&&(Gh.g.gain.setTargetAtTime(0,a,.25),Gh.o.stop(a+2));let c=en.createBufferSource(),h=en.createGain();c.buffer=tp,c.loop=!0,c.loopStart=[0,15,45][l],c.loopEnd=[15,45,59.97][l],c.connect(h).connect(yo),h.gain.value=0,c.start(a,c.loopStart),Gh={o:c,g:h},Dg=l}Gh.g.gain.setTargetAtTime(i*(n?.21:.32),a,.3)}function R_(){np();let n=en.createMediaStreamDestination();return yo.connect(n),{track:n.stream.getAudioTracks()[0],close(){yo.disconnect(n),n.stream.getTracks().forEach(e=>e.stop())}}}var I_=()=>tp;var _o=48e3,Xh=30;async function d3(n,e,t){let i=new OfflineAudioContext(1,Math.ceil(n.duration*_o),_o),{trial:r,planes:[s]}=n.state,a=I_();if(a&&t.volume){let u=i.createBufferSource(),f=i.createGain();u.buffer=a,u.loop=!0,u.loopStart=15,u.loopEnd=45,f.gain.value=.21*t.volume,u.connect(f).connect(i.destination),u.start(0,15)}let o=i.createOscillator(),l=i.createGain();o.type="triangle",o.connect(l).connect(i.destination),o.start();function c(u,f,d,g,v,m="sine"){let p=i.createOscillator(),_=i.createGain();p.type=m,p.frequency.setValueAtTime(f,u),p.frequency.exponentialRampToValueAtTime(d,u+g),_.gain.setValueAtTime(Math.max(1e-5,v),u),_.gain.exponentialRampToValueAtTime(1e-5,u+g),p.connect(_).connect(i.destination),p.start(u),p.stop(u+g)}let h=!1;for(let u=0;u<r.time;u+=.1){let{speed:f,turbo:d}=e.engine(u);o.frequency.linearRampToValueAtTime(47+s.j*13+f*.73+(d?90:0),u),l.gain.linearRampToValueAtTime((.08+f/975)*.48*t.engines,u),d&&!h&&c(u,72,315,.61,.12*t.engines,"triangle"),h=d}l.gain.linearRampToValueAtTime(0,r.time+.1);for(let u of e.splits)c(u.time,680,u.bonus===150?1450:950,.16,.1*t.effects);return r.done==="Impacto"?c(r.time,170,32,1.2,.25*t.effects,"sawtooth"):c(r.time,r.stars?650:380,r.stars?1400:115,.5,.16*t.effects),(await i.startRendering()).getChannelData(0)}async function P_(n,e,t,i){if(!window.VideoEncoder||!window.AudioEncoder||!window.AudioData||!window.VideoFrame)return null;for(let r of[!0,!1]){let g=function(_){u||i(_)},p=function(){u=!0,v.state!=="closed"&&v.close(),m.state!=="closed"&&m.close()},s={codec:r?"avc1.42001f":"vp8",width:1280,height:720,bitrate:33e5,framerate:Xh,latencyMode:"quality"},a={codec:r?"mp4a.40.2":"opus",sampleRate:_o,numberOfChannels:1,bitrate:96e3};if(!(await VideoEncoder.isConfigSupported(s)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)continue;let o=r?eg:Pg,l=new o.ArrayBufferTarget,c=new o.Muxer({target:l,video:{codec:r?"avc":"V_VP8",width:1280,height:720,frameRate:Xh},audio:{codec:r?"aac":"A_OPUS",numberOfChannels:1,sampleRate:_o},firstTimestampBehavior:"offset",...r?{fastStart:"in-memory"}:{}}),h=await d3(n,e,t),u=!1,f=0,d=0,v=new VideoEncoder({output:(_,x)=>{u||c.addVideoChunk(_,x)},error:g}),m=new AudioEncoder({output:(_,x)=>{u||c.addAudioChunk(_,x)},error:g});try{v.configure(s),m.configure(a)}catch{p();continue}return{get time(){return f/Xh},get busy(){return v.encodeQueueSize>3||m.encodeQueueSize>8},type:r?"video/mp4":"video/webm",close:p,push(_){let x=S=>Math.round(S*1e6/Xh),y=new VideoFrame(_,{timestamp:x(f),duration:x(f+1)-x(f)});try{v.encode(y,{keyFrame:f%60===0})}finally{y.close()}for(f++;d<Math.min(h.length,f*_o/Xh);){let S=h.subarray(d,d+960),w=new AudioData({format:"f32",numberOfFrames:S.length,numberOfChannels:1,sampleRate:_o,timestamp:Math.round(d*1e6/_o),data:S});try{m.encode(w)}finally{w.close()}d+=S.length}},async finish(){if(await Promise.all([v.flush(),m.flush()]),!u)return c.finalize(),l.buffer}}}return null}var cn=n=>document.getElementById(n),p3=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"];function L_(n,e,t){let i=cn("studio"),r=cn("movie"),s=cn("clipInfo"),a=cn("shareClip"),o=cn("downloadClip"),l,c,h,u=!1,f,d;function g(){r.pause(),r.removeAttribute("src"),r.load(),h&&URL.revokeObjectURL(h),h=c=null,r.hidden=a.hidden=o.hidden=!0,o.removeAttribute("href")}function v(){cn("editor").hidden=!1,cn("recordBar").hidden=!0,i.classList.remove("busy"),document.body.classList.remove("rendering")}function m(x){u=x,cn("pilotView").setAttribute("aria-pressed",String(!x)),cn("chaseView").setAttribute("aria-pressed",String(x)),cn("encode").textContent="Gerar v\xEDdeo",s.textContent="V\xEDdeo em 720p com som do jogo. A gera\xE7\xE3o pode levar mais tempo que o voo. Mantenha a tela aberta."}function p(x,y){if(l!==x)return;if(l=null,x.rec?.state==="recording"&&x.rec.stop(),x.stream?.getTracks().forEach(E=>E.stop()),x.audio?.close(),x.encoder?.close(),x.started&&e(),v(),y){s.textContent=y;return}let S=x.encoder?.type||x.rec?.mimeType.split(";")[0]||x.parts[0]?.type.split(";")[0];if(!x.parts.length||!S){s.textContent="O navegador n\xE3o gerou v\xEDdeo. Tente novamente.";return}let w=S.includes("mp4")?"mp4":"webm";c=new File(x.parts,d+"-"+(u?"externa":"cabine")+"."+w,{type:S}),h=URL.createObjectURL(c),o.href=r.src=h,o.download=c.name,r.hidden=o.hidden=!1;let T=!!navigator.share&&!!navigator.canShare?.({files:[c]});a.hidden=!T,cn("encode").textContent="Gerar novamente",s.textContent=w.toUpperCase()+"  \u2022  "+(c.size/1048576).toFixed(1)+" MB  \u2022  "+(T?"Toque em Compartilhar e escolha o WhatsApp.":"Baixe o v\xEDdeo e anexe no WhatsApp. Se necess\xE1rio, envie como documento.")}function _(x="Gera\xE7\xE3o cancelada. Seu voo continua dispon\xEDvel."){l&&p(l,x)}return cn("abortClip").onclick=()=>_(),cn("exitClip").onclick=()=>{g(),i.hidden=!0,f=null},cn("pilotView").onclick=()=>{u&&(g(),m(!1))},cn("chaseView").onclick=()=>{u||(g(),m(!0))},a.onclick=async()=>{try{await navigator.share({files:[c]})}catch(x){x.name!=="AbortError"&&(s.textContent="Compartilhamento indispon\xEDvel. Use Baixar e anexe o arquivo no WhatsApp.")}},document.addEventListener("visibilitychange",()=>{document.hidden&&l&&_("A grava\xE7\xE3o foi interrompida. Deixe o jogo vis\xEDvel e tente de novo.")}),cn("encode").onclick=async()=>{if(l||!f)return;g();let x=l={parts:[],last:-1/0};try{x.output=document.createElement("canvas"),x.output.width=1280,x.output.height=720,x.g=x.output.getContext("2d",{alpha:!1}),cn("editor").hidden=!0,cn("recordBar").hidden=!1,cn("elapsed").textContent="PREPARANDO V\xCDDEO",i.classList.add("busy"),document.body.classList.add("rendering"),x.started=!0;let y=n(u);x.pending=!0;let S=await P_(y,f,t,()=>p(x,"O codificador parou. Tente gerar novamente.")).catch(()=>null);if(l!==x){S?.close();return}if(x.pending=!1,S){x.encoder=S;return}x.stream=x.output.captureStream(30),x.audio=R_(),x.stream.addTrack(x.audio.track);for(let w of p3)if(MediaRecorder.isTypeSupported(w))try{x.rec=new MediaRecorder(x.stream,{mimeType:w,videoBitsPerSecond:33e5,audioBitsPerSecond:128e3});break}catch{}if(!x.rec)throw Error("codec");x.rec.ondataavailable=w=>{w.data.size&&x.parts.push(w.data)},x.rec.onstop=()=>p(x,x.complete?null:"Grava\xE7\xE3o interrompida. Tente novamente."),x.rec.onerror=()=>p(x,"O navegador n\xE3o conseguiu codificar o v\xEDdeo. Tente outro navegador.")}catch{p(x,"Este navegador n\xE3o conseguiu gravar o v\xEDdeo. Verifique o suporte a MediaRecorder e captura de canvas.")}},{get waiting(){return l?.pending||l?.complete||l?.encoder?.busy},get time(){return l?.encoder?.time},get open(){return!i.hidden},close(){l?_():cn("exitClip").click()},show(x,y,S){i.hidden=!1,f=x,d=S,cn("clipTitle").textContent=y,cn("pilotView").textContent=f.xr?"Vis\xE3o do \xF3culos":"Vis\xE3o do piloto",m(!1)},frame(x,y,S,w){let T=l;if(!(!T||T.complete)&&!(S-T.last<1/30-.001&&S<w))try{T.g.drawImage(x,0,0,1280,720),T.g.drawImage(y,0,0,1280,720),T.encoder?T.encoder.push(T.output):T.last===-1/0&&T.rec.start(1e3),T.last=S,cn("elapsed").textContent="GRAVANDO  \u2022  "+Math.floor(Math.min(1,S/w)*100)+"%",S>=w&&(T.complete=!0,T.encoder?T.encoder.finish().then(E=>{l===T&&E&&(T.parts=[E],p(T))}).catch(()=>p(T,"Erro ao finalizar o v\xEDdeo.")):T.rec.stop())}catch{p(T,"Falha ao gerar v\xEDdeo. Tente de novo.")}}}}function D_(n){let i=new Float32Array((Math.ceil(n.targets[2]*30)+3)*22),r=new I,s=new wt,a=new Mn,o=new wt,l=new wt,c=0,h=!1,u=!1;function f(v,m,p,_,x,y){let S=Math.max(0,v.time),w=v.trial,T=v.planes[0];if(u||v.time<-1e-6||!w.done&&!T.dead&&S*30+1e-6<c)return;(T.dead||w.done)&&(u=!0),p?(h=!0,r.copy(p.position).applyQuaternion(_.quaternion).add(_.position),s.copy(p.orientation).premultiply(_.quaternion)):h||s.setFromEuler(a.set(y-.13,x,0,"YXZ"));let E=c++*22;i.set([T.x,T.y,T.z],E),qt(T).toArray(i,E+3),r.toArray(i,E+7),s.toArray(i,E+10),i.set([T.speed,T.nitro,m.gas??T.gas??0,m.roll||0,m.pitch||0,+!!T.turbo,+!!T.boost,+!!T.protect],E+14)}function d(v,m,p){let _=v.planes[0],x=v.trial,y={...v,planes:[{..._,dead:0,out:!1}],trial:{...x,index:0,points:0,last:-10,delta:null}},S=y.planes[0],w=y.trial,T={},E=new I,M=new wt,b=0;function R(B){b=B,y.time=Math.min(x.time,B);let D=xe(y.time*30,0,c-1),F=Math.floor(D)*22,W=Math.min(F+22,(c-1)*22),H=D%1,X=Z=>i[F+Z]*(1-H)+i[W+Z]*H;S.x=X(0),S.y=X(1),S.z=X(2),Rs(S,o.fromArray(i,F+3).slerp(l.fromArray(i,W+3),H)),E.set(X(7),X(8),X(9)),M.fromArray(i,F+10).slerp(l.fromArray(i,W+10),H),S.speed=X(14),S.nitro=X(15),T.gas=X(16),T.roll=X(17),T.pitch=X(18),S.turbo=i[F+19],S.boost=i[F+20],S.protect=i[F+21];let q=w.index;for(;w.index<m.length&&m[w.index].time<=y.time+1e-6;){let Z=m[w.index];w.last=Z.time,w.bonus=Z.bonus,w.points+=Z.bonus,p&&(w.delta=Z.time-p.splits[w.index]),w.index++}return B>=x.time&&(w.points=x.points),q!==w.index}return{state:y,cmd:T,position:E,rotation:M,seek:R,get elapsed(){return b},duration:x.time+1.65}}function g(v){let m=Math.min(c-1,Math.floor(v*30))*22;return{speed:i[m+14],turbo:i[m+19]||i[m+20]}}return{capture:f,player:d,engine:g,splits:[],get available(){return c>0},get xr(){return h}}}function U_(n){let e=new Ga(.72,1.32,128),t=new pn;n.add(t);let i=Array.from({length:4},(l,c)=>{let h=new Ut({side:Pt,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new be},isTarget:{value:c===0?1:0}},vertexShader:`varying vec2 v;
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
      }`});h.forceSinglePass=!0;let u=new st(e,h);return t.add(u),u}),r=new I(0,0,1),s=new Wn(new zc(5.5),new St({color:10289151,toneMapped:!1}),15);s.frustumCulled=!1,t.add(s);let a=new We,o=new I;return(l,c)=>{if(t.visible=!!l,!l)return;let{course:h,index:u}=l,f=0;i.forEach((d,g)=>{let v=h.gates[u+g];if(d.visible=!!v,!v)return;d.position.copy(v),d.quaternion.setFromUnitVectors(r,v.normal),d.scale.setScalar(v.radius);let m=d.material.uniforms;if(m.phase.value=c,m.alpha.value=[1,.78,.47,.26][g],m.tint.value.setHex(g?1499135:u===h.gates.length-1?4259737:16751371),!!g)for(let p=1;p<6;p++)o.lerpVectors(h.gates[u+g-1],v,p/6),s.setMatrixAt(f++,a.makeTranslation(o.x,o.y,o.z))}),s.count=f,s.instanceMatrix.needsUpdate=!0}}var ip=20,ga=7;function B_(n,e){let t=new Int16Array((Math.ceil(n.targets[2]*ip)+2)*ga),i=[],r=0;return{sample(s){let a=s.planes[0],o=s.trial;if(s.time<-1e-7||a.dead||o.crash!=null||(i.length<o.index&&i.push(o.split),s.time*ip+1e-6<r))return;let l=r++*ga;t[l]=Math.round(a.x*10),t[l+1]=Math.round(a.y*10),t[l+2]=Math.round(a.z*10);let c=qt(a);t[l+3]=Math.round(c.x*32767),t[l+4]=Math.round(c.y*32767),t[l+5]=Math.round(c.z*32767),t[l+6]=Math.round(c.w*32767)},finish(s){let a=new Uint8Array(t.buffer,0,r*ga*2),o="";for(let l=0;l<a.length;l+=8192)o+=String.fromCharCode(...a.subarray(l,l+8192));return{j:e,time:s,splits:i,poses:btoa(o)}}}}var z_=n=>"coroa-ghost-v1-"+n.key,k_=new Map;function qh(n){try{let e=k_.get(n.key)??JSON.parse(localStorage.getItem(z_(n)));if(!e||!mr[e.j]||!(e.time>0&&e.time<=n.targets[2]+1e-6)||e.splits.length!==n.gates.length||!e.splits.every(Number.isFinite))return null;let t=new Int16Array(Uint8Array.from(atob(e.poses),i=>i.charCodeAt(0)).buffer);return t.length%ga||Math.abs(t.length/ga-1-e.time*ip)>1.01?null:{...e,data:t}}catch{return null}}function V_(n,e){if(qh(n)?.time<=e.time)return!1;k_.set(n.key,e);try{return localStorage.setItem(z_(n),JSON.stringify(e)),!0}catch{return"session"}}var N_=new I,F_=new wt;function O_(n,e,t,i){t.set(n[e],n[e+1],n[e+2]).multiplyScalar(.1),i.set(n[e+3],n[e+4],n[e+5],n[e+6]).normalize()}function Ug(n,e,t,i){let r=Math.max(0,Math.min(e*ip,n.data.length/ga-1)),s=Math.floor(r);O_(n.data,s*ga,t,i),r!==s&&(O_(n.data,(s+1)*ga,N_,F_),t.lerp(N_,r-s),i.slerp(F_,r-s))}function G_(n){let e=new pn,t=new pn,i=new kc({color:7532287,emissive:1397647,transparent:!0,depthWrite:!1}),r=new St({color:6684671,transparent:!0,depthWrite:!1,wireframe:!0}),s=32,a=new Bt,o=new vt(new Float32Array(s*4*3),3);o.setUsage(Mi);let l=[],c=[];for(let _=0;_<s;_++){for(let x=0;x<4;x++)l.push(.12,.91,1,(1-_/(s-1))**1.6);if(_)for(let x of[4*_,4*_+2])c.push(x-4,x-3,x,x,x-3,x+1)}a.setAttribute("position",o),a.setAttribute("color",new It(l,4)),a.setIndex(c);let h=new st(a,new St({vertexColors:!0,side:Pt,transparent:!0,depthWrite:!1,blending:yi}));h.frustumCulled=!1,h.material.forceSinglePass=!0,n.add(e),e.add(t,h),e.visible=!1;let u=new I,f=new wt,d=new I,g=new I,v=new I,m=-1,p;return(_,x,y,S)=>{if(e.visible=!!_&&x>=0&&x<=_.time,!e.visible)return;if(m!==_.j){m=_.j,p=Md(m),t.clear();for(let b of[i,r]){let R=S[m].clone();R.traverse(B=>{B.isMesh&&(B.material=b)}),t.add(R)}}Ug(_,x,t.position,t.quaternion),Ug(_,x+(x<.05?.05:-.05),u,f);let w=p(t.quaternion,t.position.distanceTo(u)*20,x);for(let b of t.children)Ml(b,w);let T=zt.smoothstep(t.position.distanceTo(y),6,24);i.opacity=.48*T,r.opacity=.22*T,t.visible=T>0;let E=mr[m].tip,M=Math.min(1.3,Math.max(0,(t.position.distanceTo(y)-13)/370));for(let b=0;b<s;b++){Ug(_,x-M*b/(s-1),u,f);let R=(1-b/s)*.92*T*zt.smoothstep(u.distanceTo(y),10,30);v.set(0,0,-1).applyQuaternion(f);for(let B=0;B<4;B++)d.set((B<2?-1:1)*E[0],E[1],E[2]).applyQuaternion(f).add(u),g.subVectors(d,y).cross(v).normalize(),d.addScaledVector(g,B%2?R:-R),o.setXYZ(b*4+B,d.x,d.y,d.z)}o.needsUpdate=!0}}var m3=[["Voo inaugural",[0,320,1620],[0,470,600],[0,540,-600],[0,490,-1700],[0,320,-2900]],["Curva do farol",[200,335,1640],[650,375,720],[1480,490,50],[2300,520,230],[2750,260,1100],[2270,330,1950],[1400,350,2420]],["Al\xE9m da ponte",[-170,340,1620],[-420,490,670],[0,570,-230],[1250,520,-680],[1930,440,-1480],[1450,510,-2240],[300,590,-2680],[-1e3,490,-2650]],["Vento oeste",[0,350,1570],[-330,675,630],[-1160,885,0],[-2130,915,-430],[-2700,740,-1290],[-2100,565,-2050],[-1200,530,-2620],[0,430,-2580]],["Volta da ba\xEDa",[110,370,1600],[800,665,1070],[1750,580,840],[2390,360,230],[2580,490,-860],[1880,585,-1900],[730,685,-2200],[-150,565,-1590],[0,520,-300],[0,340,1250]],["Rota das ilhas",[-130,355,1610],[-510,570,760],[-1040,840,-20],[-2010,875,-850],[-1840,650,-1830],[-1050,540,-2600],[220,470,-2730],[1230,635,-2070],[1740,440,-970],[2240,280,150],[2220,360,1320]],["Serra azul",[75,320,1640],[610,380,590],[1540,420,-100],[2120,525,-1230],[1440,645,-2140],[30,840,-1970],[-1170,890,-1650],[-2200,700,-1210],[-2770,800,-90],[-2200,855,1150],[-1030,590,2020],[200,335,2450]],["Mar\xE9 alta",[0,300,1610],[0,505,360],[-570,670,-660],[-1550,745,-1180],[-1850,530,-2130],[-820,410,-2670],[410,490,-2530],[1550,645,-1640],[1630,480,-420],[970,410,470],[430,630,1530],[1030,575,2350],[2110,380,1880],[2590,300,820]],["Duplo horizonte",[-120,350,1640],[-560,600,750],[-1590,900,330],[-2400,825,-600],[-2150,535,-1730],[-940,820,-1730],[260,750,-820],[1350,520,80],[2280,365,-150],[2440,550,-1320],[1430,570,-2300],[230,430,-2620],[-450,840,-1750],[-150,610,-400],[0,330,1620]],["Coroa dos c\xE9us",[0,305,1610],[360,485,420],[1420,350,-270],[2180,450,-1050],[1830,520,-2090],[520,635,-2430],[-660,880,-1780],[-1700,850,-410],[-2450,850,360],[-2220,600,1410],[-1150,540,2130],[0,650,1860],[1110,705,1170],[1770,540,140],[1230,430,-810],[110,585,-690],[-500,540,300],[-120,350,1630],[550,300,2640]]],g3=[["Canal de gelo",120,1600,310,850,60,50,-300,-830,0,-1720,270,-2570],["Porto branco",150,1610,980,1400,1870,920,2240,100,1900,-820,930,-1200,0,-920],["Ba\xEDa polar",-170,1600,-920,1080,-1830,850,-2460,110,-2050,-780,-980,-920,0,-840,1250,-390],["Luz do norte",90,1620,80,530,-340,-560,-1360,-970,-1640,-1810,-840,-2470,250,-2600,1270,-1950,1580,-880],["Vale da n\xE9voa",180,1650,850,980,1130,-20,610,-760,-520,-810,-1630,-420,-1900,580,-990,1150,130,970,1140,1430],["Mar de cristal",-120,1550,-480,620,-220,-580,660,-980,1680,-720,2350,60,2090,1120,1190,1990,0,2350,-1210,2150,-2090,1370],["Tr\xEAs geleiras",170,1660,1150,1360,2220,730,2350,-440,1410,-940,300,-720,-830,-930,-1890,-1460,-1900,-2100,-860,-2560,260,-2190,370,-1060],["Rota boreal",-110,1540,-810,830,-1840,810,-2410,-90,-1840,-930,-1460,-1940,-390,-2300,690,-2160,1700,-1600,2190,-610,1740,470,740,940,-210,560,-320,-490],["Grande degelo",180,1570,860,1270,1770,1500,2450,620,1900,-320,1050,-1150,550,-2200,-640,-2560,-1750,-1880,-2310,-810,-2060,310,-1400,1350,-450,1740,170,760,-320,-530,130,-1610],["Coroa polar",-150,1630,-980,1410,-1850,910,-2090,-170,-1290,-820,-320,-850,750,-570,1540,330,1590,1450,670,2100,-410,1960,-810,990,-90,-120,0,-1420,870,-2280,1970,-1730,2490,-550,2140,710,1260,1870,120,2350]],v3=[["Rio de cinzas",0,1620,-160,760,130,-120,40,-940,-240,-1910,0,-2670],["L\xEDngua de fogo",120,1670,940,1400,1880,1120,2390,250,1930,-680,930,-730,0,-1270,-280,-2380],["Ba\xEDa de enxofre",-120,1690,-370,670,-1240,190,-2220,240,-2570,-810,-1780,-1810,-650,-2200,420,-2370],["Duas crateras",180,1600,440,470,1130,-340,2100,-790,2240,-1570,1300,-2260,130,-2400,-970,-2140,-2040,-1320],["Fenda rubra",-200,1620,-1070,1160,-1990,570,-1970,-510,-1e3,-1030,-30,-520,490,560,1370,1320,2160,810,2430,-320],["Pedra negra",-380,1750,-1150,1540,-2040,1150,-2490,390,-2300,-810,-1560,-1790,-420,-2210,610,-1740,1130,-690,880,320,90,1330],["Arco de magma",110,1520,820,970,1590,210,1690,-910,990,-1800,-30,-2090,-750,-1290,-1160,-190,-2050,580,-2020,1500,-910,2150,150,2290],["Chuva de brasas",130,1570,1020,1420,1970,980,2440,-50,1830,-1130,730,-1070,-200,-420,-1340,190,-2140,-460,-1900,-1600,-870,-2380,310,-2620,1430,-2140,1990,-870],["Olho do vulc\xE3o",-190,1610,-920,890,-1900,630,-2380,-320,-1650,-1100,-500,-930,570,-300,1590,170,2180,1090,1400,1940,240,1840,-310,750,30,-390,90,-1590,-920,-2390,-2110,-1730],["Trono de fogo",130,1630,370,520,1150,-250,1920,-990,1690,-1910,760,-2450,-360,-2560,-1510,-1980,-2010,-870,-1270,-20,-170,80,790,820,1460,1640,950,2350,-80,2370,-1260,1760,-1500,650,-830,-480,190,-1180,1530,-650]],Ng=[];function Yh(n=0){return Ng[n]||(Ng[n]=[m3,g3,v3][n].map(([e,...t],i)=>{if(n){let c=t;t=[];for(let h=0;h<c.length;h+=2)t.push([c[h],320+90*Math.sin(h+i),c[h+1]])}let r=new ka([je(Hr(0)),new I(0,185,2450),...t.map(c=>new I(...c))]),s=r.getLength(),a=Math.round(s/(740-i*13)),o=Array.from({length:a},(c,h)=>{let u=(h+1)/a;return Object.assign(r.getPointAt(u),{normal:r.getTangentAt(u),radius:104-i*4})});if(n){let c=[je(Hr(0)),...o];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];for(let d=0;d<=40;d++){let g=je(u).lerp(f,d/40),v=Tn(g.x,g.z,n)+185;h>1&&(u.y=Math.max(u.y,v)),f.y=Math.max(f.y,v)}}for(let h=a-1;h>1;h--)c[h].y=Math.max(c[h].y,c[h+1].y-224);c[1].y=225,s=0;for(let h=1;h<=a;h++){let u=c[h];u.y=Math.max(u.y,c[h-1].y-224),u.normal.subVectors(c[Math.min(a,h+1)],c[h-1]).normalize(),s+=Qt(u,c[h-1])}}let l=[Math.ceil(2.3+s/(191+4*i)),Math.ceil(3+s/(151+3*i)),Math.ceil(5+s/(109+3*i))];return{i,arena:n,key:n*10+i,name:e,gates:o,length:s,targets:l}})),Ng[n]}var C5=Yh();function x3(n,e){let t=n.targets.findIndex(i=>e<=i+1e-7);return t<0?0:3-t}function gr(n){let e=Math.max(0,Math.round(n*100));return Math.floor(e/6e3)+":"+String(Math.floor(e/100)%60).padStart(2,"0")+"."+String(e%100).padStart(2,"0")}function H_(n,e){n.boxes=[],n.crown={x:0,y:8e3,z:0},n.drop=1/0,n.trial={course:Yh(n.arena)[e],index:0,points:0,stars:0,bonus:0,last:-10}}function y3(n,e,t){let i=je(e).sub(n).dot(n.normal),r=je(t).sub(n).dot(n.normal);if(i===r||i*r>0)return null;let s=i/(i-r),a=Qt(je(e).lerp(t,s),n);return a<=n.radius?{t:s,distance:a}:null}function W_(n,e){let t=n.trial,i=n.planes[0],r=je(i),s=1/60;if(t.done||(_d(n,[e],s),n.time<0))return;if(i.dead){t.crash??=n.time;return}if(t.crash!=null){t.done="Impacto",t.time=t.crash;return}let a=t.course.gates[t.index],o=y3(a,r,i),l=o?n.time-s*(1-o.t):n.time,c=t.course.targets[2];if(l>c+1e-7){t.time=c,t.done="Tempo esgotado";return}o&&(t.index++,t.split=l,t.last=n.time,t.bonus=o.distance<=a.radius*.35?150:100,t.points+=t.bonus,t.index===t.course.gates.length&&(t.time=l,t.stars=x3(t.course,l),t.points+=Math.round((c-l)*10),t.done="Percurso conclu\xEDdo"))}function X_(){let n,e,t,i,r,s,a,o=[];function l(){n=e=t=i=r=s=void 0,o.length=0}function c(m,p){for(o.push({c:m,now:p});o.length&&o[0].now<p-.55;)o.shift()}function h(m,p){m.x=p.x,m.y=p.y,m.z=p.z,m.q=p.q,m.yaw=p.yaw,m.bank=p.bank,m.pitch=p.pitch}function u(m,p,_){m.x+=p.x*_,m.y+=p.y*_,m.z+=p.z*_}function f(m,p,_){for(;_>1e-6;){let x=Math.min(_,.016666666666666666);I0(m,p,x),_-=x}}function d(m,p){if(!o.length||!Number.isFinite(m.ack))return;let _=Math.max(m.ack,p-.25,o[0].now);for(let x=0;x<o.length&&_<p;x++){let y=Math.min(p,o[x+1]?.now??p);y<=_||(f(m,o[x].c,y-_),_=y)}}function g(m,p,_,x){if((!p||m.time<p.time||x-t>.65||a!==_)&&l(),a=_,t=x,n=xe((n??1/0)+6e-4,x-m.time-.2,x-m.time),i=x-n,r=m.planes.map(y=>({...y})),s=void 0,!(m.time<0||m.win>=0))for(let y of m.planes){if(y.out||y.dead)continue;let S=p?.planes[y.i];if(y.i===_&&(s={...y},S&&!S.dead&&S.deaths===y.deaths&&d(s,e??x)),!(e==null||!S||S.dead||S.out||S.deaths!==y.deaths||S.j!==y.j||Qt(S,y)>130)&&(h(y,S),y.i===_&&s.vx!=null))for(let w of["vx","vy","vz","alpha","beta","speed","omega","wx","wy","wz","weatherTime"])y[w]=s[w]}}function v(m,p,_,x){if(!r||m.time<0||m.win>=0)return;let y=Math.min(_,t+.25),S=xe(y-(e??_-x),0,.1);e=y,i=xe(y-n,m.time,m.time+.25);let w=i-m.time;if(!(S<=0)){for(let T of m.planes){if(T.dead||T.out)continue;let E=T.i===a,M=E?s:r[T.i];if(!M)continue;let b=1-Math.exp(-S*(E?8:18)),R=0,B;E?(f(M,p,S),f(T,p,S)):(B=ro(M),u(T,B,S),R=w),T.x+=(M.x+(B?.x??0)*R-T.x)*b,T.y+=(M.y+(B?.y??0)*R-T.y)*b,T.z+=(M.z+(B?.z??0)*R-T.z)*b,(M.q||T.q||T.bot)&&Rs(T,qt(T).slerp(qt(M),b))}for(let T of m.shots)u(T,T.v,(w-(T.drawAge||0))*(T.m?430:900)),T.drawAge=w}}return{reset:l,record:c,receive:g,frame:v,get time(){return i}}}function q_(){let n=-1,e=0,t=0;function i(){n=-1,e=0}function r(s,a,o,l,c){if(a.dead||a.out||s.time<0||s.win>=0){i();return}let h=x=>(n>=0&&(o.aim||a.lock)&&(o.cancel=!0),i(),x);if(c&&n>=0)return h("Voo manual");if(!c&&n<0)return;if(Math.max(Math.abs(o.roll),Math.abs(o.pitch),Math.abs(o.yaw))>.24)return h(c?"Neutralize o manche":"Voo manual");if(a.speed<70)return h("Acelere para perseguir");let u=s.patrol?Gr(s.time):Ai,f=qn(a),d=x=>x&&x!==a&&!ir(s,a,x)&&!x.out&&!x.dead&&!x.protect;if(c){let x=1200;for(let y of s.planes){if(!d(y))continue;let S=Qt(y,a);S<48||S>=x||f.dot(je(y).sub(a).normalize())<.5||!fr(a,y,u,s.arena)||ur(a,y,s.time,s.arena)||(x=S,n=y.i,t=y.deaths)}if(n<0)return"Sem alvo \xE0 frente at\xE9 1.200 m"}let g=s.planes[n];if(!d(g)||g.deaths!==t||Qt(a,g)>1500)return h("Alvo perdido");let v=je(g).sub(a).applyQuaternion(qt(a).invert());if(v.z>=0||v.length()<38)return h("Voo manual \u2022 alvo passou");if(!fr(a,g,u,s.arena)||ur(a,g,s.time,s.arena))return h("Alvo encoberto");let m=je(a).addScaledVector(f,Math.max(85,a.speed*.86));if(m.y-=8,m.length()>3560||!fr(a,m,u,s.arena))return h("Retome o controle \u2022 obst\xE1culo");e+=l;let p=Math.min(1,e/.36)*.48,_=dr[a.j]/135;o.free=!0,o.roll=0,o.yaw=xe(Math.atan2(v.x,-v.z)*3.2,-p,p)/(.75*_),o.pitch=xe(Math.atan2(v.y,Math.hypot(v.x,v.z))*3.2,-p,p)/(1.14*_),o.yaw=xe(o.yaw),o.pitch=xe(o.pitch),o.follow=n}return{update:r,reset:i,get id(){return n}}}var Y_=new I(0,0,-1);function Zh(n,e,t,i){let r=new Wn(e,t,i);return r.frustumCulled=!1,r.instanceMatrix.setUsage(Mi),r.count=0,n.add(r),r}function Z_(n,e,t){let i=new pn,r=new Ot;n.add(i);let s=E=>new St(E),a={transparent:!0,depthWrite:!1,blending:yi},o=e.getObjectByProperty("isMesh",!0),l=Zh(i,o.geometry,new ui({vertexColors:!0,roughness:.37,metalness:.34,side:Pt}),16),c=new Gi(1,.045,1,7).rotateX(-Math.PI/2),h=Zh(i,c,s({color:16774853}),192),u=Zh(i,c,s({transparent:!0,depthWrite:!1,side:bn,opacity:.82,color:16732177}),192),f=new sn,d=Zh(i,f,s({...a,map:t,color:16744996,side:Pt}),200),g=Zh(i,f,s({transparent:!0,map:t,opacity:.35,depthWrite:!1,color:14870761,side:Pt}),384),v=[l,h,u,d,g],m=E=>{E.count>=E.instanceMatrix.count||(r.updateMatrix(),E.setMatrixAt(E.count++,r.matrix))};function p(E,M,b,R=d){E.distanceToSquared(b)<M*M*.86||(r.position.copy(E),r.lookAt(b),r.scale.setScalar(M),m(R))}function _(E,M,b,R){r.quaternion.setFromUnitVectors(Y_,M),r.position.copy(E).addScaledVector(M,-R*.5),r.scale.set(b,b,R),m(h),r.scale.set(b*2.18,b*2.18,R*1.06),m(u)}let x=new Map,y=new Map,S=-1,w=[];function T(E,M,b,R,B){if(i.visible=!!E,!((!E||b-S>.22)&&(x.clear(),w.length=0,y.clear(),!E))){S=b;for(let D of v)D.count=0;for(let D of E.shots){let F=je(D.v).normalize(),W=je(D),H=W.distanceTo(M);if(D.m){r.position.copy(W),r.quaternion.setFromUnitVectors(Y_,F),r.scale.setScalar(1),m(l);let X=W.clone().addScaledVector(F,-3.61),q=4+.48*Math.sin(b*93+D.k);_(X,F,.278,q),p(X,3.6,M),p(X.clone().addScaledVector(F,-1.5),2.6,M);let Z=x.get(D.k);Z||x.set(D.k,Z=[]);let ie=Z.at(-1);(!ie||ie.point.distanceToSquared(X)>17)&&(ie&&ie.point.distanceToSquared(X)>1e4&&(Z.length=0),Z.push({point:X,time:b}))}else{if(H<4)continue;let X=Math.min(19,Math.max(1,(1.23-D.life)*900),H*.64),q=Math.min(.27,.072+H*.00115);if(_(W,F,q,X),p(W,q*11,M),D.life>1.174){let Z=E.planes[D.k];if(!Z||Z.dead||Z.out)continue;let ie=W.clone().sub(Z).applyQuaternion(qt(Z).invert()).x<0?-1:1,ce=Z.i*2+(ie>0?1:0);y.has(ce)||y.set(ce,{side:ie,p:Z,life:D.life})}}}for(let{side:D,p:F,life:W}of y.values()){let H=mr[F.j],X=R&&F.i===B,q=new I(D*H.gun,-.25,-H.nose-.35).applyQuaternion(qt(F)).add(F),Z=zt.smoothstep(W,1.174,1.23);p(q,(X?1.55:4.6)*Z,M);let ie=qn(F);_(q.clone().addScaledVector(ie,2*Z),ie,.09*Z,2*Z)}y.clear();for(let[D,F]of x){for(;F.length&&b-F[0].time>.71;)F.shift();F.length||x.delete(D);for(let{point:W,time:H}of F){let X=b-H;if(X<.018)continue;let q=(3.4+X*13)*(1-zt.smoothstep(X,.37,.71));W.distanceToSquared(M)<225||p(W,q,M,g)}}for(let D=w.length-1;D>=0;D--){let F=w[D],W=b-F.time;if(W>F.life){w.splice(D,1);continue}let H=1-W/F.life,X=F.origin.clone().addScaledVector(F.d,W*F.speed);X.y-=W*W*20,X.distanceToSquared(M)>36&&_(X,F.d,.118*H,4.4*H)}for(let D of v)D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0)}}return T.impact=(E,M)=>{for(let b=0;b<11&&w.length<72;b++)w.push({origin:je(E),time:M,d:new I().randomDirection(),speed:39+Math.random()*65,life:.12+.17*Math.random()})},T}function K_(n,e,t){let i=new xs,r=new hr(-1,1,1,-1,0,1),s=new De,a=new I(.32,.23,-.89).normalize(),o=new I,l={style:{value:new De},picture:{value:null},zbuf:{value:null},pixel:{value:new De},light:{value:new I},toneMappingExposure:{value:.86},planes:{value:new De}},c=new Ut({uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});i.add(new st(new sn(2,2),c));let h=e.getObjectByName("Sun"),u,f,d=!1,g=n.extensions.has("EXT_color_buffer_float");return n.shadowMap.type=df,n.shadowMap.autoUpdate=!1,(v,m,p,_)=>{if(v&&f!==h.userData.arena&&(n.shadowMap.needsUpdate=!0,f=h.userData.arena),v!==d&&(d=v,h.castShadow=n.shadowMap.enabled=d,n.shadowMap.needsUpdate=d,d||(u?.dispose(),u=null)),!d){n.render(e,t);return}l.style.value.set(p?1:0,_&&m?1:0),n.getDrawingBufferSize(s);let x=Math.min(1,Math.sqrt((m?415e4:235e4)/(s.x*s.y)));if(s.multiplyScalar(x).floor(),!u){let S=g?Br:Hi,w=n.getContext(),T=w.getInternalformatParameter(w.RENDERBUFFER,g?w.RGBA16F:w.RGBA8,w.SAMPLES);u=new Si(s.x,s.y,{type:S,depthTexture:new za(s.x,s.y),samples:Math.min(4,T?.[0]||0)}),l.picture.value=u.texture,l.zbuf.value=u.depthTexture}u.setSize(s.x,s.y),l.pixel.value.set(1/s.x,1/s.y),l.planes.value.set(t.near,t.far),n.setRenderTarget(u);try{n.render(e,t)}finally{n.setRenderTarget(null)}o.copy(a).transformDirection(t.matrixWorldInverse);let y=zt.smoothstep(-o.z,.36,.82);o.applyMatrix4(t.projectionMatrix),l.light.value.set(.5+.5*o.x,.5+.5*o.y,y),n.render(i,r)}}var j_=new Gi(.12,1,1,16,56,!0);j_.translate(0,.5,0).rotateX(Math.PI/2);function $_(n,e,t){let i=[.57,.483,.54,.43][t],r=new Oa(new ia({map:e,color:16750912,blending:yi,depthWrite:!1}));r.position.z=.22,r.scale.setScalar(i*8);let s=new st(new Ii(i*.24,16,8),new St({color:16775629}));s.scale.z=.55;let a=new st(j_,new Ut({transparent:!0,blending:yi,depthWrite:!1,side:Pt,uniforms:{tick:{value:0},burn:{value:0}},vertexShader:`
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
   }`}));a.material.forceSinglePass=!0,a.scale.set(i,i,1),a.frustumCulled=!1,n.add(a,r,s),n.userData.thrust=(o,l,c)=>{let h=Math.min(1,l/205);a.material.uniforms.tick.value=o,a.material.uniforms.burn.value=c?1:0,a.visible=l>10||c,a.scale.z=(c?9.4:1.6+4.3*h)*(.98+.025*Math.sin(o*42)),r.material.opacity=c?.74:.11+h*.17,r.scale.setScalar(i*(c?6.6:5))}}function J_(n){let e=new xs,t=new hr(-1,1,1,-1,0,1),i={picture:{value:null},power:{value:0},inside:{value:0}},r=new Ut({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});e.add(new st(new sn(2,2),r));let s=new De,a=null;return(o,l)=>{if(o<.01||n.xr.isPresenting)return;n.getDrawingBufferSize(s),(!a||s.x!==a.image.width||s.y!==a.image.height)&&(a?.dispose(),a=new Nc(s.x,s.y),a.minFilter=a.magFilter=Xt,i.picture.value=a),i.power.value=o,i.inside.value=l?1:0,n.copyFramebufferToTexture(a);let c=n.autoClear;n.autoClear=!1;try{n.render(e,t)}finally{n.autoClear=c}}}function Fg(n,e){if(e===Vm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===dl||e===nh){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===dl)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var rp=class extends Fr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hg(t)}),this.register(function(t){return new Wg(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new tv(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new Yg(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new jg(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new $g(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new iv(t)})}load(e,t,i,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ss.extractUrlBase(e);a=Ss.resolveURL(c,this.path)}else a=Ss.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ll(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===iM){try{a[_t.KHR_BINARY_GLTF]=new rv(e)}catch(u){r&&r(u);return}s=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new uv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:a[u]=new Vg;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[u]=new sv(s,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[u]=new av;break;case _t.KHR_MESH_QUANTIZATION:a[u]=new ov;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function _3(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kg=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xa(h),c.distance=u;break;case"spot":c=new Xc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Vg=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,i){let r=[];e.color=new be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,rn))}return Promise.all(r)}},Gg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(o,o)}return Promise.all(s)}},Wg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Xg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},qg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Qn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,rn)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Yg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Zg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(o[0],o[1],o[2],Qn),Promise.all(s)}},Kg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},jg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(o[0],o[1],o[2],Qn),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,rn)),Promise.all(s)}},$g=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Jg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Qg=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},ev=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tv=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nv=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},iv=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Ki.TRIANGLES&&c.mode!==Ki.TRIANGLE_STRIP&&c.mode!==Ki.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new We,m=new I,p=new wt,_=new I(1,1,1),x=new Wn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,p,_));for(let y in l)if(y==="_COLOR_0"){let S=l[y];x.instanceColor=new ti(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Ot.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},iM="glTF",Kh=12,Q_={JSON:1313821514,BIN:5130562},rv=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Kh),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==iM)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Kh,s=new DataView(e,Kh),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Q_.JSON){let c=new Uint8Array(e,Kh+a,o);this.content=i.decode(c)}else if(l===Q_.BIN){let c=Kh+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sv=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=cv[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=cv[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=ql[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},o,c,Qn,f)})})}},av=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ov=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},sp=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,_=1-m,x=p-f+u;for(let y=0;y!==o;y++){let S=a[v+y+o],w=a[v+y+l]*h,T=a[g+y+o],E=a[g+y]*h;s[y]=_*S+x*w+m*T+p*E}return s}},M3=new wt,lv=class extends sp{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return M3.fromArray(s).normalize().toArray(s),s}},Ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ql={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eM={9728:Fn,9729:Xt,9984:wf,9985:hl,9986:Ka,9987:fi},tM={33071:Pr,33648:Qo,10497:vi},Og={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cv={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},va={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b3={CUBICSPLINE:void 0,LINEAR:Ua,STEP:Da},Bg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w3(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cr})),n.DefaultMaterial}function Mo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Bs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S3(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function T3(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A3(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zg(t.attributes):e=n.indices+":"+zg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+zg(n.targets[i]);return e}function zg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function hv(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E3(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C3=new We,uv=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new Ha(this.options.manager):this.textureLoader=new qc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ll(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Mo(s,o,r),Bs(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){i.load(Ss.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Og[r.type],o=ql[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new vt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Og[r.type],c=ql[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(_);x||(v=new c(o,p*d,r.count*d/h),x=new Fa(v,d/h),t.cache.add(_,x)),m=new na(x,l,f%d/h,g)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),m=new vt(v,l,g);if(r.sparse!==void 0){let p=Og.SCALAR,_=ql[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new _(a[1],x,r.sparse.count*p),w=new c(a[2],y,r.sparse.count*l);o!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=S.length;T<E;T++){let M=S[T];if(m.setX(M,w[T*l]),l>=2&&m.setY(M,w[T*l+1]),l>=3&&m.setZ(M,w[T*l+2]),l>=4&&m.setW(M,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=eM[f.magFilter]||Xt,h.minFilter=eM[f.minFilter]||fi,h.wrapS=tM[f.wrapS]||vi,h.wrapT=tM[f.wrapT]||vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fn&&h.minFilter!==Xt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Ln(v);m.needsUpdate=!0,f(m)}),t.load(Ss.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Bs(u,a),u.userData.mimeType=a.mimeType||E3(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ol,ci.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ys,ci.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ui}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=r[_t.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Qn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,rn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Pt);let h=s.alphaMode||Bg.OPAQUE;if(h===Bg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Bg.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==St&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==St&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==St){let u=s.emissiveFactor;o.emissive=new be().setRGB(u[0],u[1],u[2],Qn)}return s.emissiveTexture!==void 0&&a!==St&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,rn)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Bs(u,s),t.associations.set(u,{materials:e}),s.extensions&&Mo(r,u,s),u})}createUniqueName(e){let t=Jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return nM(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=A3(c),u=r[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=nM(new Bt,c,t),r[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?w3(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=a[d],p,_=c[d];if(m.mode===Ki.TRIANGLES||m.mode===Ki.TRIANGLE_STRIP||m.mode===Ki.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Pc(v,_):new st(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ki.TRIANGLE_STRIP?p.geometry=Fg(p.geometry,nh):m.mode===Ki.TRIANGLE_FAN&&(p.geometry=Fg(p.geometry,dl));else if(m.mode===Ki.LINES)p=new Ba(v,_);else if(m.mode===Ki.LINE_STRIP)p=new _s(v,_);else if(m.mode===Ki.LINE_LOOP)p=new Dc(v,_);else if(m.mode===Ki.POINTS)p=new Uc(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&T3(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Bs(p,s),m.extensions&&Mo(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Mo(r,u[0],s),u[0];let f=new pn;s.extensions&&Mo(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new _n(zt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new hr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Bs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new We;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Lc(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],v=d.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,_=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],S=d[_],w=g[_],T=v[_],E=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=i._createAnimationTracks(y,S,w,T,E);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new Gc(s,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,C3)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new sl:c.length>1?h=new pn:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Bs(h,s),s.extensions&&Mo(i,h,s),s.matrix!==void 0){let u=new We;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new pn;i.name&&(s.name=r.createUniqueName(i.name)),Bs(s,i),i.extensions&&Mo(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof ci||f instanceof Ln)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];va[s.path]===va.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(va[s.path]){case va.weights:c=Dr;break;case va.rotation:c=Ur;break;case va.position:case va.scale:c=Nr;break;default:i.itemSize===1?c=Dr:c=Nr;break}let h=r.interpolation!==void 0?b3[r.interpolation]:Ua,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+va[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=hv(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Ur?lv:sp;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function R3(n,e,t){let i=e.attributes,r=new ei;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=hv(ql[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=hv(ql[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let a=new li;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function nM(n,e,t){let i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=cv[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return Mt.workingColorSpace!==Qn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Bs(n,e),R3(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?S3(n,e.targets,t):n})}function I3(){let e=new Uint8Array(147456);for(let[i,r,s,a,,o]of Vr){if(o)continue;let l=(i-.36*r)/9e3*384+384/2,c=(s+r*.78)/9e3*384+384/2,h=a*384/9e3;for(let u=Math.max(0,Math.floor(c-h));u<=c+h&&u<384;u++)for(let f=Math.max(0,Math.floor(l-h));f<=l+h&&f<384;f++){let d=u*384+f;e[d]=Math.max(e[d],255*(1-kr(.04,1,((f-l)**2+(u-c)**2)/(h*h))))}}let t=new hi(e,384,384,fl);return t.minFilter=t.magFilter=Xt,t.needsUpdate=!0,t}function rM(n,e,t){let i=new nl(e,80,48,160);i.format=jc,i.minFilter=i.magFilter=Xt,i.needsUpdate=!0;let r={value:new gt},s={value:new be},a={value:I3()},o={front:r,airTint:s,cloudShade:a},l=new Ts().copy(new Ii(1,16,10)),c=new ti(new Float32Array(Vr.length*4),4),h=new ti(new Float32Array(Vr.length*4),4);l.setAttribute("centerR",c),l.setAttribute("shape",h);let u=new Ut({uniforms:{...o,volume:{value:i}},transparent:!0,side:bn,depthWrite:!1,vertexShader:`
    attribute vec4 centerR,shape;
    varying vec3 origin,extent,point;
    varying vec2 rotation; varying float tile,haze;
    void main(){
     origin=centerR.xyz; extent=vec3(centerR.w,shape.x,centerR.w);
     point=origin+position*extent;
     tile=shape.y; rotation=shape.zw; haze=step(shape.x,136.);
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    uniform highp sampler3D volume;
    uniform mat4 projectionMatrix;
    uniform vec4 front;
    uniform vec3 airTint;
    varying vec3 origin,extent,point;
    varying vec2 rotation; varying float tile,haze;
    void main(){
      vec3 dir=normalize(point-cameraPosition);
      vec3 v=dir/extent,o=(cameraPosition-origin)/extent;
      float a=dot(v,v), b=dot(v,o), disc=b*b-a*(dot(o,o)-1.);
      if(disc<=0.)discard;
      float root=sqrt(disc),nearT=max(32.,(-b-root)/a),farT=(-b+root)/a;
      if(farT<=nearT)discard;
      const int STEPS=${t?6:11};
      // Avoid expensive volume reads beyond the visible deck.
      if(nearT>4900.)discard;
      float ds=(farT-nearT)/float(STEPS);
      float trans=1.,illum=0.,weight=0.;
      mat2 spin=mat2(rotation.x,rotation.y,-rotation.y,rotation.x);
      for(int i=0;i<STEPS;i++){
        float t=nearT+(float(i)+.5)*ds;
        vec3 p=o+v*t;
        p.xz=spin*p.xz;
        vec3 uv=p*.5+.5;
        uv.z=(uv.z+tile)*.5;
        vec2 sampleRG=texture(volume,uv).rg;
        float extinction=sampleRG.r*mix(.0068,.003,haze)*(.55+.76*front.z);
        float absorb=trans*(1.-exp(-extinction*ds));
        illum+=absorb*(sampleRG.g*.74+.26*uv.y);
        weight+=absorb*t;
        trans-=absorb;
        if(trans<.025)break;
      }
      float alpha=1.-trans;
      if(alpha<.006)discard;
      float depth=weight/alpha;
      // Local detail is fixed in the air mass. The two eyes sample the same wisps.
      if(front.w>.06 && nearT<125.){
        vec3 local=(cameraPosition+dir*87.-origin)/extent;
        float wisp=texture(volume,local*.31+vec3(.5,.5,.25)).r;
        illum+=alpha*front.w*(wisp-.5)*.24*(1.-smoothstep(32.,125.,nearT));
      }
      float sun=max(0.,dot(dir,normalize(vec3(.32,.23,-.89))));
      vec3 col=mix(airTint*vec3(.71,.76,.84),vec3(1.,.99,.972),min(1.,illum/alpha*1.14));
      col+=vec3(.3,.185,.064)*pow(sun,8.)*(1.16-alpha);
      col=mix(col,airTint,.48*haze+.33*smoothstep(700.,3600.,depth));
      alpha*=1.-smoothstep(2900.,4900.,depth);
      // Occlude at the front of the dense core, never over the cockpit.
      vec4 clip=projectionMatrix*viewMatrix*vec4(cameraPosition+dir*mix(nearT,depth,.43),1.);
      gl_FragDepth=.5+.5*clip.z/clip.w;
      gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(col,alpha)));
    }`}),f=new st(l,u);f.frustumCulled=!1,f.renderOrder=-8,n.add(f);let d=Vr.map((v,m)=>({i:m,d:0}));function g(v,m,p){let _=ud(v,p),x=fd(m,_);r.value.set(_.x,_.z,_.strength,x),s.value.setRGB(...[[.83,.88,.94],[.71,.82,.93],[.93,.72,.63]][p]);for(let S of d){let w=Vr[S.i];S.d=(m.x-w[0]-_.x)**2+(m.y-w[1])**2+(m.z-w[2]-_.z)**2}d.sort((S,w)=>w.d-S.d);let y=0;for(let{i:S,d:w}of d){let[T,E,M,b,R]=Vr[S];w>(4900+b)**2||(c.setXYZW(y,T+_.x,E,M+_.z,b),h.setXYZW(y++,R,S%2,Math.cos(S*2.4),Math.sin(S*2.4)))}return c.needsUpdate=h.needsUpdate=!0,l.instanceCount=y,x}return{uniforms:o,update:g}}function sM(n,e){let t=ah(n),i=new Float32Array(t.length*3),r=new Float32Array(i.length),s=[];for(let c=0;c<t.length;c++){let h=c%301,u=Math.floor(c/301),f=t[c];i[c*3]=h*24-3600,i[c*3+1]=f,i[c*3+2]=u*24-3600;let d=1;if(f>0)for(let g=1;g<56;g=Math.ceil(g*1.46)){let v=t[c+Math.round(g*.36)-g*301]-f-24*g*.25;v>0&&(d=Math.min(d,1-.65*Math.min(1,v/(15+g*2))))}r.set([d,.14+.86*d,.32+.68*d],3*c),h<300&&u<300&&Math.max(f,t[c+1],t[c+301],t[c+301+1])>-12&&s.push(c,c+301,c+1,c+1,c+301,c+301+1)}let a=new Bt;a.setAttribute("position",new vt(i,3)),a.setAttribute("color",new vt(r,3)),a.setIndex(s),a.computeVertexNormals();let o=e.clone();o.customProgramCacheKey=()=>"island-"+n,o.onBeforeCompile=c=>{e.onBeforeCompile(c),c.uniforms.vents={value:x0.map(h=>new gt(...h))},c.fragmentShader=`uniform vec4 vents[4];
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
   `)};let l=new st(a,o);return l.castShadow=l.receiveShadow=!0,l}function aM(n,e){let t=Is(426),i=[],r=[];for(let h=0;h<56;h++){let u=h<24?0:h<44?1:2,f=Sn*(h+t()*.73)/[24,20,12][u],d=[5300,3050,1570][u]+t()*790,g=(.65+t()*.65)*[2250,1430,990][u];i.push(Math.cos(f)*d,[1250,880,1320][u]+t()*[640,470,360][u],Math.sin(f)*d),r.push(g,g*(.33+.19*t()),Math.floor(6*t()),t()*Sn)}let s=new sn(1,1),a=new Ts;a.index=s.index,a.attributes=s.attributes,a.setAttribute("base",new ti(new Float32Array(i),3)),a.setAttribute("sizeTile",new ti(new Float32Array(r),4)),a.instanceCount=i.length/3;let o={arena:{value:0},inside:{value:0},atlas:{value:e},time:{value:0},eye:{value:new I}},l=new Ut({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
 uniform float arena,inside;uniform sampler2D atlas;varying vec2 card;varying vec2 tex;varying vec3 dir;varying float opacity;
 void main(){
 vec4 c=texture2D(atlas,tex);
 vec2 border=min(card,1.-card);
 c.a*=smoothstep(.0,.092,min(border.x,border.y))*(1.-smoothstep(.79,.97,abs(normalize(dir).y)));
 vec3 d=normalize(dir);float sun=max(0.,dot(d,normalize(vec3(.32,.23,-.89))));
 c.rgb=mix(c.rgb,vec3(.93,.84,.83),.16)+vec3(.3,.12,-.06)*pow(sun,7.);
 if(arena>.5)c.rgb*=arena>1.5?vec3(.99,.64,.53):vec3(.73,.85,.99);
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c.rgb,c.a*opacity*.94*(1.-smoothstep(.02,.78,inside))*(1.-smoothstep(.972,1.,sun)))));
 }`}),c=new st(a,l);return c.frustumCulled=!1,c.renderOrder=-10,n.add(c),(h,u,f,d=0)=>{o.inside.value=d,o.arena.value=f,o.time.value=h,o.eye.value.copy(u)}}var Yl=zt.smoothstep;function P3(n,e,t=0){if(n.dead||n.out||n.y>65||n.speed<85||Tn(n.x,n.z,t)>0)return 0;let i=Math.max(0,n.y-e);return(1-Yl(i,4,57))*Yl(n.speed,85,293)}function oM(n,e,t){let a=new Bt,o=new vt(new Float32Array(5888*3),3),l=new vt(new Float32Array(5888*2),2);a.setAttribute("position",o.setUsage(Mi)),a.setAttribute("spray",l.setUsage(Mi)),a.setIndex(new vt(new Uint16Array(5888*6),1).setUsage(Mi));let c=new Ut({uniforms:e,transparent:!0,side:Pt,depthWrite:!1,defines:{WAKE:1},vertexShader:t,fragmentShader:`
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
      }`}),h=new st(a,c);h.frustumCulled=!1,h.visible=!1,n.add(h);let u=L3(n,e),f=Array.from({length:8},()=>[]),d=[0,.18,.33,.43,.53,.66,.81,1],g=-1;return(v,m,p)=>{if(!v||m<g||m-g>.2)for(let S of f)S.length=0;if(g=m,h.visible=!1,!v){u.flush();return}let _=0,x=0,y=a.index.array;for(let S of v){let w=f[S.i];for(;w.length&&m-w[0].t>1.45;)w.shift();let T=P3(S,S.y<65?p(S.x,S.z,m):0,e.arena?.value),E=w.at(-1);if(T>.005){let M=qn(S).setY(0);if(M.lengthSq()>.12){M.normalize();let b={x:S.x+M.x*9,z:S.z+M.z*9,dx:-M.z,dz:M.x,t:m,s:T};E&&Math.hypot(b.x-E.x,b.z-E.z)>Math.max(65,S.speed*.18)&&(w.length=0),w.length<2||m-w.at(-2).t>=.035?w.push(b):w[w.length-1]=b,w.length>46&&w.shift()}}if(!(w.length<2))for(let M of[-1,1]){let b;for(let R of w){let B=m-R.t,D=Math.sqrt(B),F=R.s,W=2.8+D*(8+14*F),H=2.4+D*(6+10*F),X=(1-Math.exp(-B*23))*Math.exp(-B*3.7)*F*12,q=Math.sqrt(F)*(1-Yl(B,.16,1.45))*Yl(B,0,.07);if(B<.67&&Math.hypot(R.x-e.centre.value.x,R.z-e.centre.value.y)<650){let Z=p(R.x,R.z,m),ie=Math.abs(Math.sin(Math.floor(R.t*23)*373+M*17)*9001);for(let ce=0;ce<15;ce++){let Ne=ie*(ce+1)*1.73%1,Fe=ie*(ce+4)*7.31%1,z=M*(W+(Ne-.25)*(3+D*10)),$=Z+X*(.23+Fe)*(.5+.5*Ne)+F*(.27+Ne*.86),ne=ce<6?(2.35+Fe*3.7+D*2)*(.4+.6*F):.12+.31*Fe,J=(Fe-.5)*9;u.emit(R.x+R.dx*z+R.dz*J,$,R.z+R.dz*z-R.dx*J,ne,Math.sqrt(F)*(1-Yl(B,.08,.56))*(ce<6?.24:.96),Ne)}}if(b&&R.t-b.t<.16)for(let Z=0;Z<7;Z++){let ie=_-8+Z;y[x++]=ie,y[x++]=ie+8,y[x++]=ie+1,y[x++]=ie+1,y[x++]=ie+8,y[x++]=ie+8+1}for(let Z of d){let ie=(W+H*(Z-.43)*2)*M,ce=.18+Math.exp(-Math.abs(Z-.43)*12)*F*.78+Yl(Z,.44,1)*X*(.38+.17*Math.cos(R.z*1.4+R.x));o.setXYZ(_,R.x+R.dx*ie,R.z+R.dz*ie,ce),l.setXY(_++,Z,q)}b=R}}}u.flush(),x&&(a.setDrawRange(0,x),a.index.needsUpdate=o.needsUpdate=l.needsUpdate=!0,h.visible=!0)}}function L3(n,e){let t=new Ts;t.copy(new sn(1,1));let i=4096,r=new ti(new Float32Array(i*4),4),s=new ti(new Float32Array(i*2),2);t.setAttribute("at",r.setUsage(Mi)),t.setAttribute("style",s.setUsage(Mi));let a=new st(t,new Ut({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
      }`}));a.frustumCulled=!1,a.renderOrder=1,n.add(a);let o=0;return{emit(l,c,h,u,f,d){o>=i||f<.012||(r.setXYZW(o,l,c,h,u),s.setXY(o++,f,d))},flush(){a.visible=o>0,t.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0),o=0}}}var hM=[[.41,148,1.18,.21],[1.02,83,.76,.19],[-.29,54,.49,.16],[1.83,32,.31,.15],[.64,19,.19,.13]].map(([n,e,t,i])=>{let r=Sn/e;return{x:Math.cos(n),z:Math.sin(n),k:r,h:t,s:i,w:Math.sqrt(9.81*r)}});function $h(n,e,t){let i=n,r=e,s;for(let a=0;a<4;a++){let o=0,l=0;s=0;for(let c of hM){let h=(i*c.x+r*c.z)*c.k-t*c.w,u=c.s/c.k*Math.cos(h);o+=c.x*u,l+=c.z*u,s+=c.h*Math.sin(h)}i=n-o,r=e-l}return s}function lM(n,e,t){let i=Float32Array.from(n,a=>a>=0?0:450);for(let a of[1,-1])for(let o=a>0?0:i.length-1;o>=0&&o<i.length;o+=a)if(i[o])for(let l of[1,e,e-1,e+1]){let c=o-l*a;if(c<0||c>=i.length||Math.abs(c%e-o%e)>1)continue;let h=n[c]>0?n[o]/(n[o]-n[c]):1;i[o]=Math.min(i[o],i[c]+h*t*(l===1||l===e?1:Math.SQRT2))}let r=new Uint8Array(i.length*4);i.forEach((a,o)=>{r[4*o]=xe(128-n[o]*3,0,255),r[4*o+1]=Math.min(255,a*.6),r[4*o+2]=Math.min(255,a*4)});let s=new hi(r,e,e);return s.magFilter=s.minFilter=Xt,s.needsUpdate=!0,s}function D3(){let e=Is(822),t=new Float32Array(256*256),i=new Uint8Array(256*256*4);for(let a=4;a<=128;a*=2){let o=Float32Array.from({length:a*a},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=c*a/256,u=l*a/256,f=Math.floor(h),d=Math.floor(u),g=h-f,v=u-d,m=g*g*(3-2*g),p=v*v*(3-2*v),_=(f+1)%a,x=(d+1)%a;t[l*256+c]+=((1-p)*((1-m)*o[d*a+f]+m*o[d*a+_])+p*((1-m)*o[x*a+f]+m*o[x*a+_]))*(4/a)**.62}}let r=(a,o)=>t[(a&255)+256*(o&255)];for(let a=0;a<256*256;a++){let o=a%256,l=a>>8;i[a*4]=xe(128+820*(r(o+1,l)-r(o-1,l)),0,255),i[a*4+1]=xe(128+820*(r(o,l+1)-r(o,l-1)),0,255),i[a*4+2]=xe(128+t[a]*178,0,255),i[a*4+3]=xe(128+550*(r(o,l)-r(o+4,l+3)),0,255)}let s=new hi(i,256,256);return s.wrapS=s.wrapT=vi,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=Lm,s.needsUpdate=!0,s}var cM=`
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
 ${hM.map(({x:n,z:e,k:t,h:i,s:r,w:s})=>"wave(vec2("+n+","+e+"),"+[t,i,r,s].join(",")+",p,v,dx,dz);").join(`
`)}
 float fade=1.-smoothstep(320.,970.,length(p-centre));
 worldPos=mix(vec3(p.x,0.,p.y),v,fade);
 #ifdef WAKE
 worldPos.y+=position.z;
 #endif
 normalSea=mix(vec3(0.,1.,0.),cross(dz,dx),fade);
 compression=fade*(1.-(dx.x*dz.z-dx.z*dz.x));
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`,U3=`
uniform sampler2D cloudShade;uniform vec4 front;uniform vec3 airTint;uniform sampler2D coast,detail;uniform float arena;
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
 color*=1.-texture2D(cloudShade,(p-front.xy)/9000.+.5).r*(.12+.23*front.z);
 color=mix(color,airTint,1.-exp(-pow(.008*d*front.w,2.)));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(mix(color,arena>1.5?vec3(.84,.49,.38):arena>.5?vec3(.53,.76,.87):vec3(.65,.72,.82),smoothstep(530.,4680.,d)),1.)));
}`;function uM(n,e={}){let t=new sn(2,2,192,192),i=t.attributes.position;function r(c){return c*242+c**7*1190+c**21*8500}for(let c=0;c<i.count;c++)i.setXY(c,r(i.getX(c)),r(i.getY(c)));let s=[lM(wn,mn,pr)],a={...e,arena:{value:0},time:{value:0},centre:{value:new De},coast:{value:s[0]},detail:{value:D3()},washData:{value:Ai.map(()=>new De)},vessels:{value:Ai.map(([c,h,u])=>new gt(c,h,Math.sin(u),Math.cos(u)))}},o=new st(t,new Ut({uniforms:a,vertexShader:cM,fragmentShader:U3,side:Pt}));o.frustumCulled=!1,n.add(o);let l=oM(n,a,cM);return(c,h,u,f,d=Gr(c),g=c,v=0)=>{a.arena.value=v,a.coast.value=s[v]??=lM(ah(v),301,24),f!==void 0&&l(f,c,$h),a.time.value=c,a.centre.value.set(h.x,h.z),!v&&u.forEach((m,p)=>{let[_,x,y,S=0]=d[p],w=Math.sin(y),T=Math.cos(y);a.vessels.value[p].set(_,x,w,T);let E=a.washData.value[p];if(S){let[D,F,W]=w0(p,g-6),H=(D+28*Math.sin(W)-_)*T-(F+28*Math.cos(W)-x)*w;E.set(S,xe(H/(6*S)**2,-.005,.005))}else E.set(0,0);let M=$h(_-23*w,x-23*T,c),b=$h(_+23*w,x+23*T,c),R=$h(_-8*T,x+8*w,c),B=$h(_+8*T,x-8*w,c);m.position.set(_,(M+b+R+B)*.25,x),m.rotation.set(Math.atan((M-b)/46),y,Math.atan((B-R)/16),"YXZ")})}}var Ni=Uint8Array,Zl=Uint16Array,N3=Int32Array,fM=new Ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),dM=new Ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),F3=new Ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pM=function(n,e){for(var t=new Zl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new N3(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},mM=pM(fM,2),gM=mM.b,O3=mM.r;gM[28]=258,O3[258]=28;var vM=pM(dM,0),B3=vM.b,sP=vM.r,pv=new Zl(32768);for(Vt=0;Vt<32768;++Vt)zs=(Vt&43690)>>1|(Vt&21845)<<1,zs=(zs&52428)>>2|(zs&13107)<<2,zs=(zs&61680)>>4|(zs&3855)<<4,pv[Vt]=((zs&65280)>>8|(zs&255)<<8)>>1;var zs,Vt,Jh=(function(n,e,t){for(var i=n.length,r=0,s=new Zl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Zl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Zl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[pv[u]>>l]=c}else for(o=new Zl(i),r=0;r<i;++r)n[r]&&(o[r]=pv[a[n[r]-1]++]>>15-n[r]);return o}),Qh=new Ni(288);for(Vt=0;Vt<144;++Vt)Qh[Vt]=8;var Vt;for(Vt=144;Vt<256;++Vt)Qh[Vt]=9;var Vt;for(Vt=256;Vt<280;++Vt)Qh[Vt]=7;var Vt;for(Vt=280;Vt<288;++Vt)Qh[Vt]=8;var Vt,xM=new Ni(32);for(Vt=0;Vt<32;++Vt)xM[Vt]=5;var Vt;var z3=Jh(Qh,9,1);var k3=Jh(xM,5,1),fv=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},vr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},dv=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},V3=function(n){return(n+7)/8|0},G3=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ni(n.subarray(e,t))};var H3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xr=function(n,e,t){var i=new Error(e||H3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,xr),!t)throw i;return i},W3=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ni(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ni(r*3));var c=function(ot){var xt=t.length;if(ot>xt){var nt=new Ni(Math.max(xt*2,ot));nt.set(t),t=nt}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=r*8;do{if(!d){h=vr(n,u,1);var _=vr(n,u+1,3);if(u+=3,_)if(_==1)d=z3,g=k3,v=9,m=5;else if(_==2){var w=vr(n,u,31)+257,T=vr(n,u+10,15)+4,E=w+vr(n,u+5,31)+1;u+=14;for(var M=new Ni(E),b=new Ni(19),R=0;R<T;++R)b[F3[R]]=vr(n,u+R*3,7);u+=T*3;for(var B=fv(b),D=(1<<B)-1,F=Jh(b,B,1),R=0;R<E;){var W=F[vr(n,u,D)];u+=W&15;var x=W>>4;if(x<16)M[R++]=x;else{var H=0,X=0;for(x==16?(X=3+vr(n,u,3),u+=2,H=M[R-1]):x==17?(X=3+vr(n,u,7),u+=3):x==18&&(X=11+vr(n,u,127),u+=7);X--;)M[R++]=H}}var q=M.subarray(0,w),Z=M.subarray(w);v=fv(q),m=fv(Z),d=Jh(q,v,1),g=Jh(Z,m,1)}else xr(1);else{var x=V3(u)+4,y=n[x-4]|n[x-3]<<8,S=x+y;if(S>r){l&&xr(0);break}o&&c(f+y),t.set(n.subarray(x,S),f),e.b=f+=y,e.p=u=S*8,e.f=h;continue}if(u>p){l&&xr(0);break}}o&&c(f+131072);for(var ie=(1<<v)-1,ce=(1<<m)-1,Ne=u;;Ne=u){var H=d[dv(n,u)&ie],Fe=H>>4;if(u+=H&15,u>p){l&&xr(0);break}if(H||xr(2),Fe<256)t[f++]=Fe;else if(Fe==256){Ne=u,d=null;break}else{var z=Fe-254;if(Fe>264){var R=Fe-257,$=fM[R];z=vr(n,u,(1<<$)-1)+gM[R],u+=$}var ne=g[dv(n,u)&ce],J=ne>>4;ne||xr(3),u+=ne&15;var Z=B3[J];if(J>3){var $=dM[J];Z+=dv(n,u)&(1<<$)-1,u+=$}if(u>p){l&&xr(0);break}o&&c(f+131072);var fe=f+z;if(f<Z){var pe=s-Z,_e=Math.min(Z,fe);for(pe+f<0&&xr(3);f<_e;++f)t[f]=i[pe+f]}for(;f<fe;++f)t[f]=t[f-Z]}}e.l=d,e.p=Ne,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return f!=t.length&&a?G3(t,0,f):t.subarray(0,f)};var X3=new Ni(0);var q3=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&xr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Y3=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function yM(n,e){var t=q3(n);return t+8>n.length&&xr(6,"invalid gzip data"),W3(n.subarray(t,-8),{i:2},e&&e.out||new Ni(Y3(n)),e&&e.dictionary)}var Z3=typeof TextDecoder<"u"&&new TextDecoder,K3=0;try{Z3.decode(X3,{stream:!0}),K3=1}catch{}async function _M(n){let e={},t=new Ha().loadAsync("assets/bay/Cumulus.webp?v=060");return await Promise.all(["Baia","Ponte","Mata","Base","Workshop","Cidade","Relevo","Clouds3D"].map(async i=>{let r=await fetch("assets/bay/"+i+".bin?v="+(i==="Clouds3D"?"0180":"060"));if(!r.ok)throw Error("Ba\xEDa / "+i+" "+r.status);let s=new Uint8Array(await r.arrayBuffer()),a=s[0]===31?yM(s):s;if(i==="Clouds3D"){e.volume=a;return}let o=a.buffer.slice(a.byteOffset,a.byteOffset+a.length);if(i==="Relevo"){e.relief=o;return}let{scene:l}=await n.parseAsync(o,"");l.traverse(c=>{c.isMesh&&(e[c.name]=c,["BridgeLights","Lamp","Taxi"].includes(c.name)&&(c.material=new St({vertexColors:!0})))})})),e.clouds=await t,e}function j3(n,e,t){let i=["Palm","Fir","Canopy","Grove","Distant0","Distant1"],r=yd.map(([l,c,h,u,f],d)=>{let g=c-u*.44<50?0:c-u*.44>220?1:d%7===0?3:2,v=new We().makeRotationY(d*2.39996).scale(new gn(u,u,u)).setPosition(l,c,h),m=new be().setScalar((t[f]||1)*(.78+.42*(d*37%71)/71));return{x:l,y:c,z:h,m:v,tint:m,species:g}}),s=new Map;function a(l,c){let h=l<4?"near":Math.floor(c.x/1200)+","+Math.floor(c.z/1200),u=l+"/"+h,f=s.get(u);return f||(f={i:l,limit:0,bounds:new ei},s.set(u,f)),f.limit++,f.bounds.expandByPoint(new gn(c.x,c.y,c.z)),f}for(let l of r)l.near=a(l.species,l),l.far=a(l.species===1?5:4,l);for(let l of s.values()){let c=e[i[l.i]];l.mesh=new Wn(c.geometry,c.material,l.limit),l.mesh.boundingSphere=l.bounds.expandByScalar(40).getBoundingSphere(new li),l.mesh.instanceMatrix.setUsage(Mi),n.add(l.mesh)}let o=new gn(1e6,0,0);return l=>{if(!(l.distanceToSquared(o)<42**2)){o.copy(l);for(let c of s.values())c.mesh.count=0;for(let c of r){let h=(l.x-c.x)**2+(l.z-c.z)**2+(l.y-c.y)**2;if(h>4750**2)continue;let u=(h<550**2?c.near:c.far).mesh;u.setMatrixAt(u.count,c.m),u.setColorAt(u.count++,c.tint)}for(let{mesh:c}of s.values())c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0)}}}var gn=I,ap=new Vi,op=new Ii(1,16,10),$3=n=>new ui({color:n,roughness:.68}),yr=n=>new St({color:n}),hn=(n,e=0,t=0,i=0)=>{let r=new pn;return n.add(r),r.position.set(e,t,i),r};function An(n,e,t,i=0,r=0,s=0,a=1,o=a,l=a){let c=new st(e,typeof t=="number"?$3(t):t);return n.add(c),c.position.set(i,r,s),c.scale.set(a,o,l),c}function MM(n,e,t=!1){let i=rM(n,e.volume,t),r=new be;bd(e.Hangar);let s=new qa(16767134,3.2);s.name="Sun",s.position.set(320,230,-890).multiplyScalar(5),Object.assign(s.shadow.camera,{left:-3220,right:3220,bottom:-2350,top:2350,near:40,far:10100}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(3072,3072),s.shadow.bias=-11e-5,s.shadow.normalBias=1.45;for(let[z,$,ne]of[["Suspenders",.34,.53],["Road",.68,.22],["Pylons",.45,.42],["GlassCity",.22,.39],["Skyline",.58,.14],["Beacon",.49,.18],["Hangar",.51,.26],["Ship",.37,.31],["Taxi",.89,.02]]){let J=e[z];J.material=J.material.clone(),Object.assign(J.material,{roughness:$,metalness:ne}),J.castShadow=z!=="Ship",J.receiveShadow=!0}let a=new Hc(11063039,7891321,1.27),o=hn(n);n.add(s,a),n.background=new be(11193590),n.fog=new Ic(12240097,31e-5);let l=[];function c(z){let[$,ne,J,fe,pe,_e]=[[16770756,4481909,4361702,599878,.72,.34],[15334143,9614793,3305129,4221058,.94,1.08],[16756343,9982016,5388136,2957365,.39,.13]][z],ot=new Uint16Array(256*128*4);for(let nt=0;nt<ot.length/4;nt++){let N=(nt%256/256-.5)*Sn,pi=(Math.floor(nt/256)/128-.5)*Math.PI,pt=Math.sin(pi),yt=Math.max(0,(Math.cos(pi)*(Math.cos(N)*.32-Math.sin(N)*.89)+.23*pt)/.974),Oe=new be(pt>0?$:ne).lerp(new be(pt>0?J:fe),Math.sqrt(Math.abs(pt))),Yt=32*yt**540+1.6*yt**18;[Oe.r+Yt,Oe.g+pe*Yt,Oe.b+_e*Yt,1].forEach((Be,L)=>ot[nt*4+L]=Tc.toHalfFloat(Be))}let xt=new hi(ot,256,128,_i,Br);return xt.mapping=cl,xt.needsUpdate=!0,xt}n.environmentIntensity=.72;let h=Is(725),u=An(n,new Ii(11e3,48,32),new Ut({side:bn,depthWrite:!1,uniforms:{...i.uniforms,arena:{value:0},time:{value:0}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec4 front;uniform vec3 airTint; varying vec3 v;uniform float arena,time;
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
 c=mix(haze,c,smoothstep(-.063,.017,d.y)); c=mix(c,airTint,smoothstep(.03,.82,front.w));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c,1.)));}`}));u.renderOrder=2;let f=uM(n,i.uniforms),d=aM(n,e.clouds),g=new Bt,v=e.relief,m=new Uint32Array(v,0,2),p=new DataView(v),_=new Float32Array(m[0]*3),x=[],y=new Float32Array(wn.length);for(let z=0;z<m[0];z++){let $=p.getUint16(8+z*8,!0),ne=p.getUint16(10+z*8,!0),J=$*pr-3600,fe=ne*pr-3600,pe=p.getFloat32(12+z*8,!0);_.set([J,pe,fe],3*z);let _e=1;if(pe>0)for(let ot=16;ot<1200;ot*=1.19){let xt=Tn(J+ot*.32,fe-ot*.89)-pe-.23*ot;_e=Math.min(_e,1-.57*xe(xt/(15+ot*.032),0,1))}y[ne*mn+$]=_e,x.push(_e,_e*.89+.11,_e*.68+.32)}let S=j3(o,e,y);g.setAttribute("position",new vt(_,3)),g.setIndex(new vt(new Uint16Array(v,8+8*m[0],3*m[1]),1)),g.computeVertexNormals(),g.setAttribute("color",new It(x,3));let w=new ui({vertexColors:!0,roughness:.92,metalness:0}),T=new hi(Uint8Array.from({length:256*256*4},()=>h()*255),256,256);T.wrapS=T.wrapT=vi,T.magFilter=Xt,T.minFilter=fi,T.generateMipmaps=!0,T.needsUpdate=!0;let E=document.createElement("canvas");E.width=E.height=1536;let M=E.getContext("2d");M.fillStyle="white",M.fillRect(0,0,1536,1536),M.scale(1536/7200,1536/7200),M.translate(3600,3600),M.fillStyle="rgba(12,21,49,.36)";for(let[z,$,ne,J]of yd)M.beginPath(),M.ellipse(z-J*.21,ne+J*.56,J*.91,J*1.44,.35,0,Sn),M.fill();M.fillStyle="rgba(22,32,65,.49)";for(let[z,$,ne,J]of ch){let fe=Math.max(8,J-Tn(z,$))*.73;M.beginPath(),M.moveTo(z-ne,$-ne),M.lineTo(z+ne,$+ne),M.lineTo(z+ne-.34*fe,$+ne+fe),M.lineTo(z-ne-.34*fe,$+ne+fe),M.lineTo(z-ne-.34*fe,$-ne+fe),M.fill()}let b=new xi(E);b.flipY=!1;let R=new Uint8Array(256*256*4),B=(z,$)=>T.image.data[4*((z&255)+256*($&255))]/255;for(let z=0;z<65536;z++){let $=z%256,ne=z>>8,J=new gn(B($-1,ne)-B($+1,ne),B($,ne-1)-B($,ne+1),1.1).normalize();R.set([127.5*(1+J.x),127.5*(1+J.y),127.5*(1+J.z),255],4*z)}let D=new hi(R,256,256);D.wrapS=D.wrapT=vi,D.generateMipmaps=!0,D.minFilter=fi,D.magFilter=Xt,D.needsUpdate=!0,w.onBeforeCompile=z=>{Object.assign(z.uniforms,i.uniforms),z.uniforms.stoneNormals={value:D},z.uniforms.bayShade={value:b},z.uniforms.grain={value:T},z.vertexShader=`varying vec3 loc;varying float slopeY;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 loc=position;slopeY=normal.y;`),z.fragmentShader=`uniform sampler2D cloudShade;uniform vec4 front;varying vec3 loc;varying float slopeY;uniform sampler2D grain;uniform sampler2D bayShade;uniform sampler2D stoneNormals;
`+z.fragmentShader.replace("#include <color_fragment>",`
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
 diffuseColor.rgb*=1.-texture2D(cloudShade,(loc.xz-front.xy)/9000.+.5).r*(.13+.24*front.z);
 diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;
 `),z.fragmentShader=z.fragmentShader.replace("#include <normal_fragment_maps>",`
      vec3 texN=texture2D(stoneNormals,face/1240.).rgb*2.-1.;
      vec3 detail=mat3(viewMatrix)*vec3(texN.x,texN.y,texN.x*.63-texN.y*.47);
      normal=normalize(normal+(detail-dot(detail,normal)*normal)*mix(.38,.14,green));
      roughnessFactor=mix(.69+.21*tint,.94,green);
    `)};let F=An(o,g,w);F.castShadow=F.receiveShadow=!0,e.Arch.castShadow=e.Arch.receiveShadow=!0;let W=e.GlassCity.material.clone();W.onBeforeCompile=z=>{z.vertexShader=`varying vec3 wp; varying vec3 norm;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wp=position;norm=normal;`),z.fragmentShader=`varying vec3 wp;varying vec3 norm;
`+z.fragmentShader.replace("#include <color_fragment>",`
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
 `)},e.GlassCity.material=W;let H=e.Arch.geometry,X=H.getAttribute("color");for(let z=0;z<X.count;z++){let $=.72+X.getX(z)*.55;X.setXYZ(z,$,$,$)}e.Arch.material=w.clone(),e.Arch.material.side=Pt,e.Arch.material.onBeforeCompile=w.onBeforeCompile,o.add(e.Skyline,e.GlassCity,e.Arch),hn(o,0,0,1650).add(e.Pylons,e.Road,e.Suspenders,e.BridgeLights),hn(o,895,0,2214).add(e.Beacon,e.Lamp);let ie=Ai.map(([z,$,ne])=>{let J=e.Ship.clone();return o.add(J),J.position.set(z,0,$),J.rotation.y=ne,J});for(let z=0;z<8;z++){let $=Hr(z),ne=hn(n,$.x,$.y,$.z);ne.rotation.y=$.yaw,ne.add(e.Hangar.clone(),e.Taxi.clone())}let ce=An(n,new Ii(4e3,128,64,0,Sn,0,Math.PI/2),new Ut({transparent:!0,depthWrite:!1,side:Pt,uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;uniform float time;
 void main(){vec3 dir=normalize(p);vec2 uv=48.*dir.xz/(1.+dir.y);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(length(p)<3950.?vec3(1.,.37,.17):vec3(.19,.91,1.),(.044+.68*k)*edge+.009+k*(.1+.07*sin(time*5.-uv.y*2.)))));}`})),Ne=-1,Fe=[];return(z,$,ne,J,fe,pe=0,_e=4e3)=>{Ne!==pe&&(Ne=pe,pe&&!Fe[pe]&&(Fe[pe]=sM(pe,w),n.add(Fe[pe])),o.visible=!pe,Fe.forEach((nt,N)=>nt.visible=pe===N),s.userData.arena=pe,n.environment=l[pe]??=c(pe),a.groundColor.setHex([7891321,8891837,11556660][pe]),s.color.setHex([16767134,14479359,16750676][pe]),a.color.setHex([11063039,10213631,14856943][pe]),n.fog.color.setHex([12240097,10144224,13208185][pe]),n.fog.density=[31e-5,27e-5,33e-5][pe],u.material.uniforms.arena.value=pe);let ot=fe??z,xt=i.update(ot,$,pe);n.fog.density=[31e-5,27e-5,33e-5][pe]+xt*.008,n.fog.color.setHex([12240097,10144224,13208185][pe]).lerp(r.copy(i.uniforms.airTint.value).convertSRGBToLinear(),xt),s.intensity=3.2*(1-.62*xt),u.material.uniforms.time.value=ot,f(z,$,ie,ne,J,fe,pe),d(ot,$,pe,xt),ce.scale.setScalar(_e/4e3),ce.material.uniforms.time.value=z,pe||S($),u.position.copy($)}}function bM(n){let e=hn(n),t=yr(16762149);An(e,new Gi(15,12,9,20,1,!0),t);for(let i=0;i<8;i++){let r=i*Sn/8;An(e,new Va(7,14,4),t,14*Math.sin(r),9,14*Math.cos(r)).rotation.y=r,An(e,op,yr(16775853),14*Math.sin(r),15,14*Math.cos(r),1.8)}return An(e,new ra(13,1.8,6,28),yr(16774559),0,-4,0).rotation.x=1.57,e}var ec=q_(),vv=0,_a=!1,nu=!1,pp=!1,xv=!1,tu=!1,oc=n=>document.getElementById(n),Vn=oc("hud"),CM=Vn.getContext("2d"),$t=new od({canvas:oc("view"),antialias:!0,alpha:!1}),un=new xs,Ft=new _n(72,1,.046,15500),tn=hn(un),Tr=hn(tn),To=hn(Tr),J3=new Yc;To.add(Ft);$t.xr.enabled=!0;$t.xr.setReferenceSpaceType("local");var Q3=new URLSearchParams(location.search),Er=matchMedia("(pointer:coarse)").matches,RM="coroa-1",ae={j:0,volume:.6,engines:.3,ghost:!0,ultra:!1,cinema:!Er&&!/OculusBrowser|Quest|Android/i.test(navigator.userAgent),effects:.8,soft:!0,free:!0,motion:!0,left:!1,sens:1,inv:!1,third:!1,tap:!1,gasAuto:!0,scale:1,seat:[{},{},{},{}],...JSON.parse(localStorage.getItem(RM)||"{}")};ae.directFlight||(ae.directFlight=!0,ae.free=!0,Qi());ae.arena=io(ae.arena);var Ao="home",xa=0;function eu(){Ao=lc,xa=ae.arena,Lt("arenas")}function eC(n,e){ee("COROA DO C\xC9U    /    SELE\xC7\xC3O DE ARENA",n,55,17,Ke),ee("Arenas",n,122,62,He,"left","italic 900");let t=[["Ponte, cidade e ilhas tropicais","Passe sob a ponte e siga a frota."],["Montanhas de gelo e canais estreitos","Use os vales para despistar rivais."],["Ilhas vulc\xE2nicas ao p\xF4r do sol","Contorne as crateras e corte pela costa."]];qi.forEach((i,r)=>tt("0"+(r+1)+"    "+i,n,204+r*78,385,65,()=>{xa=r,Nn=3},r===xa)),tt(Ao==="training"?"Decolar":"Confirmar arena",n,480,385,60,()=>{ae.arena=xa,Qi(),Ao==="training"?au(!1,!0):Lt(Ao)},!0),tt("Voltar",n,610,240,57,ts),ke(e-530,516,530,151,"#061a2bee"),ke(e-530,516,5,151,Ze),ee(qi[xa].toUpperCase(),e-506,551,26,Ze,"left","italic 900"),ee(t[xa][0],e-506,597,22,He),ee(t[xa][1],e-506,632,20,Ke)}var tC=J_($t),lp=0;function Qi(){localStorage.setItem(RM,JSON.stringify(ae))}var Vs=null,Io,cp,hu=()=>{$t.xr.isPresenting||Vs||(Ft.aspect=innerWidth/innerHeight,Ft.updateProjectionMatrix(),$t.setPixelRatio(Math.min(devicePixelRatio,Er?1.28:1.65)*ae.scale),$t.setSize(innerWidth,innerHeight,!1),Vn.width=Math.round(720*Ft.aspect),Vn.height=720)};hu();addEventListener("resize",hu);var mp,IM,VP=hn(un),bi=hn(un),Ar=hn(tn),PM=hn(Ar),Ji=hn(PM),Po=hn(PM),LM,U,Gt=0,lc="home",Nn=-1,Gn=[],DM="",yv=0,mt=0,nC=!1,Te=!1,Cp=!1,rs,En,ri,Mr=Q3.get("sala")||"",ks=localStorage.piloto||"",ya="crown",Jl=!1,gp=!0,Eo="home",rc=0,UM=!1,iC=0,Co=[],Xe,Mp={},yn=.85,Kn={},ss={},br={x:0,y:0},uu=!1,vp=0,_v=-1,xp=0,Mv=0,Rp=!1,jn=0,$n=0,Hs=!1,tc=[],iu=[],Cv=[],Ip=[],NM=[],Rv,qs=[],Iv=[],nc=X_(),rC=0,Ge=n=>n===lc,wr=()=>U?.planes[Gt],xn=()=>Ge("fly")&&!!U,Un=n=>{DM=n,yv=mt+3.2};function Pv(n,e,t,i,r,s){let a=document.createElement("canvas");a.width=n,a.height=e;let o=new xi(a);return o.colorSpace=rn,o.minFilter=Xt,o.generateMipmaps=!1,{m:An(i,new sn(t,t*e/n),new St({map:o,transparent:!0,depthWrite:!1}),0,s,r),c:a,x:a.getContext("2d"),tex:o}}var wM=Pv(960,248,.866,Ar,-.635,-.36),SM=Pv(960,600,1.12,Ar,-1.16,0),ii=Pv(1280,720,2.34,tn,-1.64,0);ii.m.visible=!1;ii.m.material.depthTest=!1;ii.m.renderOrder=50;var Ma=vy(),FM=[],Ws=!1,Gs=An(un,new ra(5.42,.043,6,96),yr(3342335));Gs.rotation.x=Math.PI/2;Gs.position.copy(sh);Gs.visible=!1;var Pp=[],Lp=[],Qr=new Xa(16774636,440,32);Qr.position.set(1.2,6,-4);tn.add(Qr);var Kl=bM(un),mv=An(un,new Gi(2,12,650,10),new St({color:16764985,transparent:!0,opacity:.32,depthWrite:!1})),TM=Iy();var sC=[16740675,4976127,16768583,8060818,12289535];for(let n=0;n<16;n++){let e=hn(un),t=sC[n%5];An(e,TM.geometry,TM.material,0,0,0,19,19,19),e.add(new Ba(new Oc(new Vi(21,21,21)),new ys({color:t})));for(let i=0;i<4;i++){let r=hn(e);r.rotation.y=i*Math.PI/2,An(r,ap,yr(t),0,0,9.7,12,3,1),An(r,ap,yr(t),0,0,9.7,3,12,1)}An(e,new ra(27,1.05,5,40),yr(t)).rotation.x=1.57,NM.push(e)}for(let n=0;n<8;n++){let e=hn(un),t=hn(e),i=An(e,op,new St({color:4841471,transparent:!0,opacity:.23,depthWrite:!1}),0,0,0,9),r=hn(e);Ip.push({root:e,hull:t,shield:i,fire:r,j:-1});for(let s=0;s<2;s++){let a=new Bt,o=new Float32Array(90);a.setAttribute("position",new vt(o,3));let l=new _s(a,new ys({color:16777215,opacity:.66,transparent:!0}));l.frustumCulled=!1,un.add(l),Iv.push({arr:o,line:l})}}function aC(n,e){let t=Ip[n];if(e!==t.j){t.j=e,t.hull.clear(),t.fire.clear(),t.controls=Md(e),t.hull.add(tc[e].clone()),t.mist=An(t.hull,new Va(6,5,32,1,!0),new St({map:ru,transparent:!0,opacity:.32,depthWrite:!1,side:Pt}),0,0,1),t.mist.rotation.x=-Math.PI/2;for(let i of e?[1,-1]:[1]){let[r,s,a]=mr[e].engine;$_(hn(t.fire,r*i,s,a+.05),ru,e)}}}var bo=new Wn(new Bc(1),yr(16777215),400),Jr=new Ot;bo.frustumCulled=!1;un.add(bo);var bp=document.createElement("canvas");bp.width=bp.height=128;var Lv=bp.getContext("2d"),OM=Lv.createRadialGradient(64,64,0,64,64,64);["#ffffffff","#ffffffe0","#ffffff72","#ffffff20","#ffffff00"].forEach((n,e)=>OM.addColorStop(e/4,n));Lv.fillStyle=OM;Lv.fillRect(0,0,128,128);var ru=new xi(bp),BM=Array.from({length:7},()=>{let n=new Oa(new ia({map:ru,transparent:!0,depthWrite:!1,blending:yi}));return un.add(n),n.visible=!1,n}),oC=new sn(1,1),wo=new Wn(oC,new St({map:ru,transparent:!0,depthWrite:!1,opacity:.8,side:Pt}),400);wo.frustumCulled=!1;un.add(wo);var So=An(un,new Ga(.93,1,64),new St({color:16764006,transparent:!0,depthWrite:!1,side:Pt,blending:yi}));So.visible=!1;var Fi=9;function wp(n,e=1){e===1&&(Fi=0,So.position.copy(n),BM.forEach((t,i)=>{t.position.copy(n).addScaledVector(new gn().randomDirection(),i*1.7),t.material.color.set(i===0?16742688:i%2?16757805:16732176)}));for(let t=0;t<(e===1?92:10);t++)qs.push({v:new gn().randomDirection().multiplyScalar(Math.random()*74*e),p:je(n),size:e,t:0,life:(.32+Math.random()*1.56)*e,ash:t%4===0})}function lC(n,e){let t=0;So.visible=Fi<.75,So.visible&&(So.lookAt(e),So.scale.setScalar(5+Fi*55),So.material.opacity=.52*Math.max(0,1-Fi/.75)**2),Fi+=n,BM.forEach((r,s)=>{r.visible=Fi<1.85,r.visible&&(r.position.y+=n*s*1.9,r.scale.setScalar((s?27:85)*(1+Fi*.62)),r.material.opacity=Math.max(0,1-Fi/1.85)**1.45*(s?1.6:.9))});let i=0;qs=qs.filter(r=>{if(r.t+=n,r.t>r.life||i>=400)return!1;let s=r.t/r.life;return Jr.position.copy(r.p).addScaledVector(r.v,r.t*(1-s*.52)),Jr.position.y+=r.ash?-16*r.t*r.t:r.t*8,r.ash?(Jr.scale.set(.74,.27,2.56).multiplyScalar(r.size*(1-s)),Jr.rotation.set(s*8,s*11,s*6),Jr.updateMatrix(),bo.setMatrixAt(i,Jr.matrix),bo.setColorAt(i++,new be(s<.32?16757806:2240580))):t<400&&(Jr.scale.setScalar(r.size*(4+19*Math.sin(s*2.9))*(1-s**3)),Jr.lookAt(e),Jr.updateMatrix(),wo.setMatrixAt(t,Jr.matrix),wo.setColorAt(t++,new be(s<.15?16775083:s<.36?16747793:s<.55?16726289:s<.78?6503222:3422275))),!0}),wo.count=t,wo.instanceMatrix.needsUpdate=!0,t&&(wo.instanceColor.needsUpdate=!0),bo.count=i,bo.instanceMatrix.needsUpdate=!0,i&&(bo.instanceColor.needsUpdate=!0)}var hp=new rp;async function cC(){let[n,e,t,i]=await Promise.all([_M(hp),Promise.all(["Jet","Cabin"].flatMap(r=>[0,1,2,3].map(async s=>{let a=r==="Cabin"&&s!==1?"0111":r==="Jet"?"0160":"0110";return(await hp.loadAsync("assets/"+r+s+".glb?v="+a)).scene}))),hp.loadAsync("assets/Lanca.glb?v=071"),hp.loadAsync("assets/Pilot.glb?v=0190")]);for(let r of is)r.animate=dy(i.scene,r.glove,r.arm);Rv=Z_(un,t.scene,ru),mp=MM(un,n,Er||/OculusBrowser|Quest|Android/i.test(navigator.userAgent)),LM=K_($t,un,Ft),IM=Uy(un,n),tc=e.slice(0,4),iu=e.slice(4),e.forEach((r,s)=>oy(r,s>=4));for(let r=0;r<4;r++){for(let[s,a]of[["Grip",Pp],["Power",Lp]]){let o=iu[r].getObjectByName(s);o.userData.mount=o.position.clone(),o.removeFromParent(),o.position.set(0,0,0),o.userData.shadow=py(o,s==="Power"),a.push(o)}FM[r]=my(iu[r]),tc[r].traverse(s=>{s.material?.name==="Visor"&&(s.material.envMapIntensity=1.65,s.material.roughness=.115)})}for(let r=0;r<4;r++){let s=tc[r].clone();s.position.set(0,-1.23,[1.52,2.21,1.9,1.62][r]),s.traverse(a=>{if(!a.isMesh||a.userData.hinge||a.userData.fan)return;let o=a.geometry.clone(),l=o.attributes.position,c=[];for(let h=0;h<o.index.count;h+=3){let u=[0,1,2].map(f=>o.index.getX(h+f));(u.some(f=>Math.abs(l.getX(f))>1.35)||u.every(f=>l.getZ(f)>1.6))&&c.push(...u)}o.setIndex(c),a.geometry=o}),Cv.push(s),Ar.add(s)}nC=!0,Dp(ae.j),oc("boot").remove(),Mr&&(lc="online"),$t.setAnimationLoop(DC),navigator.xr?.isSessionSupported("immersive-vr").then(r=>Cp=r).catch(()=>{})}function Dp(n){ae.j=(n+4)%4,Qi(),bi.clear(),bi.add(tc[ae.j].clone()),Cv.forEach((e,t)=>e.visible=t===ae.j);for(let e of iu)Ar.remove(e);Ar.add(iu[ae.j]),Ji.clear(),Po.clear(),Ji.add(Pp[ae.j]),Po.add(Lp[ae.j]),rc=0,su()}function su(){let n=ae.seat[ae.j],e=ae.left?-1:1,t=Pp[ae.j].userData.mount,i=Lp[ae.j].userData.mount;Ar.position.set(-(n.x||0),-(n.y||0),-(n.z||0)),Ji.position.set(e*t.x,t.y+(n.h||0),t.z+(n.d||0)),Po.position.set(e*i.x,i.y+(n.h||0),i.z+(n.d||0))}function fu(n){Ws=n,Ma.reset(),Gn=[],Nn=-1,Sr()}function Lt(n){Ws&&fu(!1),Gs.visible=!1,jn=$n=0,lc=n,Nn=-1,Gn=[],Kn={},br={x:0,y:0},ss={},Sr(),n!=="fly"&&document.exitPointerLock?.()}function sc(){nc.reset(),ri&&(ri.onclose=null,ri.close(),ri=null),En=null,U=null,Gt=0,Xe=null,Co=[],qs=[],Lt("home")}function au(n=!1,e=!1,t=null){n||(U=Ty(Jl,e||t!=null,t==null,t==null?ae.arena:es),Gt=0,U.planes[0]=uh(0,ae.j,ks||"Voc\xEA"),!e&&t==null&&Wv(U,ya),t!=null&&(H_(U,t),Dv=B_(U.trial.course,ae.j),Io=D_(U.trial.course),Ro=ae.ghost?qh(U.trial.course):null),e&&(U.planes[0].miss=1,U.planes[0].item=1)),!(xn()&&n)&&(Lt("fly"),yn=ae.gasAuto?.84:0,xp=vp=0,Co=[],Xe=null,_v=-1,jn=$n=0,iC=0,rC=0,qs=[],Fi=9,ln(),!Er&&!Te&&!rs&&navigator.userActivation.isActive&&oc("hud").requestPointerLock?.()?.catch(()=>{}))}var jl=0;function bv(n,e){e||(Lt("wait"),jl=0);let t=ri=new WebSocket(location.hostname==="localhost"||location.hostname==="127.0.0.1"?"ws://"+location.hostname+":8080":"wss://coroa-do-ceu.onrender.com");t.onopen=()=>t.send(JSON.stringify({code:n,session:e,j:ae.j,bots:gp,shared:Jl,mode:ya,battle:1,arena:ae.arena,name:ks})),t.onclose=()=>{if(t===ri){if(En?.live&&U&&U.win<0&&(jl||(jl=Date.now()+4800),Date.now()<jl)){Un("Reconectando \xE0 sala\u2026"),setTimeout(()=>{t===ri&&bv(En.code,En.session)},400);return}sc(),Un("Conex\xE3o encerrada. Tente novamente.")}},t.onerror=()=>Un("Servidor indispon\xEDvel"),t.onmessage=i=>{if(t!==ri)return;let r=JSON.parse(i.data);if(r.notice)return Un(r.notice);if(r.error){sc(),Un(r.error);return}if(r.code&&(jl&&(jl=0,Un("Conex\xE3o recuperada")),En=r,Gt=r.i,En.live?Ge("score")&&Lt("room"):Lt("room")),r.s){let s=U;U=r.s,!xn()&&U.mode&&U.win>=0&&s?.win<0&&!Ge("room")&&(Xe=null,Lt("score")),xn()||nc.reset(),nc.receive(U,s,Gt,performance.now()/1e3),(!s||Ge("room"))&&au(!0)}}}function Sp(n){ri?.readyState===1&&ri.send(JSON.stringify(n))}function Sr(){Ma.release(),ec.reset(),_a=nu=pp=xv=!1,vv=0,tu=!!wr()?.lock,wr()&&(wr().lock=0,wr().target=-1);for(let n of is)n.hold=!1,n.trackStart=null,n.armed=!1;uu=!1,Rp=!1,Hs=!1,Mp={cancel:!0},Sp({c:Mp})}function zM(){Lt("fly"),!Er&&!Te&&!rs&&!Xe?.watch&&oc("hud").requestPointerLock?.()?.catch(()=>{})}function ts(){if(Ws)return fu(!1);xn()?(Lt("pause"),Eo="pause"):Ge("pause")?zM():Ge("arenas")?Lt(Ao==="training"?"home":Ao):Ge("finish")?Tp(vn):Ge("home")||(["options","calibrate","controls"].includes(lc)?Lt(Eo):sc())}var He="#f5f6ed",Ze="#ffcc48",Ke="#68efff",wv="#071a2a",ns="#a4c2d2",ic="#ff7454",ye=CM,Et=1280,Oi=720,Se=640,kn=360;function ke(n,e,t,i,r){ye.fillStyle=r,ye.fillRect(n,e,t,i)}function ee(n,e,t,i=24,r=He,s="left",a=750,o="Arial"){ye.fillStyle=r,ye.textAlign=s,ye.textBaseline="middle",ye.font=a+" "+i+"px "+o,ye.fillText(String(n),e,t)}function Cn(n,e,t,i,r,s=2){ye.strokeStyle=r,ye.lineWidth=s,ye.beginPath(),ye.moveTo(n,e),ye.lineTo(t,i),ye.stroke()}function Rn(n,e,t,i,r=2,s=0,a=Sn){ye.beginPath(),ye.arc(n,e,t,s,a),ye.lineWidth=r,ye.strokeStyle=i,ye.stroke()}function tt(n,e,t,i,r,s,a=!1,o=!1){let l=Gn.length,c=Nn===l;Gn.push({x:e,y:t,w:i,h:r,fn:s,label:n}),ke(e,t,i,r,c?Ke:a?Ze:"#102d41ef"),ke(e,t,4,r,c?He:a?"#fff2a4":"#36728b"),ee(n,o?e+i/2:e+21,t+r/2+1,o?19:24,c||a?wv:He,o?"center":"left",800),o||ee("\u203A",e+i-24,t+r/2-1,29,c||a?wv:Ke,"center")}function ou(n){let e=Gn[n];e&&(np(),ln(470,810,.095,.11),e.fn())}var hC=ry(un),uC=U_(un),fC=G_(un),Dv,Ro,up,Sv=-1,es=0,lu=Yh(0);function kM(){return es?(ae.extraRuns??={})[es]??={}:ae.runs??={}}var Xs=kM();function VM(n){es=n,lu=Yh(n),Xs=kM(),vn=Math.min(9,lu.filter(e=>Xs[e.i]?.stars).length),Nn=-1}var $l=n=>String(n+1).padStart(2,"0"),dC=()=>lu.reduce((n,e)=>n+(Xs[e.i]?.stars||0),0),vn=0;function yp(n){n>0&&!Xs[n-1]?.stars||(vn=n,au(!1,!1,n))}function Tp(n){sc(),n==null?VM(ae.arena):vn=n,Lt("trials")}var $i=L_(n=>{cp={s:U,gas:yn},Vs=Io.player(U,Io.splits,Ro),Vs.third=n,U=Vs.state,Lt("clip"),$t.setPixelRatio(1),$t.setSize(1280,720,!1),Vn.width=1280,Vn.height=720,Ft.aspect=16/9,Ft.fov=n?72:84,Ft.updateProjectionMatrix(),qs=[],Fi=9;for(let e of is)e.glove.visible=e.arm.visible=e.laser.visible=!1;return Vs},()=>{U=cp.s,yn=cp.gas,cp=Vs=null,Ft.fov=72,qs=[],Fi=9,hu(),Lt("finish")},ae);async function pC(){let n=U.trial;if(Te)try{await $t.xr.getSession().end()}catch{Un("Saia do VR para abrir o replay");return}$i.show(Io,n.course.name+"  /  "+gr(n.time),"Coroa-do-Ceu-"+(es+1)+"-"+$l(vn))}function mC(n){let e=n.course.i,t=Xs[e];n.stars&&(n.fast=!t||n.time<t.time,Xs[e]={time:Math.min(t?.time??1/0,n.time),stars:Math.max(t?.stars||0,n.stars),points:Math.max(t?.points||0,n.points)},Qi(),n.time<(qh(n.course)?.time??1/0)&&(n.saved=V_(n.course,Dv.finish(n.time)),Sv=-1)),ln(n.stars?650:380,n.stars?1400:115,.5,.26),Lt("finish")}function _p(n,e,t,i){for(let r=0;r<3;r++){ye.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,o=i*(s%2?.48:1);ye.lineTo(n+r*i*2.45+o*Math.cos(a),e+o*Math.sin(a))}ye.closePath(),ye.fillStyle=r<t?Ze:"#416077",ye.fill()}}function gC(){let n=U?.trial,e=Ge("finish"),t=lu[vn],i=Xs[vn],r=56,s=Et-480;if(Sv!==t.key&&(Sv=t.key,up=qh(t)),ee("CONTRARREL\xD3GIO     /     "+qi[es].toUpperCase(),r,51,17,Ke),e||tt("Trocar arena   \u2022   "+qi[es],s-39,85,463,56,()=>{VM((es+1)%3),ae.arena=es,Qi()},!1,!0),ee(e?n.done:"Circuito de aros",r,110,49,He,"left","italic 900"),ee(dC()+" / 30",Et-96,65,28,Ze,"right"),ee("\u2605",Et-69,65,31,Ze,"center"),e)Io?.available&&tt(Te?"Sair do VR e gravar replay":"Gravar replay",s,86,424,55,pC,!1,!0),ee($l(vn)+"    /    "+t.name.toUpperCase(),r,199,23,Ke),_p(r+42,296,n.stars,43),ee(gr(n.time),r,407,70,He,"left","italic 900"),ee(n.points+" pts    /    "+n.index+" de "+t.gates.length+" aros",r,482,28,Ze),ee(n.stars?n.fast?"Novo recorde de tempo!":"Percurso completo!":"Recomece no hangar para tentar novamente.",r,544,23,Ke),n.stars&&vn<9&&tt("Pr\xF3xima fase",r,610,313,63,()=>yp(vn+1),!0),tt("Tentar de novo",r+(n.stars&&vn<9?326:0),610,311,63,()=>yp(vn),!n.stars||vn===9),tt("Percursos",s,610,424,63,()=>Tp(vn)),vn===9&&n.stars&&ee("10 / 10   \u2022   Circuito completo",r+335,296,24,Ze);else{let u=(s-r-44)/2;lu.forEach((d,g)=>{let v=r+g%2*(u+12),m=173+Math.floor(g/2)*83,p=g===vn,_=Xs[g],x=!g||Xs[g-1]?.stars,y=x&&Nn===Gn.length;x&&Gn.push({x:v,y:m,w:u,h:73,label:d.name,fn:()=>{vn=g,Nn=f}}),ke(v,m,u,73,y?"#225770":p?"#20435b":"#0c283bd9"),ke(v,m,4,73,y?He:p?Ze:x?Ke:"#315068"),ee($l(g),v+16,m+25,21,x?Ze:ns),ee(d.name,v+59,m+25,21,x?He:ns),x?(_p(v+68,m+51,_?.stars||0,10),ee(_?gr(_.time):"Sem tempo",v+u-16,m+51,16,Ke,"right")):ee("Conclua a fase "+$l(g-1),v+59,m+51,16,"#83a1b1")});let f=Gn.length;tt("Decolar   /   "+$l(vn),s,610,424,63,()=>yp(vn),!0),tt("Voltar",r,610,194,63,sc),tt(Yi[ae.j]+"   \u2022   Trocar avi\xE3o",r+208,610,322,63,()=>Dp(ae.j+1),!1,!0)}ke(s,173,424,405,"#0b2c43f5"),ee($l(vn)+"   /   "+t.name,s+22,205,24,He),ee(t.gates.length+" AROS    \u2022    "+(t.length/1e3).toFixed(1).replace(".",",")+" KM",s+22,238,16,Ke);let a=s+302,o=332;Rn(a,o,83,"#29526a",2),Cn(a-83,o,a+83,o,"#1a415a"),Cn(a,o-83,a,o+83,"#1a415a");let l=a,c=o+74;for(let u of t.gates){let f=a+u.x*.023,d=o+u.z*.023;Cn(l,c,f,d,Ke,2.5),l=f,c=d}Rn(a,o+74,4,Ze,4),Rn(l,c,4,"#63ffc8",4),t.targets.forEach((u,f)=>{_p(s+31,286+f*44,3-f,10),ee(gr(u),s+108,286+f*44,20,He)}),ee("Recorde   "+(i?gr(i.time)+"   /   "+i.points+" pts":"\u2014"),s+22,445,20,Ze),Cn(s+22,469,s+400,469,"#28536a");let h=n?.saved==="session"?"Salvo s\xF3 nesta sess\xE3o":up?Yi[up.j]+"   /   "+gr(up.time):"Conclua para gravar seu primeiro voo";tt("Fantasma   \u2022   "+(ae.ghost?"Ligado":"Desligado"),s+20,480,384,50,()=>{ae.ghost=!ae.ghost,Qi()},ae.ghost,!0),ee(h,s+212,554,18,Ke,"center"),e||ee("100 pts por aro   \u2022   150 pelo centro   \u2022   +10 por segundo restante",r,145,16,ns)}function GM(n,e){let t=U.trial,i=t.course.gates[t.index];if(!i)return;let r=t.course.targets[2]-U.time,s=t.course.targets.findIndex(g=>g>=U.time-1e-7),a=je(i).sub(n).applyQuaternion(qt(n).invert());e||a.applyQuaternion(To.quaternion.clone().invert()).sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let o=e?960*1.16/1.12:Oi/(2*Math.tan(Ft.fov*Math.PI/360)),l=a.x*o/Math.max(1,-a.z),c=-a.y*o/Math.max(1,-a.z);a.z>=0&&(l=a.x<0?-Et:Et,c=0);let h=Math.max(Math.abs(l)/(Se-80),Math.abs(c)/(kn-135),1),f=t.index===t.course.gates.length-1?"#67ffc3":Ze;if(h>1&&(ye.save(),ye.translate(Se+l/h,kn+c/h),ye.rotate(Math.atan2(c,l)),ye.beginPath(),ye.moveTo(19,0),ye.lineTo(-12,-14),ye.lineTo(-5,0),ye.lineTo(-12,14),ye.closePath(),ye.fillStyle=f,ye.fill(),ye.restore()),ke(Se-290,20,580,62,"#041928e8"),ee("ARO  "+(t.index+1)+" / "+t.course.gates.length,Se-270,40,19,f),ee(Math.round(Qt(i,n))+" m",Se-270,64,19,He),ee(gr(U.time),Se,50,33,r<10?ic:He,"center"),ee(t.points+" PTS",Se+267,40,19,Ze,"right"),_p(Se+135,63,3-s,9),ee(ac(t.course.targets[s]??0),Se+267,64,19,Ke,"right"),ke(Se-290,82,580,4,"#316079"),ke(Se-290,82,580*t.index/t.course.gates.length,4,f),U.time<1&&(ee(U.time<0?Math.ceil(-U.time):"V\xC1",Se,kn-85,57,Ze,"center"),ee(t.course.name.toUpperCase()+"   /   "+ac(t.course.targets[2])+" PARA CONCLUIR",Se,119,20,He,"center")),U.time-t.last<.85&&ee(t.bonus===150?"CENTRO   +150":"+100",Se,133,23,Ke,"center"),Ro&&U.time>=1){let g=t.delta,v=g==null?"FANTASMA   "+gr(Ro.time):"FANTASMA   "+(g>0?"+":"\u2212")+Math.abs(g).toFixed(2).replace(".",",")+" s";ke(Se-132,88,264,28,"#021523cc"),ee(v,Se,102,17,g>0?Ze:Ke,"center")}let d=e?478:Vs?.third??ae.third?Oi-52:165;ke(Se-147,d-17,294,34,"#031727df"),ee(Math.round(n.speed*3.6)+" km/h",Se-133,d,17,He),ee("NITRO",Se-25,d,15,Ke),ke(Se+38,d-3,95,6,"#476375"),ke(Se+38,d-3,n.nitro*95,6,n.turbo?Ze:Ke),Rn(Se,kn,4,He,2)}function vC(){if(Ws)return;let n=21,e=ae.j;ke(0,0,448,720,"#071927f8"),ke(0,0,6,720,Ze),ee("T W I N   T A I L S    /    0"+(e+1),n,31,16,Ke),ee("HANGAR",n,82,55,He,"left","italic 900"),Yi.forEach((t,i)=>tt("0"+(i+1)+"     "+t,n,128+i*55,406,48,()=>Dp(i),i===e));for(let[t,i]of["KM/H","CASCO","ROLAGEM"].entries())ee(i,n+t*138,370,15,ns),ee([Math.round(_l[e]*3.6),ha[e],dr[e]+"\xB0/s"][t],n+t*138,399,24);tt("Explorar hangar",n,433,406,56,()=>fu(!0),!0),tt("Experimentar cabine",n,498,406,47,()=>{Eo="jets",Lt("calibrate")}),tt("Confirmar",n,554,197,46,()=>Lt("home"),!1,!0),tt("Voltar",n+207,554,199,46,()=>Lt("home"),!1,!0),ee("Gatilho na base \u2022 segure e arraste para girar",n,627,17,Ke),ee("Esq. move    /    Dir. gira e muda a altura",n,657,17,He),ee("X recentra    /    B ou Y volta ao painel",n,686,17,He)}function xC(){if(Gn=[],Te&&Ge("jets"))return vC();let n=ye.createLinearGradient(0,0,Et,0);n.addColorStop(0,"#041425fc"),n.addColorStop(.33,"#062239e6"),n.addColorStop(.74,"#0d2d4612"),n.addColorStop(1,"#0d2d4600"),ke(0,0,Te&&Ge("home")?458:Et,Oi,Ge("home")||Ge("jets")||Ge("arenas")?n:Te?"#061828f5":"#061828ef");let e=56,t=Et-56;if(Ge("arenas"))return eC(e,t);if(Ge("trials")||Ge("finish"))return gC();if(Ge("home")||Ge("jets")){for(let h=0;h<3;h++)Cn(e+9+h*11,48,e+h*11,63,Ze,6);if(ee("T W I N   T A I L S",e+48,57,16,He),Ge("home")?(ee("COROA",e-4,132,87,He,"left","italic 1000"),ee("DO C\xC9U",e-4,209,83,Ze,"left","italic 1000"),Te?tt("Arenas  /  "+qi[ae.arena],e,245,332,46,eu,!1,!0):ee(qi[ae.arena].toUpperCase()+"    /    COMBATE A\xC9REO",e,276,16,Ke),[["Jogar",()=>Lt("play")],["Multiplayer",()=>Lt("online")],["Circuito de aros",()=>Tp()],["Aeronaves",()=>Lt("jets")],["Treino livre",()=>{eu(),Ao="training"}],["Op\xE7\xF5es",()=>{Eo="home",Lt("options")}]].forEach(([h,u],f)=>tt(h,e,302+f*55,332,48,u,f===0)),Te||tt("Arenas   /   "+qi[ae.arena],t-485,482,485,54,eu,!1,!0),Cp||Te?tt(Te?"Sair do VR":"Entrar em VR",e,639,332,47,_C,!0,!0):ee(Er?"TOQUE    /    GAMEPAD":"MOUSE + TECLADO    /    GAMEPAD",e,662,16,ns)):(ee("HANGAR",e,122,60,He,"left","italic 900"),Yi.forEach((h,u)=>tt("0"+(u+1)+"    "+h,e,190+u*72,339,61,()=>Dp(u),u===ae.j)),tt("Experimentar cabine",e,510,339,56,()=>{Eo="jets",Lt("calibrate")}),tt("Confirmar",e,579,339,56,()=>Lt("home"),!0),tt("\u2039  Girar",t-283,88,130,46,()=>rc-=.55,!1,!0),tt("Girar  \u203A",t-140,88,140,46,()=>rc+=.55,!1,!0)),Te)return;ke(t-485,549,485,132,"#061a2bee"),ke(t-485,549,5,132,Ze);let c=ae.j;ee("0"+(c+1)+"   /   "+Yi[c].toUpperCase(),t-459,582,28,He,"left","italic 900"),ee(["AGILIDADE","INTERCEPTA\xC7\xC3O","RESIST\xCANCIA","EQUIL\xCDBRIO"][c],t-20,582,15,Ke,"right"),["KM/H","CASCO","ROLAGEM"].forEach((h,u)=>{let f=t-458+u*150;ee(h,f,620,14,ns),ee([_l[c]*3.6,ha[c],dr[c]+"\xB0/s"][u],f,652,25)}),Te||(ke(t-177,35,177,35,"#071c2ddd"),ee("ALFA     /     0.20.0",t-88,53,16,He,"center"));return}let i={play:"Escolha o combate",wait:"Conectando\u2026",pause:"Menu de voo",options:"Op\xE7\xF5es",online:"Multiplayer",room:"Sala  /  "+En?.code,score:"Resultado",controls:"Como pilotar"}[lc];ee("TWIN TAILS     /     COROA DO C\xC9U",e,54,17,Ke),ee(i,e,116,52,He,"left","italic 900");let r=(c,h,u,f=!1)=>tt(c,e,189+h*76,421,62,u,f),s=(c,h,u=ns)=>ee(c,530,216+h*42,22,u),a=()=>Fp({mode:ya,shared:Jl}),o=c=>{Jl=c===1,ya=["crown","crown","last","squad"][c]},l=ya==="last"?2:ya==="squad"?3:Jl?1:0;if(Ge("play")){r("Decolar",0,()=>au(),!0);for(let[c,h]of["Coroa \u2022 5 min seguidos","Coroa \u2022 Tempo herdado","\xDAltimo Sobrevivente","Esquadr\xE3o"].entries())tt(h,e,261+c*54,421,47,()=>o(c),l===c,!0);r("Controles",3.9,()=>{Eo="play",Lt("controls")}),r("Arena   /   "+qi[ae.arena],4.8,eu),ya==="squad"?(s("ESQUADR\xC3O    /    4 \xD7 4",0,Ze),s("Derrube todo o time rival antes que algu\xE9m volte.",1),s("Em 5 min, vence o time com mais abates.",2),s("\uFF0B  Aliado     \u2022     \u25C7  Rival     \u2022     Sem fogo amigo",3,Ke),s("Retorno em 5 s, depois +3 s por queda at\xE9 20 s.",5),s("Enquanto espera, acompanhe seus aliados.",6),s("Voc\xEA voa pelo time Azul no modo solo.",8,nr[0])):ya==="last"?(s("\xDALTIMO SOBREVIVENTE    /    1 VIDA",0,Ze),s("Elimine os rivais e seja o \xFAltimo no ar.",1),s("O domo fecha com 3 min e 1 min restantes.",3,Ke),s("Fora dele, o casco perde resist\xEAncia.",4),s("Aos 5 min, vence quem estiver vivo com mais",6),s("abates. Desempate por casco e dist\xE2ncia ao centro.",7)):(s("01    Atravesse a coroa dourada.",0,Ze),s("02    Sobreviva at\xE9 o fim da contagem.",1,He),s("03    O tiro fatal transfere a coroa.",2,He),s(Jl?"O pr\xF3ximo piloto herda o tempo restante.":"Cada roubo reinicia os cinco minutos.",4),s("Voc\xEA e 7 rivais \u2022 "+Yi[ae.j],6,Ke),s("Pegue caixas para obter armas e defesa.",7))}if(Ge("online")&&(r("Criar sala",0,()=>bv(""),!0),r("Entrar  /  "+Mr.padEnd(4,"_"),1,()=>Mr.length===4?bv(Mr):Un("Digite os quatro caracteres")),r("Modo  /  "+a(),2,()=>o((l+1)%4)),r("Bots    "+(gp?"Sim":"N\xE3o"),3,()=>gp=!gp),r("Piloto    "+(ks||"Autom\xE1tico"),4,()=>{Te?ks=xd[(xd.indexOf(ks)+1)%8]:(ks=(prompt("Nome do piloto",ks)??ks).slice(0,14),localStorage.piloto=ks)}),tt("Arena   /   "+qi[ae.arena],530,553,484,58,eu),s("C\xF3digo da sala",0,Ke),[..."0123456789ABCDEF","\u232B"].forEach((c,h)=>tt(c,530+h%6*82,255+Math.floor(h/6)*66,74,57,()=>Mr=c==="\u232B"?Mr.slice(0,-1):(Mr+c).slice(-4),!1,!0)),s("A primeira conex\xE3o pode demorar.",7)),Ge("wait")&&s("Aguardando o servidor no Render\u2026",0),Ge("room")&&(r(En.host?"Iniciar partida":"Aguardando anfitri\xE3o",0,()=>En.host&&Sp({start:!0}),En.host),r("Copiar convite",1,()=>navigator.clipboard.writeText(location.href.split("?")[0]+"?sala="+En.code).then(()=>Un("Convite copiado")).catch(()=>Un(En.code))),s(Fp(En)+(En.bots?"  \u2022  Com bots":"  \u2022  S\xF3 jogadores"),0,Ke),ee("ARENA",e,401,17,Ke),ee(qi[io(En.arena)],e,439,29,Ze),En.players.forEach((c,h)=>s((En.mode==="squad"?Do[h%2]:"0"+(h+1))+"     "+c,h+1,En.mode==="squad"?nr[h%2]:He))),Ge("pause")){if(r("Continuar",0,zM,!0),r("Ajustar assento",1,()=>Lt("calibrate")),r("Op\xE7\xF5es",2,()=>Lt("options")),r("Controles",3,()=>Lt("controls")),U.trial){r("Reiniciar no hangar",4,()=>yp(vn)),r("Percursos",5,()=>Tp(vn)),s(U.trial.course.name,0,Ze),s(U.trial.index+" aros   /   "+U.trial.points+" pontos",1),s("Voe pelo centro e ganhe 50 pontos extras.",3),s("Tempo limite   "+gr(U.trial.course.targets[2]),4,Ke);return}r("Sair da partida",4,sc),s(ri?"A partida online continua em andamento.":"Simula\xE7\xE3o pausada.",0,Ke),s("Casco  "+Math.ceil(wr().hp)+"     \u2022     Abates  "+wr().kills,2)}if(Ge("options")&&([["M\xFAsica","volume"],["Efeitos","effects"],["Motores","engines"],["Sensibilidade","sens"],["Inverter dire\xE7\xE3o Y","inv"],["M\xE3o esquerda","left"],["Reten\xE7\xE3o por clique","tap"],["Decolagem assistida","gasAuto"],["C\xE2mera externa","third"],["Suavizar curvas assistidas","soft"],["Rolagem livre","free"],["Resolu\xE7\xE3o","scale"],["Pular replay","noReplay"],...Te?[]:[["Desfoque no turbo","motion"]]].forEach(([h,u],f)=>{let d=ae[u],g=typeof d=="number";if(["engines","effects","volume"].includes(u)){let v=e+f%2*536,m=155+Math.floor(f/2)*61,p=_=>{ae[u]=xe(Math.round(ae[u]*10)+_,0,10)/10,Qi()};ke(v,m,516,55,"#102d41ef"),ee(h,v+18,m+24,19,He),ee(Math.round(d*100)+"%",v+332,m+24,19,Ke,"right"),ke(v+18,m+42,314,4,"#355569"),ke(v+18,m+42,314*d,4,Ke),tt("\u2212",v+350,m,78,55,()=>p(-1),!1,!0),tt("+",v+438,m,78,55,()=>p(1),!1,!0);return}tt(h+"    "+(g?Math.round(d*100)+"%":d?"Sim":"N\xE3o"),e+f%2*536,155+Math.floor(f/2)*61,516,55,()=>{ae[u]=g?u==="scale"?d>=1?.65:d<.8?.85:1:u==="sens"?d>=1.8?.6:d+.2:d>.95?0:d+.2:!d,u==="scale"&&hu(),Qi(),su()},!1,!0)}),Te||tt("Luz e sombras    "+(ae.cinema?ae.ultra?"Ultra":"Cinema":"Leve"),e+315,619,390,55,()=>{ae.cinema?ae.ultra?ae.ultra=ae.cinema=!1:ae.ultra=!0:ae.cinema=!0,Qi()},!1,!0),tt("Controles",e+(Te?536:723),619,Te?516:329,55,()=>Lt("controls"),!1,!0)),Ge("controls")&&(Te?["Grip perto do manche e da manete para pegar. Y abre o menu. X ativa o turbo.","Com reten\xE7\xE3o, aperte o grip novamente para soltar.","B persegue o rival \xE0 frente. B de novo ou mova o manche para cancelar.","Gatilho do manche dispara a metralhadora. O outro controla o m\xEDssil.","M\xEDssil \u2022 segure a menos de 850 m at\xE9 TRAVADO e solte para lan\xE7ar.","A usa o utilit\xE1rio. Segure B ao cruzar uma caixa para trocar o utilit\xE1rio.","Para recentralizar, use o comando do Quest."]:["Mouse ou setas   /   inclinar e rolar      \u2022      W S   /   pot\xEAncia      \u2022      A D   /   leme","Clique esquerdo   /   atirar      \u2022      Direito   /   segurar para travar e soltar para lan\xE7ar","Espa\xE7o   /   utilit\xE1rio      \u2022      E   /   trocar caixa      \u2022      V   /   c\xE2mera      \u2022      Esc   /   menu","GameSir    \u2022    esquerdo pilota, direito ajusta pot\xEAncia e leme, LB olha ao redor.","RT atira, LT mira, RB usa o item, X troca, Y muda a c\xE2mera, Start abre o menu.","Perseguir e cancelar \u2022 T no teclado, B no GameSir ou SEGUIR na tela.","Toque    \u2022    arraste \xE0 esquerda para pilotar. Arraste a barra para ajustar pot\xEAncia.","Turbo \u2022 segure Shift, A no GameSir ou TURBO na tela. Solte para recarregar."]).forEach((h,u)=>ee(h,e,214+u*54,23,u%3===0?Ke:He)),Ge("score")){let c=U.mode==="squad",h=c?(U.winner<0?"Empate":"Vit\xF3ria \u2022 "+Do[U.winner])+"    "+U.points.join(" \xD7 "):"Vit\xF3ria de "+U.planes[U.win].name;ee(h,e,177,29,Ze),U.mode&&ee(U.result,e+975,177,21,Ke,"right"),ee("PILOTO",e,229,20,Ke),(U.mode?[c?"TIME":"TEMPO","ABATES","ASSIST.","MORTES"]:["POSSE","ROUBOS","ABATES","MORTES"]).forEach((f,d)=>ee(f,e+[316,494,690,870][d],229,20,Ke)),U.planes.filter(f=>!f.out).sort(c?(f,d)=>U.teams[f.i]-U.teams[d.i]||d.kills-f.kills:U.mode?Bp:(f,d)=>d.hold-f.hold).forEach((f,d)=>(U.mode?[f.name,c?Do[U.teams[f.i]]:ac(Math.min(300,f.fell??U.time)),f.kills,f.assists,f.deaths]:[f.name,ac(f.hold),f.steals,f.kills,f.deaths]).forEach((g,v)=>ee(g,e+[0,316,494,690,870][v],268+d*40,23,f.i===Gt?Ze:c?nr[U.teams[f.i]]:He))),tt(ri&&!En.host?"Aguardar revanche":"Revanche",e+327,619,340,57,()=>ri?En.host&&Sp({start:!0}):au(),!0)}Ge("pause")||tt(Ge("score")?"Hangar":"Voltar",e,619,296,57,ts)}var is=[],fp=new Zc,yC=new gn(0,0,-1),cu=!1,gv={};function _C(){if(Te)return $t.xr.getSession().end();if(!Cp)return Un("Abra no navegador do Quest para entrar em VR");navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}).then(async n=>{n.addEventListener("end",()=>{fu(!1),Gs.visible=!1,Te=!1,Ft.fov=72,Ft.updateProjectionMatrix(),ii.m.visible=!1,Vn.style.display="",Tr.position.set(0,0,0),Tr.rotation.set(0,0,0),Sr(),hu()}),n.addEventListener("visibilitychange",()=>Sr()),n.addEventListener("inputsourceschange",()=>Sr()),tn.rotation.set(0,0,0),await $t.xr.setSession(n),$t.xr.setFoveation(.65),Te=!0,cu=!0,Vn.style.display="none",Lt("home"),$t.xr.getReferenceSpace()?.addEventListener("reset",()=>{cu=!0,Sr()})}).catch(()=>Un("N\xE3o foi poss\xEDvel abrir a sess\xE3o XR"))}for(let n=0;n<2;n++){let e=$t.xr.getControllerGrip(n),t=$t.xr.getController(n),i=hn(tn),r=hn(tn);Tr.add(e,t);let s=An(t,ap,yr(8257535),0,0,-.78,.002,.002,1.55),a=An(t,op,yr(4456430),0,0,-1,.018,.018,.018);a.visible=!1;let o={pose:e,aim:t,glove:i,arm:r,laser:s,cursor:a,hold:!1,buttons:[],stick:!1};t.addEventListener("connected",l=>o.src=l.data),t.addEventListener("disconnected",()=>{o.src=null,o.hold=!1,o.trackStart=null,o.buttons=[],Sr()}),is.push(o),i.visible=r.visible=!1}function MC(){if(!Te)return;let n=$t.xr.getFrame()?.getViewerPose($t.xr.getReferenceSpace())?.transform;if(!n){cu=!0;return}let e=new Mn().setFromQuaternion(new wt().copy(n.orientation),"YXZ");Tr.rotation.set(0,-e.y,0),Tr.position.copy(n.position).applyQuaternion(Tr.quaternion).negate(),Sr()}function Ql(n){n.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,55)}function bC(n,e){if(!Te)return;cu&&$t.xr.getFrame()&&(cu=!1,MC());let t=!1,i=-1,r=0,s=0,a=0,o=0;Gs.visible=!1;for(let l of is)l.cursor.visible=!1;for(let l of is){let c=l.src,h=c?.gamepad;if(!h||!l.aim.visible){Ma.release(l),l.trackStart=null,l.hold&&(n.cancel=!0),l.hold=!1,l.glove.visible=l.arm.visible=l.laser.visible=!1;continue}let u=c.handedness==="left",f=u===ae.left,d=h.buttons.map(y=>y.pressed),g=y=>d[y]&&!l.buttons[y],v=Tv(h.axes[2]),m=Tv(h.axes[3]),p=Ws;p?g(5)?fu(!1):u?(r=v,s=m,g(4)&&Ma.reset()):(o=v,a=m):u&&g(5)&&ts(),xn()&&Xe?.watch&&u&&g(4)&&Ys(-1),u&&xn()&&!Xe&&(n.turbo=!!d[4]);let _=Ge("jets");if(l.laser.visible=(ii.m.visible||_)&&(!xn()||!!Xe),l.laser.visible){l.aim.updateWorldMatrix(!0,!1),ii.m.updateWorldMatrix(!0,!1);let y=l.aim.matrixWorld;fp.ray.origin.setFromMatrixPosition(y),fp.ray.direction.copy(yC).transformDirection(y);let S=!p&&ii.m.visible&&fp.intersectObject(ii.m)[0],w=S?.uv,T=w?Uv(w.x*1280,(1-w.y)*720):-1,E=w&&(_?w.x*1280<448:Ge("home")?w.x*1280<458:!Ge("calibrate")||w.x*1280<360),M=_?Ma.drag(l,d[0],g(0)&&!E,fp.ray):null,b=E?S.distance:1.35;M?.holding||M?.over&&!E?(rc+=M.delta,M.holding&&g(0)&&Ql(l),Gs.visible=!0,Gs.material.color.set(M.holding?16760118:3603194),b=M.distance>0?Math.min(M.distance,38):1.35,l.cursor.visible=M.over,l.cursor.position.z=-b,l.cursor.scale.setScalar(Math.max(.014,b*.005))):T>=0&&(i=T,g(0)&&(Ql(l),ou(T))),l.laser.position.z=-b*.5,l.laser.scale.set(Math.max(.002,b*66e-5),Math.max(.002,b*66e-5),b),p||(Math.abs(m)>.6&&!l.scroll&&Ap(m>0?1:-1),l.scroll=Math.abs(m)>.6,!u&&g(4)&&!Ge("calibrate")&&(xn()&&Xe?.watch?Ys(1):ou(Nn<0?0:Nn)),!u&&g(5)&&ts())}let x=xn()&&!Xe||Ge("calibrate");if(l.pose.visible||(l.hold=!1),x&&l.pose.visible){let y=l.pose.position.clone().applyQuaternion(Tr.quaternion).add(Tr.position).sub(Ar.position),S=f?Ji:Po,w=f?new gn(0,.201,0).applyQuaternion(Ji.quaternion).add(Ji.position):Po.position.clone().add(new gn(0,.113,0)),T=l.pose.visible&&y.distanceTo(w)<.115;if(ae.tap&&g(1)&&l.hold?(l.hold=!1,l.latched=!1):!l.hold&&T&&g(1)&&(l.hold=!0,l.pitch=Ji.rotation.x/.46,l.roll=-Ji.rotation.z/.46,l.latched=ae.tap,l.start=y.clone(),l.val=f?[Ji.rotation.z,Ji.rotation.x]:[yn],Ql(l)),l.hold&&(!d[1]&&!l.latched||y.distanceTo(w)>.44)&&(l.hold=!1,Ql(l)),l.close=T,f)if(n.fire=d[0],l.hold){let E=y.sub(l.start),M=R=>Math.abs(R)<.04?0:Math.sign(R)*Math.pow((Math.abs(R)-.04)/.96,1.24),b=1-Math.exp(-e*30);l.roll=(l.roll||0)*(1-b)+b*M(xe(E.x*8*ae.sens-l.val[0]/.46)),l.pitch=(l.pitch||0)*(1-b)+b*M(xe(E.z*8*ae.sens+l.val[1]/.46)),n.roll=l.roll,n.pitch=l.pitch}else n.roll=v,n.pitch=m;else t=!0,n.aim=d[0]||h.buttons[0]?.value>.35,n.yaw=v,l.hold?yn=xe(l.val[0]+(l.start.z-y.z)*4.2,0,1):yn=xe(yn-m*e*.7,0,1);u||(n.use=d[4],xn()&&!Xe&&(g(5)&&(l.trackStart=mt),l.trackStart!=null&&(n.swap=d[5]&&mt-l.trackStart>=.38,d[5]||(mt-l.trackStart<.38&&(_a=!0),l.trackStart=null))))}l.buttons=d}Ws&&Ma.move(r,s,a,o,Ft.getWorldDirection(new gn),e),Ge("jets")||(Gs.visible=!1),!t&&nu&&(n.cancel=!0),i>=0&&(Nn=i)}function wC(n,e){let t=Pp[ae.j].userData.shadow,i=Lp[ae.j].userData.shadow;t.value=i.value=0;for(let r of is){let s=r.src?.gamepad;if(!Te||!s||!r.pose.visible||!r.aim.visible||!(e||Ge("home")||Ge("jets"))){r.glove.visible=r.arm.visible=r.cursor.visible=!1,Te||(r.laser.visible=!1);continue}let a=r.src.handedness==="left",o=a?-1:1,l=a===ae.left,c=f=>s.buttons[f]?.value??0,h=r.hold&&e,u=r.glove;if(u.visible=r.arm.visible=!0,h){let f=l?Ji:Po;u.position.set(0,l?.201:.115,0).applyQuaternion(f.quaternion).add(f.position).add(Ar.position),u.quaternion.copy(f.quaternion),l||u.rotateZ(o*Math.PI/2),(l?t:i).value=1}else fy(u,Tr,r.pose,r.aim,o);r.animate(o,c(0),c(1),s.buttons.slice(3).some(f=>f.touched)?1:0,h,!l,r.close&&e,n)}}function Uv(n,e){return Gn.findIndex(t=>n>=t.x&&n<=t.x+t.w&&e>=t.y&&e<=t.y+t.h)}function Ap(n){Gn.length&&(Nn=(Nn+n+Gn.length)%Gn.length,ln(520,600,.06,.08))}var Tv=n=>Math.abs(n||0)<.09?0:n;function SC(n){let e={roll:0,pitch:0,yaw:0,soft:ae.soft,free:ae.free,manual:!ae.gasAuto};if(Te)bC(e,n);else{let t=[...navigator.getGamepads()].find(i=>i?.connected);if(t){let i=t.axes.map(Tv),r=t.buttons.map(a=>a.pressed),s=a=>r[a]&&!gv[a];if(rs=!0,s(9)&&ts(),xn()&&Xe?.watch)(s(4)||s(14))&&Ys(-1),(s(5)||s(15)||s(0))&&Ys(1),s(1)&&ts();else if(!xn()||Xe){let a=r[13]||i[1]>.5||r[15]?1:r[12]||i[1]<-.5||r[14]?-1:0;a&&!gv.dir&&Ap(a),r.dir=a,s(0)&&ou(Nn<0?0:Nn),s(1)&&ts()}else e.roll=i[0],e.pitch=i[1],r[4]?(jn=-i[2]*2,$n=-i[3]):(jn=$n=0,e.yaw=i[2],yn-=i[3]*n*.68),e.turbo=r[0],e.fire=r[7],e.aim=r[6],e.use=r[5],e.swap=r[2],s(1)&&(_a=!0),s(3)&&Nv();gv=r}else rs=!1;if(xn()){for(let i of Object.values(ss))i.k==="joy"?(e.roll=xe((i.x-i.a)/82),e.pitch=xe((i.y-i.b)/82)):i.k==="gas"?yn=xe((562-i.y)/250,0,1):i.k==="rudder"?e.yaw=xe((i.x-i.a)/85):i.k==="look"?(jn=xe((i.x-i.a)/160)*2,$n=xe((i.y-i.b)/170)):e[i.k]=!0;e.turbo=!!(e.turbo||Kn.ShiftLeft||Kn.ShiftRight),e.fire=!!(e.fire||uu||Kn.KeyF),e.aim=!!(e.aim||Rp),e.use=!!(e.use||Kn.Space),e.swap=!!(e.swap||Kn.KeyE),yn=xe(yn+((Kn.KeyW||0)-(Kn.KeyS||0))*n*.75,0,1),e.yaw=xe(e.yaw+(Kn.KeyD||0)-(Kn.KeyA||0)),e.pitch=xe(e.pitch+br.y+(Kn.ArrowDown||0)-(Kn.ArrowUp||0)),e.roll=xe(e.roll+br.x+(Kn.ArrowRight||0)-(Kn.ArrowLeft||0)),br.x*=Math.exp(-n*(ae.free?10:2.8)),br.y*=Math.exp(-n*(ae.free?10:2.8))}}if(e.gas=yn,ae.inv&&(e.pitch*=-1),xn()&&Xe?.watch)return{cancel:!0,gas:ae.gasAuto?.84:0};if(xn()&&U.trial)return _a=!1,e.fire=e.aim=e.use=e.swap=!1,e;if(xn()&&!Xe&&!wr().dead){let t=wr(),i=ec.update(U,t,e,n,_a);i&&Un(i),e.cancel&&(tu||(Mv=0),tu=!0,t.lock=0,t.target=-1),tu&&(e.aim||(tu=!1),e.aim=!1,e.cancel=!0),e.use&&!pp&&t.item<1&&Un(t.miss?"M\xEDssil \u2022 segure "+Ep():"Sem item \u2022 colete uma caixa"),e.aim&&!nu&&!t.miss&&Un("Sem m\xEDssil \u2022 procure a caixa vermelha"),!e.aim&&nu&&t.miss&&t.lock<1&&!e.cancel&&!i&&Un(t.lock?"Segure at\xE9 completar o c\xEDrculo":"Mire em um rival a menos de 850 m"),nu=!!e.aim,e.use&&!pp&&t.item>0&&(vv=mt+.1),pp=!!e.use,mt<vv&&(e.use=!0)}return _a=!1,e}function Nv(){ae.third=!ae.third,Qi()}addEventListener("keydown",n=>{if($i.open){n.code==="Escape"&&(n.preventDefault(),$i.close());return}if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){ts();return}if(!xn()){Ge("online")&&/^[a-f0-9]$/i.test(n.key)&&(Mr=(Mr+n.key.toUpperCase()).slice(-4)),n.code==="Backspace"&&(Mr=Mr.slice(0,-1)),["ArrowUp","ArrowLeft"].includes(n.code)&&Ap(-1),["ArrowDown","ArrowRight"].includes(n.code)&&Ap(1),n.code==="Enter"&&ou(Nn<0?0:Nn);return}if(Xe?.watch){(n.code==="ArrowLeft"||n.code==="KeyA")&&Ys(-1),(n.code==="ArrowRight"||n.code==="KeyD"||n.code==="Enter")&&Ys(1);return}Xe&&n.code==="Enter"&&!n.repeat&&mt-Xe.start>.48&&(Xe.skip=!0),!Te&&!n.repeat&&n.code==="KeyT"&&(_a=!0),!Te&&n.code==="KeyV"&&Nv(),!Te&&n.code==="KeyC"&&(jn=$n=0),Kn[n.code]=1,n.altKey&&(Hs=!0)}});addEventListener("keyup",n=>{Kn[n.code]=0,!n.altKey&&Hs&&(Hs=!1,jn=$n=0)});addEventListener("blur",()=>{Sr(),Kn={},ss={},br={x:0,y:0}});Vn.oncontextmenu=n=>n.preventDefault();var HM=n=>{let e=xn()?1:Math.max(1,1220/Vn.width);return[n.clientX/innerWidth*Vn.width*e,n.clientY/innerHeight*720*e]};Vn.onpointerdown=n=>{np();let[e,t]=HM(n),i=Uv(e,t);if(Er&&!Te&&!document.fullscreenElement&&(!Cp||!Ge("home"))&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),i>=0){ou(i);return}if(!(!xn()||Xe?.watch))if(n.pointerType==="touch"){if(Vn.setPointerCapture(n.pointerId),!U.trial&&Math.hypot(e-(Et-236),t-290)<54){_a=!0;return}let r=e<113?"gas":e<Se?"joy":Math.hypot(e-(Et-96),t-290)<62?"turbo":U.trial?"rudder":e>Et-180&&t>487?"fire":e>Et-318&&t>488?"aim":e>Et-165&&t>350?"use":e>Et-319&&t>350?"swap":"look";ss[n.pointerId]={k:r,x:e,y:t,a:e,b:t}}else document.pointerLockElement||Vn.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(uu=!0),n.button===2&&(Rp=!0)};Vn.onpointermove=n=>{let[e,t]=HM(n),i=ss[n.pointerId];if(i){i.x=e,i.y=t;return}if(!xn()){Nn=Uv(e,t),Vn.style.cursor=Nn>=0?"pointer":"default";return}n.pointerType!=="touch"&&(Hs?(jn=xe(jn-n.movementX*.005,-2.55,2.55),$n=xe($n-n.movementY*.005)):(document.pointerLockElement||uu)&&(br.x=xe(br.x+n.movementX*.013*ae.sens),br.y=xe(br.y+n.movementY*.013*ae.sens)))};Vn.onpointerup=Vn.onpointercancel=n=>{ss[n.pointerId]?.k==="look"&&(jn=$n=0),delete ss[n.pointerId],n.button===0&&(uu=!1),n.button===2&&(Rp=!1)};function TC(){Gn=[];let n=ae.seat[ae.j];for(let[e,t,i]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"],[3,"h","Manche \u2195"],[4,"d","Manche \u2194"]]){let r=100+e*74;ke(28,r,314,64,"#081f30ed"),ee(i,42,r+32,19),ee(Math.round((n[t]||0)*100)+" cm",208,r+32,16,Ke,"right");for(let s of[-1,1])tt(s>0?"+":"\u2212",219+(s+1)*30,r+5,54,54,()=>{n[t]=xe((n[t]||0)+.01*s,-.14,.14),su(),Qi()},!1,!0)}tt("Restaurar ajustes da cabine",28,487,314,46,()=>{ae.seat[ae.j]={},Qi(),su()},!1,!0),ee("Quest \u2022 centraliza\xE7\xE3o pelo sistema",28,550,15,ns),tt("Concluir",28,565,314,58,()=>Lt(Eo),!0)}function ac(n){return Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0")}function AC(n){ye=wM.x;let e=n.j,t=["#72dbff","#ff654a","#ffd04b","#38fdd2"][e],i=["#081c32","#210e1a","#18160c","#021e22"][e];ke(0,0,960,248,i);let r=480,s=124,a=U?.trial,o=n.nitro,l=["KM/H","ALT M",a?"AROS":"CASCO",a?"SEG":"CALOR"];for(let c=0;c<4;c++){let h=c<2?17:672,u=c%2?122:10,f=[n.speed*3.6,Math.max(0,n.y-Tn(n.x,n.z,U?.arena)),a?a.index:n.hp,a?Math.ceil(a.course.targets[2]-Math.max(0,U.time)):100*n.heat][c],d=xe(f/[_l[e]*3.6,1500,a?a.course.gates.length:ha[e],a?a.course.targets[2]:100][c],0,1),g=a?c===3&&f<10?ic:t:c===3&&d>.78||c===2&&d<.3?ic:t;if(e===2){let v=c<2?1:-1,m=h+(c<2?41:222),p=u+52,_=2.4+4.62*d;ke(h,u,270,104,"#070805"),Rn(m,p,36,"#5e4b2f",7,2.4,7.02),Rn(m,p,36,g,7,2.4,_),Cn(m,p,m+Math.cos(_)*27,p+Math.sin(_)*27,He,4),ee(l[c],m+v*(c===3?77:103),p-26,21,g,"center"),ee(Math.round(f),m+v*(c===3?76:103),p+18,48,He,"center",900,"monospace")}else{let v=c===3?39:8;if(e===3){let m=c<2?1:-1;Cn(h+139-m*119,u+77,h+139+m*119,u+77,"#24545c",5),Cn(h+139-m*119,u+77,h+139-m*119+m*238*d,u+77,g,7),Rn(h+139-m*119+m*238*d,u+77,8,He,4)}else if(e===1){for(let m=0;m<16;m++)Cn(h+v+4+m*14,u+86,h+v+13+m*14,u+68,m<Math.round(16*d)?g:"#562733",8);ke(h+v,u+14,4,37,g)}else{ke(h,u,271,99,"#000711aa"),ke(h+v,u+73,218,10,"#23405c"),ke(h+v,u+73,218*d,10,g);for(let m=0;m<=10;m++)ke(h+v+21.8*m,u+70,2,16,He)}ee(l[c],h+v+9,u+33,24,g),ee(Math.round(f),h+261,u+33,51,He,"right",900,"monospace")}}for(let c of[-1,1]){let h=r+c*151;if(e===2||e===0){Rn(h,121,28,"#627381",4),Rn(h,121,25,t,5,2.35,2.36+(c<0?yn:o)*4.72);let u=2.35+(c<0?yn:o)*4.72;Cn(h,121,h+20*Math.cos(u),121+20*Math.sin(u),He,4)}else for(let u=0;u<13;u++)ke(h-10,190-u*12,20,8,u<(c<0?yn:o)*13?t:"#48535d");ee(c<0?"POT":"NITRO",h,30,c<0?20:15,t,"center"),ee(Math.round((c<0?yn:o)*100),h,215,22,He,"center")}for(let c of[48,86,113])Rn(r,s,c,t+"76",2);for(let c=0;c<32;c++){let h=c*Sn/32,u=Math.sin(h),f=-Math.cos(h);Cn(r+u*105,s+f*105,r+u*112,s+f*112,t,2)}if(Cn(r-111,s,r+111,s,t+"65"),Cn(r,s-111,r,s+111,t+"65"),ee("\u25B2",r,s,28,He,"center"),U)for(let c of U.trial?U.trial.course.gates.slice(U.trial.index,U.trial.index+3):[...U.planes,...!U.mode&&U.king<0?[U.crown]:[]]){if(n.i===c.i||c.out||c.dead)continue;let h=je(c).sub(n).applyAxisAngle(new gn(0,1,0),-n.yaw);h.y=0,h.multiplyScalar(.052).clampLength(0,107);let u=U.trial?c===U.trial.course.gates[U.trial.index]:c.i===U.king||c.i===void 0;Rn(r+h.x,s+h.z,u?10:6,u?Ze:U.trial?Ke:U.mode==="squad"?nr[U.teams[c.i]]:ic,6)}wM.tex.needsUpdate=!0}function Ep(){return Te?ae.left?"GAT. DIR.":"GAT. ESQ.":Er&&!rs?"SEGURE":rs?"LT":"MOUSE DIR."}function AM(n,e){if(U.trial)return GM(n,e);let t=U.king===Gt,i=U.planes[U.king]||U.crown,r=Qt(i,n),s=Se,a=e||!ae.third?kn:kn-66;e||(ye.shadowColor="#00111e",ye.shadowBlur=5),Rn(s,a,19,Ke,2),Rn(s,a,2,He);for(let x of[-1,1])Cn(s+x*12,a,s+x*31,a,Ke,2);if(n.vx!=null&&n.speed>15&&!Hs&&!$n&&!jn){let x=E0(n).applyQuaternion(qt(n).invert());e||x.applyQuaternion(To.quaternion.clone().invert()).applyQuaternion(Ft.quaternion.clone().invert());let y=e?994:Oi/(2*Math.tan(Ft.fov*Math.PI/360));if(x.z<-.5){let S=Se-y*x.x/x.z,w=kn+y*x.y/x.z;if(Math.hypot(S-s,w-a)>27&&w>95&&w<Oi-82){Rn(S,w,7,Ze,2);for(let T of[-1,1])Cn(S+T*7,w,S+T*16,w,Ze,2);Cn(S,w-7,S,w-13,Ze,2)}}Math.abs(n.load-1)>.35&&ee(n.load.toFixed(1)+" G",s+52,a-36,16,Ze)}if(n.wx!=null&&!n.dead&&n.age>3&&!U.trial){let x=new gn(n.wx,n.wy,n.wz).applyQuaternion(qt(n).invert()).x;if(Math.abs(x)>1.5||n.wake>.3||n.wy>1.6){let y=n.wake>.3?"ESTEIRA":n.wy>1.6?"CORRENTE \u2191":"VENTO "+(x<0?"\u2190 ":"\u2192 ")+Math.round(Math.abs(x)*3.6)+" km/h";ee(y,s,a+53,15,n.wake>.3?Ze:He,"center")}}if(Mp.aim&&n.miss){let x=n.lock>=1?"TRAVADO \u2022 SOLTE PARA LAN\xC7AR":n.lock?"SEGURE \u2022 "+Math.floor(n.lock*100)+"%":ec.id>=0&&Qt(n,U.planes[ec.id])>=850?"APROXIME-SE \u2022 850 m":"ALINHE A MIRA \u2022 AT\xC9 850 m";ke(s-173,a+44,346,33,"#03162bea"),ee(x,s,a+61,19,n.lock>=1?Ze:He,"center")}if(n.lock&&Rn(s,a,36,Ze,5,-Math.PI/2,-Math.PI/2+Sn*n.lock),e||!Hs&&!$n&&!jn){ye.save(),ye.translate(s,a),ye.globalAlpha*=xe(Math.cos(n.pitch)*4,0,1),ye.rotate(-n.bank);let x=xe(n.pitch*145,-108,108);for(let y of[-1,1]){Cn(y*52,x,y*121,x,"#85fff5c9",1.5),Cn(y*121,x,y*121,x+7,"#85fff5c9",1.5);for(let S=-1;S<=1;S+=2)Cn(y*73,x+35*S,y*91,x+35*S,"#85fff5aa",1.5)}ye.restore()}let o=t?"VOC\xCA \xC9 O REI":U.king<0?"COROA LIVRE":i.name.toUpperCase();if(ke(Se-189,18,378,56,"#041b2ce6"),U.mode==="squad"){let x=U.teams[Gt];for(let[y,S]of[x,1-x].entries()){let w=Se-175+y*121;ee(Do[S].toUpperCase()+"  "+U.points[S],w,40,17,nr[S]);let T=0;for(let E of U.planes)U.teams[E.i]===S&&(ke(w+T*22,58,18,4,Cr(E)?nr[S]:"#546271"),T++)}}else U.mode==="last"?(ee(U.planes.filter(Cr).length+" NO AR  /  "+Math.ceil(U.radius)+" m",Se-171,47,21,Ke),ke(Se-189,71,378*U.radius/4e3,3,Ze)):ee(o,Se-173,47,22,Ze);ee(ac(U.left),Se+167,47,30,He,"right");let l=U.planes[ec.id],c=(x,y,S)=>{if(!y&&x.j!=null&&ur(n,x,U.time,U.arena))return;let w=je(x).sub(n).applyQuaternion(qt(n).invert());e||w.applyQuaternion(To.quaternion.clone().invert()).sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let T=e?960*1.16/1.12:Oi/(2*Math.tan(Ft.fov*Math.PI/360)),E=w.x*T/Math.max(1,-w.z),M=-w.y*T/Math.max(1,-w.z);if(w.z>=0&&!y&&U.mode)return;w.z>=0&&y&&(E=(w.x>=0?1:-1)*Et,M=Oi*.4);let b=Math.max(Math.abs(E)/(Se-76),Math.abs(M)/(kn-110),1);if(b>1&&!y)return;let R=Se+E/b,B=kn+M/b,D=U.mode==="squad"&&x.j!=null?nr[U.teams[x.i]]:x===l?"#66ffad":y?Ze:x.type!==void 0?Ke:ic;if(b>1)ye.save(),ye.translate(R,B),ye.rotate(Math.atan2(M,E)),ye.fillStyle=Ze,ye.beginPath(),ye.moveTo(16,0),ye.lineTo(-11,-11),ye.lineTo(-5,0),ye.lineTo(-11,11),ye.fill(),ye.restore();else{let F=y?20:13;for(let W of[-1,1])Cn(R+W*F,B-8,R+W*F,B+8,D,2),Cn(R+W*F,B-8,R+W*(F-6),B-8,D,2)}if(U.mode==="squad"&&x.j!=null&&b<=1){let F=ir(U,n,x);if(ke(R-11,B-34,22,21,"#041929dd"),ee(F?"+":"\u25C7",R,B-23,21,D,"center"),S&&B>130){ye.font="750 16px Arial";let W=ye.measureText(S).width+14;ke(R-W/2,B-59,W,23,"#041929db"),ee(S,R,B-47,16,D,"center")}return}S&&ee(S,R,B-27,18,D,"center")};if(U.time>1)for(let x of U.boxes)!x.cd&&Qt(x,n)<475&&qn(n).dot(je(x).sub(n).normalize())>.86&&c(x,!1,hh[x.type]);if(U.mode==="last"&&os(n)>U.radius*.83&&c({x:0,y:Math.min(450,U.radius*.38),z:0},!0,"CENTRO"),!U.mode&&!t&&U.time>1&&i!==l&&c(i,!0,Math.round(r)+" m"),l){c(l,!0,"");let x=e?147:182;ke(Se-222,x-17,444,34,"#041b2cee"),ee("SEGUINDO  \u2022  "+l.name+"  \u2022  "+Math.round(Qt(n,l))+" m",Se,x,20,"#66ffad","center")}if(!Hs&&!$n&&!jn){let x=.91,y=l;if(!l){for(let S of U.planes)if(!S.dead&&!S.out&&S!==n&&!ir(U,n,S)&&Qt(S,n)<1040){let w=qn(n).dot(je(S).sub(n).normalize());w>x&&(y=S,x=w)}}if(y&&!ur(n,y,U.time,U.arena)){let S=je(y).sub(n).addScaledVector(ro(y),Qt(y,n)/900).applyQuaternion(qt(n).invert());e||S.sub(Ft.position).applyQuaternion(Ft.quaternion.clone().invert());let w=e?994:Oi/(2*Math.tan(Ft.fov*Math.PI/360));if(S.z<0){let T=Se-S.x*w/S.z,E=kn+S.y*w/S.z;Rn(T,E,8,"#f8ffbe",2),Rn(T,E,2,"#f8ffbe")}}}for(let x of U.planes)!x.out&&!x.dead&&x!==l&&x.i!==Gt&&x.i!==U.king&&Qt(x,n)<(U.mode==="squad"?8e3:1800)&&c(x,!1,Qt(x,n)<700?x.name:"");let h=U.shots.some(x=>x.target===Gt)?"\u26A0 M\xCDSSIL":n.hot?"RESFRIANDO":U.mode==="last"&&os(n)>U.radius?"FORA DO DOMO \u2022 VOLTE AO CENTRO":U.mode==="last"&&(U.left>180&&U.left<=190||U.left>60&&U.left<=70)?"DOMO FECHA EM "+Math.ceil(U.left-(U.left>180?180:60))+" s":U.mode==="last"&&os(n)>U.radius*.88?"LIMITE DO DOMO":je(n).length()>3510?"DOMO \u2022 RETORNE":n.shield?"ESCUDO":n.boost?"IMPULSO":n.heal?"REPARANDO":n.stall&&!n.dead?"ESTOL \u2022 ALIVIE E ACELERE":n.speed<46&&n.age>5?"ACELERE":n.protect?"PROTE\xC7\xC3O DE SA\xCDDA":"";h&&ee(h,Se,e?106:145,21,n.protect?Ke:ic,"center");let u=e?435:ae.third?Oi-48:105,f=Te?"A":Er&&!rs?"ITEM":rs?"RB":"ESPA\xC7O",d=n.item>0?hh[n.item].toUpperCase():"SEM ITEM",g=n.miss?"M\xCDSSIL \xD71":"SEM M\xCDSSIL";for(let[x,y,S,w]of[[Se-143,f,d,n.item>0],[Se+143,Ep(),g,!!n.miss]]){let T=w?x<Se?Ke:Ze:ns;ke(x-139,u-22,278,44,"#031729ec"),ke(x-139,u-22,4,44,T),ee(y+"  \u2022  "+S,x,u,e?20:17,T,"center")}e||ae.third&&(ke(19,21,245,103,"#061929dc"),ee(Math.round(n.speed*3.6)+" km/h",35,49,26),ee(Math.round(n.hp)+" HP",248,49,21,Ke,"right"),ee("ALT "+Math.round(n.y)+" m",35,85,19,ns),ee("POT "+Math.round(yn*100)+"%",248,85,19,He,"right"),ke(35,105,n.heat*214,6,Ze));let v=xe(n.nitro??1,0,1),m=n.turbo?Ze:Ke,p=e?Se-120:30,_=e?486:ae.third?150:54;ke(p-10,_-18,234,36,"#051b30dd"),ee(n.turbo?"TURBO":n.exhausted?"SOLTE":"NITRO",p,_,17,m),ke(p+72,_-4,143,8,"#375267"),ke(p+72,_-4,143*v,8,m),U.time<1&&ee(U.time<0?Math.ceil(-U.time):"V\xC1",Se,kn-90,62,Ze,"center"),Te&&U.time<0&&ee("Grip para pegar \u2022 X ativa o turbo \u2022 Y abre o menu",Se,kn+75,19,He,"center"),!l&&U.training&&U.time<15&&U.time>1&&ee(U.time<4?"TREINO  \u2022  ACELERE E PUXE PARA SUBIR":U.time<9?"ATRAVESSE O ALVO DOURADO":Te?"B PERSEGUE  \u2022  SEGURE "+Ep()+" AT\xC9 TRAVAR E SOLTE":"SIGA OS RIVAIS E DISPARE",Se,180,19,He,"center"),e||(ye.shadowBlur=0)}function EC(){if(Gn=[],Er&&!rs){let n=Object.values(ss).find(i=>i.k==="joy"),e=n?.a||225,t=n?.b||549;Rn(e,t,84,"#eaffff88",4),Rn(e+(n?xe((n.x-e)/82)*82:0),t+(n?xe((n.y-t)/82)*82:0),31,"#b5efffab",12),ke(37,312,34,250,"#041323a1"),ke(42,562-250*yn,24,yn*250,Ke),ee("POT",54,288,17,He,"center"),U.trial&&ee("\u2039   LEME   \u203A",Et-137,533,21,He,"center");for(let[i,r,s,a]of[[ec.id>=0?"SOLTAR":"SEGUIR",Et-236,290,48],["TURBO",Et-96,290,50],["FOGO",Et-95,568,72],["M\xCDSSIL",Et-240,562,57],["ITEM",Et-94,415,52],["TROCAR",Et-236,415,47]]){if(U.trial&&i!=="TURBO")continue;let o=Object.values(ss).some(l=>l.k==={TURBO:"turbo",FOGO:"fire",ITEM:"use",M\u00CDSSIL:"aim",TROCAR:"swap"}[i]);i==="SOLTAR"&&(o=!0),ye.fillStyle=o?"#ffce4dc0":"#051a2eb5",ye.beginPath(),ye.arc(r,s,a,0,Sn),ye.fill(),Rn(r,s,a,o?Ze:"#e1faffbb",3),ee(i,r,s,18,o?wv:He,"center")}}tt("II",Et-81,18,61,48,ts,!1,!0),tt("CAM",Et-151,18,59,48,Nv,!1,!0)}var WM=new Si(960,540),Av=An(tn,new sn(2.34,1.316),new St({map:WM.texture}),0,0,-1.66),_r=new _n(58,16/9,.2,15e3);Av.visible=!1;var dp=0;function CC(n){U.shots.some(e=>e.target===Gt)&&mt>dp&&(ln(1220,870,.18,.29,"square"),dp=mt+.43),n.y<Tn(n.x,n.z,U?.arena)+65&&n.pitch<-.1&&mt>dp&&(ln(660,340,.26,.22),dp=mt+.47),!U.mode&&(U.time>=_v+.048||n.dead)&&!Xe&&(_v=U.time,Co.push({t:U.time,planes:U.planes.map(e=>({...e})),shots:U.shots.map(e=>({...e}))}),Co.length>75&&Co.shift()),n.dead&&!Xe&&!U.events.some(e=>e.t==="death"&&e.i===Gt&&e.id>vp)&&EM({...je(n),i:Gt,k:-1,extra:"Impacto"});for(let e of U.events)if(e.id>vp){vp=e.id;let t=e.i===Gt;e.t==="death"&&(t?n.dead&&!Xe&&EM(e):(wp(e),Qt(n,e)<900&&ln(740,51,1.4,.65,"noise")),e.k===Gt&&Un("Abate  \u2022  "+U.planes[e.i].name)),e.t==="hit"&&((!t||!Te&&ae.third)&&(wp(e,.19),Rv.impact(e,mt)),t?(ln(95,25,.3,.24,"square"),UM=mt+.13):e.k===Gt&&ln(1250,1850,.04,.12)),e.t==="crown"&&(Un(t?"Coroa capturada":U.planes[e.i].name+" pegou a coroa"),ln(370,1100,.6,.26)),(e.t==="use"||e.t==="item")&&t&&(Un(e.t==="use"?hh[e.k]+" ativado":e.k===0?"M\xEDssil \u2022 segure "+Ep()+" e solte":hh[e.k]+" equipado"),ln(470,1450,.33,.2)),e.t==="missile"&&t&&Un("M\xEDssil lan\xE7ado"),e.t==="missile"&&e.k===Gt&&ln(1480,430,.71,.48,"square")}!n.dead&&Xe&&(Xe.watch&&(Gn=[],Nn=-1,Kn={},br={x:0,y:0},ss={}),Xe=null,qs=[],Fi=9,yn=ae.gasAuto?.84:0,$n=jn=0,Sr())}function EM(n){U.mode?(Xe={watch:!0,start:mt,id:-1},Nn=-1,document.exitPointerLock?.()):Xe={start:mt,e:n,frames:Co.slice(),boom:!1,skip:ae.noReplay},Co=[],qs=[],Fi=9,Sr(),$n=jn=0,ln(440,30,.65,.93,"noise")}function Ev(n,e,t){let i=je(n),r=qn(n).negate(),s=new gn(-r.z,0,r.x);s.length()<.1&&s.set(1,0,0),s.normalize();let a=new gn(0,1,0);for(let o of[e,e*.6,12])for(let l of[.72,-.72,0,1.6,-1.6,3,-3]){let c=r.clone().addScaledVector(s,l).addScaledVector(a,.34).normalize().multiplyScalar(o).add(i);if(c.y=Math.max(Tn(c.x,c.z,U.arena)+5,c.y),!Ps(c,t,U.arena)&&fr(c,i,t,U.arena))return c}return i.addScaledVector(a,e)}function Ys(n){if(!Xe?.watch)return;let e=Op(U,Gt);if(!e.length)return;let t=e.findIndex(i=>i.i===Xe.id);Xe.id=e[t<0?0:(t+n+e.length)%e.length].i}function RC(n){Ys(0);let e=U.planes[Xe.id];if(!e)return U;let t=qn(e).multiplyScalar(-24);t.y+=7;let i=je(e).add(t);return(!fr(i,e,n,U.arena)||Ps(i,n,U.arena))&&i.copy(Ev(e,24,n)),_r.position.copy(i),_r.lookAt(je(e).addScaledVector(qn(e),12)),U}function IC(n){Gn=[];let e=U.planes[Xe.id],t=U.mode==="squad",i=t?nr[U.teams[Gt]]:Ze;ke(Se-281,23,562,65,"#031728eb"),ke(Se-281,23,4,65,i),ee(t?Do[U.teams[Gt]].toUpperCase()+"   /   "+U.points[U.teams[Gt]]+" \xD7 "+U.points[1-U.teams[Gt]]:U.planes.filter(Cr).length+" NO AR",Se-255,55,22,i),ee(t?"RETORNO EM "+Math.ceil(n.dead)+" s":"ELIMINADO",Se+47,55,21,He,"center"),ee(ac(U.left),Se+255,55,23,He,"right"),ke(Se-155,585,310,68,"#031728ed"),ee(e?.name??"Aguardando",Se,607,22,i,"center"),ee(e?Yi[e.j]+"   /   "+Math.ceil(e.hp)+" HP":"",Se,634,16,He,"center"),Op(U,Gt).length>1&&(tt("\u2039  Anterior",Se-294,585,136,68,()=>Ys(-1),!1,!0),tt("Pr\xF3ximo  \u203A",Se+158,585,136,68,()=>Ys(1),!1,!0),ee(Te?"X   /   A":rs?"LB   /   RB":Er?"Toque para trocar":"\u2190   /   \u2192",Se,679,17,He,"center")),tt("II",Et-74,20,54,52,ts,!1,!0)}function PC(){let{frames:n,e,start:t}=Xe,i=Math.max(mt-t,5-wr().dead),r=n.length-1;if(r<0)return U;let s=n[r].t,a=Math.max(n[0].t,s-Math.max(0,2.65-i)**1.65*.52),o=r;for(;o>0&&n[o-1].t>=a;)o--;let l=n[Math.max(o-1,0)],c=n[o],h=xe((a-l.t)/(c.t-l.t||1),0,1),u=l.planes.map((v,m)=>{let p={...v,...je(v).lerp(c.planes[m],h)};return Rs(p,qt(v).slerp(qt(c.planes[m]),h)),p}),f=u[Gt],d=U.patrol?Gr(a):Ai;f.dead=i<2.65?0:5,f.dead&&!Xe.boom&&(wp(je(e).lerp(Ev(f,34,d),.17)),Xe.boom=!0,ln(780,44,1.4,.84,"noise"));let g=Ev(f,29+xe((i-2.1)*1.2,0,1)*26,d);return _r.position.copy(g),_r.lookAt(je(f).add(new gn(0,f.dead?Math.min(7,(i-2.65)*5):0,0))),{...l,planes:u,fleet:d,time:a}}function LC(n,e,t,i,r){for(let s of n.planes){let a=Ip[s.i];if(aC(s.i,s.j),a.root.position.copy(s),a.root.quaternion.copy(qt(s)),a.root.visible=!(s.dead||s.out||t&&s.i===Gt),!s.dead&&!s.out){let l=s.i===Gt,c=a.controls(a.root.quaternion,s.speed,r,l?i:null);Ml(a.hull.children[0],c),l&&t&&Ml(Cv[s.j],c)}a.shield.visible=s.shield>0||s.protect;let o=!!(s.boost||s.turbo);a.mist.visible=o&&s.speed>281&&s.speed<360;for(let l of a.fire.children)l.userData.thrust(mt+s.i,s.speed,o);for(let l=0;l<2;l++){let{arr:c,line:h}=Iv[s.i*2+l],u=new gn(...mr[s.j].tip).multiply(new gn(l?1:-1,1,1)).applyQuaternion(a.root.quaternion).add(s);if(Math.abs(c[0]-u.x)+Math.abs(c[2]-u.z)>80||!h.visible)for(let f=0;f<30;f++)u.toArray(c,f*3);c.copyWithin(3,0,87),u.toArray(c),h.geometry.attributes.position.needsUpdate=!0,h.visible=a.root.visible&&s.speed>115&&(Math.abs(s.bank)>.24||o)}}}function DC(){let n=Math.min(.12,J3.getDelta());if($i.open&&(!Vs||$i.waiting))return;let e=$i.time!=null?1/30:n;mt+=e;let t=Vs,i=t?t.cmd:SC(e);if(t){let E=performance.now();t.start??=E;let M=$i.time??(E-t.start)/1e3,b=t.seek(M);yn=i.gas,b&&$i.time==null&&ln(680,U.trial.bonus===150?1450:950,.16,.17),M>=U.trial.time&&!t.ended&&(t.ended=!0,U.trial.done==="Impacto"?(wp(je(wr())),$i.time==null&&ln(780,44,1.4,.84,"noise")):$i.time==null&&ln(U.trial.stars?650:380,U.trial.stars?1400:115,.5,.26))}Mp=i;let r=wr(),s=xn(),a=!s&&!Ge("calibrate");if(s&&xn()){if(ri){let E=performance.now()/1e3;mt>=Mv&&ri.readyState===1&&ri.bufferedAmount<4096&&(Sp({c:i,stamp:E}),nc.record(i,E),Mv=mt+.03),nc.frame(U,i,E,e)}else for(xp+=e;xp>=1/60;){if(U.trial){let E=U.trial.index;W_(U,i),Dv.sample(U);let M=Te?$t.xr.getFrame()?.getViewerPose($t.xr.getReferenceSpace())?.transform:null;if(Io.capture(U,i,M,Tr,jn,$n),U.trial.index!==E&&(Io.splits.push({time:U.trial.split,bonus:U.trial.bonus}),Ro&&(U.trial.delta=U.trial.split-Ro.splits[E]),ln(680,U.trial.bonus===150?1450:950,.16,.17),Te))for(let b of is)Ql(b)}else _d(U,[i]);xp-=1/60}if(!r.dead&&r.lock>=1&&!xv&&(ln(920,1530,.13,.2),Te))for(let E of is)E.src?.handedness===(ae.left?"right":"left")&&Ql(E);xv=r.lock>=1,CC(r),U.trial?.done?(mC(U.trial),Xe=null,a=!0,s=!1):U.win>=0&&(Lt("score"),Xe=null,a=!0,s=!1)}let o=U&&(t||s||Ge("pause")||Ge("calibrate")||Ge("options")||Ge("controls")),l=Ge("calibrate"),c=o&&Xe&&!Xe.skip,h=l||o&&(t?!t.third:Te||!ae.third)&&!c,u=o?ri&&s?nc.time??U.time:U.time:mt,f=o?io(U.arena):Ge("arenas")?xa:Ge("room")?io(En.arena):Ge("trials")||Ge("finish")?es:ae.arena,d=f?[]:o&&!U.patrol?Ai:Gr(u),g=o?r:{...uh(0,ae.j,"Teste"),gas:0};bi.visible=!o&&!l&&!Ge("arenas"),Ar.visible=!!h;let v=Ge("jets");bi.visible&&Ey(bi.children[0],mt,v);let m=v||!o&&l?0:o&&(!c||Te)?Dy(u,t?0:g.dead):1;To.position.set(0,0,0),To.rotation.set(0,0,0),Te||(Ft.position.set(0,0,0),Ft.rotation.set(0,0,0));let p=!1;if(Qr.intensity=bi.visible?440:0,v&&Te?(Qr.parent!==un&&un.add(Qr),Qr.position.set(1.2,131.55,3209)):Qr.parent!==tn&&(tn.add(Qr),Qr.position.set(1.2,6,-4)),v)tn.position.copy(Ws?Ma.position:new gn(0,125.55,3214)),tn.rotation.set(Te?0:-.12,Ws?Ma.yaw:0,0),bi.position.set(Te?3.4:4.45,123.45,3200),bi.scale.setScalar([1,.874,.875,.91][ae.j]),bi.rotation.set(Te?0:-.06,2.21+rc+(Te?0:.11*Math.sin(mt*.33)),Te?0:.035,"YXZ");else if(Ge("arenas"))tn.position.set(50,990,3100),tn.rotation.set(Te?0:-.23,0,0);else if(bi.visible)tn.position.set(0,f?1180:790,1400),tn.rotation.set(Te?0:-.165,0,0),bi.position.copy(tn.position).add(new gn(Te?3.45:4.38,Te?0:.39,Te?-16:-13.78).applyQuaternion(tn.quaternion)),bi.scale.setScalar([1,.874,.875,.91][ae.j]),bi.rotation.set(-.47,2.21+rc+.11*Math.sin(mt*.33),.39,"YXZ");else{let E=c&&Te||Xe?.skip?{...g,...Hr(Gt),q:null,pitch:0,bank:0}:g;if(tn.position.copy(E),tn.quaternion.copy(qt(E)),!h&&!Te&&!c){Ft.position.set(0,4.9,18);let M=Ft.position.clone().applyQuaternion(tn.quaternion);for(let b=.1;b<=1.01;b+=.1)if(Ps(je(g).addScaledVector(M,b),d,U.arena)){Ft.position.multiplyScalar(Math.max(.04,b-.12)),b<.55&&(p=!0);break}Ft.rotation.x=-.147}t&&h?(Ft.position.copy(t.position),Ft.quaternion.copy(t.rotation)):!Te&&(Hs||jn||$n)&&To.rotation.set($n,jn,0,"YXZ")}h&&(su(),Ji.rotation.set((i.pitch||0)*.46,0,-(i.roll||0)*.46),Po.position.z+=.117-yn*.234,AC(g),ye=SM.x,ye.clearRect(0,0,960,600),Te&&s&&!Xe||t&&!t.ended?(Et=960,Oi=600,Se=480,kn=300,AM(r,!0)):l&&(Rn(480,300,18,Ke),ee("POSI\xC7\xC3O NEUTRA",480,244,18,Ke,"center")),SM.tex.needsUpdate=!0);let _=!!o&&!Xe?.skip,x=_?c?Xe.watch?RC(d):PC():U:null;if(_)LC(x,mt,h||p||t?.ended&&U.trial.done==="Impacto",c?null:i,c?x.time:u),c&&!Te&&(tn.position.copy(_r.position),tn.quaternion.copy(_r.quaternion));else{for(let E of Ip)E.root.visible=!1;for(let E of Iv)E.line.visible=!1}if(uC(_&&U.trial,mt),fC(_&&U.trial&&!c&&!r.dead?Ro:null,u,r,tc),Kl.visible=!!_&&!U.trial&&!U.mode&&!c&&(U.king!==Gt||!h),mv.visible=!!_&&!U.trial&&!U.mode&&!c&&U.king<0,Kl.visible){let E=U.planes[U.king]||U.crown;Kl.position.copy(E),Kl.position.y+=U.king>=0?21:Math.sin(mt*2)*4,Kl.scale.setScalar(U.king>=0?.46:1),Kl.rotation.y=mt,mv.position.copy(E),mv.position.y+=325}if(NM.forEach((E,M)=>{E.visible=!!_&&!U.trial&&!U.boxes[M].cd,E.visible&&(E.position.copy(U.boxes[M]),E.rotation.y=mt,E.position.y+=Math.sin(mt*2+M)*3)}),wC(e,h&&!c),h&&FM[ae.j](is,Ar.position),Te){let E=Ge("jets")||Ge("home")||l;ii.m.rotation.y=E?.51:0,ii.m.position.set(0,0,-1.64),E&&ii.m.position.set(-.92,-.07,-1.64).add(new gn(.76,0,0).applyQuaternion(ii.m.quaternion))}hC(_?U:null,Gt,c?_r.position:tn.position,ur);let y=c?_r.position:Ft.getWorldPosition(new gn),S=IM(y,x?.planes,Gt,g.j,o?u:mt,m,v,bi);bi.visible||(Qr.intensity=S*188);let w=c&&x.fleet||d,T=c?x.time:u;if(mp(mt,tn.position,x?x.planes:null,w,T,f,x?.radius),Rv(x,y,mt,h,Gt),lC(e,c?_r.position:tn.position),C_(s||t&&$i.time==null&&!t.ended?r:null,U,i,ae.volume,ae.effects,ae.engines),Av.visible=!1,ii.m.visible=!1,c&&Te){let E=$t.getRenderTarget();try{$t.xr.enabled=!1,mp(mt,_r.position,void 0,w,T,f,x?.radius),$t.setRenderTarget(WM),$t.render(un,_r)}finally{$t.setRenderTarget(E),$t.xr.enabled=!0,mp(mt,tn.position,void 0,w,T,f,x?.radius)}Av.visible=!0}ye=Te?ii.x:CM,Et=Te?1280:Vn.width,Oi=720,Se=Et/2,kn=360,ye.setTransform(1,0,0,1,0,0),ye.clearRect(0,0,Et,Oi),!Te&&!s&&Et<1220&&(ye.scale(Et/1220,Et/1220),Et=1220,Se=610),t?(!h&&!t.ended&&GM(r,!1),t.ended&&(ke(Se-317,kn-77,634,154,"#041928ed"),ke(Se-317,kn-77,634,4,Ze),ee(U.trial.done.toUpperCase(),Se,kn-38,24,Ze,"center"),ee(gr(U.trial.time)+"    /    "+U.trial.points+" PTS",Se,kn+4,32,He,"center"),ee(U.trial.course.name+"    \u2022    "+Yi[r.j],Se,kn+48,21,Ke,"center")),ke(24,22,216,40,"#041928df"),ee("COROA DO C\xC9U",132,42,21,Ze,"center","italic 900")):l?TC():s?Xe?.watch?IC(r):Xe?(Gn=[],ke(Se-302,35,604,71,"#081828ee"),ee("REPLAY     /     "+(U.planes[Xe.e.k]?.name||"Terreno")+"    \u2022    "+Xe.e.extra,Se,71,23,Ze,"center"),tt(Xe.skip?"Preparando\u2026":"Pular replay",Se-151,601,302,55,()=>{Xe&&mt-Xe.start>.48&&(Xe.skip=!0)},!1,!0),ee((U.trial?"Resultado em ":"Decolagem em ")+Math.ceil(r.dead)+" s",Se,684,21,He,"center")):Te?Gn=[]:(AM(r,!1),EC(),UM>mt&&(ye.strokeStyle="#ff492d99",ye.lineWidth=24,ye.strokeRect(0,0,Et,Oi))):xC(),!t&&mt<yv&&!Xe&&(ke(Se-230,509,460,45,"#081b2dfa"),ee(DM,Se,532,21,Ze,"center")),Te&&(ii.m.visible=!Ws&&(!s||!!Xe||mt<yv),ii.m.visible&&(ii.tex.needsUpdate=!0)),LM(!t&&!Te&&ae.cinema,ae.ultra,!h,!o&&!h),t&&$i.frame($t.domElement,Vn,t.elapsed,t.duration),Te||!ae.motion||!s||Xe||r.dead?lp=0:(lp+=((r.turbo||r.boost?1:0)-lp)*(1-Math.exp(-e*9)),tC(lp,h))}cC().catch(n=>{oc("msg").textContent=n.message,console.error(n)});})();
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
