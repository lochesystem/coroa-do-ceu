(()=>{var Tb=Object.defineProperty;var ov=(n,e)=>{for(var t in e)Tb(n,t,{get:e[t],enumerable:!0})};var Ab=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,Zp="#ffca38",Kp="#63e6fa",Ru="#f6f9ff",Cu=(n,e,t,i=20,r=Ru,s="middle",a="Bar,Arial,sans-serif")=>`<text x="${n}" y="${e}" fill="${r}" text-anchor="${s}" font-size="${i}" font-family="${a}" font-weight="700">${t}</text>`,Eb=(n,e,t,i,r,s,a="none")=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" rx="${r}" fill="${s}" stroke="${a}" stroke-width="2"/>`,us=(n,e,t,i,r="none")=>`<circle cx="${n}" cy="${e}" r="${t}" fill="${i}" stroke="${r}" stroke-width="2"/>`,Di=(n,e,t="none",i=2)=>`<path d="${n}" fill="${e}" stroke="${t}" stroke-width="${i}" stroke-linejoin="round" stroke-linecap="round"/>`,hv=(n,e)=>n?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,lv=(n,e,t,i,r=Ru)=>us(n,e+3,t+2,"#050b12")+us(n,e,t,"url(#cap)","#627185")+Cu(n,e+t*.39,i,t*1.12,r),Cb=(n,e,t)=>us(n,e+5,t+10,"#070e19","#687684")+us(n,e+4,t+5,"url(#face)")+us(n,e,t,"url(#cap)","#768695")+us(n,e,t-6,"url(#knurl)","#121d29");function mc(n,e,t,i,r,s,a=337,o=s){let c=n?1182:18,l=n?"end":"start",h=n?Zp:Kp,u=`M278 ${e}H${a}L${a+Math.min(68,Math.abs(o-e))} ${o}L${r} ${s}`;return'<g class="pin">'+hv(n,Di(u,"none","#0b1321",5)+Di(u,"none",h,2)+us(r,s,5.5,h,"#0e1927"))+Cu(c,e-(i.length>1?17:4),t,26,Ru,l)+i.map((f,d)=>Cu(c,e+(i.length>1?9:22)+d*24,f,20,h,l)).join("")+"</g>"}function Rb(n,e){let t=Di("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+Di("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+Di("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+Di("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+Di("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+Di("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+Di("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+Di("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+Di("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+Di("M411 139Q455 68 530 73","none","#93a2b6",2)+Cb(460,118,26)+us(421,170,12,"#131d2e","#718193")+us(533,113,3,"#afffff");return[0,1].map(i=>hv(i,t)+lv(i?686:514,145,19,i?"B":"Y")+lv(i?732:468,186,19,i?"A":"X")+(i?Eb(771,166,16,8,4,"none","#dbe5f1"):Di("M415 166h12M415 170h12M415 174h12","none",Ru,1.6))+Cu(i?795:405,32,i?"DIREITO":"ESQUERDO",18,i?Zp:Kp)+mc(i,43,!!i!==n?"Metralhadora":"M\xEDssil",[!!i!==n?"Gatilho \xB7 Disparar":"Gatilho \xB7 Travar"],575,142,534,51)+mc(i,128,"Anal\xF3gico",!!i!==n?["\u2194 Rolar","\u2195 Inclinar"]:["\u2194 Leme","\u2195 Pot\xEAncia"],432,117,350)+mc(i,230,i?"B \xB7 Perseguir":"Y \xB7 Menu",i?["Segure \xB7 Trocar item"]:["Segure \xB7 Guia"],498,151,339,151)+mc(i,304,i?"A \xB7 Utilit\xE1rio":"X \xB7 Nitro",[i?"Aperte para usar":"Segure para ativar"],451,195,331,256)+mc(i,389,!!i!==n?"Manche":"Manete",[e?"Lateral \xB7 Pegar / soltar":"Segure a lateral"],487,269,316,352)).join("")}var Eu,cv;function uv(n,e,t){let i=Number(t.left)*2+Number(t.tap);if(cv!==i){cv=i,Eu=new Image;let r=`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="880" viewBox="0 0 1200 440">${Ab}${Rb(!!t.left,t.tap)}</svg>`;Eu.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r)}if(Eu.naturalWidth){n.save(),n.translate(40,103),n.drawImage(Eu,0,0,1200,440);for(let r of e){let s=r.src?.gamepad;if(!s||!r.aim.visible)continue;let a=r.src.handedness==="right";n.strokeStyle=n.shadowColor=a?Zp:Kp,n.shadowBlur=9,n.lineWidth=5;for(let[o,c,l,h,u]of[[0,570,156,14,1.9],[1,482,254,23,1.5],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]])(s.buttons[o]?.value>.12||o===3&&Math.hypot(s.axes[2],s.axes[3])>.3)&&(n.beginPath(),n.ellipse(a?1200-c:c,l,h,h*u,0,0,Math.PI*2),n.stroke())}n.restore()}}var Qv=0,Bm=1,ex=2;var zm=1,Cf=2,zr=3,dr=0,Tn=1,Et=2,Ps=0,Ba=1,_i=2,km=3,Vm=4,tx=5,oa=100,nx=101,ix=102,rx=103,sx=104,ax=200,ox=201,lx=202,cx=203,cf=204,hf=205,hx=206,ux=207,fx=208,dx=209,px=210,mx=211,gx=212,vx=213,xx=214,Rf=0,If=1,Pf=2,za=3,Lf=4,Df=5,Uf=6,Nf=7,nh=0,yx=1,_x=2,Ls=0,Mx=1,bx=2,wx=3,Sx=4,Tx=5,Ax=6,Ex=7,Am="attached",Cx="detached",Gm=300,to=301,no=302,xl=303,Ff=304,ih=306,xi=1e3,Dr=1001,ll=1002,Fn=1003,Of=1004;var io=1005;var Xt=1006,yl=1007;var di=1008,Hm=1008,Ki=1009,Wm=1010,Xm=1011,_l=1012,Bf=1013,ua=1014,$i=1015,kr=1016,zf=1017,kf=1018,ro=1020,qm=35902,Ym=1021,Zm=1022,Mi=1023,Km=1024,$m=1025,Oa=1026,ka=1027,Ml=1028,Vf=1029,rh=1030,Gf=1031;var Hf=1033,sh=33776,ah=33777,oh=33778,lh=33779,Wf=35840,Xf=35841,qf=35842,Yf=35843,Zf=36196,Kf=37492,$f=37496,jf=37808,Jf=37809,Qf=37810,ed=37811,td=37812,nd=37813,id=37814,rd=37815,sd=37816,ad=37817,od=37818,ld=37819,cd=37820,hd=37821,ch=36492,ud=36494,fd=36495,jm=36283,dd=36284,pd=36285,md=36286;var Va=2300,Ga=2301,lf=2302,Em=2400,Cm=2401,Rm=2402,Rx=2500;var Jm=0,hh=1,bl=2,Ix=3200,Px=3201;var uh=0,Lx=1,Ds="",sn="srgb",ni="srgb-linear",Cc="linear",$t="srgb";var Fa=7680;var Im=519,Dx=512,Ux=513,Nx=514,Qm=515,Fx=516,Ox=517,Bx=518,zx=519,uf=35044,bi=35048;var e0="300 es",Ur=2e3,Rc=2001;var Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fv=1234567,al=Math.PI/180,Ha=180/Math.PI;function fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function t0(n,e){return(n%e+e)%e}function Ib(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Pb(n,e,t){return n!==e?(t-n)/(e-n):0}function Ec(n,e,t){return(1-t)*n+t*e}function Lb(n,e,t,i){return Ec(n,e,1-Math.exp(-t*i))}function Db(n,e=1){return e-Math.abs(t0(n,e*2)-e)}function Ub(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Nb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ob(n,e){return n+Math.random()*(e-n)}function Bb(n){return n*(.5-Math.random())}function zb(n){n!==void 0&&(fv=n);let e=fv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kb(n){return n*al}function Vb(n){return n*Ha}function Gb(n){return(n&n-1)===0&&n!==0}function Hb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xb(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ur(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:al,RAD2DEG:Ha,generateUUID:fr,clamp:pt,euclideanModulo:t0,mapLinear:Ib,inverseLerp:Pb,lerp:Ec,damp:Lb,pingpong:Db,smoothstep:Ub,smootherstep:Nb,randInt:Fb,randFloat:Ob,randFloatSpread:Bb,seededRandom:zb,degToRad:kb,radToDeg:Vb,isPowerOfTwo:Gb,ceilPowerOfTwo:Hb,floorPowerOfTwo:Wb,setQuaternionFromProperEuler:Xb,normalize:Kt,denormalize:ur},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],p=r[3],m=r[6],M=r[1],y=r[4],x=r[7],T=r[2],w=r[5],S=r[8];return s[0]=a*v+o*M+c*T,s[3]=a*p+o*y+c*w,s[6]=a*m+o*x+c*S,s[1]=l*v+h*M+u*T,s[4]=l*p+h*y+u*w,s[7]=l*m+h*x+u*S,s[2]=f*v+d*M+g*T,s[5]=f*p+d*y+g*w,s[8]=f*m+d*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($p.makeScale(e,t)),this}rotate(e){return this.premultiply($p.makeRotation(-e)),this}translate(e,t){return this.premultiply($p.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$p=new ht;function n0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kx(){let n=cl("canvas");return n.style.display="block",n}var dv={};function fa(n){n in dv||(dv[n]=!0,console.warn(n))}function Vx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Gx(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pv=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mv=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qb(){let n={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===$t&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(r.r=ol(r.r),r.g=ol(r.g),r.b=ol(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ds?Cc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ni]:{primaries:e,whitePoint:i,transfer:Cc,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Mt=qb();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ol(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ho,ff=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ho===void 0&&(Ho=cl("canvas")),Ho.width=e.width,Ho.height=e.height;let i=Ho.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ho}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=_s(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yb=0,hl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(jp(r[a].image)):s.push(jp(r[a]))}else s=jp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function jp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ff.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zb=0,Ln=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Dr,r=Dr,s=Xt,a=di,o=Mi,c=Ki,l=n.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=fr(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Gm;Ln.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,T=(m+1)/2,w=(h+f)/4,S=(u+v)/4,A=(g+p)/4;return y>x&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=S/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=A/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},df=class extends Ms{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ln(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends df{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ic=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let p=1-o,m=c*f+l*d+h*g+u*v,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,m*M);p=Math.sin(p*w)/T,o=Math.sin(o*w)/T}let x=o*M;if(c=c*p+f*x,l=l*p+d*x,h=h*p+g*x,u=u*p+v*x,p===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jp.copy(this).projectOnVector(e),this.sub(Jp)}reflect(e){return this.sub(Jp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jp=new I,gv=new Tt,ii=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,lr):lr.fromBufferAttribute(s,a),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Iu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Iu.copy(i.boundingBox)),Iu.applyMatrix4(e.matrixWorld),this.union(Iu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gc),Pu.subVectors(this.max,gc),Wo.subVectors(e.a,gc),Xo.subVectors(e.b,gc),qo.subVectors(e.c,gc),ta.subVectors(Xo,Wo),na.subVectors(qo,Xo),La.subVectors(Wo,qo);let t=[0,-ta.z,ta.y,0,-na.z,na.y,0,-La.z,La.y,ta.z,0,-ta.x,na.z,0,-na.x,La.z,0,-La.x,-ta.y,ta.x,0,-na.y,na.x,0,-La.y,La.x,0];return!Qp(t,Wo,Xo,qo,Pu)||(t=[1,0,0,0,1,0,0,0,1],!Qp(t,Wo,Xo,qo,Pu))?!1:(Lu.crossVectors(ta,na),t=[Lu.x,Lu.y,Lu.z],Qp(t,Wo,Xo,qo,Pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fs=[new I,new I,new I,new I,new I,new I,new I,new I],lr=new I,Iu=new ii,Wo=new I,Xo=new I,qo=new I,ta=new I,na=new I,La=new I,gc=new I,Pu=new I,Lu=new I,Da=new I;function Qp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Da.fromArray(n,s);let o=r.x*Math.abs(Da.x)+r.y*Math.abs(Da.y)+r.z*Math.abs(Da.z),c=e.dot(Da),l=t.dot(Da),h=i.dot(Da);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Kb=new ii,vc=new I,em=new I,qn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vc.subVectors(e,this.center);let t=vc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(em.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vc.copy(e.center).add(em)),this.expandByPoint(vc.copy(e.center).sub(em))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ds=new I,tm=new I,Du=new I,ia=new I,nm=new I,Uu=new I,im=new I,la=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){tm.copy(e).add(t).multiplyScalar(.5),Du.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(tm);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Du),o=ia.dot(this.direction),c=-ia.dot(Du),l=ia.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tm).addScaledVector(Du,f),d}intersectSphere(e,t){ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),r=ds.dot(ds)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,r,s){nm.subVectors(t,e),Uu.subVectors(i,e),im.crossVectors(nm,Uu);let a=this.direction.dot(im),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ia.subVectors(this.origin,e);let c=o*this.direction.dot(Uu.crossVectors(ia,Uu));if(c<0)return null;let l=o*this.direction.dot(nm.cross(ia));if(l<0||c+l>a)return null;let h=-o*ia.dot(im);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,f,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,f,d,g,v,p)}set(e,t,i,r,s,a,o,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Yo.setFromMatrixColumn(e,0).length(),s=1/Yo.setFromMatrixColumn(e,1).length(),a=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($b,e,jb)}lookAt(e,t,i){let r=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),ra.crossVectors(i,Ui),ra.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),ra.crossVectors(i,Ui)),ra.normalize(),Nu.crossVectors(Ui,ra),r[0]=ra.x,r[4]=Nu.x,r[8]=Ui.x,r[1]=ra.y,r[5]=Nu.y,r[9]=Ui.y,r[2]=ra.z,r[6]=Nu.z,r[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],M=i[3],y=i[7],x=i[11],T=i[15],w=r[0],S=r[4],A=r[8],_=r[12],b=r[1],R=r[5],B=r[9],U=r[13],F=r[2],W=r[6],V=r[10],X=r[14],q=r[3],Z=r[7],ie=r[11],he=r[15];return s[0]=a*w+o*b+c*F+l*q,s[4]=a*S+o*R+c*W+l*Z,s[8]=a*A+o*B+c*V+l*ie,s[12]=a*_+o*U+c*X+l*he,s[1]=h*w+u*b+f*F+d*q,s[5]=h*S+u*R+f*W+d*Z,s[9]=h*A+u*B+f*V+d*ie,s[13]=h*_+u*U+f*X+d*he,s[2]=g*w+v*b+p*F+m*q,s[6]=g*S+v*R+p*W+m*Z,s[10]=g*A+v*B+p*V+m*ie,s[14]=g*_+v*U+p*X+m*he,s[3]=M*w+y*b+x*F+T*q,s[7]=M*S+y*R+x*W+T*Z,s[11]=M*A+y*B+x*V+T*ie,s[15]=M*_+y*U+x*X+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*c*u-r*l*u-s*o*f+i*l*f+r*o*d-i*c*d)+v*(+t*c*d-t*l*f+s*a*f-r*a*d+r*l*h-s*c*h)+p*(+t*l*u-t*o*d-s*a*u+i*a*d+s*o*h-i*l*h)+m*(-r*o*h-t*c*u+t*o*f+r*a*u-i*a*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],M=u*p*l-v*f*l+v*c*d-o*p*d-u*c*m+o*f*m,y=g*f*l-h*p*l-g*c*d+a*p*d+h*c*m-a*f*m,x=h*v*l-g*u*l+g*o*d-a*v*d-h*o*m+a*u*m,T=g*u*c-h*v*c-g*o*f+a*v*f+h*o*p-a*u*p,w=t*M+i*y+r*x+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=M*S,e[1]=(v*f*s-u*p*s-v*r*d+i*p*d+u*r*m-i*f*m)*S,e[2]=(o*p*s-v*c*s+v*r*l-i*p*l-o*r*m+i*c*m)*S,e[3]=(u*c*s-o*f*s-u*r*l+i*f*l+o*r*d-i*c*d)*S,e[4]=y*S,e[5]=(h*p*s-g*f*s+g*r*d-t*p*d-h*r*m+t*f*m)*S,e[6]=(g*c*s-a*p*s-g*r*l+t*p*l+a*r*m-t*c*m)*S,e[7]=(a*f*s-h*c*s+h*r*l-t*f*l-a*r*d+t*c*d)*S,e[8]=x*S,e[9]=(g*u*s-h*v*s-g*i*d+t*v*d+h*i*m-t*u*m)*S,e[10]=(a*v*s-g*o*s+g*i*l-t*v*l-a*i*m+t*o*m)*S,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*d-t*o*d)*S,e[12]=T*S,e[13]=(h*v*r-g*u*r+g*i*f-t*v*f-h*i*p+t*u*p)*S,e[14]=(g*o*r-a*v*r-g*i*c+t*v*c+a*i*p-t*o*p)*S,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*f+t*o*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,g=s*u,v=a*h,p=a*u,m=o*u,M=c*l,y=c*h,x=c*u,T=i.x,w=i.y,S=i.z;return r[0]=(1-(v+m))*T,r[1]=(d+x)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(d-x)*w,r[5]=(1-(f+m))*w,r[6]=(p+M)*w,r[7]=0,r[8]=(g+y)*S,r[9]=(p-M)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Yo.set(r[0],r[1],r[2]).length(),a=Yo.set(r[4],r[5],r[6]).length(),o=Yo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cr.copy(this);let l=1/s,h=1/a,u=1/o;return cr.elements[0]*=l,cr.elements[1]*=l,cr.elements[2]*=l,cr.elements[4]*=h,cr.elements[5]*=h,cr.elements[6]*=h,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Ur){let c=this.elements,l=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(o===Ur)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Rc)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ur){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(a-s),f=(t+e)*l,d=(i+r)*h,g,v;if(o===Ur)g=(a+s)*u,v=-2*u;else if(o===Rc)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yo=new I,cr=new qe,$b=new I(0,0,0),jb=new I(1,1,1),ra=new I,Nu=new I,Ui=new I,vv=new qe,xv=new Tt,vn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xv.setFromEuler(this),this.setFromQuaternion(xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jb=0,yv=new I,Zo=new Tt,ps=new qe,Fu=new I,xc=new I,Qb=new I,e2=new Tt,_v=new I(1,0,0),Mv=new I(0,1,0),bv=new I(0,0,1),wv={type:"added"},t2={type:"removed"},Ko={type:"childadded",child:null},rm={type:"childremoved",child:null},zt=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new vn,i=new Tt,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new ht}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.multiply(Zo),this}rotateOnWorldAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.premultiply(Zo),this}rotateX(e){return this.rotateOnAxis(_v,e)}rotateY(e){return this.rotateOnAxis(Mv,e)}rotateZ(e){return this.rotateOnAxis(bv,e)}translateOnAxis(e,t){return yv.copy(e).applyQuaternion(this.quaternion),this.position.add(yv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_v,e)}translateY(e){return this.translateOnAxis(Mv,e)}translateZ(e){return this.translateOnAxis(bv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fu.copy(e):Fu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),xc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(xc,Fu,this.up):ps.lookAt(Fu,xc,this.up),this.quaternion.setFromRotationMatrix(ps),r&&(ps.extractRotation(r.matrixWorld),Zo.setFromRotationMatrix(ps),this.quaternion.premultiply(Zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wv),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t2),rm.child=e,this.dispatchEvent(rm),rm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wv),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xc,e,Qb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xc,e2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};zt.DEFAULT_UP=new I(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=new I,ms=new I,sm=new I,gs=new I,$o=new I,jo=new I,Sv=new I,am=new I,om=new I,lm=new I,cm=new xt,hm=new xt,um=new xt,Lr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hr.subVectors(e,t),r.cross(hr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hr.subVectors(r,t),ms.subVectors(i,t),sm.subVectors(e,t);let a=hr.dot(hr),o=hr.dot(ms),c=hr.dot(sm),l=ms.dot(ms),h=ms.dot(sm),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(o,gs.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return cm.setScalar(0),hm.setScalar(0),um.setScalar(0),cm.fromBufferAttribute(e,t),hm.fromBufferAttribute(e,i),um.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cm,s.x),a.addScaledVector(hm,s.y),a.addScaledVector(um,s.z),a}static isFrontFacing(e,t,i,r){return hr.subVectors(i,t),ms.subVectors(e,t),hr.cross(ms).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hr.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),hr.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;$o.subVectors(r,i),jo.subVectors(s,i),am.subVectors(e,i);let c=$o.dot(am),l=jo.dot(am);if(c<=0&&l<=0)return t.copy(i);om.subVectors(e,r);let h=$o.dot(om),u=jo.dot(om);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector($o,a);lm.subVectors(e,s);let d=$o.dot(lm),g=jo.dot(lm);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(jo,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Sv.subVectors(s,r),o=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Sv,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector($o,a).addScaledVector(jo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sa={h:0,s:0,l:0},Ou={h:0,s:0,l:0};function fm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=t0(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=fm(a,s,e+1/3),this.g=fm(a,s,e),this.b=fm(a,s,e-1/3)}return Mt.toWorkingColorSpace(this,r),this}setStyle(e,t=sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let i=Wx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=ol(e.r),this.g=ol(e.g),this.b=ol(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Mt.fromWorkingColorSpace(hi.copy(this),e),Math.round(pt(hi.r*255,0,255))*65536+Math.round(pt(hi.g*255,0,255))*256+Math.round(pt(hi.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,s=hi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=sn){Mt.fromWorkingColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(sa),this.setHSL(sa.h+e,sa.s+t,sa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(sa),e.getHSL(Ou);let i=Ec(sa.h,Ou.h,t),r=Ec(sa.s,Ou.s,t),s=Ec(sa.l,Ou.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Me;Me.NAMES=Wx;var n2=0,ri=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ba,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=hf,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ba&&(i.blending=this.blending),this.side!==dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cf&&(i.blendSrc=this.blendSrc),this.blendDst!==hf&&(i.blendDst=this.blendDst),this.blendEquation!==oa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==za&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Im&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},At=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=i2();function i2(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function r2(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=pt(n,-65504,65504),xs.floatView[0]=n;let e=xs.uint32View[0],t=e>>23&511;return xs.baseTable[t]+((e&8388607)>>xs.shiftTable[t])}function s2(n){let e=n>>10;return xs.uint32View[0]=xs.mantissaTable[xs.offsetTable[e]+(n&1023)]+xs.exponentTable[e],xs.floatView[0]}var Pc=class{static toHalfFloat(e){return r2(e)}static fromHalfFloat(e){return s2(e)}},Pn=new I,Bu=new Ne,a2=0,vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bu.fromBufferAttribute(this,t),Bu.applyMatrix3(e),this.setXY(t,Bu.x,Bu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ur(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uf&&(e.usage=this.usage),e}};var Lc=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dc=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},o2=0,Yi=new qe,dm=new zt,Jo=new I,Ni=new ii,yc=new ii,Xn=new I,It=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n0(e)?Dc:Lc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return dm.lookAt(e),dm.updateMatrix(),this.applyMatrix4(dm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];yc.setFromBufferAttribute(o),this.morphTargetsRelative?(Xn.addVectors(Ni.min,yc.min),Ni.expandByPoint(Xn),Xn.addVectors(Ni.max,yc.max),Ni.expandByPoint(Xn)):(Ni.expandByPoint(yc.min),Ni.expandByPoint(yc.max))}Ni.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xn.fromBufferAttribute(o,l),c&&(Jo.fromBufferAttribute(e,l),Xn.add(Jo)),r=Math.max(r,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new I,c[A]=new I;let l=new I,h=new I,u=new I,f=new Ne,d=new Ne,g=new Ne,v=new I,p=new I;function m(A,_,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(v),o[_].add(v),o[b].add(v),c[A].add(p),c[_].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,_=M.length;A<_;++A){let b=M[A],R=b.start,B=b.count;for(let U=R,F=R+B;U<F;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new I,x=new I,T=new I,w=new I;function S(A){T.fromBufferAttribute(r,A),w.copy(T);let _=o[A];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(w,_);let R=x.dot(c[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,_=M.length;A<_;++A){let b=M[A],R=b.start,B=b.count;for(let U=R,F=R+B;U<F;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new I,s=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new vt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tv=new qe,Ua=new la,zu=new qn,Av=new I,ku=new I,Vu=new I,Gu=new I,pm=new I,Hu=new I,Ev=new I,Wu=new I,nt=class extends zt{constructor(e=new It,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Hu.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(pm.fromBufferAttribute(u,e),a?Hu.addScaledVector(pm,h):Hu.addScaledVector(pm.sub(t),h))}t.add(Hu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zu.copy(i.boundingSphere),zu.applyMatrix4(s),Ua.copy(e.ray).recast(e.near),!(zu.containsPoint(Ua.origin)===!1&&(Ua.intersectSphere(zu,Av)===null||Ua.origin.distanceToSquared(Av)>(e.far-e.near)**2))&&(Tv.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(Tv),!(i.boundingBox!==null&&Ua.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ua)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){let w=o.getX(x),S=o.getX(x+1),A=o.getX(x+2);r=Xu(this,m,e,i,l,h,u,w,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);r=Xu(this,a,e,i,l,h,u,M,y,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){let w=x,S=x+1,A=x+2;r=Xu(this,m,e,i,l,h,u,w,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=p,y=p+1,x=p+2;r=Xu(this,a,e,i,l,h,u,M,y,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function l2(n,e,t,i,r,s,a,o){let c;if(e.side===Tn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===dr,o),c===null)return null;Wu.copy(o),Wu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wu);return l<t.near||l>t.far?null:{distance:l,point:Wu.clone(),object:n}}function Xu(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,ku),n.getVertexPosition(c,Vu),n.getVertexPosition(l,Gu);let h=l2(n,e,t,i,ku,Vu,Gu,Ev);if(h){let u=new I;Lr.getBarycoord(Ev,ku,Vu,Gu,u),r&&(h.uv=Lr.getInterpolatedAttribute(r,o,c,l,u,new Ne)),s&&(h.uv1=Lr.getInterpolatedAttribute(s,o,c,l,u,new Ne)),a&&(h.normal=Lr.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Lr.getNormal(ku,Vu,Gu,f.normal),h.face=f,h.barycoord=u}return h}var Ai=class n extends It{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function g(v,p,m,M,y,x,T,w,S,A,_){let b=x/S,R=T/A,B=x/2,U=T/2,F=w/2,W=S+1,V=A+1,X=0,q=0,Z=new I;for(let ie=0;ie<V;ie++){let he=ie*R-U;for(let Oe=0;Oe<W;Oe++){let Be=Oe*b-B;Z[v]=Be*M,Z[p]=he*y,Z[m]=F,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Oe/S),u.push(1-ie/A),X+=1}}for(let ie=0;ie<A;ie++)for(let he=0;he<S;he++){let Oe=f+he+W*ie,Be=f+he+W*(ie+1),z=f+(he+1)+W*(ie+1),j=f+(he+1)+W*ie;c.push(Oe,Be,j),c.push(Be,z,j),q+=6}o.addGroup(d,q,_),d+=q,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pi(n){let e={};for(let t=0;t<n.length;t++){let i=so(n[t]);for(let r in i)e[r]=i[r]}return e}function c2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function i0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Xx={clone:so,merge:pi},h2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h2,this.fragmentShader=u2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=c2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Uc=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ur}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},aa=new I,Cv=new Ne,Rv=new Ne,Sn=class extends Uc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){aa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(aa.x,aa.y).multiplyScalar(-e/aa.z),aa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(aa.x,aa.y).multiplyScalar(-e/aa.z)}getViewSize(e,t){return this.getViewBounds(e,Cv,Rv),t.subVectors(Rv,Cv)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qo=-90,el=1,pf=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Qo,el,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Qo,el,e,t);s.layers=this.layers,this.add(s);let a=new Sn(Qo,el,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Qo,el,e,t);o.layers=this.layers,this.add(o);let c=new Sn(Qo,el,e,t);c.layers=this.layers,this.add(c);let l=new Sn(Qo,el,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ur)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nc=class extends Ln{constructor(e,t,i,r,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:to,super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mf=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Nc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ai(5,5,5),s=new Ft({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Ps});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Xt),new pf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},gn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f2={type:"move"},dl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vi=new I,ca=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ur(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ur(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ur(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ur(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ur(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ha=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tl,_c=new I,nl=new I,il=new I,rl=new Ne,Mc=new Ne,qx=new qe,qu=new I,bc=new I,Yu=new I,Iv=new Ne,mm=new Ne,Pv=new Ne,Xa=class extends zt{constructor(e=new ha){if(super(),this.isSprite=!0,this.type="Sprite",tl===void 0){tl=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(t,5);tl.setIndex([0,1,2,0,2,3]),tl.setAttribute("position",new ca(i,3,0,!1)),tl.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=tl,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nl.setFromMatrixScale(this.matrixWorld),qx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),il.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nl.multiplyScalar(-il.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Zu(qu.set(-.5,-.5,0),il,a,nl,r,s),Zu(bc.set(.5,-.5,0),il,a,nl,r,s),Zu(Yu.set(.5,.5,0),il,a,nl,r,s),Iv.set(0,0),mm.set(1,0),Pv.set(1,1);let o=e.ray.intersectTriangle(qu,bc,Yu,!1,_c);if(o===null&&(Zu(bc.set(-.5,.5,0),il,a,nl,r,s),mm.set(0,1),o=e.ray.intersectTriangle(qu,Yu,bc,!1,_c),o===null))return;let c=e.ray.origin.distanceTo(_c);c<e.near||c>e.far||t.push({distance:c,point:_c.clone(),uv:Lr.getInterpolation(_c,qu,bc,Yu,Iv,mm,Pv,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zu(n,e,t,i,r,s){rl.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Mc.x=s*rl.x-r*rl.y,Mc.y=r*rl.x+s*rl.y):Mc.copy(rl),n.copy(e),n.x+=Mc.x,n.y+=Mc.y,n.applyMatrix4(qx)}var Lv=new I,Dv=new xt,Uv=new xt,d2=new I,Nv=new qe,Ku=new I,gm=new qn,Fv=new qe,vm=new la,Oc=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Am,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ku),this.boundingBox.expandByPoint(Ku)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ku),this.boundingSphere.expandByPoint(Ku)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gm.copy(this.boundingSphere),gm.applyMatrix4(r),e.ray.intersectsSphere(gm)!==!1&&(Fv.copy(r).invert(),vm.copy(e.ray).applyMatrix4(Fv),!(this.boundingBox!==null&&vm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Am?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Dv.fromBufferAttribute(r.attributes.skinIndex,e),Uv.fromBufferAttribute(r.attributes.skinWeight,e),Lv.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Uv.getComponent(s);if(a!==0){let o=Dv.getComponent(s);Nv.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(d2.copy(Lv).applyMatrix4(Nv),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},pl=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends Ln{constructor(e=null,t=1,i=1,r,s,a,o,c,l=Fn,h=Fn,u,f){super(null,a,o,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ov=new qe,p2=new qe,Bc=class n{constructor(e=[],t=[]){this.uuid=fr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:p2;Ov.multiplyMatrices(o,t[s]),Ov.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ui(t,e,e,Mi,$i);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new pl),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},si=class extends vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sl=new qe,Bv=new qe,$u=[],zv=new ii,m2=new qe,wc=new nt,Sc=new qn,Yn=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,m2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sl),zv.copy(e.boundingBox).applyMatrix4(sl),this.boundingBox.union(zv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sl),Sc.copy(e.boundingSphere).applyMatrix4(sl),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),e.ray.intersectsSphere(Sc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,sl),Bv.multiplyMatrices(i,sl),wc.matrixWorld=Bv,wc.raycast(e,$u);for(let a=0,o=$u.length;a<o;a++){let c=$u[a];c.instanceId=s,c.object=this,t.push(c)}$u.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(r*this.count),r,this.count,Ml,$i));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xm=new I,g2=new I,v2=new ht,Pr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xm.subVectors(i,t).cross(g2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xm),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v2.getNormalMatrix(e),r=this.coplanarPoint(xm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Na=new qn,ju=new I,ml=class{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,a=new Pr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ur){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],v=r[10],p=r[11],m=r[12],M=r[13],y=r[14],x=r[15];if(i[0].setComponents(c-s,f-l,p-d,x-m).normalize(),i[1].setComponents(c+s,f+l,p+d,x+m).normalize(),i[2].setComponents(c+a,f+h,p+g,x+M).normalize(),i[3].setComponents(c-a,f-h,p-g,x-M).normalize(),i[4].setComponents(c-o,f-u,p-v,x-y).normalize(),t===Ur)i[5].setComponents(c+o,f+u,p+v,x+y).normalize();else if(t===Rc)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Na)}intersectsSprite(e){return Na.center.set(0,0,0),Na.radius=.7071067811865476,Na.applyMatrix4(e.matrixWorld),this.intersectsSphere(Na)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ju.x=r.normal.x>0?e.max.x:e.min.x,ju.y=r.normal.y>0?e.max.y:e.min.y,ju.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ju)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ws=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gf=new I,vf=new I,kv=new qe,Tc=new la,Ju=new qn,ym=new I,Vv=new I,Ss=class extends zt{constructor(e=new It,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)gf.fromBufferAttribute(t,r-1),vf.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=gf.distanceTo(vf);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ju.copy(i.boundingSphere),Ju.applyMatrix4(r),Ju.radius+=s,e.ray.intersectsSphere(Ju)===!1)return;kv.copy(r).invert(),Tc.copy(e.ray).applyMatrix4(kv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=l){let m=h.getX(v),M=h.getX(v+1),y=Qu(this,e,Tc,c,m,M,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Qu(this,e,Tc,c,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=l){let m=Qu(this,e,Tc,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Qu(this,e,Tc,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qu(n,e,t,i,r,s,a){let o=n.geometry.attributes.position;if(gf.fromBufferAttribute(o,r),vf.fromBufferAttribute(o,s),t.distanceSqToSegment(gf,vf,ym,Vv)>i)return;ym.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ym);if(!(l<e.near||l>e.far))return{distance:l,point:Vv.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Gv=new I,Hv=new I,qa=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Gv.fromBufferAttribute(t,r),Hv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Gv.distanceTo(Hv);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zc=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gl=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wv=new qe,Pm=new la,ef=new qn,tf=new I,kc=class extends zt{constructor(e=new It,t=new gl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ef.copy(i.boundingSphere),ef.applyMatrix4(r),ef.radius+=s,e.ray.intersectsSphere(ef)===!1)return;Wv.copy(r).invert(),Pm.copy(e.ray).applyMatrix4(Wv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let p=l.getX(g);tf.fromBufferAttribute(u,p),Xv(tf,p,c,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)tf.fromBufferAttribute(u,g),Xv(tf,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xv(n,e,t,i,r,s,a){let o=Pm.distanceSqToPoint(n);if(o<t){let c=new I;Pm.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vc=class extends Ln{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Fn,this.minFilter=Fn,this.generateMipmaps=!1,this.needsUpdate=!0}};var yi=class extends Ln{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ya=class extends Ln{constructor(e,t,i,r,s,a,o,c,l,h=Oa){if(h!==Oa&&h!==ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oa&&(i=ua),i===void 0&&h===ka&&(i=ro),super(null,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xf=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Ne:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],s=[],a=[],o=new I,c=new qe;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(pt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function r0(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var nf=new I,_m=new r0,Mm=new r0,bm=new r0,Za=class extends xf{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(nf.subVectors(r[0],r[1]).add(r[0]),l=nf);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(nf.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),_m.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,p),Mm.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,p),bm.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(_m.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Mm.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bm.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(_m.calc(c),Mm.calc(c),bm.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Zi=class n extends It{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],p=i/2,m=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function M(){let x=new I,T=new I,w=0,S=(t-e)/i;for(let A=0;A<=s;A++){let _=[],b=A/s,R=b*(t-e)+e;for(let B=0;B<=r;B++){let U=B/r,F=U*c+o,W=Math.sin(F),V=Math.cos(F);T.x=R*W,T.y=-b*i+p,T.z=R*V,u.push(T.x,T.y,T.z),x.set(W,S,V).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-b),_.push(g++)}v.push(_)}for(let A=0;A<r;A++)for(let _=0;_<s;_++){let b=v[_][A],R=v[_+1][A],B=v[_+1][A+1],U=v[_][A+1];(e>0||_!==0)&&(h.push(b,R,U),w+=3),(t>0||_!==s-1)&&(h.push(R,B,U),w+=3)}l.addGroup(m,w,0),m+=w}function y(x){let T=g,w=new Ne,S=new I,A=0,_=x===!0?e:t,b=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let B=0;B<=r;B++){let F=B/r*c+o,W=Math.cos(F),V=Math.sin(F);S.x=_*V,S.y=p*b,S.z=_*W,u.push(S.x,S.y,S.z),f.push(0,b,0),w.x=W*.5+.5,w.y=V*.5*b+.5,d.push(w.x,w.y),g++}for(let B=0;B<r;B++){let U=T+B,F=R+B;x===!0?h.push(F,F+1,U):h.push(F+1,F,U),A+=3}l.addGroup(m,A,x===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class n extends Zi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gc=class n extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(s.slice(),3)),this.setAttribute("uv",new bt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new I,x=new I,T=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],x),d(t[w+2],T),c(y,x,T,M)}function c(M,y,x,T){let w=T+1,S=[];for(let A=0;A<=w;A++){S[A]=[];let _=M.clone().lerp(x,A/w),b=y.clone().lerp(x,A/w),R=w-A;for(let B=0;B<=R;B++)B===0&&A===w?S[A][B]=_:S[A][B]=_.clone().lerp(b,B/R)}for(let A=0;A<w;A++)for(let _=0;_<2*(w-A)-1;_++){let b=Math.floor(_/2);_%2===0?(f(S[A][b+1]),f(S[A+1][b]),f(S[A][b])):(f(S[A][b+1]),f(S[A+1][b+1]),f(S[A+1][b]))}}function l(M){let y=new I;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(M),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let M=new I;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];let x=p(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let y=a[M+0],x=a[M+2],T=a[M+4],w=Math.max(y,x,T),S=Math.min(y,x,T);w>.9&&S<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,y){let x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let M=new I,y=new I,x=new I,T=new I,w=new Ne,S=new Ne,A=new Ne;for(let _=0,b=0;_<s.length;_+=9,b+=6){M.set(s[_+0],s[_+1],s[_+2]),y.set(s[_+3],s[_+4],s[_+5]),x.set(s[_+6],s[_+7],s[_+8]),w.set(a[b+0],a[b+1]),S.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),T.copy(M).add(y).add(x).divideScalar(3);let R=p(T);v(w,b+0,M,R),v(S,b+2,y,R),v(A,b+4,x,R)}}function v(M,y,x,T){T<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var rf=new I,sf=new I,wm=new I,af=new Lr,Hc=class extends It{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(al*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:p,c:m}=af;if(v.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),af.getNormal(wm),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let y=(M+1)%3,x=u[M],T=u[y],w=af[h[M]],S=af[h[y]],A=`${x}_${T}`,_=`${T}_${x}`;_ in f&&f[_]?(wm.dot(f[_].normal)<=s&&(d.push(w.x,w.y,w.z),d.push(S.x,S.y,S.z)),f[_]=null):A in f||(f[A]={index0:l[M],index1:l[y],normal:wm.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:p}=f[g];rf.fromBufferAttribute(o,v),sf.fromBufferAttribute(o,p),d.push(rf.x,rf.y,rf.z),d.push(sf.x,sf.y,sf.z)}this.setAttribute("position",new bt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Wc=class n extends Gc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xc=class n extends Gc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},an=class n extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let M=m*f-a;for(let y=0;y<l;y++){let x=y*u-s;g.push(x,-M,0),v.push(0,0,1),p.push(y/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let y=M+l*m,x=M+l*(m+1),T=M+1+l*(m+1),w=M+1+l*m;d.push(y,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$a=class n extends It{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/r,d=new I,g=new Ne;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let m=s+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){let p=v*(i+1);for(let m=0;m<i;m++){let M=m+p,y=M,x=M+i+1,T=M+i+2,w=M+1;o.push(y,x,w),o.push(x,T,w)}}this.setIndex(o),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fi=class n extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,f=new I,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let M=[],y=m/i,x=0;m===0&&a===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(w+x,1-y),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let y=h[m][M+1],x=h[m][M],T=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&d.push(y,x,w),(m!==i-1||c<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class n extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let v=g/r*s,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,M=(r+1)*d+g;a.push(v,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fi=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qc=class extends ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yf=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_f=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function of(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function x2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function y2(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function qv(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=n[o+c]}return r}function Yx(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}var As=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mf=class extends As{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Em,endingEnd:Em}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cm:s=e,o=2*t-i;break;case Rm:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cm:a=e,c=2*i-t;break;case Rm:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,M=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let T=0;T!==o;++T)s[T]=m*a[h+T]+M*a[l+T]+y*a[c+T]+x*a[u+T];return s}},bf=class extends As{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},wf=class extends As{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=of(t,this.TimeBufferType),this.values=of(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:of(e.times,Array),values:of(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case lf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return lf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&x2(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lf,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Ga;var Es=class extends Oi{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Va;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Oi{};Zc.prototype.ValueTypeName="color";var Nr=class extends Oi{};Nr.prototype.ValueTypeName="number";var Sf=class extends As{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Tt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Fr=class extends Oi{InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Oi{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Va;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Oi{};Or.prototype.ValueTypeName="vector";var Kc=class{constructor(e="",t=-1,i=[],r=Rx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=fr(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(M2(i[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Oi.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=y2(c);c=qv(c,1,h),l=qv(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Nr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,v){if(d.length!==0){let p=[],m=[];Yx(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let p=[],m=[];for(let M=0;M!==f[g].morphTargets.length;++M){let y=f[g];p.push(y.time),m.push(y.morphTarget===v?1:0)}r.push(new Nr(".morphTargetInfluence["+v+"]",p,m))}c=d.length*a}else{let d=".bones["+t[u].name+"]";i(Or,d+".position",f,"pos",r),i(Fr,d+".quaternion",f,"rot",r),i(Or,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Nr;case"vector":case"vector2":case"vector3":case"vector4":return Or;case"color":return Zc;case"quaternion":return Fr;case"bool":case"boolean":return Es;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function M2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_2(n.type);if(n.times===void 0){let t=[],i=[];Yx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ys={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Tf=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Zx=new Tf,Br=class{constructor(e){this.manager=e!==void 0?e:Zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs={},Lm=class extends Error{constructor(e,t){super(e),this.response=t}},vl=class extends Br{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ys.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:i,onError:r});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=vs[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){M();function M(){u.read().then(({done:y,value:x})=>{if(y)m.close();else{v+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,S=h.length;w<S;w++){let A=h[w];A.onProgress&&A.onProgress(T)}m.enqueue(x),M()}},y=>{m.error(y)})}}});return new Response(p)}else throw new Lm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ys.add(e,l);let h=vs[e];delete vs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=vs[e];if(h===void 0)throw this.manager.itemError(e),l;delete vs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Af=class extends Br{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ys.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=cl("img");function c(){h(),ys.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ja=class extends Br{constructor(e){super(e)}load(e,t,i,r){let s=new Ln,a=new Af(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ja=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$c=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sm=new qe,Yv=new I,Zv=new I,jc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yv),Zv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zv),t.updateMatrixWorld(),Sm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sm),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dm=class extends jc{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ha*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jc=class extends Ja{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Dm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kv=new qe,Ac=new I,Tm=new I,Um=class extends jc{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ac.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ac),Tm.copy(i.position),Tm.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Tm),i.updateMatrixWorld(),r.makeTranslation(-Ac.x,-Ac.y,-Ac.z),Kv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kv)}},Qa=class extends Ja{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pr=class extends Uc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nm=class extends jc{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Nm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Is=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qc=class extends Br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ys.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ys.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),ys.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ys.add(e,c),s.manager.itemStart(e)}};var Ef=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},eh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$v(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$v();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $v(){return performance.now()}var s0="\\[\\]\\.:\\/",b2=new RegExp("["+s0+"]","g"),a0="[^"+s0+"]",w2="[^"+s0.replace("\\.","")+"]",S2=/((?:WC+[\/:])*)/.source.replace("WC",a0),T2=/(WCOD+)?/.source.replace("WCOD",w2),A2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",a0),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",a0),C2=new RegExp("^"+S2+T2+A2+E2+"$"),R2=["material","materials","bones","map"],Fm=class{constructor(e,t,i){let r=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b2,"")}static parseTrackName(e){let t=C2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);R2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Fm;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yR=new Float32Array(1);var jv=new qe,th=class{constructor(e,t,i=0,r=1/0){this.ray=new la(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jv),this}intersectObject(e,t=!0,i=[]){return Om(e,this,i,t),i.sort(Jv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Om(e[r],this,i,t);return i.sort(Jv),i}};function Jv(n,e){return n.distance-e.distance}function Om(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Om(s[a],e,t,!0)}}function o0(n,e,t,i){let r=I2(i);switch(t){case Ym:return n*e;case Km:return n*e;case $m:return n*e*2;case Ml:return n*e/r.components*r.byteLength;case Vf:return n*e/r.components*r.byteLength;case rh:return n*e*2/r.components*r.byteLength;case Gf:return n*e*2/r.components*r.byteLength;case Zm:return n*e*3/r.components*r.byteLength;case Mi:return n*e*4/r.components*r.byteLength;case Hf:return n*e*4/r.components*r.byteLength;case sh:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xf:case Yf:return Math.max(n,16)*Math.max(e,8)/4;case Wf:case qf:return Math.max(n,8)*Math.max(e,8)/2;case Zf:case Kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $f:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ld:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ch:case ud:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jm:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pd:case md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I2(n){switch(n){case Ki:case Wm:return{byteLength:1,components:1};case _l:case Xm:case kr:return{byteLength:2,components:1};case zf:case kf:return{byteLength:2,components:4};case ua:case Bf:case $i:return{byteLength:4,components:1};case qm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function xy(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function L2(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var D2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U2=`#ifdef USE_ALPHAHASH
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
#endif`,N2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z2=`#ifdef USE_AOMAP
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
#endif`,k2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V2=`#ifdef USE_BATCHING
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
#endif`,G2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q2=`#ifdef USE_IRIDESCENCE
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
#endif`,Y2=`#ifdef USE_BUMPMAP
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
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ew=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nw=`#define PI 3.141592653589793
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
} // validated`,iw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rw=`vec3 transformedNormal = objectNormal;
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
#endif`,sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ow=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cw="gl_FragColor = linearToOutputTexel( gl_FragColor );",hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uw=`#ifdef USE_ENVMAP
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
#endif`,fw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dw=`#ifdef USE_ENVMAP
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
#endif`,pw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mw=`#ifdef USE_ENVMAP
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
#endif`,gw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_w=`#ifdef USE_GRADIENTMAP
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
}`,Mw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sw=`uniform bool receiveShadow;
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
#endif`,Tw=`#ifdef USE_ENVMAP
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
#endif`,Aw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ew=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iw=`PhysicalMaterial material;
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
#endif`,Pw=`struct PhysicalMaterial {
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
}`,Lw=`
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
#endif`,Dw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nw=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fw=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ow=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gw=`#if defined( USE_POINTS_UV )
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
#endif`,Hw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ww=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zw=`#ifdef USE_MORPHTARGETS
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
#endif`,Kw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$w=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tS=`#ifdef USE_NORMALMAP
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
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vS=`float getShadowMask() {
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
}`,xS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,_S=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,bS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DS=`uniform sampler2D t2D;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
}`,kS=`#define DISTANCE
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
}`,VS=`#define DISTANCE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WS=`uniform float scale;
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,ZS=`#define LAMBERT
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
}`,KS=`#define LAMBERT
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
}`,$S=`#define MATCAP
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
}`,jS=`#define MATCAP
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
}`,JS=`#define NORMAL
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
}`,QS=`#define NORMAL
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
}`,eT=`#define PHONG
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
}`,tT=`#define PHONG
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
}`,nT=`#define STANDARD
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
}`,iT=`#define STANDARD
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
}`,rT=`#define TOON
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
}`,sT=`#define TOON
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
}`,aT=`uniform float size;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 color;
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
}`,hT=`uniform float rotation;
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
}`,uT=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:D2,alphahash_pars_fragment:U2,alphamap_fragment:N2,alphamap_pars_fragment:F2,alphatest_fragment:O2,alphatest_pars_fragment:B2,aomap_fragment:z2,aomap_pars_fragment:k2,batching_pars_vertex:V2,batching_vertex:G2,begin_vertex:H2,beginnormal_vertex:W2,bsdfs:X2,iridescence_fragment:q2,bumpmap_pars_fragment:Y2,clipping_planes_fragment:Z2,clipping_planes_pars_fragment:K2,clipping_planes_pars_vertex:$2,clipping_planes_vertex:j2,color_fragment:J2,color_pars_fragment:Q2,color_pars_vertex:ew,color_vertex:tw,common:nw,cube_uv_reflection_fragment:iw,defaultnormal_vertex:rw,displacementmap_pars_vertex:sw,displacementmap_vertex:aw,emissivemap_fragment:ow,emissivemap_pars_fragment:lw,colorspace_fragment:cw,colorspace_pars_fragment:hw,envmap_fragment:uw,envmap_common_pars_fragment:fw,envmap_pars_fragment:dw,envmap_pars_vertex:pw,envmap_physical_pars_fragment:Tw,envmap_vertex:mw,fog_vertex:gw,fog_pars_vertex:vw,fog_fragment:xw,fog_pars_fragment:yw,gradientmap_pars_fragment:_w,lightmap_pars_fragment:Mw,lights_lambert_fragment:bw,lights_lambert_pars_fragment:ww,lights_pars_begin:Sw,lights_toon_fragment:Aw,lights_toon_pars_fragment:Ew,lights_phong_fragment:Cw,lights_phong_pars_fragment:Rw,lights_physical_fragment:Iw,lights_physical_pars_fragment:Pw,lights_fragment_begin:Lw,lights_fragment_maps:Dw,lights_fragment_end:Uw,logdepthbuf_fragment:Nw,logdepthbuf_pars_fragment:Fw,logdepthbuf_pars_vertex:Ow,logdepthbuf_vertex:Bw,map_fragment:zw,map_pars_fragment:kw,map_particle_fragment:Vw,map_particle_pars_fragment:Gw,metalnessmap_fragment:Hw,metalnessmap_pars_fragment:Ww,morphinstance_vertex:Xw,morphcolor_vertex:qw,morphnormal_vertex:Yw,morphtarget_pars_vertex:Zw,morphtarget_vertex:Kw,normal_fragment_begin:$w,normal_fragment_maps:jw,normal_pars_fragment:Jw,normal_pars_vertex:Qw,normal_vertex:eS,normalmap_pars_fragment:tS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:sS,opaque_fragment:aS,packing:oS,premultiplied_alpha_fragment:lS,project_vertex:cS,dithering_fragment:hS,dithering_pars_fragment:uS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:dS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:vS,skinbase_vertex:xS,skinning_pars_vertex:yS,skinning_vertex:_S,skinnormal_vertex:MS,specularmap_fragment:bS,specularmap_pars_fragment:wS,tonemapping_fragment:SS,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:ES,uv_pars_fragment:CS,uv_pars_vertex:RS,uv_vertex:IS,worldpos_vertex:PS,background_vert:LS,background_frag:DS,backgroundCube_vert:US,backgroundCube_frag:NS,cube_vert:FS,cube_frag:OS,depth_vert:BS,depth_frag:zS,distanceRGBA_vert:kS,distanceRGBA_frag:VS,equirect_vert:GS,equirect_frag:HS,linedashed_vert:WS,linedashed_frag:XS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:ZS,meshlambert_frag:KS,meshmatcap_vert:$S,meshmatcap_frag:jS,meshnormal_vert:JS,meshnormal_frag:QS,meshphong_vert:eT,meshphong_frag:tT,meshphysical_vert:nT,meshphysical_frag:iT,meshtoon_vert:rT,meshtoon_frag:sT,points_vert:aT,points_frag:oT,shadow_vert:lT,shadow_frag:cT,sprite_vert:hT,sprite_frag:uT},me={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Vr={basic:{uniforms:pi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:pi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Me(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:pi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:pi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:pi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Me(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:pi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:pi([me.points,me.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:pi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:pi([me.common,me.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:pi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:pi([me.sprite,me.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:pi([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:pi([me.lights,me.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Vr.physical={uniforms:pi([Vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var gd={r:0,b:0,g:0},ao=new vn,fT=new qe;function dT(n,e,t,i,r,s,a){let o=new Me(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,T=g(y);T===null?m(o,c):T&&T.isColor&&(m(T,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===ih)?(h===void 0&&(h=new nt(new Ai(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:so(Vr.backgroundCube.uniforms),vertexShader:Vr.backgroundCube.vertexShader,fragmentShader:Vr.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ao.copy(x.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fT.makeRotationFromEuler(ao)),h.material.toneMapped=Mt.getTransfer(T.colorSpace)!==$t,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new nt(new an(2,2),new Ft({name:"BackgroundMaterial",uniforms:so(Vr.background.uniforms),vertexShader:Vr.background.vertexShader,fragmentShader:Vr.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(T.colorSpace)!==$t,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(gd,i0(n)),i.buffers.color.setClear(gd.r,gd.g,gd.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(o,c)},render:v,addToRenderList:p,dispose:M}}function pT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(b,R,B,U,F){let W=!1,V=u(U,B,R);s!==V&&(s=V,l(s.object)),W=d(b,U,B,F),W&&g(b,U,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(b,R,B,U),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,R,B){let U=B.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let W=F[R.id];W===void 0&&(W={},F[R.id]=W);let V=W[U];return V===void 0&&(V=f(c()),W[U]=V),V}function f(b){let R=[],B=[],U=[];for(let F=0;F<t;F++)R[F]=0,B[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,R,B,U){let F=s.attributes,W=R.attributes,V=0,X=B.getAttributes();for(let q in X)if(X[q].location>=0){let ie=F[q],he=W[q];if(he===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(b,R,B,U){let F={},W=R.attributes,V=0,X=B.getAttributes();for(let q in X)if(X[q].location>=0){let ie=W[q];ie===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),F[q]=he,V++}s.attributes=F,s.attributesNum=V,s.index=U}function v(){let b=s.newAttributes;for(let R=0,B=b.length;R<B;R++)b[R]=0}function p(b){m(b,0)}function m(b,R){let B=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;B[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),F[b]!==R&&(n.vertexAttribDivisor(b,R),F[b]=R)}function M(){let b=s.newAttributes,R=s.enabledAttributes;for(let B=0,U=R.length;B<U;B++)R[B]!==b[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function y(b,R,B,U,F,W,V){V===!0?n.vertexAttribIPointer(b,R,B,F,W):n.vertexAttribPointer(b,R,B,U,F,W)}function x(b,R,B,U){v();let F=U.attributes,W=B.getAttributes(),V=R.defaultAttributeValues;for(let X in W){let q=W[X];if(q.location>=0){let Z=F[X];if(Z===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let ie=Z.normalized,he=Z.itemSize,Oe=e.get(Z);if(Oe===void 0)continue;let Be=Oe.buffer,z=Oe.type,j=Oe.bytesPerElement,re=z===n.INT||z===n.UNSIGNED_INT||Z.gpuType===Bf;if(Z.isInterleavedBufferAttribute){let J=Z.data,pe=J.stride,ve=Z.offset;if(J.isInstancedInterleavedBuffer){for(let Se=0;Se<q.locationSize;Se++)m(q.location+Se,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Se=0;Se<q.locationSize;Se++)p(q.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Se=0;Se<q.locationSize;Se++)y(q.location+Se,he/q.locationSize,z,ie,pe*j,(ve+he/q.locationSize*Se)*j,re)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<q.locationSize;J++)m(q.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<q.locationSize;J++)p(q.location+J);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let J=0;J<q.locationSize;J++)y(q.location+J,he/q.locationSize,z,ie,he*j,he/q.locationSize*J*j,re)}}else if(V!==void 0){let ie=V[X];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(q.location,ie);break;case 3:n.vertexAttrib3fv(q.location,ie);break;case 4:n.vertexAttrib4fv(q.location,ie);break;default:n.vertexAttrib1fv(q.location,ie)}}}}M()}function T(){A();for(let b in i){let R=i[b];for(let B in R){let U=R[B];for(let F in U)h(U[F].object),delete U[F];delete R[B]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let B in R){let U=R[B];for(let F in U)h(U[F].object),delete U[F];delete R[B]}delete i[b.id]}function S(b){for(let R in i){let B=i[R];if(B[b.id]===void 0)continue;let U=B[b.id];for(let F in U)h(U[F].object),delete U[F];delete B[b.id]}}function A(){_(),a=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function mT(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Mi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let A=S===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ki&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==$i&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function vT(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Pr,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):l();else{let M=s?0:i,y=M*4,x=m.clippingState||null;c.value=x,x=h(g,f,y,d);for(let T=0;T!==y;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function xT(n){let e=new WeakMap;function t(a,o){return o===xl?a.mapping=to:o===Ff&&(a.mapping=no),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xl||o===Ff)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new mf(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Sl=4,Kx=[.125,.215,.35,.446,.526,.582],co=20,l0=new pr,$x=new Me,c0=null,h0=0,u0=0,f0=!1,lo=(1+Math.sqrt(5))/2,wl=1/lo,jx=[new I(-lo,wl,0),new I(lo,wl,0),new I(-wl,0,lo),new I(wl,0,lo),new I(0,lo,-wl),new I(0,lo,wl),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],yT=new I,yd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=yT}=s;c0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ey(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(c0,h0,u0),this._renderer.xr.enabled=f0,e.scissorTest=!1,vd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),c0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:kr,format:Mi,colorSpace:ni,depthBuffer:!1},r=Jx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jx(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_T(s)),this._blurMaterial=MT(s,e,t)}return r}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,l0)}_sceneToCubeUV(e,t,i,r,s){let c=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($x),u.toneMapping=Ls,u.autoClear=!1;let g=new At({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),v=new nt(new Ai,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy($x),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let x=this._cubeSize;vd(r,y*x,M>2?x:0,x,x),u.setRenderTarget(r),p&&u.render(v,c),u.render(e,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===to||e.mapping===no;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ey()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qx());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;vd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,l0)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jx[(r-s-1)%jx.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*co-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):co;p>co&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${co}`);let m=[],M=0;for(let S=0;S<co;++S){let A=S/v,_=Math.exp(-A*A/2);m.push(_),S===0?M+=_:S<p&&(M+=2*_)}for(let S=0;S<m.length;S++)m[S]=m[S]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let x=this._sizeLods[r],T=3*x*(r>y-Sl?r-y+Sl:0),w=4*(this._cubeSize-x);vd(t,T,w,3*x,2*x),c.setRenderTarget(t),c.render(u,l0)}};function _T(n){let e=[],t=[],i=[],r=n,s=n-Sl+1+Kx.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Sl?c=Kx[a-n+Sl-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,M=new Float32Array(v*g*d),y=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let w=0;w<d;w++){let S=w%3*2/3-1,A=w>2?0:-1,_=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];M.set(_,v*g*w),y.set(f,p*g*w);let b=[w,w,w,w,w,w];x.set(b,m*g*w)}let T=new It;T.setAttribute("position",new vt(M,v)),T.setAttribute("uv",new vt(y,p)),T.setAttribute("faceIndex",new vt(x,m)),e.push(T),r>Sl&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jx(n,e,t){let i=new Ti(n,e,t);return i.texture.mapping=ih,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vd(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function MT(n,e,t){let i=new Float32Array(co),r=new I(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:b0(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Qx(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:b0(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function ey(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:b0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function b0(){return`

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
	`}function bT(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===xl||c===Ff,h=c===to||c===no;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new yd(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new yd(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function wT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&fa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ST(n,e,t,i){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let y=0,x=M.length;y<x;y+=3){let T=M[y+0],w=M[y+1],S=M[y+2];f.push(T,w,w,S,S,T)}}else if(g!==void 0){let M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let T=y+0,w=y+1,S=y+2;f.push(T,w,w,S,S,T)}}else return;let p=new(n0(f)?Dc:Lc)(f,1);p.version=v;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function TT(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function u(f,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*v[M];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function AT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ET(n,e,t){let i=new WeakMap,r=new xt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let _=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*u),S=new Ic(w,x,T,u);S.type=$i,S.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let R=p[b],B=m[b],U=M[b],F=x*T*4*b;for(let W=0;W<R.count;W++){let V=W*A;d===!0&&(r.fromBufferAttribute(R,W),w[F+V+0]=r.x,w[F+V+1]=r.y,w[F+V+2]=r.z,w[F+V+3]=0),g===!0&&(r.fromBufferAttribute(B,W),w[F+V+4]=r.x,w[F+V+5]=r.y,w[F+V+6]=r.z,w[F+V+7]=0),v===!0&&(r.fromBufferAttribute(U,W),w[F+V+8]=r.x,w[F+V+9]=r.y,w[F+V+10]=r.z,w[F+V+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:S,size:new Ne(x,T)},i.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function CT(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var yy=new Ln,ty=new Ya(1,1),_y=new Ic,My=new ul,by=new Nc,ny=[],iy=[],ry=new Float32Array(16),sy=new Float32Array(9),ay=new Float32Array(4);function Al(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ny[r];if(s===void 0&&(s=new Float32Array(r),ny[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function On(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Md(n,e){let t=iy[e];t===void 0&&(t=new Int32Array(e),iy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function RT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function PT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function LT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function DT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;ay.set(i),n.uniformMatrix2fv(this.addr,!1,ay),Bn(t,i)}}function UT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;sy.set(i),n.uniformMatrix3fv(this.addr,!1,sy),Bn(t,i)}}function NT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;ry.set(i),n.uniformMatrix4fv(this.addr,!1,ry),Bn(t,i)}}function FT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function OT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function BT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function zT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function kT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function VT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function GT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function HT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function WT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ty.compareFunction=Qm,s=ty):s=yy,t.setTexture2D(e||s,r)}function XT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||My,r)}function qT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||by,r)}function YT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_y,r)}function ZT(n){switch(n){case 5126:return RT;case 35664:return IT;case 35665:return PT;case 35666:return LT;case 35674:return DT;case 35675:return UT;case 35676:return NT;case 5124:case 35670:return FT;case 35667:case 35671:return OT;case 35668:case 35672:return BT;case 35669:case 35673:return zT;case 5125:return kT;case 36294:return VT;case 36295:return GT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return YT}}function KT(n,e){n.uniform1fv(this.addr,e)}function $T(n,e){let t=Al(e,this.size,2);n.uniform2fv(this.addr,t)}function jT(n,e){let t=Al(e,this.size,3);n.uniform3fv(this.addr,t)}function JT(n,e){let t=Al(e,this.size,4);n.uniform4fv(this.addr,t)}function QT(n,e){let t=Al(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eA(n,e){let t=Al(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tA(n,e){let t=Al(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nA(n,e){n.uniform1iv(this.addr,e)}function iA(n,e){n.uniform2iv(this.addr,e)}function rA(n,e){n.uniform3iv(this.addr,e)}function sA(n,e){n.uniform4iv(this.addr,e)}function aA(n,e){n.uniform1uiv(this.addr,e)}function oA(n,e){n.uniform2uiv(this.addr,e)}function lA(n,e){n.uniform3uiv(this.addr,e)}function cA(n,e){n.uniform4uiv(this.addr,e)}function hA(n,e,t){let i=this.cache,r=e.length,s=Md(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yy,s[a])}function uA(n,e,t){let i=this.cache,r=e.length,s=Md(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||My,s[a])}function fA(n,e,t){let i=this.cache,r=e.length,s=Md(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||by,s[a])}function dA(n,e,t){let i=this.cache,r=e.length,s=Md(t,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_y,s[a])}function pA(n){switch(n){case 5126:return KT;case 35664:return $T;case 35665:return jT;case 35666:return JT;case 35674:return QT;case 35675:return eA;case 35676:return tA;case 5124:case 35670:return nA;case 35667:case 35671:return iA;case 35668:case 35672:return rA;case 35669:case 35673:return sA;case 5125:return aA;case 36294:return oA;case 36295:return lA;case 36296:return cA;case 35678:case 36198:case 36298:case 36306:case 35682:return hA;case 35679:case 36299:case 36307:return uA;case 35680:case 36300:case 36308:case 36293:return fA;case 36289:case 36303:case 36311:case 36292:return dA}}var p0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ZT(t.type)}},m0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pA(t.type)}},g0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},d0=/(\w+)(\])?(\[|\.)?/g;function oy(n,e){n.seq.push(e),n.map[e.id]=e}function mA(n,e,t){let i=n.name,r=i.length;for(d0.lastIndex=0;;){let s=d0.exec(i),a=d0.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){oy(t,l===void 0?new p0(o,n,e):new m0(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new g0(o),oy(t,u)),t=u}}}var Tl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);mA(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function ly(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gA=37297,vA=0;function xA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var cy=new ht;function yA(n){Mt._getMatrix(cy,Mt.workingColorSpace,n);let e=`mat3( ${cy.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Cc:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+xA(n.getShaderSource(e),a)}else return r}function _A(n,e){let t=yA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function MA(n,e){let t;switch(e){case Mx:t="Linear";break;case bx:t="Reinhard";break;case wx:t="Cineon";break;case Sx:t="ACESFilmic";break;case Ax:t="AgX";break;case Ex:t="Neutral";break;case Tx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xd=new I;function bA(){Mt.getLuminanceCoefficients(xd);let n=xd.x.toFixed(4),e=xd.y.toFixed(4),t=xd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fh).join(`
`)}function SA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function TA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fh(n){return n!==""}function uy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AA=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(n){return n.replace(AA,CA)}var EA=new Map;function CA(n,e){let t=mt[e];if(t===void 0){let i=EA.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return v0(t)}var RA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dy(n){return n.replace(RA,IA)}function IA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function py(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function PA(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zr&&(e="SHADOWMAP_TYPE_VSM"),e}function LA(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case ih:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DA(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function UA(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case yx:e="ENVMAP_BLENDING_MIX";break;case _x:e="ENVMAP_BLENDING_ADD";break}return e}function NA(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function FA(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=PA(t),l=LA(t),h=DA(t),u=UA(t),f=NA(t),d=wA(t),g=SA(s),v=r.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fh).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fh).join(`
`),m.length>0&&(m+=`
`)):(p=[py(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fh).join(`
`),m=[py(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?MA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,_A("linearToOutputTexel",t.outputColorSpace),bA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fh).join(`
`)),a=v0(a),a=uy(a,t),a=fy(a,t),o=v0(o),o=uy(o,t),o=fy(o,t),a=dy(a),o=dy(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===e0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===e0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+p+a,x=M+m+o,T=ly(r,r.VERTEX_SHADER,y),w=ly(r,r.FRAGMENT_SHADER,x);r.attachShader(v,T),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(R){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(v).trim(),U=r.getShaderInfoLog(T).trim(),F=r.getShaderInfoLog(w).trim(),W=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,w);else{let X=hy(r,T,"vertex"),q=hy(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||F==="")&&(V=!1);V&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}r.deleteShader(T),r.deleteShader(w),A=new Tl(r,v),_=TA(r,v)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,gA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var OA=0,x0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new y0(e),t.set(e,i)),i}},y0=class{constructor(e){this.id=OA++,this.code=e,this.usedTimes=0}};function BA(n,e,t,i,r,s,a){let o=new fl,c=new x0,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,B,U){let F=B.fog,W=U.geometry,V=_.isMeshStandardMaterial?B.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),q=X&&X.mapping===ih?X.image.height:null,Z=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=ie!==void 0?ie.length:0,Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let Be,z,j,re;if(Z){let Zt=Vr[Z];Be=Zt.vertexShader,z=Zt.fragmentShader}else Be=_.vertexShader,z=_.fragmentShader,c.update(_),j=c.getVertexShaderID(_),re=c.getFragmentShaderID(_);let J=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),ve=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,st=!!_.map,ft=!!_.matcap,Qe=!!X,N=!!_.aoMap,Wn=!!_.lightMap,ct=!!_.bumpMap,yt=!!_.normalMap,Ge=!!_.displacementMap,Yt=!!_.emissiveMap,He=!!_.metalnessMap,L=!!_.roughnessMap,E=_.anisotropy>0,Y=_.clearcoat>0,se=_.dispersion>0,oe=_.iridescence>0,ne=_.sheen>0,We=_.transmission>0,be=E&&!!_.anisotropyMap,Ie=Y&&!!_.clearcoatMap,Dt=Y&&!!_.clearcoatNormalMap,ue=Y&&!!_.clearcoatRoughnessMap,Le=oe&&!!_.iridescenceMap,tt=oe&&!!_.iridescenceThicknessMap,at=ne&&!!_.sheenColorMap,De=ne&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,dt=!!_.specularColorMap,nn=!!_.specularIntensityMap,k=We&&!!_.transmissionMap,ye=We&&!!_.thicknessMap,Q=!!_.gradientMap,ae=!!_.alphaMap,Te=_.alphaTest>0,we=!!_.alphaHash,ut=!!_.extensions,pn=Ls;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pn=n.toneMapping);let li={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:z,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ni,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:ft,envMap:Qe,envMapMode:Qe&&X.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:Wn,bumpMap:ct,normalMap:yt,displacementMap:f&&Ge,emissiveMap:Yt,normalMapObjectSpace:yt&&_.normalMapType===Lx,normalMapTangentSpace:yt&&_.normalMapType===uh,metalnessMap:He,roughnessMap:L,anisotropy:E,anisotropyMap:be,clearcoat:Y,clearcoatMap:Ie,clearcoatNormalMap:Dt,clearcoatRoughnessMap:ue,dispersion:se,iridescence:oe,iridescenceMap:Le,iridescenceThicknessMap:tt,sheen:ne,sheenColorMap:at,sheenRoughnessMap:De,specularMap:Rt,specularColorMap:dt,specularIntensityMap:nn,transmission:We,transmissionMap:k,thicknessMap:ye,gradientMap:Q,opaque:_.transparent===!1&&_.blending===Ba&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:Te,alphaHash:we,combine:_.combine,mapUv:st&&v(_.map.channel),aoMapUv:N&&v(_.aoMap.channel),lightMapUv:Wn&&v(_.lightMap.channel),bumpMapUv:ct&&v(_.bumpMap.channel),normalMapUv:yt&&v(_.normalMap.channel),displacementMapUv:Ge&&v(_.displacementMap.channel),emissiveMapUv:Yt&&v(_.emissiveMap.channel),metalnessMapUv:He&&v(_.metalnessMap.channel),roughnessMapUv:L&&v(_.roughnessMap.channel),anisotropyMapUv:be&&v(_.anisotropyMap.channel),clearcoatMapUv:Ie&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(_.sheenRoughnessMap.channel),specularMapUv:Rt&&v(_.specularMap.channel),specularColorMapUv:dt&&v(_.specularColorMap.channel),specularIntensityMapUv:nn&&v(_.specularIntensityMap.channel),transmissionMapUv:k&&v(_.transmissionMap.channel),thicknessMapUv:ye&&v(_.thicknessMap.channel),alphaMapUv:ae&&v(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(st||ae),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pn,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===$t,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return li.vertexUv1s=l.has(1),li.vertexUv2s=l.has(2),li.vertexUv3s=l.has(3),l.clear(),li}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(M(b,_),y(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function y(_,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){let b=g[_.type],R;if(b){let B=Vr[b];R=Xx.clone(B.uniforms)}else R=_.uniforms;return R}function T(_,b){let R;for(let B=0,U=h.length;B<U;B++){let F=h[B];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new FA(n,b,_,s),h.push(R)),R}function w(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:A}}function zA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function kA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gy(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,f,d,g,v,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function o(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||kA),i.length>1&&i.sort(f||my),r.length>1&&r.sort(f||my)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function VA(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new gy,n.set(i,[a])):r>=s.length?(a=new gy,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function GA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Me};break;case"SpotLight":t={position:new I,direction:new I,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function HA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var WA=0;function XA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qA(n){let e=new GA,t=HA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let r=new I,s=new qe,a=new qe;function o(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,M=0,y=0,x=0,T=0,w=0,S=0;l.sort(XA);for(let _=0,b=l.length;_<b;_++){let R=l[_],B=R.color,U=R.intensity,F=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*U,u+=B.g*U,f+=B.b*U;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],U);S++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=R.shadow.matrix,M++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(B).multiplyScalar(U),V.distance=F,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[v]=V;let X=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,X.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,x++}v++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(B).multiplyScalar(U),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=V,p++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let X=R.shadow,q=t.get(R);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(U),V.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[m]=V,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=S,i.version=WA++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let y=l[m];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),u++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:i}}function vy(n){let e=new qA(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function YA(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new vy(n),e.set(r,[o])):s>=a.length?(o=new vy(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KA=`uniform sampler2D shadow_pass;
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
}`;function $A(n,e,t){let i=new ml,r=new Ne,s=new Ne,a=new xt,o=new yf({depthPacking:Px}),c=new _f,l={},h=t.maxTextureSize,u={[dr]:Tn,[Tn]:dr,[Et]:Et},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:ZA,fragmentShader:KA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zm;let m=this.type;this.render=function(w,S,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ps),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=m!==zr&&this.type===zr,F=m===zr&&this.type!==zr;for(let W=0,V=w.length;W<V;W++){let X=w[W],q=X.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let Z=q.getFrameExtents();if(r.multiply(Z),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,q.mapSize.y=s.y)),q.map===null||U===!0||F===!0){let he=this.type!==zr?{minFilter:Fn,magFilter:Fn}:{};q.map!==null&&q.map.dispose(),q.map=new Ti(r.x,r.y,he),q.map.texture.name=X.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ie=q.getViewportCount();for(let he=0;he<ie;he++){let Oe=q.getViewport(he);a.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),B.viewport(a),q.updateMatrices(X,he),i=q.getFrustum(),x(S,A,q.camera,X,this.type)}q.isPointLightShadow!==!0&&this.type===zr&&M(q,A),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(_,b,R)};function M(w,S){let A=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ti(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,A,d,v,null)}function y(w,S,A,_){let b=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let B=b.uuid,U=S.uuid,F=l[B];F===void 0&&(F={},l[B]=F);let W=F[U];W===void 0&&(W=b.clone(),F[U]=W,S.addEventListener("dispose",T)),b=W}if(b.visible=S.visible,b.wireframe=S.wireframe,_===zr?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=n.properties.get(b);B.light=A}return b}function x(w,S,A,_,b){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===zr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let U=e.update(w),F=w.material;if(Array.isArray(F)){let W=U.groups;for(let V=0,X=W.length;V<X;V++){let q=W[V],Z=F[q.materialIndex];if(Z&&Z.visible){let ie=y(w,Z,_,b);w.onBeforeShadow(n,w,S,A,U,ie,q),n.renderBufferDirect(A,null,U,ie,w,q),w.onAfterShadow(n,w,S,A,U,ie,q)}}}else if(F.visible){let W=y(w,F,_,b);w.onBeforeShadow(n,w,S,A,U,W,null),n.renderBufferDirect(A,null,U,W,w,null),w.onAfterShadow(n,w,S,A,U,W,null)}}let B=w.children;for(let U=0,F=B.length;U<F;U++)x(B[U],S,A,_,b)}function T(w){w.target.removeEventListener("dispose",T);for(let A in l){let _=l[A],b=w.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var jA={[Rf]:If,[Pf]:Uf,[Lf]:Nf,[za]:Df,[If]:Rf,[Uf]:Pf,[Nf]:Lf,[Df]:za};function JA(n,e){function t(){let k=!1,ye=new xt,Q=null,ae=new xt(0,0,0,0);return{setMask:function(Te){Q!==Te&&!k&&(n.colorMask(Te,Te,Te,Te),Q=Te)},setLocked:function(Te){k=Te},setClear:function(Te,we,ut,pn,li){li===!0&&(Te*=pn,we*=pn,ut*=pn),ye.set(Te,we,ut,pn),ae.equals(ye)===!1&&(n.clearColor(Te,we,ut,pn),ae.copy(ye))},reset:function(){k=!1,Q=null,ae.set(-1,0,0,0)}}}function i(){let k=!1,ye=!1,Q=null,ae=null,Te=null;return{setReversed:function(we){if(ye!==we){let ut=e.get("EXT_clip_control");ye?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);let pn=Te;Te=null,this.setClear(pn)}ye=we},getReversed:function(){return ye},setTest:function(we){we?J(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(we){Q!==we&&!k&&(n.depthMask(we),Q=we)},setFunc:function(we){if(ye&&(we=jA[we]),ae!==we){switch(we){case Rf:n.depthFunc(n.NEVER);break;case If:n.depthFunc(n.ALWAYS);break;case Pf:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Lf:n.depthFunc(n.EQUAL);break;case Df:n.depthFunc(n.GEQUAL);break;case Uf:n.depthFunc(n.GREATER);break;case Nf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=we}},setLocked:function(we){k=we},setClear:function(we){Te!==we&&(ye&&(we=1-we),n.clearDepth(we),Te=we)},reset:function(){k=!1,Q=null,ae=null,Te=null,ye=!1}}}function r(){let k=!1,ye=null,Q=null,ae=null,Te=null,we=null,ut=null,pn=null,li=null;return{setTest:function(Zt){k||(Zt?J(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Zt){ye!==Zt&&!k&&(n.stencilMask(Zt),ye=Zt)},setFunc:function(Zt,ar,hs){(Q!==Zt||ae!==ar||Te!==hs)&&(n.stencilFunc(Zt,ar,hs),Q=Zt,ae=ar,Te=hs)},setOp:function(Zt,ar,hs){(we!==Zt||ut!==ar||pn!==hs)&&(n.stencilOp(Zt,ar,hs),we=Zt,ut=ar,pn=hs)},setLocked:function(Zt){k=Zt},setClear:function(Zt){li!==Zt&&(n.clearStencil(Zt),li=Zt)},reset:function(){k=!1,ye=null,Q=null,ae=null,Te=null,we=null,ut=null,pn=null,li=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,M=null,y=null,x=null,T=null,w=null,S=new Me(0,0,0),A=0,_=!1,b=null,R=null,B=null,U=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=X>=2);let Z=null,ie={},he=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Be=new xt().fromArray(he),z=new xt().fromArray(Oe);function j(k,ye,Q,ae){let Te=new Uint8Array(4),we=n.createTexture();n.bindTexture(k,we),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<Q;ut++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(ye+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return we}let re={};re[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(za),ct(!1),yt(Bm),J(n.CULL_FACE),N(Ps);function J(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function pe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ve(k,ye){return u[k]!==ye?(n.bindFramebuffer(k,ye),u[k]=ye,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Se(k,ye){let Q=d,ae=!1;if(k){Q=f.get(ye),Q===void 0&&(Q=[],f.set(ye,Q));let Te=k.textures;if(Q.length!==Te.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let we=0,ut=Te.length;we<ut;we++)Q[we]=n.COLOR_ATTACHMENT0+we;Q.length=Te.length,ae=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ae=!0);ae&&n.drawBuffers(Q)}function st(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let ft={[oa]:n.FUNC_ADD,[nx]:n.FUNC_SUBTRACT,[ix]:n.FUNC_REVERSE_SUBTRACT};ft[rx]=n.MIN,ft[sx]=n.MAX;let Qe={[ax]:n.ZERO,[ox]:n.ONE,[lx]:n.SRC_COLOR,[cf]:n.SRC_ALPHA,[px]:n.SRC_ALPHA_SATURATE,[fx]:n.DST_COLOR,[hx]:n.DST_ALPHA,[cx]:n.ONE_MINUS_SRC_COLOR,[hf]:n.ONE_MINUS_SRC_ALPHA,[dx]:n.ONE_MINUS_DST_COLOR,[ux]:n.ONE_MINUS_DST_ALPHA,[mx]:n.CONSTANT_COLOR,[gx]:n.ONE_MINUS_CONSTANT_COLOR,[vx]:n.CONSTANT_ALPHA,[xx]:n.ONE_MINUS_CONSTANT_ALPHA};function N(k,ye,Q,ae,Te,we,ut,pn,li,Zt){if(k===Ps){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),k!==tx){if(k!==p||Zt!==_){if((m!==oa||x!==oa)&&(n.blendEquation(n.FUNC_ADD),m=oa,x=oa),Zt)switch(k){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFunc(n.ONE,n.ONE);break;case km:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case km:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,y=null,T=null,w=null,S.set(0,0,0),A=0,p=k,_=Zt}return}Te=Te||ye,we=we||Q,ut=ut||ae,(ye!==m||Te!==x)&&(n.blendEquationSeparate(ft[ye],ft[Te]),m=ye,x=Te),(Q!==M||ae!==y||we!==T||ut!==w)&&(n.blendFuncSeparate(Qe[Q],Qe[ae],Qe[we],Qe[ut]),M=Q,y=ae,T=we,w=ut),(pn.equals(S)===!1||li!==A)&&(n.blendColor(pn.r,pn.g,pn.b,li),S.copy(pn),A=li),p=k,_=!1}function Wn(k,ye){k.side===Et?pe(n.CULL_FACE):J(n.CULL_FACE);let Q=k.side===Tn;ye&&(Q=!Q),ct(Q),k.blending===Ba&&k.transparent===!1?N(Ps):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let ae=k.stencilWrite;o.setTest(ae),ae&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function yt(k){k!==Qv?(J(n.CULL_FACE),k!==R&&(k===Bm?n.cullFace(n.BACK):k===ex?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),R=k}function Ge(k){k!==B&&(V&&n.lineWidth(k),B=k)}function Yt(k,ye,Q){k?(J(n.POLYGON_OFFSET_FILL),(U!==ye||F!==Q)&&(n.polygonOffset(ye,Q),U=ye,F=Q)):pe(n.POLYGON_OFFSET_FILL)}function He(k){k?J(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+W-1),Z!==k&&(n.activeTexture(k),Z=k)}function E(k,ye,Q){Q===void 0&&(Z===null?Q=n.TEXTURE0+W-1:Q=Z);let ae=ie[Q];ae===void 0&&(ae={type:void 0,texture:void 0},ie[Q]=ae),(ae.type!==k||ae.texture!==ye)&&(Z!==Q&&(n.activeTexture(Q),Z=Q),n.bindTexture(k,ye||re[k]),ae.type=k,ae.texture=ye)}function Y(){let k=ie[Z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(k){Be.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Be.copy(k))}function De(k){z.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function Rt(k,ye){let Q=l.get(ye);Q===void 0&&(Q=new WeakMap,l.set(ye,Q));let ae=Q.get(k);ae===void 0&&(ae=n.getUniformBlockIndex(ye,k.name),Q.set(k,ae))}function dt(k,ye){let ae=l.get(ye).get(k);c.get(ye)!==ae&&(n.uniformBlockBinding(ye,ae,k.__bindingPointIndex),c.set(ye,ae))}function nn(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,ie={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,M=null,y=null,x=null,T=null,w=null,S=new Me(0,0,0),A=0,_=!1,b=null,R=null,B=null,U=null,F=null,Be.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:pe,bindFramebuffer:ve,drawBuffers:Se,useProgram:st,setBlending:N,setMaterial:Wn,setFlipSided:ct,setCullFace:yt,setLineWidth:Ge,setPolygonOffset:Yt,setScissorTest:He,activeTexture:L,bindTexture:E,unbindTexture:Y,compressedTexImage2D:se,compressedTexImage3D:oe,texImage2D:Le,texImage3D:tt,updateUBOMapping:Rt,uniformBlockBinding:dt,texStorage2D:Dt,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:We,compressedTexSubImage2D:be,compressedTexSubImage3D:Ie,scissor:at,viewport:De,reset:nn}}function QA(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return d?new OffscreenCanvas(L,E):cl("canvas")}function v(L,E,Y){let se=1,oe=He(L);if((oe.width>Y||oe.height>Y)&&(se=Y/Math.max(oe.width,oe.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ne=Math.floor(se*oe.width),We=Math.floor(se*oe.height);u===void 0&&(u=g(ne,We));let be=E?g(ne,We):u;return be.width=ne,be.height=We,be.getContext("2d").drawImage(L,0,0,ne,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+We+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,E,Y,se,oe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ne=E;if(E===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),E===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),E===n.RGBA){let We=oe?Cc:Mt.getTransfer(se);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=We===$t?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(L,E){let Y;return L?E===null||E===ua||E===ro?Y=n.DEPTH24_STENCIL8:E===$i?Y=n.DEPTH32F_STENCIL8:E===_l&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ua||E===ro?Y=n.DEPTH_COMPONENT24:E===$i?Y=n.DEPTH_COMPONENT32F:E===_l&&(Y=n.DEPTH_COMPONENT16),Y}function T(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fn&&L.minFilter!==Xt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){let E=L.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function S(L){let E=L.target;E.removeEventListener("dispose",S),b(E)}function A(L){let E=i.get(L);if(E.__webglInit===void 0)return;let Y=L.source,se=f.get(Y);if(se){let oe=se[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&_(L),Object.keys(se).length===0&&f.delete(Y)}i.remove(L)}function _(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let Y=L.source,se=f.get(Y);delete se[E.__cacheKey],a.memory.textures--}function b(L){let E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let oe=0;oe<E.__webglFramebuffer[se].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[se][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)n.deleteFramebuffer(E.__webglFramebuffer[se]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=L.textures;for(let se=0,oe=Y.length;se<oe;se++){let ne=i.get(Y[se]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(Y[se])}i.remove(L)}let R=0;function B(){R=0}function U(){let L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function F(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function W(L,E){let Y=i.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){let se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,L,E);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function V(L,E){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){z(Y,L,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function X(L,E){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){z(Y,L,E);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function q(L,E){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){j(Y,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let Z={[xi]:n.REPEAT,[Dr]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},ie={[Fn]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},he={[Dx]:n.NEVER,[zx]:n.ALWAYS,[Ux]:n.LESS,[Qm]:n.LEQUAL,[Nx]:n.EQUAL,[Bx]:n.GEQUAL,[Fx]:n.GREATER,[Ox]:n.NOTEQUAL};function Oe(L,E){if(E.type===$i&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Xt||E.magFilter===yl||E.magFilter===io||E.magFilter===di||E.minFilter===Xt||E.minFilter===yl||E.minFilter===io||E.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Z[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Z[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Z[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ie[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ie[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fn||E.minFilter!==io&&E.minFilter!==di||E.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Be(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));let se=E.source,oe=f.get(se);oe===void 0&&(oe={},f.set(se,oe));let ne=F(E);if(ne!==L.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),oe[ne].usedTimes++;let We=oe[L.__cacheKey];We!==void 0&&(oe[L.__cacheKey].usedTimes--,We.usedTimes===0&&_(E)),L.__cacheKey=ne,L.__webglTexture=oe[ne].texture}return Y}function z(L,E,Y){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);let oe=Be(L,E),ne=E.source;t.bindTexture(se,L.__webglTexture,n.TEXTURE0+Y);let We=i.get(ne);if(ne.version!==We.__version||oe===!0){t.activeTexture(n.TEXTURE0+Y);let be=Mt.getPrimaries(Mt.workingColorSpace),Ie=E.colorSpace===Ds?null:Mt.getPrimaries(E.colorSpace),Dt=E.colorSpace===Ds||be===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ue=v(E.image,!1,r.maxTextureSize);ue=Yt(E,ue);let Le=s.convert(E.format,E.colorSpace),tt=s.convert(E.type),at=y(E.internalFormat,Le,tt,E.colorSpace,E.isVideoTexture);Oe(se,E);let De,Rt=E.mipmaps,dt=E.isVideoTexture!==!0,nn=We.__version===void 0||oe===!0,k=ne.dataReady,ye=T(E,ue);if(E.isDepthTexture)at=x(E.format===ka,E.type),nn&&(dt?t.texStorage2D(n.TEXTURE_2D,1,at,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,at,ue.width,ue.height,0,Le,tt,null));else if(E.isDataTexture)if(Rt.length>0){dt&&nn&&t.texStorage2D(n.TEXTURE_2D,ye,at,Rt[0].width,Rt[0].height);for(let Q=0,ae=Rt.length;Q<ae;Q++)De=Rt[Q],dt?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,De.width,De.height,Le,tt,De.data):t.texImage2D(n.TEXTURE_2D,Q,at,De.width,De.height,0,Le,tt,De.data);E.generateMipmaps=!1}else dt?(nn&&t.texStorage2D(n.TEXTURE_2D,ye,at,ue.width,ue.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue.width,ue.height,Le,tt,ue.data)):t.texImage2D(n.TEXTURE_2D,0,at,ue.width,ue.height,0,Le,tt,ue.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&nn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,at,Rt[0].width,Rt[0].height,ue.depth);for(let Q=0,ae=Rt.length;Q<ae;Q++)if(De=Rt[Q],E.format!==Mi)if(Le!==null)if(dt){if(k)if(E.layerUpdates.size>0){let Te=o0(De.width,De.height,E.format,E.type);for(let we of E.layerUpdates){let ut=De.data.subarray(we*Te/De.data.BYTES_PER_ELEMENT,(we+1)*Te/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,we,De.width,De.height,1,Le,ut)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,ue.depth,Le,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,at,De.width,De.height,ue.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,ue.depth,Le,tt,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,at,De.width,De.height,ue.depth,0,Le,tt,De.data)}else{dt&&nn&&t.texStorage2D(n.TEXTURE_2D,ye,at,Rt[0].width,Rt[0].height);for(let Q=0,ae=Rt.length;Q<ae;Q++)De=Rt[Q],E.format!==Mi?Le!==null?dt?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,De.width,De.height,Le,De.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,at,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,De.width,De.height,Le,tt,De.data):t.texImage2D(n.TEXTURE_2D,Q,at,De.width,De.height,0,Le,tt,De.data)}else if(E.isDataArrayTexture)if(dt){if(nn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,at,ue.width,ue.height,ue.depth),k)if(E.layerUpdates.size>0){let Q=o0(ue.width,ue.height,E.format,E.type);for(let ae of E.layerUpdates){let Te=ue.data.subarray(ae*Q/ue.data.BYTES_PER_ELEMENT,(ae+1)*Q/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,ue.width,ue.height,1,Le,tt,Te)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Le,tt,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,ue.width,ue.height,ue.depth,0,Le,tt,ue.data);else if(E.isData3DTexture)dt?(nn&&t.texStorage3D(n.TEXTURE_3D,ye,at,ue.width,ue.height,ue.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Le,tt,ue.data)):t.texImage3D(n.TEXTURE_3D,0,at,ue.width,ue.height,ue.depth,0,Le,tt,ue.data);else if(E.isFramebufferTexture){if(nn)if(dt)t.texStorage2D(n.TEXTURE_2D,ye,at,ue.width,ue.height);else{let Q=ue.width,ae=ue.height;for(let Te=0;Te<ye;Te++)t.texImage2D(n.TEXTURE_2D,Te,at,Q,ae,0,Le,tt,null),Q>>=1,ae>>=1}}else if(Rt.length>0){if(dt&&nn){let Q=He(Rt[0]);t.texStorage2D(n.TEXTURE_2D,ye,at,Q.width,Q.height)}for(let Q=0,ae=Rt.length;Q<ae;Q++)De=Rt[Q],dt?k&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Le,tt,De):t.texImage2D(n.TEXTURE_2D,Q,at,Le,tt,De);E.generateMipmaps=!1}else if(dt){if(nn){let Q=He(ue);t.texStorage2D(n.TEXTURE_2D,ye,at,Q.width,Q.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,tt,ue)}else t.texImage2D(n.TEXTURE_2D,0,at,Le,tt,ue);p(E)&&m(se),We.__version=ne.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function j(L,E,Y){if(E.image.length!==6)return;let se=Be(L,E),oe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let ne=i.get(oe);if(oe.version!==ne.__version||se===!0){t.activeTexture(n.TEXTURE0+Y);let We=Mt.getPrimaries(Mt.workingColorSpace),be=E.colorSpace===Ds?null:Mt.getPrimaries(E.colorSpace),Ie=E.colorSpace===Ds||We===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let ae=0;ae<6;ae++)!Dt&&!ue?Le[ae]=v(E.image[ae],!0,r.maxCubemapSize):Le[ae]=ue?E.image[ae].image:E.image[ae],Le[ae]=Yt(E,Le[ae]);let tt=Le[0],at=s.convert(E.format,E.colorSpace),De=s.convert(E.type),Rt=y(E.internalFormat,at,De,E.colorSpace),dt=E.isVideoTexture!==!0,nn=ne.__version===void 0||se===!0,k=oe.dataReady,ye=T(E,tt);Oe(n.TEXTURE_CUBE_MAP,E);let Q;if(Dt){dt&&nn&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Rt,tt.width,tt.height);for(let ae=0;ae<6;ae++){Q=Le[ae].mipmaps;for(let Te=0;Te<Q.length;Te++){let we=Q[Te];E.format!==Mi?at!==null?dt?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,we.width,we.height,at,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,Rt,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,we.width,we.height,at,De,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,Rt,we.width,we.height,0,at,De,we.data)}}}else{if(Q=E.mipmaps,dt&&nn){Q.length>0&&ye++;let ae=He(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Rt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ue){dt?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le[ae].width,Le[ae].height,at,De,Le[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Rt,Le[ae].width,Le[ae].height,0,at,De,Le[ae].data);for(let Te=0;Te<Q.length;Te++){let ut=Q[Te].image[ae].image;dt?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,ut.width,ut.height,at,De,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,Rt,ut.width,ut.height,0,at,De,ut.data)}}else{dt?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,De,Le[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Rt,at,De,Le[ae]);for(let Te=0;Te<Q.length;Te++){let we=Q[Te];dt?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,at,De,we.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,Rt,at,De,we.image[ae])}}}p(E)&&m(n.TEXTURE_CUBE_MAP),ne.__version=oe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function re(L,E,Y,se,oe,ne){let We=s.convert(Y.format,Y.colorSpace),be=s.convert(Y.type),Ie=y(Y.internalFormat,We,be,Y.colorSpace),Dt=i.get(E),ue=i.get(Y);if(ue.__renderTarget=E,!Dt.__hasExternalTextures){let Le=Math.max(1,E.width>>ne),tt=Math.max(1,E.height>>ne);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Ie,Le,tt,E.depth,0,We,be,null):t.texImage2D(oe,ne,Ie,Le,tt,0,We,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),yt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,oe,ue.__webglTexture,0,ct(E)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,oe,ue.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function J(L,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let se=E.depthTexture,oe=se&&se.isDepthTexture?se.type:null,ne=x(E.stencilBuffer,oe),We=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=ct(E);yt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ne,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,L)}else{let se=E.textures;for(let oe=0;oe<se.length;oe++){let ne=se[oe],We=s.convert(ne.format,ne.colorSpace),be=s.convert(ne.type),Ie=y(ne.internalFormat,We,be,ne.colorSpace),Dt=ct(E);Y&&yt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Ie,E.width,E.height):yt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Ie,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(E.depthTexture);se.__renderTarget=E,(!se.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let oe=se.__webglTexture,ne=ct(E);if(E.depthTexture.format===Oa)yt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(E.depthTexture.format===ka)yt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ve(L){let E=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let se=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",oe)};se.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=se}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");pe(E.__webglFramebuffer,L)}else if(Y){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),J(E.__webglDepthbuffer[se],L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),J(E.__webglDepthbuffer,L,!1);else{let se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,E,Y){let se=i.get(L);E!==void 0&&re(se.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ve(L)}function st(L){let E=L.texture,Y=i.get(L),se=i.get(E);L.addEventListener("dispose",S);let oe=L.textures,ne=L.isWebGLCubeRenderTarget===!0,We=oe.length>1;if(We||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,a.memory.textures++),ne){Y.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[be]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)Y.__webglFramebuffer[be][Ie]=n.createFramebuffer()}else Y.__webglFramebuffer[be]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)Y.__webglFramebuffer[be]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(We)for(let be=0,Ie=oe.length;be<Ie;be++){let Dt=i.get(oe[be]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&yt(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let be=0;be<oe.length;be++){let Ie=oe[be];Y.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[be]);let Dt=s.convert(Ie.format,Ie.colorSpace),ue=s.convert(Ie.type),Le=y(Ie.internalFormat,Dt,ue,Ie.colorSpace,L.isXRRenderTarget===!0),tt=ct(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,Le,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Y.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),J(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)re(Y.__webglFramebuffer[be][Ie],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie);else re(Y.__webglFramebuffer[be],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let be=0,Ie=oe.length;be<Ie;be++){let Dt=oe[be],ue=i.get(Dt);t.bindTexture(n.TEXTURE_2D,ue.__webglTexture),Oe(n.TEXTURE_2D,Dt),re(Y.__webglFramebuffer,L,Dt,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),p(Dt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,se.__webglTexture),Oe(be,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)re(Y.__webglFramebuffer[Ie],L,E,n.COLOR_ATTACHMENT0,be,Ie);else re(Y.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,be,0);p(E)&&m(be),t.unbindTexture()}L.depthBuffer&&ve(L)}function ft(L){let E=L.textures;for(let Y=0,se=E.length;Y<se;Y++){let oe=E[Y];if(p(oe)){let ne=M(L),We=i.get(oe).__webglTexture;t.bindTexture(ne,We),m(ne),t.unbindTexture()}}}let Qe=[],N=[];function Wn(L){if(L.samples>0){if(yt(L)===!1){let E=L.textures,Y=L.width,se=L.height,oe=n.COLOR_BUFFER_BIT,ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(L),be=E.length>1;if(be)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ie]);let Dt=i.get(E[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,Y,se,0,0,Y,se,oe,n.NEAREST),c===!0&&(Qe.length=0,N.length=0,Qe.push(n.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Qe.push(ne),N.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ie]);let Dt=i.get(E[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,Dt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ct(L){return Math.min(r.maxSamples,L.samples)}function yt(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Yt(L,E){let Y=L.colorSpace,se=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==ni&&Y!==Ds&&(Mt.getTransfer(Y)===$t?(se!==Mi||oe!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=Se,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Wn,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=re,this.useMultisampledRTT=yt}function eE(n,e){function t(i,r=Ds){let s,a=Mt.getTransfer(r);if(i===Ki)return n.UNSIGNED_BYTE;if(i===zf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wm)return n.BYTE;if(i===Xm)return n.SHORT;if(i===_l)return n.UNSIGNED_SHORT;if(i===Bf)return n.INT;if(i===ua)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Ym)return n.ALPHA;if(i===Zm)return n.RGB;if(i===Mi)return n.RGBA;if(i===Km)return n.LUMINANCE;if(i===$m)return n.LUMINANCE_ALPHA;if(i===Oa)return n.DEPTH_COMPONENT;if(i===ka)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===Vf)return n.RED_INTEGER;if(i===rh)return n.RG;if(i===Gf)return n.RG_INTEGER;if(i===Hf)return n.RGBA_INTEGER;if(i===sh||i===ah||i===oh||i===lh)if(a===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sh)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ah)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ah)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wf||i===Xf||i===qf||i===Yf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zf||i===Kf||i===$f)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zf||i===Kf)return a===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$f)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jf||i===Jf||i===Qf||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===ad||i===od||i===ld||i===cd||i===hd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===jf)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jf)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qf)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ed)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===td)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nd)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===id)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rd)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sd)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ad)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===od)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ld)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cd)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hd)return a===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===ud||i===fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ch)return a===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jm||i===dd||i===pd||i===md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ch)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nE=`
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

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ln,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:tE,fragmentShader:nE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},M0=class extends Ms{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=new _0,p=t.getContextAttributes(),m=null,M=null,y=[],x=[],T=new Ne,w=null,S=new Sn;S.viewport=new xt;let A=new Sn;A.viewport=new xt;let _=[S,A],b=new Ef,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=y[z];return j===void 0&&(j=new dl,y[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=y[z];return j===void 0&&(j=new dl,y[z]=j),j.getGripSpace()},this.getHand=function(z){let j=y[z];return j===void 0&&(j=new dl,y[z]=j),j.getHandSpace()};function U(z){let j=x.indexOf(z.inputSource);if(j===-1)return;let re=y[j];re!==void 0&&(re.update(z.inputSource,z.frame,l||a),re.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let z=0;z<y.length;z++){let j=x[z];j!==null&&(x[z]=null,y[z].disconnect(j))}R=null,B=null,v.reset(),e.setRenderTarget(m),d=null,f=null,u=null,r=null,M=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,J=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?ka:Oa,J=p.stencil?ro:ua);let ve={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ti(f.textureWidth,f.textureHeight,{format:Mi,type:Ki,depthTexture:new Ya(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(z){for(let j=0;j<z.removed.length;j++){let re=z.removed[j],J=x.indexOf(re);J>=0&&(x[J]=null,y[J].disconnect(re))}for(let j=0;j<z.added.length;j++){let re=z.added[j],J=x.indexOf(re);if(J===-1){for(let ve=0;ve<y.length;ve++)if(ve>=x.length){x.push(re),J=ve;break}else if(x[ve]===null){x[ve]=re,J=ve;break}if(J===-1)break}let pe=y[J];pe&&pe.connect(re)}}let V=new I,X=new I;function q(z,j,re){V.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(re.matrixWorld);let J=V.distanceTo(X),pe=j.projectionMatrix.elements,ve=re.projectionMatrix.elements,Se=pe[14]/(pe[10]-1),st=pe[14]/(pe[10]+1),ft=(pe[9]+1)/pe[5],Qe=(pe[9]-1)/pe[5],N=(pe[8]-1)/pe[0],Wn=(ve[8]+1)/ve[0],ct=Se*N,yt=Se*Wn,Ge=J/(-N+Wn),Yt=Ge*-N;if(j.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Yt),z.translateZ(Ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),pe[10]===-1)z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let He=Se+Ge,L=st+Ge,E=ct-Yt,Y=yt+(J-Yt),se=ft*st/L*He,oe=Qe*st/L*He;z.projectionMatrix.makePerspective(E,Y,se,oe,He,L),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let j=z.near,re=z.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(re=v.depthFar)),b.near=A.near=S.near=j,b.far=A.far=S.far=re,(R!==b.near||B!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,B=b.far),S.layers.mask=z.layers.mask|2,A.layers.mask=z.layers.mask|4,b.layers.mask=S.layers.mask|A.layers.mask;let J=z.parent,pe=b.cameras;Z(b,J);for(let ve=0;ve<pe.length;ve++)Z(pe[ve],J);pe.length===2?q(b,S,A):b.projectionMatrix.copy(S.projectionMatrix),ie(z,b,J)};function ie(z,j,re){re===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(re.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ha*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let he=null;function Oe(z,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let J=!1;re.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let Se=0;Se<re.length;Se++){let st=re[Se],ft=null;if(d!==null)ft=d.getViewport(st);else{let N=u.getViewSubImage(f,st);ft=N.viewport,Se===0&&(e.setRenderTargetTextures(M,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(M))}let Qe=_[Se];Qe===void 0&&(Qe=new Sn,Qe.layers.enable(Se),Qe.viewport=new xt,_[Se]=Qe),Qe.matrix.fromArray(st.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(st.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ft.x,ft.y,ft.width,ft.height),Se===0&&(b.matrix.copy(Qe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(Qe)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Se=u.getDepthInformation(re[0]);Se&&Se.isValid&&Se.texture&&v.init(e,Se,r.renderState)}}for(let re=0;re<y.length;re++){let J=x[re],pe=y[re];J!==null&&pe!==void 0&&pe.update(J,j,l||a)}he&&he(z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Be=new xy;Be.setAnimationLoop(Oe),this.setAnimationLoop=function(z){he=z},this.dispose=function(){}}},oo=new vn,iE=new qe;function rE(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,i0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,M,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),y=M.envMap,x=M.envMapRotation;y&&(p.envMap.value=y,oo.copy(x),oo.x*=-1,oo.y*=-1,oo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),p.envMapRotation.value.setFromMatrix4(iE.makeRotationFromEuler(oo)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sE(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let x=y.program;i.uniformBlockBinding(M,x)}function l(M,y){let x=r[M.id];x===void 0&&(g(M),x=h(M),r[M.id]=x,M.addEventListener("dispose",p));let T=y.program;i.updateUBOMapping(M,T);let w=e.render.frame;s[M.id]!==w&&(f(M),s[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let x=n.createBuffer(),T=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=r[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,S=x.length;w<S;w++){let A=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,b=A.length;_<b;_++){let R=A[_];if(d(R,w,_,T)===!0){let B=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],F=0;for(let W=0;W<U.length;W++){let V=U[W],X=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,B+F,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,y,x,T){let w=M.value,S=y+"_"+x;if(T[S]===void 0)return typeof w=="number"||typeof w=="boolean"?T[S]=w:T[S]=w.clone(),!0;{let A=T[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(M){let y=M.uniforms,x=0,T=16;for(let S=0,A=y.length;S<A;S++){let _=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,R=_.length;b<R;b++){let B=_[b],U=Array.isArray(B.value)?B.value:[B.value];for(let F=0,W=U.length;F<W;F++){let V=U[F],X=v(V),q=x%T,Z=q%X.boundary,ie=q+Z;x+=Z,ie!==0&&T-ie<X.storage&&(x+=T-ie),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=X.storage}}}let w=x%T;return w>0&&(x+=T-w),M.__size=x,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:m}}var _d=class{constructor(e={}){let{canvas:t=kx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Ls,this.toneMappingExposure=1;let x=this,T=!1,w=0,S=0,A=null,_=-1,b=null,R=new xt,B=new xt,U=null,F=new Me(0),W=0,V=t.width,X=t.height,q=1,Z=null,ie=null,he=new xt(0,0,V,X),Oe=new xt(0,0,V,X),Be=!1,z=new ml,j=!1,re=!1;this.transmissionResolutionScale=1;let J=new qe,pe=new qe,ve=new I,Se=new xt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Qe(){return A===null?q:1}let N=i;function Wn(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let G="webgl2";if(N=Wn(G,C),N===null)throw Wn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ct,yt,Ge,Yt,He,L,E,Y,se,oe,ne,We,be,Ie,Dt,ue,Le,tt,at,De,Rt,dt,nn,k;function ye(){ct=new wT(N),ct.init(),dt=new eE(N,ct),yt=new gT(N,ct,e,dt),Ge=new JA(N,ct),yt.reverseDepthBuffer&&f&&Ge.buffers.depth.setReversed(!0),Yt=new AT(N),He=new zA,L=new QA(N,ct,Ge,He,yt,dt,Yt),E=new xT(x),Y=new bT(x),se=new L2(N),nn=new pT(N,se),oe=new ST(N,se,Yt,nn),ne=new CT(N,oe,se,Yt),at=new ET(N,yt,L),ue=new vT(He),We=new BA(x,E,Y,ct,yt,nn,ue),be=new rE(x,He),Ie=new VA,Dt=new YA(ct),tt=new dT(x,E,Y,Ge,ne,d,c),Le=new $A(x,ne,yt),k=new sE(N,Yt,yt,Ge),De=new mT(N,ct,Yt),Rt=new TT(N,ct,Yt),Yt.programs=We.programs,x.capabilities=yt,x.extensions=ct,x.properties=He,x.renderLists=Ie,x.shadowMap=Le,x.state=Ge,x.info=Yt}ye();let Q=new M0(x,N);this.xr=Q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(V,X,!1))},this.getSize=function(C){return C.set(V,X)},this.setSize=function(C,G,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,X=G,t.width=Math.floor(C*q),t.height=Math.floor(G*q),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(V*q,X*q).floor()},this.setDrawingBufferSize=function(C,G,K){V=C,X=G,q=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,G,K,$){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,G,K,$),Ge.viewport(R.copy(he).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(Oe)},this.setScissor=function(C,G,K,$){C.isVector4?Oe.set(C.x,C.y,C.z,C.w):Oe.set(C,G,K,$),Ge.scissor(B.copy(Oe).multiplyScalar(q).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){Ge.setScissorTest(Be=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let $=0;if(C){let H=!1;if(A!==null){let ce=A.texture.format;H=ce===Hf||ce===Gf||ce===Vf}if(H){let ce=A.texture.type,_e=ce===Ki||ce===ua||ce===_l||ce===ro||ce===zf||ce===kf,Re=tt.getClearColor(),Ue=tt.getClearAlpha(),ot=Re.r,lt=Re.g,Ze=Re.b;_e?(g[0]=ot,g[1]=lt,g[2]=Ze,g[3]=Ue,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=ot,v[1]=lt,v[2]=Ze,v[3]=Ue,N.clearBufferiv(N.COLOR,0,v))}else $|=N.COLOR_BUFFER_BIT}G&&($|=N.DEPTH_BUFFER_BIT),K&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",we,!1),tt.dispose(),Ie.dispose(),Dt.dispose(),He.dispose(),E.dispose(),Y.dispose(),ne.dispose(),nn.dispose(),k.dispose(),We.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ev),Q.removeEventListener("sessionend",tv),Ia.stop()};function ae(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Yt.autoReset,G=Le.enabled,K=Le.autoUpdate,$=Le.needsUpdate,H=Le.type;ye(),Yt.autoReset=C,Le.enabled=G,Le.autoUpdate=K,Le.needsUpdate=$,Le.type=H}function we(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ut(C){let G=C.target;G.removeEventListener("dispose",ut),pn(G)}function pn(C){li(C),He.remove(C)}function li(C){let G=He.get(C).programs;G!==void 0&&(G.forEach(function(K){We.releaseProgram(K)}),C.isShaderMaterial&&We.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,$,H,ce){G===null&&(G=st);let _e=H.isMesh&&H.matrixWorld.determinant()<0,Re=yb(C,G,K,$,H);Ge.setMaterial($,_e);let Ue=K.index,ot=1;if($.wireframe===!0){if(Ue=oe.getWireframeAttribute(K),Ue===void 0)return;ot=2}let lt=K.drawRange,Ze=K.attributes.position,Ut=lt.start*ot,Ht=(lt.start+lt.count)*ot;ce!==null&&(Ut=Math.max(Ut,ce.start*ot),Ht=Math.min(Ht,(ce.start+ce.count)*ot)),Ue!==null?(Ut=Math.max(Ut,0),Ht=Math.min(Ht,Ue.count)):Ze!=null&&(Ut=Math.max(Ut,0),Ht=Math.min(Ht,Ze.count));let In=Ht-Ut;if(In<0||In===1/0)return;nn.setup(H,$,Re,K,Ue);let mn,Nt=De;if(Ue!==null&&(mn=se.get(Ue),Nt=Rt,Nt.setIndex(mn)),H.isMesh)$.wireframe===!0?(Ge.setLineWidth($.wireframeLinewidth*Qe()),Nt.setMode(N.LINES)):Nt.setMode(N.TRIANGLES);else if(H.isLine){let Ke=$.linewidth;Ke===void 0&&(Ke=1),Ge.setLineWidth(Ke*Qe()),H.isLineSegments?Nt.setMode(N.LINES):H.isLineLoop?Nt.setMode(N.LINE_LOOP):Nt.setMode(N.LINE_STRIP)}else H.isPoints?Nt.setMode(N.POINTS):H.isSprite&&Nt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Nt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ke=H._multiDrawStarts,ti=H._multiDrawCounts,Wt=H._multiDrawCount,or=Ue?se.get(Ue).bytesPerElement:1,Go=He.get($).currentProgram.getUniforms();for(let Li=0;Li<Wt;Li++)Go.setValue(N,"_gl_DrawID",Li),Nt.render(Ke[Li]/or,ti[Li])}else if(H.isInstancedMesh)Nt.renderInstances(Ut,In,H.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ti=Math.min(K.instanceCount,Ke);Nt.renderInstances(Ut,In,ti)}else Nt.render(Ut,In)};function Zt(C,G,K){C.transparent===!0&&C.side===Et&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Au(C,G,K),C.side=dr,C.needsUpdate=!0,Au(C,G,K),C.side=Et):Au(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),m=Dt.get(K),m.init(G),y.push(m),K.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==K&&C.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let $=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let Re=ce[_e];Zt(Re,K,H),$.add(Re)}else Zt(ce,K,H),$.add(ce)}),m=y.pop(),$},this.compileAsync=function(C,G,K=null){let $=this.compile(C,G,K);return new Promise(H=>{function ce(){if($.forEach(function(_e){He.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size===0){H(C);return}setTimeout(ce,10)}ct.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ar=null;function hs(C){ar&&ar(C)}function ev(){Ia.stop()}function tv(){Ia.start()}let Ia=new xy;Ia.setAnimationLoop(hs),typeof self<"u"&&Ia.setContext(self),this.setAnimationLoop=function(C){ar=C,Q.setAnimationLoop(C),C===null?Ia.stop():Ia.start()},Q.addEventListener("sessionstart",ev),Q.addEventListener("sessionend",tv),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,A),m=Dt.get(C,y.length),m.init(G),y.push(m),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(pe),re=this.localClippingEnabled,j=ue.init(this.clippingPlanes,re),p=Ie.get(C,M.length),p.init(),M.push(p),Q.enabled===!0&&Q.isPresenting===!0){let ce=x.xr.getDepthSensingMesh();ce!==null&&qp(ce,G,-1/0,x.sortObjects)}qp(C,G,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Z,ie),ft=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ft&&tt.addToRenderList(p,C),this.info.render.frame++,j===!0&&ue.beginShadows();let K=m.state.shadowsArray;Le.render(K,C,G),j===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,H=p.transmissive;if(m.setupLights(),G.isArrayCamera){let ce=G.cameras;if(H.length>0)for(let _e=0,Re=ce.length;_e<Re;_e++){let Ue=ce[_e];iv($,H,C,Ue)}ft&&tt.render(C);for(let _e=0,Re=ce.length;_e<Re;_e++){let Ue=ce[_e];nv(p,C,Ue,Ue.viewport)}}else H.length>0&&iv($,H,C,G),ft&&tt.render(C),nv(p,C,G);A!==null&&S===0&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,G),nn.resetDefaultState(),_=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],j===!0&&ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function qp(C,G,K,$){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||z.intersectsSprite(C)){$&&Se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let _e=ne.update(C),Re=C.material;Re.visible&&p.push(C,_e,Re,K,Se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||z.intersectsObject(C))){let _e=ne.update(C),Re=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Se.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Se.copy(_e.boundingSphere.center)),Se.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(Re)){let Ue=_e.groups;for(let ot=0,lt=Ue.length;ot<lt;ot++){let Ze=Ue[ot],Ut=Re[Ze.materialIndex];Ut&&Ut.visible&&p.push(C,_e,Ut,K,Se.z,Ze)}}else Re.visible&&p.push(C,_e,Re,K,Se.z,null)}}let ce=C.children;for(let _e=0,Re=ce.length;_e<Re;_e++)qp(ce[_e],G,K,$)}function nv(C,G,K,$){let H=C.opaque,ce=C.transmissive,_e=C.transparent;m.setupLightsView(K),j===!0&&ue.setGlobalState(x.clippingPlanes,K),$&&Ge.viewport(R.copy($)),H.length>0&&Tu(H,G,K),ce.length>0&&Tu(ce,G,K),_e.length>0&&Tu(_e,G,K),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function iv(C,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ti(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?kr:Ki,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let ce=m.state.transmissionRenderTarget[$.id],_e=$.viewport||R;ce.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);let Re=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),ft&&tt.render(K);let Ue=x.toneMapping;x.toneMapping=Ls;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),j===!0&&ue.setGlobalState(x.clippingPlanes,$),Tu(C,K,$),L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce),ct.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ze=0,Ut=G.length;Ze<Ut;Ze++){let Ht=G[Ze],In=Ht.object,mn=Ht.geometry,Nt=Ht.material,Ke=Ht.group;if(Nt.side===Et&&In.layers.test($.layers)){let ti=Nt.side;Nt.side=Tn,Nt.needsUpdate=!0,rv(In,K,$,mn,Nt,Ke),Nt.side=ti,Nt.needsUpdate=!0,lt=!0}}lt===!0&&(L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce))}x.setRenderTarget(Re),x.setClearColor(F,W),ot!==void 0&&($.viewport=ot),x.toneMapping=Ue}function Tu(C,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ce=C.length;H<ce;H++){let _e=C[H],Re=_e.object,Ue=_e.geometry,ot=$===null?_e.material:$,lt=_e.group;Re.layers.test(K.layers)&&rv(Re,G,K,Ue,ot,lt)}}function rv(C,G,K,$,H,ce){C.onBeforeRender(x,G,K,$,H,ce),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(x,G,K,$,C,ce),H.transparent===!0&&H.side===Et&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,x.renderBufferDirect(K,G,$,H,C,ce),H.side=dr,H.needsUpdate=!0,x.renderBufferDirect(K,G,$,H,C,ce),H.side=Et):x.renderBufferDirect(K,G,$,H,C,ce),C.onAfterRender(x,G,K,$,H,ce)}function Au(C,G,K){G.isScene!==!0&&(G=st);let $=He.get(C),H=m.state.lights,ce=m.state.shadowsArray,_e=H.state.version,Re=We.getParameters(C,H.state,ce,G,K),Ue=We.getProgramCacheKey(Re),ot=$.programs;$.environment=C.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(C.isMeshStandardMaterial?Y:E).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",ut),ot=new Map,$.programs=ot);let lt=ot.get(Ue);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===_e)return av(C,Re),lt}else Re.uniforms=We.getUniforms(C),C.onBeforeCompile(Re,x),lt=We.acquireProgram(Re,Ue),ot.set(Ue,lt),$.uniforms=Re.uniforms;let Ze=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=ue.uniform),av(C,Re),$.needsLights=Mb(C),$.lightsStateVersion=_e,$.needsLights&&(Ze.ambientLightColor.value=H.state.ambient,Ze.lightProbe.value=H.state.probe,Ze.directionalLights.value=H.state.directional,Ze.directionalLightShadows.value=H.state.directionalShadow,Ze.spotLights.value=H.state.spot,Ze.spotLightShadows.value=H.state.spotShadow,Ze.rectAreaLights.value=H.state.rectArea,Ze.ltc_1.value=H.state.rectAreaLTC1,Ze.ltc_2.value=H.state.rectAreaLTC2,Ze.pointLights.value=H.state.point,Ze.pointLightShadows.value=H.state.pointShadow,Ze.hemisphereLights.value=H.state.hemi,Ze.directionalShadowMap.value=H.state.directionalShadowMap,Ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ze.spotShadowMap.value=H.state.spotShadowMap,Ze.spotLightMatrix.value=H.state.spotLightMatrix,Ze.spotLightMap.value=H.state.spotLightMap,Ze.pointShadowMap.value=H.state.pointShadowMap,Ze.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=lt,$.uniformsList=null,lt}function sv(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Tl.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function av(C,G){let K=He.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function yb(C,G,K,$,H){G.isScene!==!0&&(G=st),L.resetTextureUnits();let ce=G.fog,_e=$.isMeshStandardMaterial?G.environment:null,Re=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ni,Ue=($.isMeshStandardMaterial?Y:E).get($.envMap||_e),ot=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,lt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ze=!!K.morphAttributes.position,Ut=!!K.morphAttributes.normal,Ht=!!K.morphAttributes.color,In=Ls;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(In=x.toneMapping);let mn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Nt=mn!==void 0?mn.length:0,Ke=He.get($),ti=m.state.lights;if(j===!0&&(re===!0||C!==b)){let gi=C===b&&$.id===_;ue.setState($,C,gi)}let Wt=!1;$.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==ti.state.version||Ke.outputColorSpace!==Re||H.isBatchedMesh&&Ke.batching===!1||!H.isBatchedMesh&&Ke.batching===!0||H.isBatchedMesh&&Ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ke.instancing===!1||!H.isInstancedMesh&&Ke.instancing===!0||H.isSkinnedMesh&&Ke.skinning===!1||!H.isSkinnedMesh&&Ke.skinning===!0||H.isInstancedMesh&&Ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ke.instancingMorph===!1&&H.morphTexture!==null||Ke.envMap!==Ue||$.fog===!0&&Ke.fog!==ce||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ue.numPlanes||Ke.numIntersection!==ue.numIntersection)||Ke.vertexAlphas!==ot||Ke.vertexTangents!==lt||Ke.morphTargets!==Ze||Ke.morphNormals!==Ut||Ke.morphColors!==Ht||Ke.toneMapping!==In||Ke.morphTargetsCount!==Nt)&&(Wt=!0):(Wt=!0,Ke.__version=$.version);let or=Ke.currentProgram;Wt===!0&&(or=Au($,G,H));let Go=!1,Li=!1,pc=!1,ln=or.getUniforms(),Xi=Ke.uniforms;if(Ge.useProgram(or.program)&&(Go=!0,Li=!0,pc=!0),$.id!==_&&(_=$.id,Li=!0),Go||b!==C){Ge.buffers.depth.getReversed()?(J.copy(C.projectionMatrix),Gx(J),Hx(J),ln.setValue(N,"projectionMatrix",J)):ln.setValue(N,"projectionMatrix",C.projectionMatrix),ln.setValue(N,"viewMatrix",C.matrixWorldInverse);let Si=ln.map.cameraPosition;Si!==void 0&&Si.setValue(N,ve.setFromMatrixPosition(C.matrixWorld)),yt.logarithmicDepthBuffer&&ln.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ln.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Li=!0,pc=!0)}if(H.isSkinnedMesh){ln.setOptional(N,H,"bindMatrix"),ln.setOptional(N,H,"bindMatrixInverse");let gi=H.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),ln.setValue(N,"boneTexture",gi.boneTexture,L))}H.isBatchedMesh&&(ln.setOptional(N,H,"batchingTexture"),ln.setValue(N,"batchingTexture",H._matricesTexture,L),ln.setOptional(N,H,"batchingIdTexture"),ln.setValue(N,"batchingIdTexture",H._indirectTexture,L),ln.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ln.setValue(N,"batchingColorTexture",H._colorsTexture,L));let qi=K.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&at.update(H,K,or),(Li||Ke.receiveShadow!==H.receiveShadow)&&(Ke.receiveShadow=H.receiveShadow,ln.setValue(N,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Xi.envMap.value=Ue,Xi.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Xi.envMapIntensity.value=G.environmentIntensity),Li&&(ln.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ke.needsLights&&_b(Xi,pc),ce&&$.fog===!0&&be.refreshFogUniforms(Xi,ce),be.refreshMaterialUniforms(Xi,$,q,X,m.state.transmissionRenderTarget[C.id]),Tl.upload(N,sv(Ke),Xi,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tl.upload(N,sv(Ke),Xi,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ln.setValue(N,"center",H.center),ln.setValue(N,"modelViewMatrix",H.modelViewMatrix),ln.setValue(N,"normalMatrix",H.normalMatrix),ln.setValue(N,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let gi=$.uniformsGroups;for(let Si=0,Yp=gi.length;Si<Yp;Si++){let Pa=gi[Si];k.update(Pa,or),k.bind(Pa,or)}}return or}function _b(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Mb(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,G,K){He.get(C.texture).__webglTexture=G,He.get(C.depthTexture).__webglTexture=K;let $=He.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let K=He.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let bb=N.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){A=C,w=G,S=K;let $=!0,H=null,ce=!1,_e=!1;if(C){let Ue=He.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(Ue.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ue.__hasExternalTextures)L.rebindTextures(C,He.get(C.texture).__webglTexture,He.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ze=C.depthTexture;if(Ue.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let ot=C.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(_e=!0);let lt=He.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(lt[G])?H=lt[G][K]:H=lt[G],ce=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?H=He.get(C).__webglMultisampledFramebuffer:Array.isArray(lt)?H=lt[K]:H=lt,R.copy(C.viewport),B.copy(C.scissor),U=C.scissorTest}else R.copy(he).multiplyScalar(q).floor(),B.copy(Oe).multiplyScalar(q).floor(),U=Be;if(K!==0&&(H=bb),Ge.bindFramebuffer(N.FRAMEBUFFER,H)&&$&&Ge.drawBuffers(C,H),Ge.viewport(R),Ge.scissor(B),Ge.setScissorTest(U),ce){let Ue=He.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,K)}else if(_e){let Ue=He.get(C.texture),ot=G;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.__webglTexture,K,ot)}else if(C!==null&&K!==0){let Ue=He.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(C,G,K,$,H,ce,_e){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){Ge.bindFramebuffer(N.FRAMEBUFFER,Re);try{let Ue=C.texture,ot=Ue.format,lt=Ue.type;if(!yt.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-$&&K>=0&&K<=C.height-H&&N.readPixels(G,K,$,H,dt.convert(ot),dt.convert(lt),ce)}finally{let Ue=A!==null?He.get(A).__webglFramebuffer:null;Ge.bindFramebuffer(N.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,$,H,ce,_e){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){let Ue=C.texture,ot=Ue.format,lt=Ue.type;if(!yt.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-$&&K>=0&&K<=C.height-H){Ge.bindFramebuffer(N.FRAMEBUFFER,Re);let Ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),N.readPixels(G,K,$,H,dt.convert(ot),dt.convert(lt),0);let Ut=A!==null?He.get(A).__webglFramebuffer:null;Ge.bindFramebuffer(N.FRAMEBUFFER,Ut);let Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vx(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.deleteBuffer(Ze),N.deleteSync(Ht),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,K=0){C.isTexture!==!0&&(fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let $=Math.pow(2,-K),H=Math.floor(C.image.width*$),ce=Math.floor(C.image.height*$),_e=G!==null?G.x:0,Re=G!==null?G.y:0;L.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,_e,Re,H,ce),Ge.unbindTexture()};let wb=N.createFramebuffer(),Sb=N.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,$=null,H=0,ce=null){C.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],G=arguments[2],ce=arguments[3]||0,K=null),ce===null&&(H!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=H,H=0):ce=0);let _e,Re,Ue,ot,lt,Ze,Ut,Ht,In,mn=C.isCompressedTexture?C.mipmaps[ce]:C.image;if(K!==null)_e=K.max.x-K.min.x,Re=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,ot=K.min.x,lt=K.min.y,Ze=K.isBox3?K.min.z:0;else{let qi=Math.pow(2,-H);_e=Math.floor(mn.width*qi),Re=Math.floor(mn.height*qi),C.isDataArrayTexture?Ue=mn.depth:C.isData3DTexture?Ue=Math.floor(mn.depth*qi):Ue=1,ot=0,lt=0,Ze=0}$!==null?(Ut=$.x,Ht=$.y,In=$.z):(Ut=0,Ht=0,In=0);let Nt=dt.convert(G.format),Ke=dt.convert(G.type),ti;G.isData3DTexture?(L.setTexture3D(G,0),ti=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),ti=N.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),ti=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let Wt=N.getParameter(N.UNPACK_ROW_LENGTH),or=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Go=N.getParameter(N.UNPACK_SKIP_PIXELS),Li=N.getParameter(N.UNPACK_SKIP_ROWS),pc=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mn.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mn.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,lt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let ln=C.isDataArrayTexture||C.isData3DTexture,Xi=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let qi=He.get(C),gi=He.get(G),Si=He.get(qi.__renderTarget),Yp=He.get(gi.__renderTarget);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,Si.__webglFramebuffer),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yp.__webglFramebuffer);for(let Pa=0;Pa<Ue;Pa++)ln&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(C).__webglTexture,H,Ze+Pa),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(G).__webglTexture,ce,In+Pa)),N.blitFramebuffer(ot,lt,_e,Re,Ut,Ht,_e,Re,N.DEPTH_BUFFER_BIT,N.NEAREST);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||He.has(C)){let qi=He.get(C),gi=He.get(G);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,wb),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sb);for(let Si=0;Si<Ue;Si++)ln?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qi.__webglTexture,H,Ze+Si):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qi.__webglTexture,H),Xi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gi.__webglTexture,ce,In+Si):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gi.__webglTexture,ce),H!==0?N.blitFramebuffer(ot,lt,_e,Re,Ut,Ht,_e,Re,N.COLOR_BUFFER_BIT,N.NEAREST):Xi?N.copyTexSubImage3D(ti,ce,Ut,Ht,In+Si,ot,lt,_e,Re):N.copyTexSubImage2D(ti,ce,Ut,Ht,ot,lt,_e,Re);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xi?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(ti,ce,Ut,Ht,In,_e,Re,Ue,Nt,Ke,mn.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(ti,ce,Ut,Ht,In,_e,Re,Ue,Nt,mn.data):N.texSubImage3D(ti,ce,Ut,Ht,In,_e,Re,Ue,Nt,Ke,mn):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ce,Ut,Ht,_e,Re,Nt,Ke,mn.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ce,Ut,Ht,mn.width,mn.height,Nt,mn.data):N.texSubImage2D(N.TEXTURE_2D,ce,Ut,Ht,_e,Re,Nt,Ke,mn);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,or),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Go),N.pixelStorei(N.UNPACK_SKIP_ROWS,Li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pc),ce===0&&G.generateMipmaps&&N.generateMipmap(ti),Ge.unbindTexture()},this.copyTextureToTexture3D=function(C,G,K=null,$=null,H=0){return C.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,$=arguments[1]||null,C=arguments[2],G=arguments[3],H=arguments[4]||0),fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,K,$,H)},this.initRenderTarget=function(C){He.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Ge.unbindTexture()},this.resetState=function(){w=0,S=0,A=null,Ge.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ur}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function Sy(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=wy(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let g=wy(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wy(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new vt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function w0(n,e){if(e===Jm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===bl||e===hh){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===bl)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Ty(n){let e=[],t=[],i=[],r=new I;n.updateMatrixWorld(!0),n.traverse(a=>{if(!a.isMesh)return;let o=new Map,c=[],{index:l,attributes:{position:h}}=a.geometry,u=a.material.color.clone().add(a.material.emissive);for(let f=0;f<h.count;f++){r.fromBufferAttribute(h,f).applyMatrix4(a.matrixWorld);let d=Math.round(r.x*6)+256*Math.round(r.y*6)+65536*Math.round(r.z*6);o.has(d)||(o.set(d,e.length/3),e.push(r.x,r.y,r.z),t.push(u.r,u.g,u.b)),c.push(o.get(d))}for(let f=0;f<l.count;f+=3){let d=c[l.getX(f)],g=c[l.getX(f+1)],v=c[l.getX(f+2)];d!==g&&g!==v&&d!==v&&i.push(d,g,v)}});let s=new It;return s.setAttribute("position",new bt(e,3)),s.setAttribute("color",new bt(t,3)),s.setIndex(i),s.computeVertexNormals(),s.computeBoundingSphere(),new nt(s,new Yc({vertexColors:!0,side:Et}))}function Ay(){let n=[new Ts(27,1.05,5,40).rotateX(1.57)];for(let e=0;e<4;e++)for(let[t,i]of[[12,3],[3,12]])n.push(new Ai(t,i,1).translate(0,0,9.7).rotateY(e*Math.PI/2));return Sy(n)}var mr=["Azul","Laranja"],mi=["#55dfff","#ff924b"],S0=n=>n.mode==="squad"?"Esquadr\xE3o":n.mode==="last"?"\xDAltimo Sobrevivente":n.shared?"Tempo herdado":"5 min seguidos",gr=(n,e,t)=>n.mode==="squad"&&n.teams[e.i]===n.teams[t.i],ji=n=>!n.out&&!n.dead,T0=(n,e)=>n.planes.filter(t=>ji(t)&&(n.mode==="last"||gr(n,n.planes[e],t))&&t.i!==e);function Ey(n,e){if(e!=="squad"&&e!=="last")return;n.mode=e,n.teams=[],n.planes.filter(i=>!i.out).sort((i,r)=>Number(i.bot)-Number(r.bot)).forEach((i,r)=>n.teams[i.i]=r%2),n.points=[0,0],n.radius=4e3}function Cy(n){return n>60?2200+1800*Math.min(1,Math.max(0,(n-150)/30)):450+1750*Math.max(0,n)/60}var Us=n=>Math.hypot(n.x,n.y,n.z);function A0(n,e){return(n.dead?1:0)-(e.dead?1:0)||(e.fell||0)-(n.fell||0)||e.kills-n.kills||e.integrity-n.integrity||Us(n)-Us(e)||n.i-e.i}function Ry(n,e){let t=n.planes.filter(ji);if(n.mode==="last"){if(t.length>1&&n.left>0)return;let i=n.planes.filter(r=>!r.out);for(let r of i)r.integrity=Math.max(0,r.hp)/e[r.j];n.win=i.sort(A0)[0]?.i??0,n.result=t.length===1?"Sobreviv\xEAncia":t.length?"Tempo esgotado":"Queda simult\xE2nea"}else{let i=new Set(t.map(s=>n.teams[s.i]));if(i.size===2&&n.left>0)return;let r=n.points[0]-n.points[1];n.winner=i.size===1?[...i][0]:r===0?-1:r>0?0:1,n.result=i.size===1?"Elimina\xE7\xE3o total":i.size?"Tempo esgotado":"Queda simult\xE2nea",n.win=n.planes.find(s=>!s.out&&n.teams[s.i]===n.winner)?.i??0}}function Iy(n){let e=new Fi(1,24,16),t=mi.map(r=>new Ft({transparent:!0,depthWrite:!1,uniforms:{ink:{value:new Me(r)}},vertexShader:`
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
     }`})),i=Array.from({length:8},()=>{let r=new nt(e,t[0]);return r.visible=!1,n.add(r),r});return(r,s,a,o)=>{for(let[c,l]of i.entries()){let h=r?.planes[c];if(l.visible=r?.mode==="squad"&&c!==s&&ji(h)&&!o(a,h,r.time,r.arena),!l.visible)continue;l.material=t[r.teams[c]],l.position.copy(h);let u=a.distanceTo(l.position);l.visible=u>10,l.scale.setScalar(Math.max(8.4,u*.017))}}}function Py(n){let e=new Map,t=new Map,i=n.clone();return Ly(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Ly(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Ly(n.children[i],e.children[i],t)}var E0=new Map;function dh(n){if(E0.has(n))return E0.get(n);let e=256,t=new Float32Array(e*e),i=new Uint8Array(e*e*4),r=new Uint8Array(i.length),s=37491,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296-.5,o=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=a();for(let g=0;g<e;g++){let v=f*e+g,p=a(),m=0,M=.83;if(n==="weave"){let y=((g>>4)+(f>>4))%4<2,x=y?g:f,T=y?f:g,w=o((x%16+.5)/16),S=o(x/2),A=w*o((T%16+.5)/16);m=.85*w+.09*S,M=.39+.29*w+.19*A+.08*S+(y?.14:0)+.06*p}else if(n==="tread"){let y=(g+f)%64-32,x=(g-f+288)%64-32;m=Math.max(0,1-Math.hypot(y/23,x/7))*3+.12*p,M=.54+.13*m+.24*p}else if(n==="hide")m=.21*p+.12*Math.sin((g+3*o(f/8))*Math.PI/4)*o(f/4),M=.75+.35*p+.3*m;else if(n==="skin"){let y=Math.min(g,f),x=g===6&&f%32===6||f===6&&g%32===6;m=y===0?-1.15:x?-.6:.045*p,M=y===0?.51:x?.29:.91+.065*p+.028*d}else m=.13*d+.06*p,M=.81+.23*d+.15*p+.045*o(f/32);t[v]=m,i.fill(Math.round(255*kt.clamp(M,0,1)),4*v,4*v+3),i[4*v+3]=255}}let c=(f,d)=>t[(d&255)*e+(f&255)],l=new I;for(let f=0;f<e;f++)for(let d=0;d<e;d++){l.set(c(d-1,f)-c(d+1,f),c(d,f-1)-c(d,f+1),1).normalize();let g=(f*e+d)*4;r.set([128+126*l.x,128+126*l.y,128+126*l.z,255],g)}function h(f){let d=new ui(f,e,e);return d.wrapS=d.wrapT=xi,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=di,d.magFilter=Xt,d.needsUpdate=!0,d}let u={map:h(i),normalMap:h(r)};return E0.set(n,u),u}function Dy(n,e){n.traverse(t=>{if(!t.isMesh)return;let i=t.material,r=e?{Carbon:"weave",Leather:"hide",Rubber:"hide",Gunmetal:"brushed",Nickel:"brushed",Tread:"tread"}[i.name]:{Enamel:"skin",Ceramic:"skin",Gunmetal:"brushed",Nickel:"brushed"}[i.name];if(!r)return;let s=t.geometry;if(!s.attributes.uv){let{position:o,normal:c}=s.attributes,l=new Float32Array(o.count*2);for(let h=0;h<o.count;h++){let u=Math.abs(c.getX(h)),f=Math.abs(c.getY(h)),d=Math.abs(c.getZ(h));l[2*h]=(u>Math.max(f,d)?o.getZ(h):o.getX(h))*.56,l[2*h+1]=(f>=Math.max(u,d)?o.getZ(h):o.getY(h))*.56}s.setAttribute("uv",new vt(l,2))}let a=dh(r);if(Object.assign(i,a),i.roughnessMap=a.map,i.normalScale.setScalar({weave:.52,brushed:.55,hide:.57,skin:.24,tread:.85}[r]),i.roughness={weave:.54,brushed:.44,hide:.83,skin:.37,tread:.64}[r],e){let o={Carbon:4478312,Leather:3490899,Rubber:1647922,Gunmetal:6648962};o[i.name]&&i.color.setHex(o[i.name])}})}var Uy=new I(0,0,1),ho=Math.PI/180,Ny=new I(0,0,-1),bd=new I,Fy=new I,Oy=new Tt;function By(n,e,t,i,r){bd.copy(Ny).applyQuaternion(t.quaternion),Fy.copy(Ny).applyQuaternion(i.quaternion),Oy.setFromUnitVectors(bd,Fy),n.quaternion.copy(e.quaternion).multiply(Oy).multiply(t.quaternion),bd.set(.046*r,0,.024).applyQuaternion(n.quaternion),n.position.copy(t.position).applyQuaternion(e.quaternion).add(e.position).sub(bd)}function zy(n,e,t){let i=Py(n),r=i.getObjectByName("Jacket"),s=r.position.clone();r.removeFromParent(),r.position.set(0,0,0),t.add(r),e.add(i);for(let f of[i,r])f.traverse(d=>{if(!d.isMesh)return;d.frustumCulled=!1,d.receiveShadow=d.castShadow=!0;let g=d.material;if(g.normalMap)return;let v={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(v){if(Object.assign(g,dh(v)),v==="weave"){let p=g.name==="Nomex"?6:2;for(let m of["map","normalMap"])g[m]=g[m].clone(),g[m].repeat.set(p,p*.36)}g.normalScale.setScalar(v==="weave"?.48:v==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let a=Array.from({length:4},(f,d)=>[0,1,2].map(g=>i.getObjectByName("Digit"+d+"_"+g))),o=[0,1,2].map(f=>i.getObjectByName("Thumb"+f)),c=[0,0,0,0,0],l=new I,h=new I,u=i.getObjectByName("Gauntlet").children.find(f=>f.material.name==="Rescue");return u.material=u.material.clone(),function(d,g,v,p,m,M,y,x){e.scale.x=d;let T=1-Math.exp(-x*27);for(let S=0;S<4;S++){let A=S===0?m?M?.88+.12*g:.78+.22*g:.035+.965*g:m?1:.18+S*.055+(.82-S*.055)*v;c[S]+=(A-c[S])*T;let _=a[S],b=c[S];_[0].rotation.set((1.4-S)*.045*(1-b),0,ho*b*(S===0?31:39)),_[1].rotation.z=ho*b*(S===0?44:48),_[2].rotation.z=ho*b*(S===3?40:44)}c[4]+=((m?M?.55+.25*p:.88+.12*p:p*.66+v*.34)-c[4])*T,o[0].rotation.z=ho*(-38+38*c[4]),o[0].rotation.x=ho*(m?-16:-42)*(1-c[4]),o[1].rotation.x=ho*(-9+8*c[4]),o[2].rotation.z=ho*(-17+14*c[4]),u.material.emissive.setHex(m?21560:y?7421960:0),t.position.copy(s),t.position.x*=d,t.position.applyQuaternion(e.quaternion).add(e.position),h.set(d*.295,-.414,.128),l.subVectors(h,t.position);let w=l.length();w<.015&&l.copy(Uy),t.quaternion.setFromUnitVectors(Uy,l.normalize()),t.scale.set(d,1,Math.max(.2,Math.min(1.85,w/.268)))}}function ky(n,e){let t={value:0};return n.traverse(i=>{if(!i.isMesh)return;let r=i.material=i.material.clone();r.onBeforeCompile=s=>{s.uniforms.palmContact=t,s.vertexShader=`varying vec3 atGrip;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 atGrip=position;`),s.fragmentShader=`uniform float palmContact; varying vec3 atGrip;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
        float gap=length((atGrip-vec3(0.,${e?".115":".202"},0.))*vec3(${e?"1.,.6":".7,1."},.7));
        outgoingLight*=1.-palmContact*.59*(1.-smoothstep(.034,.085,gap));
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>e?"power-contact":"stick-contact"}),t}function Vy(n){let e={value:Array.from({length:4},()=>new I(0,-10,0))};return n.traverse(t=>{if(!t.isMesh||!t.material.isMeshStandardMaterial)return;let i=t.material=t.material.clone();i.onBeforeCompile=r=>{r.uniforms.sleeves=e,r.vertexShader=`varying vec3 cockpitPoint;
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
     #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"cockpit-contact"}),(t,i)=>{t.forEach((r,s)=>{let a=e.value[s*2],o=e.value[s*2+1];if(!r.glove.visible){a.set(0,-10,0),o.copy(a);return}a.set(.04*r.glove.scale.x,0,0).applyQuaternion(r.glove.quaternion).add(r.glove.position).sub(i),o.set(0,0,.245*r.arm.scale.z).applyQuaternion(r.arm.quaternion).add(r.arm.position).sub(i)})}}var aE=new I(0,1,0),Gy=new I(0,125.55,3214),ph=new I(3.4,121.55,3200);function Hy(){let n=Gy.clone(),e=new I,t=new I,i=0,r=null,s=0,a=!1;function o(){n.copy(Gy),i=0,r=null,a=!1}function c(u,f,d,g,v,p){!a&&Math.abs(g)>.72&&(i-=Math.sign(g)*Math.PI/6,a=!0),Math.abs(g)<.36&&(a=!1),e.copy(v).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(i),0,-Math.cos(i)),e.normalize(),t.crossVectors(e,aE);let m=Math.min(.055,p)*3.6/Math.max(1,Math.hypot(u,f));n.addScaledVector(e,-f*m).addScaledVector(t,u*m),n.x=kt.clamp(n.x,-16,18),n.z=kt.clamp(n.z,3183,3220),n.y=kt.clamp(n.y-d*m*.7,121.99,133)}function l(u){(u===void 0||r===u)&&(r=null)}function h(u,f,d,g){f||l(u);let v=g.direction,p=g.origin,m=v.y<-.015?(ph.y-p.y)/v.y:-1,M=p.x+m*v.x-ph.x,y=p.z+m*v.z-ph.z,x=Math.hypot(M,y),T=m>0&&m<40&&x<5.48,w=Math.atan2(M,y);d&&f&&T&&r===null&&(r=u,s=w);let S=0;return r===u&&m>0&&x>.18&&(S=Math.atan2(Math.sin(w-s),Math.cos(w-s)),Math.abs(S)>.75&&(S=0),s=w),{over:T,delta:S,holding:r===u,distance:m}}return{position:n,reset:o,move:c,drag:h,release:l,get yaw(){return i}}}var{sin:da,cos:pa,abs:oE,min:C0,max:wd}=Math;function Gr(n,e,t){let i=C0(1,wd(0,(t-n)/(e-n)));return i*i*(3-2*i)}var Hr=[[-330,64,1650,520,75,1],[690,96,1730,510,90,1],[-850,172,570,625,115,1],[-980,56,-1440,710,94,1],[1140,85,-430,840,110,1],[230,55,-2330,660,78,1],[-1410,82,1960,530,110,1],[1850,135,1250,710,135,1],[-965,395,1470,560,155,0],[915,510,1010,665,188,0],[-170,620,-855,615,199,0],[1530,350,-1380,645,166,0],[-1410,560,-300,720,220,0],[460,730,2170,505,159,0],[-1580,380,-1900,760,180,0],[2120,560,130,790,236,0]];for(let n=0;n<32;n++){let e=n*2.39996,t=490+Math.sqrt(n/32)*2800;Hr.push([pa(e)*t,1060+da(n*3.4)*150+pa(n)*103,da(e)*t,588+147*da(n*1.87),200+45*pa(n),0])}function Sd(n,e=0){let t=n*.022+e*1.8;return{x:310*da(t),z:180*da(.79*t+.36),strength:.68+.29*da(t*1.45-.6)+.03*pa(t*4),dx:6.82*pa(t),dz:3.1284*pa(.79*t+.36)}}function Td(n,e,t=!0){let i=0,r=n.x-e.x,s=n.z-e.z;for(let a=0;a<Hr.length;a++){let o=Hr[a],c=(n.y-o[1])/o[4];if(oE(c)>=1)continue;let l=(r-o[0])/o[3],h=(s-o[2])/o[3],u=1-l*l-h*h-c*c;if(u>0){let f=t?o[5]?.15:.82+.18*u*u:o[5]?.62:1;i+=u*u*f}}return C0(1,i*(.65+.5*e.strength))}function Wr(n,e,t,i){let r=e.x-n.x,s=e.y-n.y,a=e.z-n.z,o=Math.sqrt(r*r+s*s+a*a);if(o<170)return!1;let c=Sd(t,i),l=Math.ceil(o/95),h=0;for(let u=0;u<l;u++){let f=(u+.5)/l;if(h+=Td({x:n.x+r*f,y:n.y+s*f,z:n.z+a*f},c),h*o>170*l)return!0}return!1}function Wy(n,e,t,i){let r=Sd(e,t),s=i(n.x,n.z,t),a=n.y-s,o=.28+.72*Gr(12,1100,n.y),c=da(.76*e+n.z*.006+n.x*.003)*pa(.32*e-.009*n.y),l=o*(.68+.64*r.strength),h=r.dx*l,u=r.dz*l,f=(s-i(n.x-h*14,n.z-u*14,t))/14,d=C0(3,wd(0,f))*(1-Gr(50,405,a)),g=([1,.77,.43,.84][n.j]||1)*(Td(n,r,!1)*2.5+(n.wake||0)*4.2),p=Gr(2,7,n.age)*(n.tookControl||n.bot?1:.16+.84*Gr(18,23,n.age))*Gr(2,42,a);n.wx=p*(h+2*c+g*da(e*4.8+n.z*.026)),n.wz=p*(u+c),n.wy=p*(d+g*pa(e*5.5+n.x*.031)+.38*c)}function Xy(n,e){let t=0;for(let i of e){if(i.i===n.i)continue;let r=i.x-n.x,s=i.y-n.y,a=i.z-n.z,o=r*i.f.x+s*i.f.y+a*i.f.z;if(o<6||o>205)continue;let c=Math.sqrt(wd(0,r*r+s*s+a*a-o*o));t=wd(t,Gr(6,26,o)*(1-Gr(65,205,o))*(1-Gr(6,15+o*.09,c)))}return t}var lE=[[3650,23,5.4,.095,65],[5600,28,4.2,.135,76],[9200,55,6.1,.245,49],[4900,31,3.8,.165,60]],R0=9.80665,cE=1.225,Xr=kt.clamp,I0=1700/3.6,Ad=n=>n.vx==null?null:new I(n.vx,n.vy,n.vz);function P0(n,e){n.vx=e.x,n.vy=e.y,n.vz=e.z,n.speed=e.length()}function hE(n){let e=Math.abs(n);return Math.sign(n)*(e<=.28?5.4*e:1.512*Math.max(.28,1-4*(e-.28)))}function qy(n,e,t,i,r,s,a){let[o,c,l,h,u]=lE[n.j],f=n.speed,d=Ad(n)??new I(0,0,-f).applyQuaternion(i),g=d.lengthSq()>1e-4?d.normalize():new I(0,0,-1).applyQuaternion(i),v=new I(0,0,-1).applyQuaternion(i),p=new Tt().setFromUnitVectors(v,g).multiply(i),m=Xr(e.roll||0,-1,1);Math.abs(m)>.88&&(n.acro=!0),Math.abs(m)<.09&&(n.acro=!1);let M=e.free!==!1||n.acro,y=new I(1,0,0).applyQuaternion(p).y,x=r*(M?-m:Xr((-m*(e.soft?.72:1.13)-y)*4,-1,1)),T=1-Math.exp(-t/h),w=x*t+(n.omega-x)*h*T;n.omega+=(x-n.omega)*T,p.multiply(new Tt().setFromAxisAngle(new I(0,0,1),w));let S=new I(0,1,0).applyQuaternion(p),A=new I(1,0,0).applyQuaternion(p),_=Math.hypot(g.x,g.z),b=.5*cE*f*f*c/o,R=Xr(e.pitch||0,-1,1),B=Xr(e.yaw||0,-1,1);(m||R||B)&&(n.tookControl=!0);let U=R0*_*(M?1:1/Math.max(.55,S.y)),F=Math.min(.34,U/Math.max(.01,5.4*b)),V=!e.manual&&!n.tookControl&&n.age<4.3?Xr((.105-Math.asin(Xr(g.y,-1,1)))*4,-.3,.32):R*r*.4,X=Xr(V*f/Math.max(1,5.4*b),-.34,.34);n.alpha+=(X-n.alpha)*T,n.beta+=(B*Math.min(.19,r*.34*f/Math.max(1,4.5*b))-n.beta)*T;let q=F+n.alpha,Z=hE(q),ie=n.beta*4.5;n.stall=Math.abs(q)>.28||f<24&&g.y>0;let he=b*Z;n.load=he/R0;let Oe=.023+Z*Z/(Math.PI*l*.8)+ie*ie*.06+.32*Math.max(0,Math.abs(q)-.28),Be=b*Oe,z=b*(.023+Math.min(1.5,F*5.4)**2/(Math.PI*l*.8)),j=Xr((Math.max(s,f)-255)/120,0,1),re=f>I0+1,J=a?6:re?4:.34+j*1.65,pe=Xr((s-f)*.34+z,-30,u),ve=z+Xr((s-f)*J,re?-680:-110,a?900:u*(1+j*1.25)),Se=pe+j*(ve-pe),st=S.multiplyScalar(he).addScaledVector(A,b*ie);st.y-=R0;let ft=st.dot(g);f<24&&g.y>.985&&st.addScaledVector(new I(0,-1,0).applyQuaternion(p),2*(1-f/24)),st.addScaledVector(g,-ft);let Qe=Math.max(.1,f+(Se-Be+ft)*t),N=new I().crossVectors(g,st),Wn=Math.min(1.6,N.length()/Math.max(1,(f+Qe)/2))*t;if(Wn>1e-10){let ct=new Tt().setFromAxisAngle(N.normalize(),Wn);p.premultiply(ct),g.applyQuaternion(ct)}return P0(n,g.multiplyScalar(Qe)),p.multiply(new Tt().setFromEuler(new vn(n.alpha,-n.beta,0,"YXZ")))}var Ji=["Ba\xEDa da Coroa","Fiordes da Aurora","Caldeira Rubra"],uo=n=>Number.isInteger(n)&&n>0&&n<Ji.length?n:0;var L0=[],Bi=n=>n<0?0:n>1?1:n*n*(3-2*n),El=new Float32Array(65536),D0=191;for(let n=0;n<El.length;n++)D0=Math.imul(1664525,D0)+1013904223>>>0,El[n]=D0/2147483648-1;function Ed(n,e){let t=Math.floor(n),i=Math.floor(e),r=t+i*256&65535,s=Bi(n-t),a=Bi(e-i);return(El[r]*(1-s)+El[r+1&65535]*s)*(1-a)+(El[r+256&65535]*(1-s)+El[r+257&65535]*s)*a}var U0=[[-1390,-1050,1140,1030],[1310,590,890,735],[990,-1700,650,490],[-1170,1500,710,470]];function uE(n,e,t){let i=Math.sqrt(e*e+t*t);if(i>2840||i<280)return-60;let r=Ed(e/510,t/510),s=Ed((e+t)/324,(t-e)/324),a=Ed(e/106,t/106),o=Ed(e/49,t/49),c=80*s+47*a+18*o,l=-120;if(n===1){let d=Math.abs(e-355*Math.sin(t/575)-130*r-68*a),g=Math.min(Math.abs(t+640+210*Math.cos(e/465)+105*s),Math.abs(t-1230-250*Math.sin(e/420)+80*a)),v=Bi((d-260)/580)*Bi((g-110)/490)*Bi((2680-d)/900);l=(590+355*r+195*s+178*(1-Math.abs(a))+c)*v-87,l=Math.max(l,136-1.45*Math.abs(d-326+56*s)+c*.74-90*Math.abs(r),260-Math.abs(d-2120+s*120)*1.3+c),l=Math.max(l,125-2.1*Math.abs(d-285+60*r)+c*.58-105*Bi((g-30)/450))}else{for(let[g,v,p,m]of U0){let M=e-g,y=t-v,x=Math.sqrt(M*M+y*y)/p+.055*s+.029*a,T=m*(1.18-1.34*x+.08*r)-m*.26*(1-Bi((x-.09)/.13));l=Math.max(l,T+c*.68)}let d=Math.abs(i-2220-238*r-96*s);l=Math.max(l,375-1.5*d+c+160*r-650*Bi((Math.cos(Math.atan2(e,t)*5+.65)+.12)*1.2))}let h=Math.round(Math.atan2(e,t)*4/Math.PI)*Math.PI/4,u=Math.abs(e*Math.cos(h)-t*Math.sin(h)),f=Math.max(Bi((i-1630)/650)*(1-Bi((u-120)/450)),.83*(1-Bi((u-40)/260)));return Math.max(-95,(l+65)*Bi((2840-i)/450)*Bi((i-280)/350)*(1-f)-65)}function mh(n){if(!L0[n]){let e=new Float32Array(90601);for(let t=0;t<e.length;t++)e[t]=uE(n,t%301*24-3600,Math.floor(t/301)*24-3600);L0[n]=e}return L0[n]}function Yy(n,e,t){let i=mh(n),r=(e+3600)/24,s=(t+3600)/24;if(r<0||s<0||r>=300||s>=300)return 0;let a=Math.floor(r)+301*Math.floor(s);r%=1,s%=1;let o=i[a],c=i[a+1],l=i[a+301],h=i[a+301+1];return Math.max(0,r+s<=1?o+(c-o)*r+(l-o)*s:h+(l-h)*(1-r)+(c-h)*(1-s))}function N0(n,e){let t=new Za(e.map(([i,r])=>new I(i,0,r)),!0);return t.arcLengthDivisions=e.length*384,{line:t,speed:n,period:t.getLength()/n}}var Zy=[N0(15,[[185,2100],[205,1630],[185,1100],[-35,781],[-270,1050],[-192,1610],[-174,2040],[-82,2340],[128,2350]]),N0(11,[[534,2170],[814,2035],[1205,2170],[1440,2350],[1250,2540],[740,2510],[465,2400]]),N0(13,[[-425,2580],[-989,2650],[-1520,2490],[-1750,2230],[-1890,2400],[-1540,2770],[-848,2900],[-278,2820],[-139,2640]])],B0=[.02,.44,.18,.67,.06,.58],f5=B0.map((n,e)=>Zy[e>>1].period),F0=new I,O0=new I;function z0(n,e){let{line:t,speed:i,period:r}=Zy[n>>1],s=B0[n]+e/r,a=s-Math.floor(s);return t.getPointAt(a,F0),t.getTangentAt(a,O0),[F0.x,F0.z,Math.atan2(-O0.x,-O0.z),i]}var qr=n=>B0.map((e,t)=>z0(t,n));var zi=["Andorinha","Falc\xE3o","Condor","Arraia"],ma=[85,95,130,105],fo=zi.map(()=>I0),xr=[155,115,85,125],yh=["M\xEDssil","Escudo","Impulso","Reparo","Flares"];var Pd=["Vega","Fal\xE9sia","Brisa","\xCDcaro","Lua","Raio","Nimbo","Trov\xE3o"],fE=[215,255,185,220],Ld=(n,e=!1)=>(e?650:900)+Math.max(0,n-220),ge=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n)),En=Math.PI*2,vh=n=>Math.atan2(Math.sin(n),Math.cos(n)),qt=n=>n.q?new Tt().fromArray(n.q).normalize():new Tt().setFromEuler(new vn(n.pitch,n.yaw,n.bank,"YXZ")),$e=n=>new I(n.x,n.y,n.z),Zn=n=>new I(0,0,-1).applyQuaternion(qt(n)),po=n=>(Ad(n)??Zn(n).multiplyScalar(n.speed)).add(new I(n.wx||0,n.wy||0,n.wz||0)),H0=n=>n.speed?po(n).normalize():Zn(n),en=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Yr=n=>({x:3200*Math.sin(n*En/8),z:3200*Math.cos(n*En/8),y:124,yaw:n*En/8});function Fs(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Ky=Fs(32),dE=[[-1400,-500,870,580],[-1550,450,700,600],[-2200,50,880,720],[-710,-1800,660,690],[680,-1700,580,520],[1180,1430,620,450],[-900,1980,600,350],[2350,-880,480,260],[1800,420,670,120],[-250,0,200,345],[250,0,200,345]],V0=450,yr=16,xn=V0+1,An=new Float32Array(xn**2),$y=Fs(4291),pE=Float32Array.from({length:65536},()=>$y()*2-1);function gh(n,e){let t=Math.floor(n),i=Math.floor(e),r=n-t,s=e-i;r*=r*(3-2*r),s*=s*(3-2*s);let a=(o,c)=>pE[(o&255)+((c&255)<<8)];return(1-s)*(a(t,i)*(1-r)+a(t+1,i)*r)+s*(a(t,i+1)*(1-r)+a(t+1,i+1)*r)}function Rd(n){return n=ge(n,0,1),n*n*(3-2*n)}for(let n=0;n<An.length;n++){let e=n%xn*yr-3600,t=Math.floor(n/xn)*yr-3600,i=-38,r=gh(e/168,t/168),s=gh(e/55,t/55),a=Math.abs(gh(e/104+r*.45,t/192)),o=gh(t/242,e/273),c=1-Math.abs(gh(e/119+o*.71,t/142+r*.86));for(let[h,u,f,d]of dE){let g=((e-h)**2+(t-u)**2)/f**2;if(g<1.5){if(d>=350){let m=Math.sqrt(g)+.135*r+.074*o+.033*s,M=Rd((1.05-m)/.48),y=Rd((.86-m)/.83),x=1-c*c;i=Math.max(i,d*(M*(.42+.12*o+.068*r+.044*s-.17*x)+y*(.66-.22*a))-36+18*r);continue}let p=1-Math.max(0,g+.12*r+.05*s+(d===345?.24*o+.13*a:0))**1.72;i=Math.max(i,d*(p+.16*r-.19*a+.05*s)-12)}}t<-800&&(i=Math.min(i,(Math.abs(e-170*Math.sin(t/260))-115)*3));let l=Math.min(Math.abs(e),Math.abs(t),Math.abs(Math.abs(e)-Math.abs(t))*.707);if(e*e+t*t>42e4&&i>45){let h=45+Math.max(0,l-69)*2.65;e>1100&&t>0&&t<1e3&&e>t+450?i=Math.min(i,h):i=45+(i-45)*Rd((l-54)/(260+r*85+o*42))}An[n]=Math.max(-38,i)}for(let n=0;n<2;n++){let e=An.slice();for(let t=xn+1;t<e.length-xn-1;t++){let i=Rd((e[t]-90)/120);if(!i)continue;let r=(e[t-xn]+e[t+xn]+e[t-1]+e[t+1])*.25;An[t]+=(r-e[t])*i*.72}}for(let n=0;n<35e3;n++){let e=Math.floor($y()*An.length),t=0;for(let i=0;i<32&&An[e]>12;i++){let r=e;for(let a of[-1,1,xn,-xn,xn+1,xn-1,1-xn,-xn-1])An[e+a]<An[r]&&(r=e+a);let s=ge(((An[e]-An[r])*.19-t)*.33,-2,2.8);if(An[e]-=s,t+=s,r===e)break;e=r}}function Cn(n,e,t=0){if(t)return Yy(t,n,e);let i=(n+3600)/yr,r=(e+3600)/yr;if(i<0||r<0||i>=V0||r>=V0)return 0;let s=Math.floor(i)+xn*Math.floor(r);i%=1,r%=1;let a=An[s],o=An[s+1],c=An[s+xn],l=An[s+xn+1];return Math.max(0,i+r<=1?a+(o-a)*i+(c-a)*r:l+(c-l)*(1-i)+(o-l)*(1-r))}var xh=[];for(let n=0;n<9;n++)for(let e=0;e<9;e++){let t=1370+n*104,i=24+e*112,r=Cn(t,i);r>35&&n!==4&&e!==4&&i>105&&xh.push([t,i,25+Ky()*14,r+60+Ky()**2*420])}var Ci=Array.from({length:6},(n,e)=>[(-1)**e*(230+173*e),1910+97*e,.21*e]),Dd=[],Id=new Map,Cd=Fs(725);for(let n=0;n<An.length;n++){let e=An[n],t=n%xn*yr-3600,i=Math.floor(n/xn)*yr-3600;if(e>20&&e<520&&Math.abs(e-Cn(t+11,i+9))<9&&Math.abs(e-Cn(t-9,i+11))<10&&Cd()<.53&&!(t>1300&&i>80&&t<2360&&i<990)){let r=6+Cd()*9;for(let s=0;s<2;s++){let a=t+Cd()*18-9,o=i+Cd()*18-9,c=Cn(a,o);if(c<12||Math.abs(c-e)>10)continue;let l=[a,c+r*.44,o,r,n];Dd.push(l);for(let h=Math.floor((a-r)/32);h<=Math.floor((a+r)/32);h++)for(let u=Math.floor((o-r)/32);u<=Math.floor((o+r)/32);u++){let f=h*512+u;Id.has(f)||Id.set(f,[]),Id.get(f).push(l)}}}}var k0=Array.from({length:49},(n,e)=>297+21*Math.cos(e*.287)+11*Math.sin(e*.64)+5*Math.sin(1.53*e)+27*Math.abs(e/24-1));function mE(n){let e=(n+252)/10.5,t=Math.floor(e);return k0[t]+(k0[t+1]-k0[t])*(e-t)}function Os(n,e=Ci,t=0){let{x:i,y:r,z:s}=n,a=Math.abs(i),o=Math.abs(s-1650);if(t){if(r<=Cn(i,s,t))return!0;if(r>150)return!1}else{if(r>920)return!1;if(r<=Cn(i,s))return!0;if(r<560){let c=Id.get(Math.floor(i/32)*512+Math.floor(s/32));if(c)for(let[l,h,u,f]of c){let d=(r-h)/f,g=((i-l)**2+(s-u)**2)/(f*f),v=h-f*.44;if(!(d<-.8||d>1.34)){if(g<.014&&d<.65)return!0;if(v<50){if(d>.39&&d<1.1&&g<.8)return!0}else if(v>220){if(d>-.16&&g<(.84-.55*d)**2)return!0}else if(g+((d-.3)*.92)**2<.75)return!0}}}if(r<21)for(let[c,l,h]of e){if(Math.abs(i-c)>33||Math.abs(s-l)>33)continue;let u=Math.abs((i-c)*Math.cos(h)-(s-l)*Math.sin(h)),f=(s-l)*Math.cos(h)+(i-c)*Math.sin(h);if(u<9.5&&Math.abs(f)<30&&r<=6||u<7.5&&Math.abs(f-6)<12.5&&r<=13.5||u<4&&Math.abs(f-8)<3&&r<=19.5)return!0}if(r<206.5&&Math.abs(i-895)<39&&Math.abs(s-2214)<39){let c=r<10?35:r<15?29:r<164?24-r/16:r<180?22:r<195?15:r<199?18:18-(r-199)*2;if((i-895)**2+(s-2214)**2<c**2)return!0}if(a<252&&Math.abs(s)<50&&r<mE(i)&&r>220-a*a*.0024)return!0;if(i>1300&&i<2400&&s>-50&&s<1040)for(let c=0;c<xh.length;c++){let[l,h,u,f]=xh[c],d=Math.abs(l-i),g=Math.abs(h-s),v=c%4,p=v===1&&r>f*.66?u*.84:u;if(d<=p+1&&g<=p+1&&d+g<=p*(2-[.15,.2,.31,.49][v])+2&&r<f+4||Math.max(d,g)<u*.51&&r<f+17)return!0}if(o<41&&a<=801&&r<346){let c=Math.abs(a-404);if(o<=18&&r>=140&&r<=159||c<28&&o<40.5&&r<16||c<20&&o<32&&r<28||c<=13.5&&Math.abs(o-21)<=7.5&&r<=341)return!0;if(c<=11.5&&o<=16){if([66,126,268,311].some(l=>Math.abs(r-l)<6))return!0;if(c<=3.1){for(let[l,h]of[[32,60],[72,120],[274,305]])if(r>=l&&r<=h&&Math.abs(o-Math.abs((r-l)/(h-l)*30-15))<3.4)return!0}}if(Math.abs(o-17)<2.4&&r>156){let l=f=>178+153*(1-Math.abs(f-404)/404)**2,h=Math.floor(a/20)*20,u=l(h)+(l(h+20)-l(h))*(a-h)/20;if(Math.abs(r-u)<2.5||Math.abs(o-17)<1&&Math.abs(a-Math.round(a/20)*20)<1&&r<u)return!0}}}if(r<=150&&Math.hypot(i,s)>2870){let c=Math.round(Math.atan2(i,s)*8/En)*En/8,l=Math.abs(i*Math.cos(c)-s*Math.sin(c)),h=s*Math.cos(c)+i*Math.sin(c)-3200;if(l<49&&Math.abs(h)<82&&r<120.5||l<32.5&&h>-308&&h<72&&r>119&&r<121||l>24&&l<28&&h<-80&&h>-302&&r>106&&r<120||l>=29&&l<34&&h>-33&&h<37&&r>121&&r<145||l<36.5&&h>-37&&h<47&&r>=121&&(l>=33.5||h>=43.5||r>=146.5))return!0}return!1}function vr(n,e,t=Ci,i=0){let r=Math.ceil(en(n,e)/4);for(let s=1;s<r;s++)if(Os($e(n).lerp(e,s/r),t,i))return!1;return!0}var W0=()=>({x:0,y:450,z:0});function jy(n=!1,e=!1,t=!0,i=0){i=uo(i);let r={arena:i,time:-3,patrol:!0,king:-1,left:300,shared:n,training:e,win:-1,crown:W0(),drop:0,planes:[],boxes:[],shots:[],events:[],seq:0};for(let s=0;s<8;s++){let a=_h(s,s%4,Pd[s],!0);a.out=!t,r.planes.push(a)}for(let s=0;s<16;s++){let a=s*En/16,o=s%2?960:2040,c=o*Math.sin(a),l=o*Math.cos(a);r.boxes.push({x:c,z:l,y:Math.max(Cn(c,l,i)+100,s%2?510:320),type:s%5,cd:0})}return r}function _h(n,e,t,i=!1){return{i:n,j:e,name:t,bot:i,...Yr(n),q:null,acro:!1,pitch:0,bank:0,speed:0,wx:0,wy:0,wz:0,wake:0,weatherTime:null,region:0,vx:null,vy:0,vz:0,omega:0,alpha:0,beta:0,load:0,stall:!1,hp:ma[e],heat:0,cool:0,hot:!1,dead:0,age:0,miss:0,item:-1,shield:0,boost:0,nitro:1,turbo:!1,recharge:0,exhausted:!1,tookControl:!1,heal:0,lock:0,target:-1,kills:0,deaths:0,steals:0,hold:0,best:0,streak:0,hits:0,fired:0,assists:0}}function Cl(n,e,t,i=-1,r=0){n.events.push({id:++n.seq,t:e,x:t.x,y:t.y,z:t.z,i:t.i,k:i,extra:r,time:n.time}),n.events.length>36&&n.events.shift()}function X0(n,e){n.king=e,n.shared||(n.left=300);for(let t of n.planes)t.streak=0;if(e>=0){let t=n.planes[e];t.steals++,Cl(n,"crown",t)}}function gE(n,e){e.i===n.king&&(X0(n,-1),n.crown=$e(e),n.crown.y=Math.max(250,Cn(e.x,e.z,n.arena)+100,e.y),(Os(n.crown,n.patrol?qr(n.time):Ci,n.arena)||n.crown.length()>2950)&&(n.crown=W0()),n.drop=n.time)}function G0(n,e,t,i){e.hp=0,e.deaths++,e.dead=n.mode==="squad"?Math.min(20,2+3*e.deaths):n.mode==="last"?1:5,n.mode==="last"&&(e.fell=n.time),n.mode==="squad"&&t>=0&&n.points[n.teams[t]]++,e.protect=!1;let r=n.planes[t];r&&r.kills++;for(let[s,a]of Object.entries(e.damage||{}))+s!==t&&n.time-a<8&&n.planes[s].assists++;e.damage={},Cl(n,"death",e,t,i),n.king===e.i&&(r&&!r.dead&&!r.out?X0(n,t):gE(n,e))}function vE(n,e,t,i,r){if(!(e.dead||e.protect)){if(e.shield>0){let s=Math.min(i,e.armor);e.armor-=s,i-=s,e.armor||(e.shield=0)}e.hp-=i,(e.damage??={})[t]=n.time,e.heal=0,n.planes[t].hits++,Cl(n,"hit",e,t),e.hp<=0&&G0(n,e,t,r)}}function xE(n,e,t){let i=n.king===e.i,r=n.planes[n.king]||n.crown,s=n.time*.144+e.i,a=i?{x:2020*Math.sin(s),z:2e3*Math.cos(s),y:910+175*Math.cos(s*4)}:r;if(n.training&&(a={x:1450*Math.cos(s),z:1430*Math.sin(s),y:760}),!i&&n.king>=0&&!e.miss&&e.item<0&&e.i%2){let g=n.boxes.find(v=>!v.cd&&en(e,v)<510&&Zn(e).dot($e(v).sub(e).normalize())>.76);g&&(a=g)}if(n.mode){let g=1/0;a=null;for(let p of n.planes){if(p===e||!ji(p)||gr(n,e,p))continue;let m=en(e,p)+(p.protect?300:0);m<g&&(g=m,a=p)}let v={x:0,y:Math.min(1050,n.radius*.39),z:0};(e.age<7||!a||n.mode==="last"&&Us(e)>n.radius*.79&&Zn(e).dot($e(e))>0)&&(a=v)}let o=en(e,a),c=Zn(e),l=$e(a).sub(e),h=!n.veteran&&a.bot===!1&&!i;h&&(e.focusId!==a.i||e.focusDeaths!==a.deaths)?(e.focusId=a.i,e.focusDeaths=a.deaths,e.reactAt=n.time+.55+.08*(e.i%4)):h||(e.focusId=-1),!i&&a.speed&&l.addScaledVector(po(a),(h?.68:1)*o/Ld(e.speed));let u=vh(Math.atan2(-l.x,-l.z)-e.yaw),f=Math.atan2(l.y,Math.hypot(l.x,l.z));for(let g=1;g<=5;g++){let v=$e(e).addScaledVector(c,85*g);(Os(v,t,n.arena)||Cn(v.x,v.z,n.arena)>v.y-60)&&(f=Math.max(f,.83))}n.mode&&e.y<Math.min(560,n.radius*.36)&&(f=Math.max(f,.36));let d=!n.training&&!i&&(n.mode?a.i!=null:n.king>=0)&&o<(h?650:950)&&(!h||n.time>=e.reactAt&&a.age>6)&&c.dot(l.normalize())>.982&&Math.sin(n.time*3+e.i*8)>(n.mode==="last"?h?.94:.84:h?.79:.05)&&!Wr(e,a,n.time,n.arena);return{gas:(i?.98:.84+.15*Math.cos(e.i*3))*fE[e.j]/fo[e.j],pitch:ge((f-e.pitch)*3),roll:ge(-u*1.4),yaw:ge(-u*2),fire:d,use:e.hp<70||i,aim:(!h||a.age>6&&n.time>=e.reactAt)&&(!n.mode||a.i!=null)&&e.lock<1&&o<(h?580:830)&&c.dot(l.normalize())>.952}}function Ns(n,e){n.q=e.normalize().toArray();let t=new vn().setFromQuaternion(e,"YXZ");n.yaw=t.y,n.pitch=t.x,n.bank=t.z}var _r=[{tip:[5.57,.105,-.73],engine:[0,.06,4.98],nose:6.73,wing:[3.4,.15,-.45],fin:[1.37,2.19,3.9],gun:1.65},{tip:[5.12,.105,3.31],engine:[.815,.04,5.12],nose:8.56,wing:[3,.15,1.71],fin:[1.97,2.59,3.69],gun:1.78},{tip:[7.45,.105,.85],engine:[1.63,1.42,4.31],nose:6.13,wing:[4.5,.15,-.4],fin:[3.23,1.93,4.22],gun:2.41},{tip:[6.92,.105,2.29],engine:[1.34,.11,3.63],nose:7.08,wing:[3.5,.15,.63],fin:[4.88,.93,2.47],gun:2.1}],yE=_r.map(({tip:n,engine:e,nose:t,wing:i,fin:r},s)=>[[0,-.8,0],[0,-.15,-t],[0,0,[4.98,4.6,4.2,3.28][s]],[0,[1.54,1.37,1.71,1.3][s],-1.7],...[-1,1].flatMap(a=>[n,i,r,e,...s===2?[[1.63,2.22,1.65],[5.27,-.865,-.25]]:s===0?[[5.65,.91,-1]]:[]].map(([o,c,l])=>[o*a,c,l]))]);function _E(n,e,t,i,r){let s=qt(n),a=Math.max(1,Math.ceil(en(n,e)/1.8));for(let o=1;o<=a;o++){let c=o/a,l=t.clone().slerp(s,c),h=e.clone().lerp(n,c);for(let[u,f,d]of yE[n.j])if(Os(new I(u,f,d).applyQuaternion(l).add(h),i,r))return Object.assign(n,h),n.bot||Ns(n,l),!0}return!1}function q0(n,e,t){let i=n.j,r=ge(e.roll||0),s=ge(e.pitch||0);n.age+=t,n.bot&&(n.bank+=ge(vh(-r*(e.soft?.72:1.13)-n.bank)*5)*xr[i]*t*.01745),e.turbo||(n.exhausted=!1),n.turbo=!!(e.turbo&&!n.exhausted&&!n.boost&&n.nitro>0&&n.speed>=68),n.turbo?(n.nitro=Math.max(0,n.nitro-t/3),n.recharge=1,n.nitro<1e-6&&(n.nitro=0,n.exhausted=!0)):n.recharge>0?n.recharge=Math.max(0,n.recharge-t):n.nitro=Math.min(1,n.nitro+t/8);let a=n.turbo||n.boost>0,o=xr[i]/135,c=a?3*fo[i]:ge(e.gas||0,0,1)*fo[i];if(!n.bot&&(n.q||n.speed>=68||Math.abs(n.y-124)>.01))Ns(n,qy(n,e,t,qt(n),xr[i]*Math.PI/180,c,a));else if(n.speed+=ge((c-n.speed)*(a?2.4:1.35)-23*Math.sin(n.pitch)-8*Math.abs(Math.sin(n.bank)),-85,a?169:82)*t,!n.bot||n.speed<68&&n.age<6&&n.y<=124.01&&!n.q)n.pitch=0,n.bank=0,n.y=124;else{let p=(n.speed>45?1:.45)*o;n.yaw=vh(n.yaw+t*p*(Math.sin(n.bank)*1.22-(e.yaw||0)*.62+Math.sin(n.bank)*s*.62)),n.pitch=ge(n.pitch+t*(p*s*1.14*Math.cos(n.bank)-(n.speed<46?.65:0)),-1.54,1.54),n.age<4.3&&!e.manual&&n.pitch<.105&&s>=0&&(n.pitch=Math.min(.105,n.pitch+t*.43))}n.weatherTime!=null&&(n.weatherTime+=t,(n.q||n.bot)&&Wy(n,n.weatherTime,n.region,Cn));let l=po(n),h=l.clone().normalize(),u=$e(n).addScaledVector(l,t),f=u.length(),d=u.clone().normalize(),g=d.dot(h),v=Math.max(430,n.speed*.85);if(f>3980-v&&g>0){let p=ge((f-3980+v)/v,0,1);if(n.yaw=vh(n.yaw+ge(vh(Math.atan2(u.x,u.z)-n.yaw))*t*p*3),(n.bot||n.y>2800)&&(n.pitch+=ge(-Math.asin(d.y)*.3-n.pitch)*t*p*2),n.q){let m=qt(n);Ns(n,qt({...n,q:null})),P0(n,Ad(n).applyQuaternion(qt(n).multiply(m.invert())))}!n.bot&&n.y<2800&&d.setY(0).normalize(),u.addScaledVector(d,-g*p*n.speed*t)}f>3990&&u.clampLength(0,3990),Object.assign(n,{x:u.x,y:u.y,z:u.z})}function Ud(n,e,t=1/60){if(n.win>=0||(n.time+=t,n.time<0))return;n.mode&&(n.left=Math.max(0,300-n.time),n.left<1e-7&&(n.left=0),n.mode==="last"&&(n.radius=Cy(n.left)));let i=n.arena?[]:n.patrol?qr(n.time):Ci,r=1e9,s=-1;n.king<0&&n.time-n.drop>15&&(n.crown=W0());let a=[],o=n.shots.length,c=n.planes.filter(l=>!l.out&&!l.dead&&l.speed>90).map(l=>({i:l.i,x:l.x,y:l.y,z:l.z,f:H0(l)}));for(let l of n.boxes)l.cd=Math.max(0,l.cd-t);for(let l of n.planes){if(l.out)continue;if(l.dead){if(n.mode==="last")continue;if(l.dead=Math.max(0,l.dead-t),!l.dead){let y={...l};l.aggressive=!1,Object.assign(l,_h(l.i,l.j,l.name,l.bot));for(let x of["kills","deaths","steals","best","hold","hits","fired","assists"])l[x]=y[x]}continue}let h=l.bot?xE(n,l,i):e[l.i]||{},u=$e(l),f=qt(l);if(a[l.i]=u,l.weatherTime=n.time-t,l.region=n.arena,l.wake=Xy(l,c),q0(l,h,t),_E(l,u,f,i,n.arena)){G0(n,l,-1,"Impacto");continue}if(n.mode==="last"&&Us(l)>n.radius&&(l.hp-=ma[l.j]*(n.left<=60?.2:.09)*t,l.hp<=0)){G0(n,l,-1,"Domo");continue}l.protect=l.age<3&&!h.fire&&!l.aggressive,h.fire&&(l.aggressive=!0);for(let y of["boost","shield","cool","heal"])l[y]=Math.max(0,l[y]-t);if(l.heal&&(l.hp=Math.min(ma[l.j],l.hp+6.25*t)),!l.protect){if(!n.mode&&n.king<0){let y=$e(l).sub(u),x=u.clone().sub(n.crown),T=y.lengthSq(),w=y.dot(x),S=w*w-T*(x.lengthSq()-625);if(T&&S>=0){let A=(-w-Math.sqrt(S))/T;(A>=0&&A<=1&&A<r||x.lengthSq()<625&&r>0)&&(r=Math.max(0,A),s=l.i)}}for(let y of n.boxes)if(!y.cd&&en(y,l)<48){if(y.type===0){if(l.miss)continue;l.miss=1}else{if(l.item>=0&&!h.swap)continue;l.item=y.type}y.cd=25,Cl(n,"item",l,y.type)}}if(h.use&&l.item>0&&!l.used){let y=l.item;if(l.item=-1,Cl(n,"use",l,y),y===1&&(l.shield=5,l.armor=50),y===2&&(l.boost=3),y===3&&(l.heal=4),y===4)for(let x of n.shots)x.target===l.i&&(x.target=-1)}l.used=!!h.use;let d=Zn(l),g=-1,v=.94;if(h.aim&&l.miss&&!h.cancel){for(let y of n.planes)if((h.follow==null||y.i===h.follow)&&!y.dead&&!y.out&&l!==y&&!gr(n,l,y)&&!y.protect&&en(l,y)<850){let x=d.dot($e(y).sub(l).normalize());x>v&&vr(l,y,i,n.arena)&&!Wr(l,y,n.time,n.arena)&&(v=x,g=y.i)}}h.aim&&(l.lock=g<0?0:Math.min(1,l.target===g?l.lock+t/1.3:t),l.target=g);let p=n.planes[l.target],m=!h.aim&&l.lock>=1&&l.miss&&!h.cancel&&p&&(h.follow==null||h.follow===p.i)&&!gr(n,l,p)&&!p.out&&!p.dead&&!p.protect&&en(l,p)<850&&d.dot($e(p).sub(l).normalize())>.94&&vr(l,p,i,n.arena)&&!Wr(l,p,n.time,n.arena);l.heat<.28&&(l.hot=!1);let M=h.fire&&!l.hot&&!l.cool;if(m||M){let y=$e(l).addScaledVector(d,_r[l.j].nose+.35);m||y.add(new I((l.fired%2?1:-1)*_r[l.j].gun,-.25,0).applyQuaternion(qt(l)));let x={...y,speed:Ld(l.speed,m),v:d,k:l.i,life:m?6:1.23,target:m?l.target:-1,m:!!m};n.shots.push(x),l.fired++,m?(l.miss=0,Cl(n,"missile",l,l.target)):(l.cool=.065,l.heat+=1/60,l.heat>=.999&&(l.hot=!0))}h.aim||(l.lock=0,l.target=-1),(!h.fire||l.hot)&&(l.heat=Math.max(0,l.heat-t*.4))}if(s>=0&&n.king<0&&!n.planes[s].dead&&X0(n,s),n.shots=n.shots.filter((l,h)=>{let u=n.planes[l.target];if(u&&!u.dead&&!u.out){let m=$e(u).sub(l).normalize();m.dot(l.v)<-.1||!vr(l,u,i,n.arena)?l.target=-1:l.v.lerp(m,t*4).normalize()}let f=(l.speed??(l.m?430:900))*t,d=$e(l),g=d.clone().addScaledVector(l.v,f);if(Os(g,i,n.arena)||!vr(d,g,i,n.arena)||g.length()>4e3)return!1;let v,p=1/0;for(let m of n.planes)if(!m.dead&&!m.out&&!m.protect&&m.i!==l.k&&!gr(n,m,n.planes[l.k])){let M=h<o&&a[m.i]?a[m.i]:$e(m),y=M.clone().sub(d),x=g.clone().sub(d).sub($e(m).sub(M)),T=ge(y.dot(x)/(x.lengthSq()||1),0,1);T<p&&y.addScaledVector(x,-T).lengthSq()<(l.m?400:144)&&(v=m,p=T)}return v?(vE(n,v,l.k,l.m?55:6,l.m?"M\xEDssil":"Metralhadora"),!1):(Object.assign(l,g),(l.life-=t)>0)}),n.mode)return Ry(n,ma);if(n.king>=0){let l=n.planes[n.king];l.hold+=t,l.streak+=t,l.best=Math.max(l.best,l.streak),!n.training&&(n.left-=t)<1e-7&&(n.left=0,n.win=n.king)}}var Jy=new WeakMap;function ME(n){let e=[];return n.traverse(t=>{let{hinge:i,control:r,side:s,fan:a}=t.userData;a&&e.push({node:t,control:"Fan",side:a}),i&&e.push({node:t,control:r,side:s,axis:new I(...i).normalize()})}),Jy.set(n,e),e}function Rl(n,e){let{bank:t,pitch:i,yaw:r,flap:s}=e;for(let{node:a,control:o,side:c,axis:l}of Jy.get(n)||ME(n)){let h=0;switch(o){case"Fan":a.rotation.z=c*(e.spin??0);continue;case"Flap":h=23*s;break;case"Aileron":h=-c*t*22;break;case"Elevator":h=-i*25;break;case"Canard":h=i*19;break;case"Rudder":h=r*27;break;case"Elevon":h=ge(-c*t*.78-i*.85)*29;break}a.quaternion.setFromAxisAngle(l,h*kt.DEG2RAD)}}function Nd(n){let e=new Tt,t=new Tt,i={bank:0,pitch:0,yaw:0,flap:0,spin:0},r;return(s,a,o,c)=>{if(o===r)return i;let l=o-r,h=r===void 0||l<0||l>.35;r=o,t.copy(e).invert().multiply(s),e.copy(s);let u=h?0:(t.w<0?-2:2)/l;h||(i.spin=(i.spin+Math.min(.21,l*(1.25+4.8*Math.min(a/300,1))))%(2*Math.PI));let f=xr[n]/135,d=h?1:1-Math.exp(-l*(n===2?9:15)),g=1-.28*kt.smoothstep(a,155,315),v=c?.roll??-t.z*u/(xr[n]*kt.DEG2RAD),p=c?.pitch||t.x*u/(1.14*f),m=c?.yaw??-t.y*u/(.75*f);i.bank+=(ge(v)*g-i.bank)*d,i.pitch+=(ge(p)*g-i.pitch)*d,i.yaw+=(ge(m)*g-i.yaw)*d;let M=1-kt.smoothstep(a,62,116);return i.flap+=(M-i.flap)*(h?1:1-Math.exp(-l*2.65)),i}}function Qy(n,e,t=!0){let i=t?e%9:0,r=s=>Math.sin(2*Math.PI*ge((i-s)/2,0,1));Rl(n,{spin:e*1.25,bank:r(0),pitch:r(2),yaw:r(4),flap:.5-.5*Math.cos(Math.PI*ge(i-6,0,2))})}var Il;function e_(){if(Il)return Il;let n=document.createElement("canvas");n.width=1024,n.height=512;let e=n.getContext("2d"),t=414,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(l,...h)=>{e.fillStyle=l,e.fillRect(...h)},s=(l,h,u,f,d="#f6ebcc")=>{e.font="900 "+f+"px sans-serif",e.fillStyle=d,e.fillText(l,h,u)},a="#13202b",o="#f7eed8",c="#ffb931";for(let l=0;l<8;l++){if(e.save(),e.translate(l%4*256,l>=4?256:0),e.beginPath(),e.rect(0,0,256,256),e.clip(),r(["#eeeeee","#ff6929","#ffbf34","#174969","#e8e8e8","#89332a","#253f56","#354e5c"][l],0,0,256,256),l===0||l===1){for(let h=0;h<256;h+=4)r("#0613281c",0,h,256,2),r("#fff6",h,0,1,256);for(let h=0;h<9;h++){e.fillStyle="#0a122526",e.beginPath();let u=i()*256;e.moveTo(0,u),e.lineTo(90+i()*160,u+18),e.lineTo(0,u+8),e.fill()}for(let h of l?[122,134]:[38,215]){r("#11233899",h-2,0,5,256);for(let u=0;u<256;u+=7)r("#fff9",h+3,u,2,4)}if(l){r(a,125,0,7,256);for(let h=0;h<256;h+=5)r("#8e9da1",126,h,5,2);r("#651e16",141,77,46,24),s("OPS",146,94,16);for(let h of[54,145])r("#781e12aa",h,112,56,50),r("#ef581d",h+2,114,52,44),r("#ff9b49",h,112,56,14),r("#342926",h+25,118,6,6)}}else if(l===2){for(let h of[88,151])r(a,h,0,17,256),r(o,h+4,0,7,256);r(a,103,110,50,43),s("07",109,143,32)}else if(l===3){for(let h=0;h<256;h++)r(h<138?"hsl(198,62%,"+(73-h*.4)+"%)":"hsl(210,65%,"+(10+(h-138)*.22)+"%)",0,h,256,1);for(let h=0;h<256;h+=22)r("#09152888",h,137-i()*27,20,31);e.transform(1,0,-.32,1,0,0);for(let h of[88,112,206])r("#e8fbff70",h,26,14,99)}else if(l>=5){r("#0a1620",6,6,244,244),r("#96a4a9",11,11,234,234),r(["#a22d1e","#293d4e","#203444"][l-5],13,14,230,229);for(let h of[27,211]){r(a,h,15,20,227),r("#72808a",h+2,16,15,224),r("#bfcccd",h+3,16,3,224);for(let u of[25,222])r("#152331",h+4,u,11,10),r("#ccd4cc",h+6,u+1,6,5)}for(let h of[22,209]){r(a,55,h,146,24);for(let u=60;u<194;u+=24)e.save(),e.translate(u,h+3),e.transform(1,0,.46,1,0,0),r(c,0,0,11,18),e.restore()}if(l!==7){for(let h=0;h<4;h++)r(a,63,59+h*10,70,6),r("#ffffff59",63,65+h*10,70,2);r(a,58,108,140,44),s(l===5?"TOOLS":"TT - 07",67,141,32),r(o,141,161,56,36);for(let h=145;h<194;h+=4)r(a,h,166,i()*3+1,21);s("TT / 04",60,182,18)}else s("TT",155,195,19)}if(l>=4||l===2)for(let h=0;h<330;h++)r(i()<.5?"#fff4":"#1114",i()*256,i()*256,1+i()*7,1);e.restore()}return Il=new yi(n),Il.colorSpace=sn,Il.anisotropy=4,Il}function t_(n,e,t,i,r){let s=a=>5+246*kt.clamp(a,0,1);n.setXY(e,(256*(t%4)+s(i))/1024,(256*(1-(t>>2))+s(r))/512)}function n_(){let n=new Ai,e=n.attributes.uv;for(let t=0;t<e.count;t++)t_(e,t,7,e.getX(t),e.getY(t));return{geometry:n,material:new fi({map:e_(),metalness:.34,roughness:.51})}}function bE(n){let e=n.attributes.position,t=n.index.array,i=Array.from({length:e.count},(o,c)=>c);function r(o){for(;i[o]!==o;)o=i[o];return o}for(let o=0;o<t.length;o+=3){let c=r(t[o]);i[r(t[o+1])]=c,i[r(t[o+2])]=c}let s=[],a=new I;return i.map((o,c)=>(s[r(c)]??=new ii).expandByPoint(a.fromBufferAttribute(e,c)))}function Fd(n){let e=n.geometry,t=n.name,{position:i,normal:r,color:s}=e.attributes,a=["Cart","Gantry","Hangar"].includes(t),o=a?bE(e):null,c=new vt(new Float32Array(i.count*2),2),l=new I;for(let h=0;h<i.count;h++){let u=i.getX(h),f=i.getY(h),d=i.getZ(h),g=r.getZ(h),v=r.getX(h),p=Math.abs(g)>=Math.abs(v),m=p?u*Math.sign(g):-d*Math.sign(v),M=s.getX(h),y=s.getZ(h),x=0,T=.5+m/.25,w=(f+.49)/.58;if(a){x=4;let S=o[h];S.getSize(l);let A=p?l.x:l.z;A>.58&&A<9&&l.y>.36&&A<3.8*l.y&&l.y<6&&Math.max(Math.abs(v),Math.abs(g))>.99?(x=t==="Cart"||M>y?5:6,T=p?(u-S.min.x)/A:(d-S.min.z)/A,(p?g<0:v>0)&&(T=1-T),w=(f-S.min.y)/l.y):(T=(p?u:d)*.11%1/2+.5,w=(Math.abs(r.getY(h))>.8?p?d:u:f)*.11%1/2+.5)}else t==="Vest"?(T=.5+m/.5,w=(f-.08)/.45,M>.95&&s.getY(h)<.25?x=1:(M>.5||y<.04)&&(x=4)):t==="Helmet"&&(T=.5+u/.3,w=(f-.185)/.111,x=4,M>.95&&y<.1?x=2:y>.23&&M<.04&&g>.01&&(x=3,w=(f-.088)/.107));x!==0&&x!==4&&s.setXYZ(h,1,1,1),t_(c,h,x,T,w)}s.needsUpdate=!0,e.setAttribute("uv",c),n.material=n.material.clone(),n.material.map=e_(),n.material.metalness=a?.29:t==="Helmet"?.2:.04,n.material.roughness=a?.54:t==="Helmet"?.33:.81}var Y0=[["#176ee6","#56dcff","VELOCIDADE","A-01"],["#d32738","#ff7342","INTERCEPTA\xC7\xC3O","F-02"],["#e99512","#ffcf4c","CARGA PESADA","C-03"],["#00a599","#98ffbf","ASA DELTA","AR-04"]];function i_(n){let e=document.createElement("canvas"),t=n==="deck",i=n==="door",r=e.width=i?2048:1024,s=e.height=t?1536:i?1024:512,a=e.getContext("2d",{willReadFrequently:!0}),o=new yi(e);o.colorSpace=sn,o.anisotropy=4;let c=(v,p,m,M,y)=>{a.fillStyle=y,a.fillRect(v,p,m,M)};function l(v,p,m,M,y,x=r){a.fillStyle=y,a.font="italic 1000 "+M+"px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(v,p,m,x)}function h(v,...p){a.fillStyle=v,a.beginPath();for(let m=0;m<p.length;m+=2)a.lineTo(p[m],p[m+1]);a.closePath(),a.fill()}function u(v,p,m,M,y){a.save(),a.translate(v,p),a.scale(m,M);let x=a.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,y),x.addColorStop(1,"transparent"),c(-1,-1,2,2,x),a.restore()}function f(v,p,m,M){a.save(),a.translate(v,p),a.scale(M,M);for(let y=0;y<m;y++)h("#ffc045",y*38,0,y*38+21,0,y*38+4,28,y*38-17,28);a.restore()}function d(v,p,m,M){a.save(),a.translate(p,m);for(let y=0;y<2;y++){if(a.scale(-1,1),h(M,...[[0,-54,32,-24,184,-106,86,0,31,16,55,124,0,59],[0,-106,36,-68,116,-79,187,-38,90,-39,53,42,0,122],[0,-45,52,-28,80,-81,193,-62,159,2,80,12,54,73,0,115],[0,-86,190,65,58,35,18,64,0,145]][v]),v===1&&h("#0e1b31",14,-39,65,-25,22,-16),v===2)for(let T=0;T<3;T++)h("#0c2133",93+T*23,-39,105+T*23,-37,89+T*23,16,81+T*23,16);v===3&&h("#132634",17,-14,98,29,30,10)}a.restore()}function g(v){let[p,m,M,y]=Y0[v],x=492,T=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296;c(0,0,r,s,"#243449");let w=i?128:t?96:64;for(let _=0;_<s;_+=w)for(let b=0;b<r;b+=w)c(b,_,w,w,"rgba(154,183,198,"+T()*.17+")");if(i){for(let _=0;_<2;_++){a.save(),_&&(a.translate(r,0),a.scale(-1,1)),h(p,0,0,446,0,202,s,0,s),h(m,459,0,482,0,238,s,215,s);for(let b=0;b<6;b++){let R=235+b*89;h("#051628ac",0,R,260-b*20,R-110,247-b*20,R-52,0,R+55)}c(45,0,40,s,"#172536"),c(55,50,13,s-100,m),c(102,800,760,8,m),_||f(320,846,14,.89),a.restore()}c(440,217,1168,23,"#09182a"),l("T W I N    T A I L S     /     A V I A \xC7 \xC3 O",1024,286,38,m),l(zi[v].toUpperCase(),1024,427,176,"#f4f9fc",1130),l("0"+(v+1),565,655,300,"#e5f1fa"),d(v,1482,638,m),l(M,1464,858,35,"#eafaff"),c(0,938,r,86,"#0b1c2a");for(let _=0;_<23;_++)c(12+90*_,954,68,8,_%4?p:m);c(1019,0,10,s,"#091824")}else if(t){c(0,0,r,s,"#101c2780");for(let _ of[-1,1]){a.save(),a.translate(r/2,0),a.scale(_,1),c(177,0,4,s,"#f7eab8"),c(186,0,10,s,p);for(let b=0;b<15;b++)c(207,b*105,278,3,"#8fa6ad"),c(202,b*105+5,5,42,m),f(368,b*105+32,7,.42);for(let b=0;b<8;b++){c(315+b*22,0,13,s,"#0d1726");for(let R=0;R<s;R+=14)c(315+b*22,R,13,3,"#627479")}a.restore()}for(let _=30;_<s;_+=130)c(503,_,18,69,"#d2decf");for(let _ of[454,570])for(let b=0;b<53;b++)c(_+T()*27-14,T()*s,1+T()*4,80+T()*325,"#050a101b");for(let _=100;_<s;_+=216)for(let b of[168,856])u(b,_,203,150,p+"90"),u(b,_,130,100,"#b0e4ff54");for(let _ of[292,732])l(y,_,625,54,"#d4dfdb",145);for(let _=0;_<4;_++)h(m,465,248+37*_,512,219+37*_,559,248+37*_,559,259+37*_,512,230+37*_,465,259+37*_);u(512,700,215,249,"#000711f2")}else{c(0,48,r,194,p),c(0,247,r,8,m),l(zi[v].toUpperCase(),513,141,111,"#edf5ff",777);for(let _=0;_<12;_++)c(50+_*81,276,54,32,"#0b1827");for(let _=0;_<4;_++){c(_*256+38,344,183,148,"#121c2d");for(let b=0;b<12;b++)c(_*256+44,350+b*11,171,4,"#425365");u(130+_*256,303,122,175,"#aadbff70")}}for(let _=0;_<s;_+=w)for(let b=0;b<r;b+=w){c(b,_,w,2,"#0007149a"),c(b,_+2,w,1,"#e0fcff48"),c(b,_,1,w,"#040d1760");for(let R of[5,w-6])for(let B of[6,w-5])c(b+R,_+B,3,4,"#bbdeed60"),c(b+R,_+B,3,3,"#000c1be0");t||c(b+T()*w,_+3,2+T()*9,T()*w*.75,"#07132529")}if(i){for(let _ of[372,1024,1676])u(_,135,397,670,"#c1edff72");for(let _ of[46,2002])u(_,528,230,613,m+"82")}let S=a.createImageData(256,256);for(let _=0;_<S.data.length;_+=4)S.data.fill(T()<.46?244:7,_,_+3),S.data[_+3]=T()*22;let A=document.createElement("canvas");A.width=A.height=256,A.getContext("2d").putImageData(S,0,0),c(0,0,r,s,a.createPattern(A,"repeat")),o.needsUpdate=!0}return{map:o,repaint:g}}var Bs=-2.762,ga=Math.PI,r_=Array.from({length:8},(n,e)=>Yr(e));function wE(n){let e=-1,t=146**2;return r_.forEach((i,r)=>{let s=(n.x-i.x)**2+(n.z-i.z)**2+(n.y-i.y)**2;s<t&&(e=r,t=s)}),e}function s_(n,e=0){return kt.smoothstep(e>0?-e:n,-2.4,0)}function SE(n){let e=["deck","door","wall"].map(i_),t=new an,i=e.map(({map:c},l)=>{let h=dh(l===0?"tread":"brushed").normalMap.clone();return h.repeat.set(24,l?12:38),h.needsUpdate=!0,new fi({map:c,normalMap:h,normalScale:new Ne(.19,.19),roughness:l?.58:.69,metalness:l?.24:.17,emissiveMap:c,emissive:16777215,emissiveIntensity:l?.37:.17})});function r(c,l,h,u,f,d,g,v){let p=new nt(t,i[c]);return p.position.set(l,h,u),p.scale.set(f,d,1),p.rotation.set(g,v,0),n.add(p),p}r(0,0,Bs,3,52,76,-ga/2,0),r(2,0,9.5,41,59,25,0,ga);for(let c of[-1,1])for(let l of[-15,22])r(2,28.38*c,9.8,l,37,25,0,-c*ga/2);let s=r(1,0,10,-31.4,44.6,23,0,0),a=new At({color:529184}),o=new nt(t,a);return o.position.z=-.03,s.add(o),o.scale.set(66/44.6,27/23,1),{shutter:s,paint:c=>e.forEach(l=>l.repaint(c))}}function a_(n,e){for(let U of["Cart","Gantry","Vest","Sleeve","Thigh","Boot","Glove","Helmet"])Fd(e[U]);let t=new gn;n.add(t);let{paint:i,shutter:r}=SE(t);t.add(e.Gantry,e.Strips,e.Lift,e.LiftLight),e.LiftLight.material=e.LiftLight.material.clone(),e.Strips.material=e.Strips.material.clone(),e.Wand.material=e.Wand.material.clone();let s={};function a(U,F){let W=new Yn(e[U].geometry,e[U].material,F);return W.frustumCulled=!1,t.add(W),s[U]=W,W}let o=new zt,c=new qe,l=new qe,h=new qe,u=new qe;function f(U,F,W,V,X,q,Z=0,ie=0,he=0,Oe=1){o.position.set(V,X,q),o.rotation.set(Z,ie,he,"YXZ"),o.scale.setScalar(Oe),o.updateMatrix(),W&&o.matrix.premultiply(W);let Be=s[U];if(Be.setMatrixAt(F,o.matrix),Be.instanceMatrix.needsUpdate=!0,U==="Vest")return l.copy(o.matrix);if(U==="Thigh"||U==="Sleeve")return h.copy(o.matrix);if(U==="Glove")return u.copy(o.matrix)}let d=a("Fan",6);a("Cart",8);let g=document.createElement("canvas");g.width=g.height=128;let v=g.getContext("2d"),p=v.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"#000310ed"),p.addColorStop(.6,"#01061586"),p.addColorStop(1,"#01061500"),v.fillStyle=p,v.fillRect(0,0,128,128);let m=new Yn(new an().rotateX(-ga/2),new At({map:new yi(g),transparent:!0,depthWrite:!1}),23);m.frustumCulled=!1,t.add(m);function M(U,F,W,V,X){c.makeScale(V,1,X).setPosition(F,Bs+.016,W),m.setMatrixAt(U,c),m.instanceMatrix.needsUpdate=!0}let y=6;for(let U of["Vest","Helmet","Sleeve","Glove","Baton","Wand","Thigh","Boot"])a(U,["Vest","Helmet"].includes(U)?y:["Baton","Wand"].includes(U)?4:2*y).instanceMatrix.setUsage(bi);let x=m.material.map,T=new Yn(new an,new At({map:x,blending:_i,transparent:!0,depthWrite:!1}),10),w=g.cloneNode(),S=w.getContext("2d");S.fillStyle="white",S.fillRect(0,0,128,128),S.globalCompositeOperation="destination-in",S.drawImage(g,0,0),T.material.map=new yi(w),T.frustumCulled=!1,t.add(T);let A=new Me;function _(U){let F=Y0[U][1];e.LiftLight.material.emissive.set(F),e.Strips.material.emissive.set(F).multiplyScalar(.48);for(let W=0;W<10;W++){let V=W%2?1:-1,X=Math.floor(W/2);o.position.set(V*[22.18,15.95,15.95,18,18][X],[8,17.34,17.34,Bs+.026,Bs+.026][X],[-31.64,-30.6,-19.6,-25,-6][X]),o.scale.set([4,14,14,14,14][X],[28,2.6,2.6,12,12][X],1),o.rotation.set(X>=3?-ga/2:0,0,0),o.updateMatrix(),T.setMatrixAt(W,o.matrix),T.setColorAt(W,A.set(X===1||X===2?"#ffe4ac":F).multiplyScalar(X>=3?.24:.34))}T.instanceMatrix.needsUpdate=!0,T.instanceColor.needsUpdate=!0}function b(U,F,W,V,X,q,Z){let ie=Math.sin(X),he=f("Vest",U,null,F,Bs+(U<2?1.01:0)+.931+.036*q*Math.abs(ie),W,.03*q,V,.024*ie,1.06);M(U,F,W,U<2?4.2:1.42,U<2?2.74:1.05),f("Helmet",U,he,0,.558,0,.028*ie,.29*Math.sin(X*.48));for(let Oe=0;Oe<2;Oe++){let Be=Oe?1:-1,z=U*2+Oe,j=Be*q*ie,re=f("Thigh",z,he,.099*Be,-.006,0,-.49*j-.075,0,Be*.087);f("Boot",z,re,0,-.424,0,.095+.57*q*Math.max(0,Be*Math.cos(X)));let J=U<2,pe=Z?1.27+Math.sin(X)*.5:2.52+.17*Math.sin(X),ve=f("Sleeve",z,he,Be*.22,.43,0,J?-.18:.51*j,0,Be*(J?pe:.15)),Se=f("Glove",z,ve,0,-.28,0,J?-.11:-.29,0,J?Be*(Z?.51:1.13):0);J&&(f("Baton",z,Se,0,0,0),f("Wand",z,Se,0,0,0))}}function R(U){i(U),_(U);let F=0;for(let V of[-1,1])for(let X=0;X<4;X++){let q=V*[13.8,20.5,18.8,17][X],Z=[-10,-22,4,20][X];f("Cart",F,null,q,Bs,Z,0,-V*(.24+X*.51)),M(6+F,q,Z,4.8,2.8),F++}let W=[[[-20,-15,1.13],[20,-15,1.13]],[[-19,-16,.98],[-14,-19,.93],[19,-16,.98],[14,-19,.93]],[[-17,-20,1.43],[17,-20,1.43],[-20,10,1.24],[20,10,1.24]],[[-20,-14,.85],[-15,-20,.85],[-20,10,.85],[20,-14,.85],[15,-20,.85],[20,10,.85]]];d.count=W[U].length;for(let V=0;V<6;V++){let[X,q,Z]=W[U][V]??[0,0,0];Z&&f("Fan",V,null,X,Bs,q,0,-Math.sign(X)*(.35+U*.21),0,Z),M(14+V,X,q,7*Z,7*Z)}}let B=-1;return(U,F,W,V,X,q,Z,ie)=>{let he=wE(U);if(t.visible=he>=0,he<0)return 0;let Oe=r_[he],Be=he===W?V:F?.[he]?.j??he%4;t.position.copy(Oe),t.rotation.y=Oe.yaw,B!==Be&&(R(Be),B=Be),e.Lift.visible=e.LiftLight.visible=Z;let z=Z?ie.position.x:0;if(Z)for(let J of[e.Lift,e.LiftLight])J.position.set(z,Bs,0),J.rotation.y=ie.rotation.y;if(M(20,z,0,Z?16:12,Z?14:9),m.count=Z?23:21,Z)for(let J of[0,1])c.makeRotationY(ie.rotation.y),c.scale(o.scale.set(J?10:3.8,1,J?3.4:10)),c.setPosition(z,Bs+.33,0),m.setMatrixAt(21+J,c);let j=W===he?q:1;r.visible=j<1,r.position.y=8.65+j*28;let re=j>=1||Z;s.Wand.material.color.set(re?1179647:16746835),s.Wand.material.emissive.set(re?3866554:16726292);for(let J=0;J<2;J++){let pe=J?1:-1;b(J,pe*9.35,-18,-pe*.48,X*4.3,0,re);let ve=X*.44+J*ga;b(2+J,pe*(14.6+3.55*Math.sin(ve)),-13.3,pe*ga/2*Math.tanh(Math.cos(ve)*6),X*6.8+J,Math.min(1,2*Math.abs(Math.cos(ve))),!1);let Se=X*.235+J*2.3;b(4+J,Z?J?12.3:-4.65:pe*15.8,Z?1+2.3*Math.sin(2*Se):2+7*Math.sin(Se),ga*.5*(1-Math.tanh(Math.cos(Se)*6)),X*6+J,Math.min(1,2*Math.abs(Math.cos(Se))),!1)}return kt.smoothstep(115-U.distanceTo(t.position),0,70)}}var gg={};ov(gg,{ArrayBufferTarget:()=>d_,FileSystemWritableFileStreamTarget:()=>p_,Muxer:()=>I3,StreamTarget:()=>og});var rg=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},O=(n,e,t)=>(rg(n,e,"read from private field"),t?t.call(n):e.get(n)),gt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},$n=(n,e,t,i)=>(rg(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),TE=(n,e,t,i)=>({set _(r){$n(n,e,r,t)},get _(){return O(n,e,i)}}),wt=(n,e,t)=>(rg(n,e,"access private method"),t),Pt=new Uint8Array(8),jr=new DataView(Pt.buffer),kn=n=>[(n%256+256)%256],Vt=n=>(jr.setUint16(0,n,!1),[Pt[0],Pt[1]]),AE=n=>(jr.setInt16(0,n,!1),[Pt[0],Pt[1]]),l_=n=>(jr.setUint32(0,n,!1),[Pt[1],Pt[2],Pt[3]]),Ae=n=>(jr.setUint32(0,n,!1),[Pt[0],Pt[1],Pt[2],Pt[3]]),EE=n=>(jr.setInt32(0,n,!1),[Pt[0],Pt[1],Pt[2],Pt[3]]),_o=n=>(jr.setUint32(0,Math.floor(n/2**32),!1),jr.setUint32(4,n,!1),[Pt[0],Pt[1],Pt[2],Pt[3],Pt[4],Pt[5],Pt[6],Pt[7]]),sg=n=>(jr.setInt16(0,2**8*n,!1),[Pt[0],Pt[1]]),Kr=n=>(jr.setInt32(0,2**16*n,!1),[Pt[0],Pt[1],Pt[2],Pt[3]]),Z0=n=>(jr.setInt32(0,2**30*n,!1),[Pt[0],Pt[1],Pt[2],Pt[3]]),Qi=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},Gd=n=>n&&n[n.length-1],ag=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},$r=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},c_=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},h_=c_(0),u_=n=>[Kr(n[0]),Kr(n[1]),Z0(n[2]),Kr(n[3]),Kr(n[4]),Z0(n[5]),Kr(n[6]),Kr(n[7]),Z0(n[8])],wh=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(wh):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,wh(t)])),Ul=n=>n>=0&&n<2**32,Dn=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),on=(n,e,t,i,r)=>Dn(n,[kn(e),l_(t),i??[]],r),CE=n=>{let e=512;return n.fragmented?Dn("ftyp",[Qi("iso5"),Ae(e),Qi("iso5"),Qi("iso6"),Qi("mp41")]):Dn("ftyp",[Qi("isom"),Ae(e),Qi("isom"),n.holdsAvc?Qi("avc1"):[],Qi("mp41")])},K0=n=>({type:"mdat",largeSize:n}),RE=n=>({type:"free",size:n}),Od=(n,e,t=!1)=>Dn("moov",null,[IE(e,n),...n.map(i=>PE(i,e)),t?l3(n):null]),IE=(n,e)=>{let t=$r(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=ag(a.samples);return o.presentationTimestamp+o.duration})),J0),i=Math.max(...e.map(a=>a.id))+1,r=!Ul(n)||!Ul(t),s=r?_o:Ae;return on("mvhd",+r,0,[s(n),s(n),Ae(J0),s(t),Kr(1),sg(1),Array(10).fill(0),u_(h_),Array(24).fill(0),Ae(i)])},PE=(n,e)=>Dn("trak",null,[LE(n,e),DE(n,e)]),LE=(n,e)=>{let t=ag(n.samples),i=$r(t?t.presentationTimestamp+t.duration:0,J0),r=!Ul(e)||!Ul(i),s=r?_o:Ae,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?c_(n.info.rotation):n.info.rotation:a=h_,on("tkhd",+r,3,[s(e),s(e),Ae(n.id),Ae(0),s(i),Array(8).fill(0),Vt(0),Vt(0),sg(n.info.type==="audio"?1:0),Vt(0),u_(a),Kr(n.info.type==="video"?n.info.width:0),Kr(n.info.type==="video"?n.info.height:0)])},DE=(n,e)=>Dn("mdia",null,[UE(n,e),NE(n.info.type==="video"?"vide":"soun"),FE(n)]),UE=(n,e)=>{let t=ag(n.samples),i=$r(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!Ul(e)||!Ul(i),s=r?_o:Ae;return on("mdhd",+r,0,[s(e),s(e),Ae(n.timescale),s(i),Vt(21956),Vt(0)])},NE=n=>on("hdlr",0,0,[Qi("mhlr"),Qi(n),Ae(0),Ae(0),Ae(0),Qi("mp4-muxer-hdlr",!0)]),FE=n=>Dn("minf",null,[n.info.type==="video"?OE():BE(),zE(),GE(n)]),OE=()=>on("vmhd",0,1,[Vt(0),Vt(0),Vt(0),Vt(0)]),BE=()=>on("smhd",0,0,[Vt(0),Vt(0)]),zE=()=>Dn("dinf",null,[kE()]),kE=()=>on("dref",0,0,[Ae(1)],[VE()]),VE=()=>on("url ",0,1),GE=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Dn("stbl",null,[HE(n),n3(n),i3(n),r3(n),s3(n),a3(n),e?o3(n):null])},HE=n=>on("stsd",0,0,[Ae(1)],[n.info.type==="video"?WE(x3[n.info.codec],n):QE(_3[n.info.codec],n)]),WE=(n,e)=>Dn(n,[Array(6).fill(0),Vt(1),Vt(0),Vt(0),Array(12).fill(0),Vt(e.info.width),Vt(e.info.height),Ae(4718592),Ae(4718592),Ae(0),Vt(1),Array(32).fill(0),Vt(24),AE(65535)],[y3[e.info.codec](e),e.info.decoderConfig.colorSpace?ZE(e):null]),XE={bt709:1,bt470bg:5,smpte170m:6},qE={bt709:1,smpte170m:6,"iec61966-2-1":13},YE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},ZE=n=>Dn("colr",[Qi("nclx"),Vt(XE[n.info.decoderConfig.colorSpace.primaries]),Vt(qE[n.info.decoderConfig.colorSpace.transfer]),Vt(YE[n.info.decoderConfig.colorSpace.matrix]),kn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),KE=n=>n.info.decoderConfig&&Dn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),$E=n=>n.info.decoderConfig&&Dn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),jE=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return on("vpcC",1,0,[kn(i),kn(r),kn(o),kn(2),kn(2),kn(2),Vt(0)])},JE=()=>{let t=(1<<7)+1;return Dn("av1C",[t,0,0,0])},QE=(n,e)=>Dn(n,[Array(6).fill(0),Vt(1),Vt(0),Vt(0),Ae(0),Vt(e.info.numberOfChannels),Vt(16),Vt(0),Vt(0),Kr(e.info.sampleRate)],[M3[e.info.codec](e)]),e3=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return on("esds",0,0,[Ae(58753152),kn(32+e.byteLength),Vt(1),kn(0),Ae(75530368),kn(18+e.byteLength),kn(64),kn(21),l_(0),Ae(130071),Ae(130071),Ae(92307584),kn(e.byteLength),...e,Ae(109084800),kn(1),kn(2)])},t3=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Dn("dOps",[kn(0),kn(n.info.numberOfChannels),Vt(e),Ae(n.info.sampleRate),sg(t),kn(0)])},n3=n=>on("stts",0,0,[Ae(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[Ae(e.sampleCount),Ae(e.sampleDelta)])]),i3=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return on("stss",0,0,[Ae(e.length),e.map(([t])=>Ae(t+1))])},r3=n=>on("stsc",0,0,[Ae(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[Ae(e.firstChunk),Ae(e.samplesPerChunk),Ae(1)])]),s3=n=>on("stsz",0,0,[Ae(0),Ae(n.samples.length),n.samples.map(e=>Ae(e.size))]),a3=n=>n.finalizedChunks.length>0&&Gd(n.finalizedChunks).offset>=2**32?on("co64",0,0,[Ae(n.finalizedChunks.length),n.finalizedChunks.map(e=>_o(e.offset))]):on("stco",0,0,[Ae(n.finalizedChunks.length),n.finalizedChunks.map(e=>Ae(e.offset))]),o3=n=>on("ctts",0,0,[Ae(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[Ae(e.sampleCount),Ae(e.sampleCompositionTimeOffset)])]),l3=n=>Dn("mvex",null,n.map(c3)),c3=n=>on("trex",0,0,[Ae(n.id),Ae(1),Ae(0),Ae(0),Ae(0)]),o_=(n,e)=>Dn("moof",null,[h3(n),...e.map(u3)]),h3=n=>on("mfhd",0,0,[Ae(n)]),f_=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},u3=n=>Dn("traf",null,[f3(n),d3(n),p3(n)]),f3=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:f_(t)};return on("tfhd",0,e,[Ae(n.id),Ae(i.duration),Ae(i.size),Ae(i.flags)])},d3=n=>on("tfdt",1,0,[_o($r(n.currentChunk.startTimestamp,n.timescale))]),p3=n=>{let e=n.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(v=>v.size),i=n.currentChunk.samples.map(f_),r=n.currentChunk.samples.map(v=>$r(v.presentationTimestamp-v.decodeTimestamp,n.timescale)),s=new Set(e),a=new Set(t),o=new Set(i),c=new Set(r),l=o.size===2&&i[0]!==i[1],h=s.size>1,u=a.size>1,f=!l&&o.size>1,d=c.size>1||[...c].some(v=>v!==0),g=0;return g|=1,g|=4*+l,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+d,on("trun",1,g,[Ae(n.currentChunk.samples.length),Ae(n.currentChunk.offset-n.currentChunk.moofOffset||0),l?Ae(i[0]):[],n.currentChunk.samples.map((v,p)=>[h?Ae(e[p]):[],u?Ae(t[p]):[],f?Ae(i[p]):[],d?EE(r[p]):[]])])},m3=n=>Dn("mfra",null,[...n.map(g3),v3()]),g3=(n,e)=>on("tfra",1,0,[Ae(n.id),Ae(63),Ae(n.finalizedChunks.length),n.finalizedChunks.map(i=>[_o($r(i.startTimestamp,n.timescale)),_o(i.moofOffset),Ae(e+1),Ae(1),Ae(1)])]),v3=()=>on("mfro",0,0,[Ae(0)]),x3={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},y3={avc:KE,hevc:$E,vp9:jE,av1:JE},_3={aac:"mp4a",opus:"Opus"},M3={aac:e3,opus:t3};var Zd=class{},d_=class extends Zd{constructor(){super(...arguments),this.buffer=null}},og=class extends Zd{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},p_=class extends Zd{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},mo,Pl,m_=class{constructor(){this.pos=0,gt(this,mo,new Uint8Array(8)),gt(this,Pl,new DataView(O(this,mo).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){O(this,Pl).setUint32(0,n,!1),this.write(O(this,mo).subarray(0,4))}writeU64(n){O(this,Pl).setUint32(0,Math.floor(n/2**32),!1),O(this,Pl).setUint32(4,n,!1),this.write(O(this,mo).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)O(this,Pl).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(O(this,mo));n.length%8!==0&&this.write(O(this,mo).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};mo=new WeakMap;Pl=new WeakMap;var Bd,yo,Ch,Mh,zd,$0,b3=class extends m_{constructor(n){super(),gt(this,zd),gt(this,Bd,void 0),gt(this,yo,new ArrayBuffer(2**16)),gt(this,Ch,new Uint8Array(O(this,yo))),gt(this,Mh,0),$n(this,Bd,n)}write(n){wt(this,zd,$0).call(this,this.pos+n.byteLength),O(this,Ch).set(n,this.pos),this.pos+=n.byteLength,$n(this,Mh,Math.max(O(this,Mh),this.pos))}finalize(){wt(this,zd,$0).call(this,this.pos),O(this,Bd).buffer=O(this,yo).slice(0,Math.max(O(this,Mh),this.pos))}};Bd=new WeakMap;yo=new WeakMap;Ch=new WeakMap;Mh=new WeakMap;zd=new WeakSet;$0=function(n){let e=O(this,yo).byteLength;for(;e<n;)e*=2;if(e===O(this,yo).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(O(this,Ch),0),$n(this,yo,t),$n(this,Ch,i)};var w3=2**24,S3=2,Sh,go,bh,ks,Vi,Hd,j0,lg,g_,cg,v_,Th,Wd,hg=class extends m_{constructor(n){super(),gt(this,Hd),gt(this,lg),gt(this,cg),gt(this,Th),gt(this,Sh,void 0),gt(this,go,[]),gt(this,bh,void 0),gt(this,ks,void 0),gt(this,Vi,[]),$n(this,Sh,n),$n(this,bh,n.options?.chunked??!1),$n(this,ks,n.options?.chunkSize??w3)}write(n){O(this,go).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(O(this,go).length===0)return;let n=[],e=[...O(this,go)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of O(this,go))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);O(this,bh)?(wt(this,Hd,j0).call(this,t.data,t.start),wt(this,Th,Wd).call(this)):O(this,Sh).options.onData?.(t.data,t.start)}O(this,go).length=0}finalize(){O(this,bh)&&wt(this,Th,Wd).call(this,!0)}};Sh=new WeakMap;go=new WeakMap;bh=new WeakMap;ks=new WeakMap;Vi=new WeakMap;Hd=new WeakSet;j0=function(n,e){let t=O(this,Vi).findIndex(o=>o.start<=e&&e<o.start+O(this,ks));t===-1&&(t=wt(this,cg,v_).call(this,e));let i=O(this,Vi)[t],r=e-i.start,s=n.subarray(0,Math.min(O(this,ks)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(wt(this,lg,g_).call(this,i,a),i.written[0].start===0&&i.written[0].end===O(this,ks)&&(i.shouldFlush=!0),O(this,Vi).length>S3){for(let o=0;o<O(this,Vi).length-1;o++)O(this,Vi)[o].shouldFlush=!0;wt(this,Th,Wd).call(this)}s.byteLength<n.byteLength&&wt(this,Hd,j0).call(this,n.subarray(s.byteLength),e+s.byteLength)};lg=new WeakSet;g_=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};cg=new WeakSet;v_=function(n){let t={start:Math.floor(n/O(this,ks))*O(this,ks),data:new Uint8Array(O(this,ks)),written:[],shouldFlush:!1};return O(this,Vi).push(t),O(this,Vi).sort((i,r)=>i.start-r.start),O(this,Vi).indexOf(t)};Th=new WeakSet;Wd=function(n=!1){for(let e=0;e<O(this,Vi).length;e++){let t=O(this,Vi)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)O(this,Sh).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);O(this,Vi).splice(e--,1)}}};var T3=class extends hg{constructor(n){super(new og({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},J0=1e3,A3=["avc","hevc","vp9","av1"],E3=["aac","opus"],C3=2082844800,R3=["strict","offset","cross-track-offset"],Xe,et,Xd,ki,ai,Kn,Ll,Dl,ug,vo,xo,Ah,Q0,x_,eg,y_,fg,__,tg,M_,dg,b_,kd,ng,Zr,zs,pg,w_,Eh,qd,Yd,mg,Nl,Rh,Vd,ig,I3=class{constructor(n){if(gt(this,Q0),gt(this,eg),gt(this,fg),gt(this,tg),gt(this,dg),gt(this,kd),gt(this,Zr),gt(this,pg),gt(this,Eh),gt(this,Yd),gt(this,Nl),gt(this,Vd),gt(this,Xe,void 0),gt(this,et,void 0),gt(this,Xd,void 0),gt(this,ki,void 0),gt(this,ai,null),gt(this,Kn,null),gt(this,Ll,Math.floor(Date.now()/1e3)+C3),gt(this,Dl,[]),gt(this,ug,1),gt(this,vo,[]),gt(this,xo,[]),gt(this,Ah,!1),wt(this,Q0,x_).call(this,n),n.video=wh(n.video),n.audio=wh(n.audio),n.fastStart=wh(n.fastStart),this.target=n.target,$n(this,Xe,{firstTimestampBehavior:"strict",...n}),n.target instanceof d_)$n(this,et,new b3(n.target));else if(n.target instanceof og)$n(this,et,new hg(n.target));else if(n.target instanceof p_)$n(this,et,new T3(n.target));else throw new Error(`Invalid target: ${n.target}`);wt(this,tg,M_).call(this),wt(this,eg,y_).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,s){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(wt(this,Vd,ig).call(this),!O(this,Xe).video)throw new Error("No video track declared.");if(typeof O(this,Xe).fastStart=="object"&&O(this,ai).samples.length===O(this,Xe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${O(this,Xe).fastStart.expectedVideoChunks}).`);let a=wt(this,kd,ng).call(this,O(this,ai),n,e,t,i,r,s);if(O(this,Xe).fastStart==="fragmented"&&O(this,Kn)){for(;O(this,xo).length>0&&O(this,xo)[0].decodeTimestamp<=a.decodeTimestamp;){let o=O(this,xo).shift();wt(this,Zr,zs).call(this,O(this,Kn),o)}a.decodeTimestamp<=O(this,Kn).lastDecodeTimestamp?wt(this,Zr,zs).call(this,O(this,ai),a):O(this,vo).push(a)}else wt(this,Zr,zs).call(this,O(this,ai),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(wt(this,Vd,ig).call(this),!O(this,Xe).audio)throw new Error("No audio track declared.");if(typeof O(this,Xe).fastStart=="object"&&O(this,Kn).samples.length===O(this,Xe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${O(this,Xe).fastStart.expectedAudioChunks}).`);let s=wt(this,kd,ng).call(this,O(this,Kn),n,e,t,i,r);if(O(this,Xe).fastStart==="fragmented"&&O(this,ai)){for(;O(this,vo).length>0&&O(this,vo)[0].decodeTimestamp<=s.decodeTimestamp;){let a=O(this,vo).shift();wt(this,Zr,zs).call(this,O(this,ai),a)}s.decodeTimestamp<=O(this,ai).lastDecodeTimestamp?wt(this,Zr,zs).call(this,O(this,Kn),s):O(this,xo).push(s)}else wt(this,Zr,zs).call(this,O(this,Kn),s)}finalize(){if(O(this,Ah))throw new Error("Cannot finalize a muxer more than once.");if(O(this,Xe).fastStart==="fragmented"){for(let e of O(this,vo))wt(this,Zr,zs).call(this,O(this,ai),e);for(let e of O(this,xo))wt(this,Zr,zs).call(this,O(this,Kn),e);wt(this,Yd,mg).call(this,!1)}else O(this,ai)&&wt(this,Eh,qd).call(this,O(this,ai)),O(this,Kn)&&wt(this,Eh,qd).call(this,O(this,Kn));let n=[O(this,ai),O(this,Kn)].filter(Boolean);if(O(this,Xe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Od(n,O(this,Ll)),s=O(this,et).measureBox(r);e=O(this,et).measureBox(O(this,ki));let a=O(this,et).pos+s+e;for(let o of O(this,Dl)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(O(this,ki).largeSize=!0)}let t=Od(n,O(this,Ll));O(this,et).writeBox(t),O(this,ki).size=e,O(this,et).writeBox(O(this,ki));for(let i of O(this,Dl))for(let r of i.samples)O(this,et).write(r.data),r.data=null}else if(O(this,Xe).fastStart==="fragmented"){let e=O(this,et).pos,t=m3(n);O(this,et).writeBox(t);let i=O(this,et).pos-e;O(this,et).seek(O(this,et).pos-4),O(this,et).writeU32(i)}else{let e=O(this,et).offsets.get(O(this,ki)),t=O(this,et).pos-e;O(this,ki).size=t,O(this,ki).largeSize=t>=2**32,O(this,et).patchBox(O(this,ki));let i=Od(n,O(this,Ll));if(typeof O(this,Xe).fastStart=="object"){O(this,et).seek(O(this,Xd)),O(this,et).writeBox(i);let r=e-O(this,et).pos;O(this,et).writeBox(RE(r))}else O(this,et).writeBox(i)}wt(this,Nl,Rh).call(this),O(this,et).finalize(),$n(this,Ah,!0)}};Xe=new WeakMap;et=new WeakMap;Xd=new WeakMap;ki=new WeakMap;ai=new WeakMap;Kn=new WeakMap;Ll=new WeakMap;Dl=new WeakMap;ug=new WeakMap;vo=new WeakMap;xo=new WeakMap;Ah=new WeakMap;Q0=new WeakSet;x_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Zd))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!A3.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!E3.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!R3.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};eg=new WeakSet;y_=function(){if(O(this,et).writeBox(CE({holdsAvc:O(this,Xe).video?.codec==="avc",fragmented:O(this,Xe).fastStart==="fragmented"})),$n(this,Xd,O(this,et).pos),O(this,Xe).fastStart==="in-memory")$n(this,ki,K0(!1));else if(O(this,Xe).fastStart!=="fragmented"){if(typeof O(this,Xe).fastStart=="object"){let n=wt(this,fg,__).call(this);O(this,et).seek(O(this,et).pos+n)}$n(this,ki,K0(!0)),O(this,et).writeBox(O(this,ki))}wt(this,Nl,Rh).call(this)};fg=new WeakSet;__=function(){if(typeof O(this,Xe).fastStart!="object")return;let n=0,e=[O(this,Xe).fastStart.expectedVideoChunks,O(this,Xe).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};tg=new WeakSet;M_=function(){if(O(this,Xe).video&&$n(this,ai,{id:1,info:{type:"video",codec:O(this,Xe).video.codec,width:O(this,Xe).video.width,height:O(this,Xe).video.height,rotation:O(this,Xe).video.rotation??0,decoderConfig:null},timescale:O(this,Xe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Xe).audio&&($n(this,Kn,{id:O(this,Xe).video?2:1,info:{type:"audio",codec:O(this,Xe).audio.codec,numberOfChannels:O(this,Xe).audio.numberOfChannels,sampleRate:O(this,Xe).audio.sampleRate,decoderConfig:null},timescale:O(this,Xe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Xe).audio.codec==="aac")){let n=wt(this,dg,b_).call(this,2,O(this,Xe).audio.sampleRate,O(this,Xe).audio.numberOfChannels);O(this,Kn).info.decoderConfig={codec:O(this,Xe).audio.codec,description:n,numberOfChannels:O(this,Xe).audio.numberOfChannels,sampleRate:O(this,Xe).audio.sampleRate}}};dg=new WeakSet;b_=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=t,a="";a+=n.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let l=0;l<a.length;l+=8)c[l/8]=parseInt(a.slice(l,l+8),2);return c};kd=new WeakSet;ng=function(n,e,t,i,r,s,a){let o=i/1e6,c=(i-(a??0))/1e6,l=r/1e6,h=wt(this,pg,w_).call(this,o,c,n);return o=h.presentationTimestamp,c=h.decodeTimestamp,s?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=s.decoderConfig:Object.assign(n.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:l,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:$r(l,n.timescale)}};Zr=new WeakSet;zs=function(n,e){O(this,Xe).fastStart!=="fragmented"&&n.samples.push(e);let t=$r(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=$r(e.decodeTimestamp,n.timescale,!1),s=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=s,n.lastSample.timescaleUnitsToNextSample=s,O(this,Xe).fastStart!=="fragmented"){let a=Gd(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=Gd(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,O(this,Xe).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:$r(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(O(this,Xe).fastStart==="fragmented"){let s=O(this,ai)??O(this,Kn),a=O(this,Xe).minFragmentDuration??1;n===s&&e.type==="key"&&r>=a&&(i=!0,wt(this,Yd,mg).call(this))}else i=r>=.5}i&&(n.currentChunk&&wt(this,Eh,qd).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};pg=new WeakSet;w_=function(n,e,t){let i=O(this,Xe).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(O(this,Xe).firstTimestampBehavior==="offset"||O(this,Xe).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;O(this,Xe).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(O(this,ai)?.firstDecodeTimestamp??1/0,O(this,Kn)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Eh=new WeakSet;qd=function(n){if(O(this,Xe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),O(this,Dl).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Gd(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),O(this,Xe).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=O(this,et).pos;for(let e of n.currentChunk.samples)O(this,et).write(e.data),e.data=null;wt(this,Nl,Rh).call(this)}};Yd=new WeakSet;mg=function(n=!0){if(O(this,Xe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[O(this,ai),O(this,Kn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=TE(this,ug)._++;if(t===1){let o=Od(e,O(this,Ll),!0);O(this,et).writeBox(o)}let i=O(this,et).pos,r=o_(t,e);O(this,et).writeBox(r);{let o=K0(!1),c=0;for(let h of e)for(let u of h.currentChunk.samples)c+=u.size;let l=O(this,et).measureBox(o)+c;l>=2**32&&(o.largeSize=!0,l=O(this,et).measureBox(o)+c),o.size=l,O(this,et).writeBox(o)}for(let o of e){o.currentChunk.offset=O(this,et).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)O(this,et).write(c.data),c.data=null}let s=O(this,et).pos;O(this,et).seek(O(this,et).offsets.get(r));let a=o_(t,e);O(this,et).writeBox(a),O(this,et).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),O(this,Dl).push(o.currentChunk),o.currentChunk=null;n&&wt(this,Nl,Rh).call(this)};Nl=new WeakSet;Rh=function(){O(this,et)instanceof hg&&O(this,et).flush()};Vd=new WeakSet;ig=function(){if(O(this,Ah))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Yg={};ov(Yg,{ArrayBufferTarget:()=>C_,FileSystemWritableFileStreamTarget:()=>R_,Muxer:()=>G3,StreamTarget:()=>Lg,SubtitleEncoder:()=>X3});var Ig=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},P=(n,e,t)=>(Ig(n,e,"read from private field"),t?t.call(n):e.get(n)),de=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Je=(n,e,t,i)=>(Ig(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Ee=(n,e,t)=>(Ig(n,e,"access private method"),t),A_=class{constructor(n){this.value=n}},Pg=class{constructor(n){this.value=n}},E_=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,P3=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},Fl=(n,e,t)=>{let i=0;for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7),c=(a&1<<o)>>o;i<<=1,i|=c}return i},L3=(n,e,t,i)=>{for(let r=e;r<t;r++){let s=Math.floor(r/8),a=n[s],o=7-(r&7);a&=~(1<<o),a|=(i&1<<t-r-1)>>t-r-1<<o,n[s]=a}};var fp=class{},C_=class extends fp{constructor(){super(...arguments),this.buffer=null}},Lg=class extends fp{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},R_=class extends fp{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ya,Ot,xg,I_,yg,P_,_g,L_,Kd,Mg,bg,D_,U_=class{constructor(){de(this,xg),de(this,yg),de(this,_g),de(this,Kd),de(this,bg),this.pos=0,de(this,ya,new Uint8Array(8)),de(this,Ot,new DataView(P(this,ya).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,e=P3(n)){let t=0;switch(e){case 1:P(this,Ot).setUint8(t++,128|n);break;case 2:P(this,Ot).setUint8(t++,64|n>>8),P(this,Ot).setUint8(t++,n);break;case 3:P(this,Ot).setUint8(t++,32|n>>16),P(this,Ot).setUint8(t++,n>>8),P(this,Ot).setUint8(t++,n);break;case 4:P(this,Ot).setUint8(t++,16|n>>24),P(this,Ot).setUint8(t++,n>>16),P(this,Ot).setUint8(t++,n>>8),P(this,Ot).setUint8(t++,n);break;case 5:P(this,Ot).setUint8(t++,8|n/2**32&7),P(this,Ot).setUint8(t++,n>>24),P(this,Ot).setUint8(t++,n>>16),P(this,Ot).setUint8(t++,n>>8),P(this,Ot).setUint8(t++,n);break;case 6:P(this,Ot).setUint8(t++,4|n/2**40&3),P(this,Ot).setUint8(t++,n/2**32|0),P(this,Ot).setUint8(t++,n>>24),P(this,Ot).setUint8(t++,n>>16),P(this,Ot).setUint8(t++,n>>8),P(this,Ot).setUint8(t++,n);break;default:throw new Error("Bad EBML VINT size "+e)}this.write(P(this,ya).subarray(0,t))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let e of n)this.writeEBML(e);else if(this.offsets.set(n,this.pos),Ee(this,Kd,Mg).call(this,n.id),Array.isArray(n.data)){let e=this.pos,t=n.size===-1?1:n.size??4;n.size===-1?Ee(this,xg,I_).call(this,255):this.seek(this.pos+t);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let r=this.pos-i,s=this.pos;this.seek(e),this.writeEBMLVarInt(r,t),this.seek(s)}}else if(typeof n.data=="number"){let e=n.size??E_(n.data);this.writeEBMLVarInt(e),Ee(this,Kd,Mg).call(this,n.data,e)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),Ee(this,bg,D_).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof A_?(this.writeEBMLVarInt(4),Ee(this,yg,P_).call(this,n.data.value)):n.data instanceof Pg&&(this.writeEBMLVarInt(8),Ee(this,_g,L_).call(this,n.data.value))}};ya=new WeakMap;Ot=new WeakMap;xg=new WeakSet;I_=function(n){P(this,Ot).setUint8(0,n),this.write(P(this,ya).subarray(0,1))};yg=new WeakSet;P_=function(n){P(this,Ot).setFloat32(0,n,!1),this.write(P(this,ya).subarray(0,4))};_g=new WeakSet;L_=function(n){P(this,Ot).setFloat64(0,n,!1),this.write(P(this,ya))};Kd=new WeakSet;Mg=function(n,e=E_(n)){let t=0;switch(e){case 6:P(this,Ot).setUint8(t++,n/2**40|0);case 5:P(this,Ot).setUint8(t++,n/2**32|0);case 4:P(this,Ot).setUint8(t++,n>>24);case 3:P(this,Ot).setUint8(t++,n>>16);case 2:P(this,Ot).setUint8(t++,n>>8);case 1:P(this,Ot).setUint8(t++,n);break;default:throw new Error("Bad UINT size "+e)}this.write(P(this,ya).subarray(0,t))};bg=new WeakSet;D_=function(n){this.write(new Uint8Array(n.split("").map(e=>e.charCodeAt(0))))};var $d,Ao,Hh,jd,wg,D3=class extends U_{constructor(n){super(),de(this,jd),de(this,$d,void 0),de(this,Ao,new ArrayBuffer(2**16)),de(this,Hh,new Uint8Array(P(this,Ao))),Je(this,$d,n)}write(n){Ee(this,jd,wg).call(this,this.pos+n.byteLength),P(this,Hh).set(n,this.pos),this.pos+=n.byteLength}finalize(){Ee(this,jd,wg).call(this,this.pos),P(this,$d).buffer=P(this,Ao).slice(0,this.pos)}};$d=new WeakMap;Ao=new WeakMap;Hh=new WeakMap;jd=new WeakSet;wg=function(n){let e=P(this,Ao).byteLength;for(;e<n;)e*=2;if(e===P(this,Ao).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(P(this,Hh),0),Je(this,Ao,t),Je(this,Hh,i)};var Ol,Jr,Qr,Mo,Kh=class extends U_{constructor(n){super(),this.target=n,de(this,Ol,!1),de(this,Jr,void 0),de(this,Qr,void 0),de(this,Mo,void 0)}write(n){if(!P(this,Ol))return;let e=this.pos;if(e<P(this,Qr)){if(e+n.byteLength<=P(this,Qr))return;n=n.subarray(P(this,Qr)-e),e=0}let t=e+n.byteLength-P(this,Qr),i=P(this,Jr).byteLength;for(;i<t;)i*=2;if(i!==P(this,Jr).byteLength){let r=new Uint8Array(i);r.set(P(this,Jr),0),Je(this,Jr,r)}P(this,Jr).set(n,e-P(this,Qr)),Je(this,Mo,Math.max(P(this,Mo),e+n.byteLength))}startTrackingWrites(){Je(this,Ol,!0),Je(this,Jr,new Uint8Array(2**10)),Je(this,Qr,this.pos),Je(this,Mo,this.pos)}getTrackedWrites(){if(!P(this,Ol))throw new Error("Can't get tracked writes since nothing was tracked.");let e={data:P(this,Jr).subarray(0,P(this,Mo)-P(this,Qr)),start:P(this,Qr),end:P(this,Mo)};return Je(this,Jr,void 0),Je(this,Ol,!1),e}};Ol=new WeakMap;Jr=new WeakMap;Qr=new WeakMap;Mo=new WeakMap;var U3=2**24,N3=2,bo,Gl,Fh,Ph,Hs,Gi,ap,Sg,Dg,N_,Ug,F_,Oh,op,Ng=class extends Kh{constructor(n,e){super(n),de(this,ap),de(this,Dg),de(this,Ug),de(this,Oh),de(this,bo,[]),de(this,Gl,0),de(this,Fh,void 0),de(this,Ph,void 0),de(this,Hs,void 0),de(this,Gi,[]),Je(this,Fh,e),Je(this,Ph,n.options?.chunked??!1),Je(this,Hs,n.options?.chunkSize??U3)}write(n){super.write(n),P(this,bo).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(P(this,bo).length===0)return;let n=[],e=[...P(this,bo)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of P(this,bo))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);if(P(this,Ph))Ee(this,ap,Sg).call(this,t.data,t.start),Ee(this,Oh,op).call(this);else{if(P(this,Fh)&&t.start<P(this,Gl))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data,t.start),Je(this,Gl,t.start+t.data.byteLength)}}P(this,bo).length=0}finalize(){P(this,Ph)&&Ee(this,Oh,op).call(this,!0)}};bo=new WeakMap;Gl=new WeakMap;Fh=new WeakMap;Ph=new WeakMap;Hs=new WeakMap;Gi=new WeakMap;ap=new WeakSet;Sg=function(n,e){let t=P(this,Gi).findIndex(o=>o.start<=e&&e<o.start+P(this,Hs));t===-1&&(t=Ee(this,Ug,F_).call(this,e));let i=P(this,Gi)[t],r=e-i.start,s=n.subarray(0,Math.min(P(this,Hs)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(Ee(this,Dg,N_).call(this,i,a),i.written[0].start===0&&i.written[0].end===P(this,Hs)&&(i.shouldFlush=!0),P(this,Gi).length>N3){for(let o=0;o<P(this,Gi).length-1;o++)P(this,Gi)[o].shouldFlush=!0;Ee(this,Oh,op).call(this)}s.byteLength<n.byteLength&&Ee(this,ap,Sg).call(this,n.subarray(s.byteLength),e+s.byteLength)};Dg=new WeakSet;N_=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};Ug=new WeakSet;F_=function(n){let t={start:Math.floor(n/P(this,Hs))*P(this,Hs),data:new Uint8Array(P(this,Hs)),written:[],shouldFlush:!1};return P(this,Gi).push(t),P(this,Gi).sort((i,r)=>i.start-r.start),P(this,Gi).indexOf(t)};Oh=new WeakSet;op=function(n=!1){for(let e=0;e<P(this,Gi).length;e++){let t=P(this,Gi)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written){if(P(this,Fh)&&t.start+i.start<P(this,Gl))throw new Error("Internal error: Monotonicity violation.");this.target.options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start),Je(this,Gl,t.start+i.end)}P(this,Gi).splice(e--,1)}}};var F3=class extends Ng{constructor(n,e){super(new Lg({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:n.options?.chunkSize}),e)}},Kl=1,Wh=2,lp=3,O3=1,B3=2,z3=17,k3=2**15,Bh=2**13,S_="https://github.com/Vanilagy/webm-muxer",O_=6,B_=5,V3=["strict","offset","permissive"],je,Fe,Xh,qh,Gs,$l,zl,Eo,jl,_a,Hl,Wl,ts,$h,Xl,va,xa,wo,zh,kh,ql,Yl,cp,Yh,Vh,Tg,z_,Ag,k_,Fg,V_,Og,G_,Bg,H_,zg,W_,kg,X_,dp,Vg,pp,Gg,Hg,q_,So,kl,To,Vl,Eg,Y_,Cg,Z_,Lh,Jd,Dh,Qd,Wg,K_,es,Vs,Zl,Zh,Gh,hp,Xg,$_,up,qg,Uh,ep,G3=class{constructor(n){de(this,Tg),de(this,Ag),de(this,Fg),de(this,Og),de(this,Bg),de(this,zg),de(this,kg),de(this,dp),de(this,pp),de(this,Hg),de(this,So),de(this,To),de(this,Eg),de(this,Cg),de(this,Lh),de(this,Dh),de(this,Wg),de(this,es),de(this,Zl),de(this,Gh),de(this,Xg),de(this,up),de(this,Uh),de(this,je,void 0),de(this,Fe,void 0),de(this,Xh,void 0),de(this,qh,void 0),de(this,Gs,void 0),de(this,$l,void 0),de(this,zl,void 0),de(this,Eo,void 0),de(this,jl,void 0),de(this,_a,void 0),de(this,Hl,void 0),de(this,Wl,void 0),de(this,ts,void 0),de(this,$h,void 0),de(this,Xl,0),de(this,va,[]),de(this,xa,[]),de(this,wo,[]),de(this,zh,void 0),de(this,kh,void 0),de(this,ql,-1),de(this,Yl,-1),de(this,cp,-1),de(this,Yh,void 0),de(this,Vh,!1),Ee(this,Tg,z_).call(this,n),Je(this,je,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let e=!!P(this,je).streaming;if(n.target instanceof C_)Je(this,Fe,new D3(n.target));else if(n.target instanceof Lg)Je(this,Fe,new Ng(n.target,e));else if(n.target instanceof R_)Je(this,Fe,new F3(n.target,e));else throw new Error(`Invalid target: ${n.target}`);Ee(this,Ag,k_).call(this)}addVideoChunk(n,e,t){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,t??n.timestamp,e)}addVideoChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(Ee(this,Uh,ep).call(this),!P(this,je).video)throw new Error("No video track declared.");P(this,zh)===void 0&&Je(this,zh,t),i&&Ee(this,Eg,Y_).call(this,i);let r=Ee(this,Dh,Qd).call(this,n,e,t,Kl);for(P(this,je).video.codec==="V_VP9"&&Ee(this,Cg,Z_).call(this,r),Je(this,ql,r.timestamp);P(this,xa).length>0&&P(this,xa)[0].timestamp<=r.timestamp;){let s=P(this,xa).shift();Ee(this,es,Vs).call(this,s,!1)}!P(this,je).audio||r.timestamp<=P(this,Yl)?Ee(this,es,Vs).call(this,r,!0):P(this,va).push(r),Ee(this,Lh,Jd).call(this),Ee(this,So,kl).call(this)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,e)}addAudioChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(Ee(this,Uh,ep).call(this),!P(this,je).audio)throw new Error("No audio track declared.");P(this,kh)===void 0&&Je(this,kh,t),i?.decoderConfig&&(P(this,je).streaming?Je(this,_a,Ee(this,Zl,Zh).call(this,i.decoderConfig.description)):Ee(this,Gh,hp).call(this,P(this,_a),i.decoderConfig.description));let r=Ee(this,Dh,Qd).call(this,n,e,t,Wh);for(Je(this,Yl,r.timestamp);P(this,va).length>0&&P(this,va)[0].timestamp<=r.timestamp;){let s=P(this,va).shift();Ee(this,es,Vs).call(this,s,!0)}!P(this,je).video||r.timestamp<=P(this,ql)?Ee(this,es,Vs).call(this,r,!P(this,je).video):P(this,xa).push(r),Ee(this,Lh,Jd).call(this),Ee(this,So,kl).call(this)}addSubtitleChunk(n,e,t){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof e!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(Ee(this,Uh,ep).call(this),!P(this,je).subtitles)throw new Error("No subtitle track declared.");e?.decoderConfig&&(P(this,je).streaming?Je(this,Hl,Ee(this,Zl,Zh).call(this,e.decoderConfig.description)):Ee(this,Gh,hp).call(this,P(this,Hl),e.decoderConfig.description));let i=Ee(this,Dh,Qd).call(this,n.body,"key",t??n.timestamp,lp,n.duration,n.additions);Je(this,cp,i.timestamp),P(this,wo).push(i),Ee(this,Lh,Jd).call(this),Ee(this,So,kl).call(this)}finalize(){if(P(this,Vh))throw new Error("Cannot finalize a muxer more than once.");for(;P(this,va).length>0;)Ee(this,es,Vs).call(this,P(this,va).shift(),!0);for(;P(this,xa).length>0;)Ee(this,es,Vs).call(this,P(this,xa).shift(),!0);for(;P(this,wo).length>0&&P(this,wo)[0].timestamp<=P(this,Xl);)Ee(this,es,Vs).call(this,P(this,wo).shift(),!1);if(P(this,ts)&&Ee(this,up,qg).call(this),P(this,Fe).writeEBML(P(this,Wl)),!P(this,je).streaming){let n=P(this,Fe).pos,e=P(this,Fe).pos-P(this,To,Vl);P(this,Fe).seek(P(this,Fe).offsets.get(P(this,Xh))+4),P(this,Fe).writeEBMLVarInt(e,O_),P(this,zl).data=new Pg(P(this,Xl)),P(this,Fe).seek(P(this,Fe).offsets.get(P(this,zl))),P(this,Fe).writeEBML(P(this,zl)),P(this,Gs).data[0].data[1].data=P(this,Fe).offsets.get(P(this,Wl))-P(this,To,Vl),P(this,Gs).data[1].data[1].data=P(this,Fe).offsets.get(P(this,qh))-P(this,To,Vl),P(this,Gs).data[2].data[1].data=P(this,Fe).offsets.get(P(this,$l))-P(this,To,Vl),P(this,Fe).seek(P(this,Fe).offsets.get(P(this,Gs))),P(this,Fe).writeEBML(P(this,Gs)),P(this,Fe).seek(n)}Ee(this,So,kl).call(this),P(this,Fe).finalize(),Je(this,Vh,!0)}};je=new WeakMap;Fe=new WeakMap;Xh=new WeakMap;qh=new WeakMap;Gs=new WeakMap;$l=new WeakMap;zl=new WeakMap;Eo=new WeakMap;jl=new WeakMap;_a=new WeakMap;Hl=new WeakMap;Wl=new WeakMap;ts=new WeakMap;$h=new WeakMap;Xl=new WeakMap;va=new WeakMap;xa=new WeakMap;wo=new WeakMap;zh=new WeakMap;kh=new WeakMap;ql=new WeakMap;Yl=new WeakMap;cp=new WeakMap;Yh=new WeakMap;Vh=new WeakMap;Tg=new WeakSet;z_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof fp))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!V3.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};Ag=new WeakSet;k_=function(){P(this,Fe)instanceof Kh&&P(this,Fe).target.options.onHeader&&P(this,Fe).startTrackingWrites(),Ee(this,Fg,V_).call(this),P(this,je).streaming||Ee(this,zg,W_).call(this),Ee(this,kg,X_).call(this),Ee(this,Og,G_).call(this),Ee(this,Bg,H_).call(this),P(this,je).streaming||(Ee(this,dp,Vg).call(this),Ee(this,pp,Gg).call(this)),Ee(this,Hg,q_).call(this),Ee(this,So,kl).call(this)};Fg=new WeakSet;V_=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:P(this,je).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};P(this,Fe).writeEBML(n)};Og=new WeakSet;G_=function(){Je(this,jl,{id:236,size:4,data:new Uint8Array(Bh)}),Je(this,_a,{id:236,size:4,data:new Uint8Array(Bh)}),Je(this,Hl,{id:236,size:4,data:new Uint8Array(Bh)})};Bg=new WeakSet;H_=function(){Je(this,Eo,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};zg=new WeakSet;W_=function(){let n=new Uint8Array([28,83,187,107]),e=new Uint8Array([21,73,169,102]),t=new Uint8Array([22,84,174,107]);Je(this,Gs,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]}]})};kg=new WeakSet;X_=function(){let n={id:17545,data:new Pg(0)};Je(this,zl,n);let e={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:S_},{id:22337,data:S_},P(this,je).streaming?null:n]};Je(this,qh,e)};dp=new WeakSet;Vg=function(){let n={id:374648427,data:[]};Je(this,$l,n),P(this,je).video&&n.data.push({id:174,data:[{id:215,data:Kl},{id:29637,data:Kl},{id:131,data:O3},{id:134,data:P(this,je).video.codec},P(this,jl),P(this,je).video.frameRate?{id:2352003,data:1e9/P(this,je).video.frameRate}:null,{id:224,data:[{id:176,data:P(this,je).video.width},{id:186,data:P(this,je).video.height},P(this,je).video.alpha?{id:21440,data:1}:null,P(this,Eo)]}]}),P(this,je).audio&&(Je(this,_a,P(this,je).streaming?P(this,_a)||null:{id:236,size:4,data:new Uint8Array(Bh)}),n.data.push({id:174,data:[{id:215,data:Wh},{id:29637,data:Wh},{id:131,data:B3},{id:134,data:P(this,je).audio.codec},P(this,_a),{id:225,data:[{id:181,data:new A_(P(this,je).audio.sampleRate)},{id:159,data:P(this,je).audio.numberOfChannels},P(this,je).audio.bitDepth?{id:25188,data:P(this,je).audio.bitDepth}:null]}]})),P(this,je).subtitles&&n.data.push({id:174,data:[{id:215,data:lp},{id:29637,data:lp},{id:131,data:z3},{id:134,data:P(this,je).subtitles.codec},P(this,Hl)]})};pp=new WeakSet;Gg=function(){let n={id:408125543,size:P(this,je).streaming?-1:O_,data:[P(this,je).streaming?null:P(this,Gs),P(this,qh),P(this,$l)]};if(Je(this,Xh,n),P(this,Fe).writeEBML(n),P(this,Fe)instanceof Kh&&P(this,Fe).target.options.onHeader){let{data:e,start:t}=P(this,Fe).getTrackedWrites();P(this,Fe).target.options.onHeader(e,t)}};Hg=new WeakSet;q_=function(){Je(this,Wl,{id:475249515,data:[]})};So=new WeakSet;kl=function(){P(this,Fe)instanceof Ng&&P(this,Fe).flush()};To=new WeakSet;Vl=function(){return P(this,Fe).dataOffsets.get(P(this,Xh))};Eg=new WeakSet;Y_=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let e=n.decoderConfig.colorSpace;if(Je(this,Yh,e),P(this,Eo).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[e.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[e.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[e.primaries]},{id:21945,data:[1,2][Number(e.fullRange)]}],!P(this,je).streaming){let t=P(this,Fe).pos;P(this,Fe).seek(P(this,Fe).offsets.get(P(this,Eo))),P(this,Fe).writeEBML(P(this,Eo)),P(this,Fe).seek(t)}}n.decoderConfig.description&&(P(this,je).streaming?Je(this,jl,Ee(this,Zl,Zh).call(this,n.decoderConfig.description)):Ee(this,Gh,hp).call(this,P(this,jl),n.decoderConfig.description))}};Cg=new WeakSet;Z_=function(n){if(n.type!=="key"||!P(this,Yh))return;let e=0;if(Fl(n.data,0,2)!==2)return;e+=2;let t=(Fl(n.data,e+1,e+2)<<1)+Fl(n.data,e+0,e+1);e+=2,t===3&&e++;let i=Fl(n.data,e+0,e+1);if(e++,i)return;let r=Fl(n.data,e+0,e+1);if(e++,r!==0)return;e+=2;let s=Fl(n.data,e+0,e+24);if(e+=24,s!==4817730)return;t>=2&&e++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[P(this,Yh).matrix];L3(n.data,e+0,e+3,a)};Lh=new WeakSet;Jd=function(){let n=Math.min(P(this,je).video?P(this,ql):1/0,P(this,je).audio?P(this,Yl):1/0),e=P(this,wo);for(;e.length>0&&e[0].timestamp<=n;)Ee(this,es,Vs).call(this,e.shift(),!P(this,je).video&&!P(this,je).audio)};Dh=new WeakSet;Qd=function(n,e,t,i,r,s){let a=Ee(this,Wg,K_).call(this,t,i);return{data:n,additions:s,type:e,timestamp:a,duration:r,trackNumber:i}};Wg=new WeakSet;K_=function(n,e){let t=e===Kl?P(this,ql):e===Wh?P(this,Yl):P(this,cp);if(e!==lp){let i=e===Kl?P(this,zh):P(this,kh);if(P(this,je).firstTimestampBehavior==="strict"&&t===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);P(this,je).firstTimestampBehavior==="offset"&&(n-=i)}if(n<t)throw new Error(`Timestamps must be monotonically increasing (went from ${t} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};es=new WeakSet;Vs=function(n,e){P(this,je).streaming&&!P(this,$l)&&(Ee(this,dp,Vg).call(this),Ee(this,pp,Gg).call(this));let t=Math.floor(n.timestamp/1e3),i=t-P(this,$h),r=e&&n.type==="key"&&i>=1e3,s=i>=k3;if((!P(this,ts)||r||s)&&(Ee(this,Xg,$_).call(this,t),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let c={id:163,data:[a,n.data]};P(this,Fe).writeEBML(c)}else{let c=Math.floor(n.duration/1e3),l={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:c}:null,n.additions?{id:30113,data:n.additions}:null]};P(this,Fe).writeEBML(l)}Je(this,Xl,Math.max(P(this,Xl),t))};Zl=new WeakSet;Zh=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};Gh=new WeakSet;hp=function(n,e){let t=P(this,Fe).pos;P(this,Fe).seek(P(this,Fe).offsets.get(n));let i=6+e.byteLength,r=Bh-i;if(r<0){let s=e.byteLength+r;e instanceof ArrayBuffer?e=e.slice(0,s):e=e.buffer.slice(0,s),r=0}n=[Ee(this,Zl,Zh).call(this,e),{id:236,size:4,data:new Uint8Array(r)}],P(this,Fe).writeEBML(n),P(this,Fe).seek(t)};Xg=new WeakSet;$_=function(n){P(this,ts)&&Ee(this,up,qg).call(this),P(this,Fe)instanceof Kh&&P(this,Fe).target.options.onCluster&&P(this,Fe).startTrackingWrites(),Je(this,ts,{id:524531317,size:P(this,je).streaming?-1:B_,data:[{id:231,data:n}]}),P(this,Fe).writeEBML(P(this,ts)),Je(this,$h,n);let e=P(this,Fe).offsets.get(P(this,ts))-P(this,To,Vl);P(this,Wl).data.push({id:187,data:[{id:179,data:n},P(this,je).video?{id:183,data:[{id:247,data:Kl},{id:241,data:e}]}:null,P(this,je).audio?{id:183,data:[{id:247,data:Wh},{id:241,data:e}]}:null]})};up=new WeakSet;qg=function(){if(!P(this,je).streaming){let n=P(this,Fe).pos-P(this,Fe).dataOffsets.get(P(this,ts)),e=P(this,Fe).pos;P(this,Fe).seek(P(this,Fe).offsets.get(P(this,ts))+4),P(this,Fe).writeEBMLVarInt(n,B_),P(this,Fe).seek(e)}if(P(this,Fe)instanceof Kh&&P(this,Fe).target.options.onCluster){let{data:n,start:e}=P(this,Fe).getTrackedWrites();P(this,Fe).target.options.onCluster(n,e,P(this,$h))}};Uh=new WeakSet;ep=function(){if(P(this,Vh))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Ih=/(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,H3=/^WEBVTT.*?\n{2}/,W3=/(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,T_=/<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g,vg=new TextEncoder,Bl,tp,np,ip,rp,Nh,sp,Rg,j_,X3=class{constructor(n){de(this,Nh),de(this,Rg),de(this,Bl,void 0),de(this,tp,void 0),de(this,np,!1),de(this,ip,void 0),de(this,rp,!1),Je(this,Bl,n)}configure(n){if(n.codec!=="webvtt")throw new Error("Codec must be 'webvtt'.");Je(this,tp,n)}encode(n){if(!P(this,tp))throw new Error("Encoder not configured.");n=n.replace(`\r
`,`
`).replace("\r",`
`),Ih.lastIndex=0;let e;if(!P(this,np)){if(!H3.test(n)){let i=new Error("WebVTT preamble incorrect.");throw P(this,Bl).error(i),i}e=Ih.exec(n);let t=n.slice(0,e?.index??n.length).trimEnd();if(!t){let i=new Error("No WebVTT preamble provided.");throw P(this,Bl).error(i),i}Je(this,ip,vg.encode(t)),Je(this,np,!0),e&&(n=n.slice(e.index),Ih.lastIndex=0)}for(;e=Ih.exec(n);){let t=n.slice(0,e.index),i=e[1]||"",r=e.index+e[0].length,s=n.indexOf(`
`,r)+1,a=n.slice(r,s).trim(),o=n.indexOf(`

`,r);o===-1&&(o=n.length);let c=Ee(this,Nh,sp).call(this,e[2]),h=Ee(this,Nh,sp).call(this,e[3])-c,u=n.slice(s,o),f=`${a}
${i}
${t}`;T_.lastIndex=0,u=u.replace(T_,v=>{let m=Ee(this,Nh,sp).call(this,v.slice(1,-1))-c;return`<${Ee(this,Rg,j_).call(this,m)}>`}),n=n.slice(o).trimStart(),Ih.lastIndex=0;let d={body:vg.encode(u),additions:f.trim()===""?void 0:vg.encode(f),timestamp:c*1e3,duration:h*1e3},g={};P(this,rp)||(g.decoderConfig={description:P(this,ip)},Je(this,rp,!0)),P(this,Bl).output(d,g)}}};Bl=new WeakMap;tp=new WeakMap;np=new WeakMap;ip=new WeakMap;rp=new WeakMap;Nh=new WeakSet;sp=function(n){let e=W3.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])};Rg=new WeakSet;j_=function(n){let e=Math.floor(n/36e5),t=Math.floor(n%(3600*1e3)/(60*1e3)),i=Math.floor(n%(60*1e3)/1e3),r=n%1e3;return e.toString().padStart(2,"0")+":"+t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+"."+r.toString().padStart(3,"0")};var $g=n=>Math.min(360,n*.5+Math.min(55,n*.4)),J_=!1,tn,jh,Co,Qh,Ql,Jh,Zg,Jl,mp,Q_=0,Kg="";function gp(){if(tn){tn.resume();return}tn=new AudioContext,tn.resume(),Co=tn.createGain(),Co.connect(tn.destination),Qh=tn.createGain(),Qh.gain.value=.52,Qh.connect(Co);let n=tn.createBuffer(1,tn.sampleRate*2,tn.sampleRate),e=n.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;Zg=()=>{let r=tn.createBufferSource();return r.buffer=n,r.loop=!0,r},Jl=tn.createGain(),Jl.gain.value=0,Ql=tn.createGain(),Ql.gain.value=0,Ql.connect(Co),Jl.connect(Ql),Jh=tn.createOscillator(),Jh.type="triangle",Jh.connect(Jl),Jh.start();let t=Zg(),i=tn.createBiquadFilter();i.frequency.value=1250,t.connect(i).connect(Jl),t.start(),fetch("assets/sky.mp3").then(r=>r.arrayBuffer()).then(r=>tn.decodeAudioData(r)).then(r=>{mp=r,Kg=""})}function cn(n=540,e=880,t=.11,i=.2,r="sine",s=0,a=!1){if(!tn)return;let o=tn.currentTime,c=tn.createGain(),l=r==="noise"?Zg():tn.createOscillator(),h=tn.createBiquadFilter(),u=tn.createStereoPanner();r!=="noise"?(l.type=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(e,o+t)):(h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(e,o+t)),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(1e-4,o+t),u.pan.value=s,l.connect(h).connect(c).connect(u).connect(a?Ql:Qh),l.start(),l.stop(o+t)}function eM(n,e,t,i,r,s=.3){if(!tn)return;let a=tn.currentTime;Ql.gain.setTargetAtTime(s*.48,a,.045),Qh.gain.setTargetAtTime(r*.6,a,.08);let o=!!(n&&!n.dead&&(n.turbo||n.boost));o&&!J_&&(cn(300,3900,.92,.74,"noise",0,!0),cn(72,315,.61,.24,"triangle",0,!0)),J_=o;let c=n?$g(n.speed):0;if(Jl.gain.setTargetAtTime(n&&!n.dead?.08+c/975:0,a,.1),n&&(Jh.frequency.setTargetAtTime(47+n.j*13+c*.73+(o?90:0),a,.09),t.fire&&!n.hot&&!n.dead&&a>Q_&&e.time>0&&(Q_=a+.065,cn(1800,170,.14,.68,"noise"),cn(155,38,.12,.42,"sawtooth"))),!mp)return;let l=!n||e.win>=0?0:n.i===e.king||e.left<60?2:1;if(Kg!==l){jh&&(jh.g.gain.setTargetAtTime(0,a,.25),jh.o.stop(a+2));let h=tn.createBufferSource(),u=tn.createGain();h.buffer=mp,h.loop=!0,h.loopStart=[0,15,45][l],h.loopEnd=[15,45,59.97][l],h.connect(u).connect(Co),u.gain.value=0,h.start(a,h.loopStart),jh={o:h,g:u},Kg=l}jh.g.gain.setTargetAtTime(i*(n?.21:.32),a,.3)}function tM(){gp();let n=tn.createMediaStreamDestination();return Co.connect(n),{track:n.stream.getAudioTracks()[0],close(){Co.disconnect(n),n.stream.getTracks().forEach(e=>e.stop())}}}var nM=()=>mp;var Ro=48e3,eu=30;async function q3(n,e,t){let i=new OfflineAudioContext(1,Math.ceil(n.duration*Ro),Ro),{trial:r,planes:[s]}=n.state,a=nM();if(a&&t.volume){let u=i.createBufferSource(),f=i.createGain();u.buffer=a,u.loop=!0,u.loopStart=15,u.loopEnd=45,f.gain.value=.21*t.volume,u.connect(f).connect(i.destination),u.start(0,15)}let o=i.createOscillator(),c=i.createGain();o.type="triangle",o.connect(c).connect(i.destination),o.start();function l(u,f,d,g,v,p="sine"){let m=i.createOscillator(),M=i.createGain();m.type=p,m.frequency.setValueAtTime(f,u),m.frequency.exponentialRampToValueAtTime(d,u+g),M.gain.setValueAtTime(Math.max(1e-5,v),u),M.gain.exponentialRampToValueAtTime(1e-5,u+g),m.connect(M).connect(i.destination),m.start(u),m.stop(u+g)}let h=!1;for(let u=0;u<r.time;u+=.1){let{speed:f,turbo:d}=e.engine(u),g=$g(f);o.frequency.linearRampToValueAtTime(47+s.j*13+g*.73+(d?90:0),u),c.gain.linearRampToValueAtTime((.08+g/975)*.48*t.engines,u),d&&!h&&l(u,72,315,.61,.12*t.engines,"triangle"),h=d}c.gain.linearRampToValueAtTime(0,r.time+.1);for(let u of e.splits)l(u.time,680,u.bonus===150?1450:950,.16,.1*t.effects);return r.done==="Impacto"?l(r.time,170,32,1.2,.25*t.effects,"sawtooth"):l(r.time,r.stars?650:380,r.stars?1400:115,.5,.16*t.effects),(await i.startRendering()).getChannelData(0)}async function iM(n,e,t,i){if(!window.VideoEncoder||!window.AudioEncoder||!window.AudioData||!window.VideoFrame)return null;for(let r of[!0,!1]){let g=function(M){u||i(M)},m=function(){u=!0,v.state!=="closed"&&v.close(),p.state!=="closed"&&p.close()},s={codec:r?"avc1.42001f":"vp8",width:1280,height:720,bitrate:33e5,framerate:eu,latencyMode:"quality"},a={codec:r?"mp4a.40.2":"opus",sampleRate:Ro,numberOfChannels:1,bitrate:96e3};if(!(await VideoEncoder.isConfigSupported(s)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)continue;let o=r?gg:Yg,c=new o.ArrayBufferTarget,l=new o.Muxer({target:c,video:{codec:r?"avc":"V_VP8",width:1280,height:720,frameRate:eu},audio:{codec:r?"aac":"A_OPUS",numberOfChannels:1,sampleRate:Ro},firstTimestampBehavior:"offset",...r?{fastStart:"in-memory"}:{}}),h=await q3(n,e,t),u=!1,f=0,d=0,v=new VideoEncoder({output:(M,y)=>{u||l.addVideoChunk(M,y)},error:g}),p=new AudioEncoder({output:(M,y)=>{u||l.addAudioChunk(M,y)},error:g});try{v.configure(s),p.configure(a)}catch{m();continue}return{get time(){return f/eu},get busy(){return v.encodeQueueSize>3||p.encodeQueueSize>8},type:r?"video/mp4":"video/webm",close:m,push(M){let y=T=>Math.round(T*1e6/eu),x=new VideoFrame(M,{timestamp:y(f),duration:y(f+1)-y(f)});try{v.encode(x,{keyFrame:f%60===0})}finally{x.close()}for(f++;d<Math.min(h.length,f*Ro/eu);){let T=h.subarray(d,d+960),w=new AudioData({format:"f32",numberOfFrames:T.length,numberOfChannels:1,sampleRate:Ro,timestamp:Math.round(d*1e6/Ro),data:T});try{p.encode(w)}finally{w.close()}d+=T.length}},async finish(){if(await Promise.all([v.flush(),p.flush()]),!u)return l.finalize(),c.buffer}}}return null}var un=n=>document.getElementById(n),Y3=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"];function rM(n,e,t){let i=un("studio"),r=un("movie"),s=un("clipInfo"),a=un("shareClip"),o=un("downloadClip"),c,l,h,u=!1,f,d;function g(){r.pause(),r.removeAttribute("src"),r.load(),h&&URL.revokeObjectURL(h),h=l=null,r.hidden=a.hidden=o.hidden=!0,o.removeAttribute("href")}function v(){un("editor").hidden=!1,un("recordBar").hidden=!0,i.classList.remove("busy"),document.body.classList.remove("rendering")}function p(y){u=y,un("pilotView").setAttribute("aria-pressed",String(!y)),un("chaseView").setAttribute("aria-pressed",String(y)),un("encode").textContent="Gerar v\xEDdeo",s.textContent="V\xEDdeo em 720p com som do jogo. A gera\xE7\xE3o pode levar mais tempo que o voo. Mantenha a tela aberta."}function m(y,x){if(c!==y)return;if(c=null,y.rec?.state==="recording"&&y.rec.stop(),y.stream?.getTracks().forEach(A=>A.stop()),y.audio?.close(),y.encoder?.close(),y.started&&e(),v(),x){s.textContent=x;return}let T=y.encoder?.type||y.rec?.mimeType.split(";")[0]||y.parts[0]?.type.split(";")[0];if(!y.parts.length||!T){s.textContent="O navegador n\xE3o gerou v\xEDdeo. Tente novamente.";return}let w=T.includes("mp4")?"mp4":"webm";l=new File(y.parts,d+"-"+(u?"externa":"cabine")+"."+w,{type:T}),h=URL.createObjectURL(l),o.href=r.src=h,o.download=l.name,r.hidden=o.hidden=!1;let S=!!navigator.share&&!!navigator.canShare?.({files:[l]});a.hidden=!S,un("encode").textContent="Gerar novamente",s.textContent=w.toUpperCase()+"  \u2022  "+(l.size/1048576).toFixed(1)+" MB  \u2022  "+(S?"Toque em Compartilhar e escolha o WhatsApp.":"Baixe o v\xEDdeo e anexe no WhatsApp. Se necess\xE1rio, envie como documento.")}function M(y="Gera\xE7\xE3o cancelada. Seu voo continua dispon\xEDvel."){c&&m(c,y)}return un("abortClip").onclick=()=>M(),un("exitClip").onclick=()=>{g(),i.hidden=!0,f=null},un("pilotView").onclick=()=>{u&&(g(),p(!1))},un("chaseView").onclick=()=>{u||(g(),p(!0))},a.onclick=async()=>{try{await navigator.share({files:[l]})}catch(y){y.name!=="AbortError"&&(s.textContent="Compartilhamento indispon\xEDvel. Use Baixar e anexe o arquivo no WhatsApp.")}},document.addEventListener("visibilitychange",()=>{document.hidden&&c&&M("A grava\xE7\xE3o foi interrompida. Deixe o jogo vis\xEDvel e tente de novo.")}),un("encode").onclick=async()=>{if(c||!f)return;g();let y=c={parts:[],last:-1/0};try{y.output=document.createElement("canvas"),y.output.width=1280,y.output.height=720,y.g=y.output.getContext("2d",{alpha:!1}),un("editor").hidden=!0,un("recordBar").hidden=!1,un("elapsed").textContent="PREPARANDO V\xCDDEO",i.classList.add("busy"),document.body.classList.add("rendering"),y.started=!0;let x=n(u);y.pending=!0;let T=await iM(x,f,t,()=>m(y,"O codificador parou. Tente gerar novamente.")).catch(()=>null);if(c!==y){T?.close();return}if(y.pending=!1,T){y.encoder=T;return}y.stream=y.output.captureStream(30),y.audio=tM(),y.stream.addTrack(y.audio.track);for(let w of Y3)if(MediaRecorder.isTypeSupported(w))try{y.rec=new MediaRecorder(y.stream,{mimeType:w,videoBitsPerSecond:33e5,audioBitsPerSecond:128e3});break}catch{}if(!y.rec)throw Error("codec");y.rec.ondataavailable=w=>{w.data.size&&y.parts.push(w.data)},y.rec.onstop=()=>m(y,y.complete?null:"Grava\xE7\xE3o interrompida. Tente novamente."),y.rec.onerror=()=>m(y,"O navegador n\xE3o conseguiu codificar o v\xEDdeo. Tente outro navegador.")}catch{m(y,"Este navegador n\xE3o conseguiu gravar o v\xEDdeo. Verifique o suporte a MediaRecorder e captura de canvas.")}},{get waiting(){return c?.pending||c?.complete||c?.encoder?.busy},get time(){return c?.encoder?.time},get open(){return!i.hidden},close(){c?M():un("exitClip").click()},show(y,x,T){i.hidden=!1,f=y,d=T,un("clipTitle").textContent=x,un("pilotView").textContent=f.xr?"Vis\xE3o do \xF3culos":"Vis\xE3o do piloto",p(!1)},frame(y,x,T,w){let S=c;if(!(!S||S.complete)&&!(T-S.last<1/30-.001&&T<w))try{S.g.drawImage(y,0,0,1280,720),S.g.drawImage(x,0,0,1280,720),S.encoder?S.encoder.push(S.output):S.last===-1/0&&S.rec.start(1e3),S.last=T,un("elapsed").textContent="GRAVANDO  \u2022  "+Math.floor(Math.min(1,T/w)*100)+"%",T>=w&&(S.complete=!0,S.encoder?S.encoder.finish().then(A=>{c===S&&A&&(S.parts=[A],m(S))}).catch(()=>m(S,"Erro ao finalizar o v\xEDdeo.")):S.rec.stop())}catch{m(S,"Falha ao gerar v\xEDdeo. Tente de novo.")}}}}function sM(n){let i=new Float32Array((Math.ceil(n.targets[2]*30)+3)*22),r=new I,s=new Tt,a=new vn,o=new Tt,c=new Tt,l=0,h=!1,u=!1;function f(v,p,m,M,y,x){let T=Math.max(0,v.time),w=v.trial,S=v.planes[0];if(u||v.time<-1e-6||!w.done&&!S.dead&&T*30+1e-6<l)return;(S.dead||w.done)&&(u=!0),m?(h=!0,r.copy(m.position).applyQuaternion(M.quaternion).add(M.position),s.copy(m.orientation).premultiply(M.quaternion)):h||s.setFromEuler(a.set(x-.13,y,0,"YXZ"));let A=l++*22;i.set([S.x,S.y,S.z],A),qt(S).toArray(i,A+3),r.toArray(i,A+7),s.toArray(i,A+10),i.set([S.speed,S.nitro,p.gas??S.gas??0,p.roll||0,p.pitch||0,+!!S.turbo,+!!S.boost,+!!S.protect],A+14)}function d(v,p,m){let M=v.planes[0],y=v.trial,x={...v,planes:[{...M,dead:0,out:!1}],trial:{...y,index:0,points:0,last:-10,delta:null}},T=x.planes[0],w=x.trial,S={},A=new I,_=new Tt,b=0;function R(B){b=B,x.time=Math.min(y.time,B);let U=ge(x.time*30,0,l-1),F=Math.floor(U)*22,W=Math.min(F+22,(l-1)*22),V=U%1,X=Z=>i[F+Z]*(1-V)+i[W+Z]*V;T.x=X(0),T.y=X(1),T.z=X(2),Ns(T,o.fromArray(i,F+3).slerp(c.fromArray(i,W+3),V)),A.set(X(7),X(8),X(9)),_.fromArray(i,F+10).slerp(c.fromArray(i,W+10),V),T.speed=X(14),T.nitro=X(15),S.gas=X(16),S.roll=X(17),S.pitch=X(18),T.turbo=i[F+19],T.boost=i[F+20],T.protect=i[F+21];let q=w.index;for(;w.index<p.length&&p[w.index].time<=x.time+1e-6;){let Z=p[w.index];w.last=Z.time,w.bonus=Z.bonus,w.points+=Z.bonus,m&&(w.delta=Z.time-m.splits[w.index]),w.index++}return B>=y.time&&(w.points=y.points),q!==w.index}return{state:x,cmd:S,position:A,rotation:_,seek:R,get elapsed(){return b},duration:y.time+1.65}}function g(v){let p=Math.min(l-1,Math.floor(v*30))*22;return{speed:i[p+14],turbo:i[p+19]||i[p+20]}}return{capture:f,player:d,engine:g,splits:[],get available(){return l>0},get xr(){return h}}}function aM(n){let e=new $a(.72,1.32,128),t=new gn;n.add(t);let i=Array.from({length:4},(c,l)=>{let h=new Ft({side:Et,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new Me},isTarget:{value:l===0?1:0}},vertexShader:`varying vec2 v;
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
      }`});h.forceSinglePass=!0;let u=new nt(e,h);return t.add(u),u}),r=new I(0,0,1),s=new Yn(new Xc(5.5),new At({color:10289151,toneMapped:!1}),15);s.frustumCulled=!1,t.add(s);let a=new qe,o=new I;return(c,l)=>{if(t.visible=!!c,!c)return;let{course:h,index:u}=c,f=0;i.forEach((d,g)=>{let v=h.gates[u+g];if(d.visible=!!v,!v)return;d.position.copy(v),d.quaternion.setFromUnitVectors(r,v.normal),d.scale.setScalar(v.radius);let p=d.material.uniforms;if(p.phase.value=l,p.alpha.value=[1,.78,.47,.26][g],p.tint.value.setHex(g?1499135:u===h.gates.length-1?4259737:16751371),!!g)for(let m=1;m<6;m++)o.lerpVectors(h.gates[u+g-1],v,m/6),s.setMatrixAt(f++,a.makeTranslation(o.x,o.y,o.z))}),s.count=f,s.instanceMatrix.needsUpdate=!0}}var vp=20,Ma=7;function hM(n,e){let t=new Int16Array((Math.ceil(n.targets[2]*vp)+2)*Ma),i=[],r=0;return{sample(s){let a=s.planes[0],o=s.trial;if(s.time<-1e-7||a.dead||o.crash!=null||(i.length<o.index&&i.push(o.split),s.time*vp+1e-6<r))return;let c=r++*Ma;t[c]=Math.round(a.x*10),t[c+1]=Math.round(a.y*10),t[c+2]=Math.round(a.z*10);let l=qt(a);t[c+3]=Math.round(l.x*32767),t[c+4]=Math.round(l.y*32767),t[c+5]=Math.round(l.z*32767),t[c+6]=Math.round(l.w*32767)},finish(s){let a=new Uint8Array(t.buffer,0,r*Ma*2),o="";for(let c=0;c<a.length;c+=8192)o+=String.fromCharCode(...a.subarray(c,c+8192));return{j:e,time:s,splits:i,poses:btoa(o)}}}}var uM=n=>"coroa-ghost-v1-"+n.key,fM=new Map;function tu(n){try{let e=fM.get(n.key)??JSON.parse(localStorage.getItem(uM(n)));if(!e||!_r[e.j]||!(e.time>0&&e.time<=n.targets[2]+1e-6)||e.splits.length!==n.gates.length||!e.splits.every(Number.isFinite))return null;let t=new Int16Array(Uint8Array.from(atob(e.poses),i=>i.charCodeAt(0)).buffer);return t.length%Ma||Math.abs(t.length/Ma-1-e.time*vp)>1.01?null:{...e,data:t}}catch{return null}}function dM(n,e){if(tu(n)?.time<=e.time)return!1;fM.set(n.key,e);try{return localStorage.setItem(uM(n),JSON.stringify(e)),!0}catch{return"session"}}var oM=new I,lM=new Tt;function cM(n,e,t,i){t.set(n[e],n[e+1],n[e+2]).multiplyScalar(.1),i.set(n[e+3],n[e+4],n[e+5],n[e+6]).normalize()}function jg(n,e,t,i){let r=Math.max(0,Math.min(e*vp,n.data.length/Ma-1)),s=Math.floor(r);cM(n.data,s*Ma,t,i),r!==s&&(cM(n.data,(s+1)*Ma,oM,lM),t.lerp(oM,r-s),i.slerp(lM,r-s))}function pM(n){let e=new gn,t=new gn,i=new qc({color:7532287,emissive:1397647,transparent:!0,depthWrite:!1}),r=new At({color:6684671,transparent:!0,depthWrite:!1,wireframe:!0}),s=32,a=new It,o=new vt(new Float32Array(s*4*3),3);o.setUsage(bi);let c=[],l=[];for(let M=0;M<s;M++){for(let y=0;y<4;y++)c.push(.12,.91,1,(1-M/(s-1))**1.6);if(M)for(let y of[4*M,4*M+2])l.push(y-4,y-3,y,y,y-3,y+1)}a.setAttribute("position",o),a.setAttribute("color",new bt(c,4)),a.setIndex(l);let h=new nt(a,new At({vertexColors:!0,side:Et,transparent:!0,depthWrite:!1,blending:_i}));h.frustumCulled=!1,h.material.forceSinglePass=!0,n.add(e),e.add(t,h),e.visible=!1;let u=new I,f=new Tt,d=new I,g=new I,v=new I,p=-1,m;return(M,y,x,T)=>{if(e.visible=!!M&&y>=0&&y<=M.time,!e.visible)return;if(p!==M.j){p=M.j,m=Nd(p),t.clear();for(let b of[i,r]){let R=T[p].clone();R.traverse(B=>{B.isMesh&&(B.material=b)}),t.add(R)}}jg(M,y,t.position,t.quaternion),jg(M,y+(y<.05?.05:-.05),u,f);let w=m(t.quaternion,t.position.distanceTo(u)*20,y);for(let b of t.children)Rl(b,w);let S=kt.smoothstep(t.position.distanceTo(x),6,24);i.opacity=.48*S,r.opacity=.22*S,t.visible=S>0;let A=_r[p].tip,_=Math.min(1.3,Math.max(0,(t.position.distanceTo(x)-13)/370));for(let b=0;b<s;b++){jg(M,y-_*b/(s-1),u,f);let R=(1-b/s)*.92*S*kt.smoothstep(u.distanceTo(x),10,30);v.set(0,0,-1).applyQuaternion(f);for(let B=0;B<4;B++)d.set((B<2?-1:1)*A[0],A[1],A[2]).applyQuaternion(f).add(u),g.subVectors(d,x).cross(v).normalize(),d.addScaledVector(g,B%2?R:-R),o.setXYZ(b*4+B,d.x,d.y,d.z)}o.needsUpdate=!0}}var Z3=[["Voo inaugural",[0,320,1620],[0,470,600],[0,540,-600],[0,490,-1700],[0,320,-2900]],["Curva do farol",[200,335,1640],[650,375,720],[1480,490,50],[2300,520,230],[2750,260,1100],[2270,330,1950],[1400,350,2420]],["Al\xE9m da ponte",[-170,340,1620],[-420,490,670],[0,570,-230],[1250,520,-680],[1930,440,-1480],[1450,510,-2240],[300,590,-2680],[-1e3,490,-2650]],["Vento oeste",[0,350,1570],[-330,675,630],[-1160,885,0],[-2130,915,-430],[-2700,740,-1290],[-2100,565,-2050],[-1200,530,-2620],[0,430,-2580]],["Volta da ba\xEDa",[110,370,1600],[800,665,1070],[1750,580,840],[2390,360,230],[2580,490,-860],[1880,585,-1900],[730,685,-2200],[-150,565,-1590],[0,520,-300],[0,340,1250]],["Rota das ilhas",[-130,355,1610],[-510,570,760],[-1040,840,-20],[-2010,875,-850],[-1840,650,-1830],[-1050,540,-2600],[220,470,-2730],[1230,635,-2070],[1740,440,-970],[2240,280,150],[2220,360,1320]],["Serra azul",[75,320,1640],[610,380,590],[1540,420,-100],[2120,525,-1230],[1440,645,-2140],[30,840,-1970],[-1170,890,-1650],[-2200,700,-1210],[-2770,800,-90],[-2200,855,1150],[-1030,590,2020],[200,335,2450]],["Mar\xE9 alta",[0,300,1610],[0,505,360],[-570,670,-660],[-1550,745,-1180],[-1850,530,-2130],[-820,410,-2670],[410,490,-2530],[1550,645,-1640],[1630,480,-420],[970,410,470],[430,630,1530],[1030,575,2350],[2110,380,1880],[2590,300,820]],["Duplo horizonte",[-120,350,1640],[-560,600,750],[-1590,900,330],[-2400,825,-600],[-2150,535,-1730],[-940,820,-1730],[260,750,-820],[1350,520,80],[2280,365,-150],[2440,550,-1320],[1430,570,-2300],[230,430,-2620],[-450,840,-1750],[-150,610,-400],[0,330,1620]],["Coroa dos c\xE9us",[0,305,1610],[360,485,420],[1420,350,-270],[2180,450,-1050],[1830,520,-2090],[520,635,-2430],[-660,880,-1780],[-1700,850,-410],[-2450,850,360],[-2220,600,1410],[-1150,540,2130],[0,650,1860],[1110,705,1170],[1770,540,140],[1230,430,-810],[110,585,-690],[-500,540,300],[-120,350,1630],[550,300,2640]]],K3=[["Canal de gelo",120,1600,310,850,60,50,-300,-830,0,-1720,270,-2570],["Porto branco",150,1610,980,1400,1870,920,2240,100,1900,-820,930,-1200,0,-920],["Ba\xEDa polar",-170,1600,-920,1080,-1830,850,-2460,110,-2050,-780,-980,-920,0,-840,1250,-390],["Luz do norte",90,1620,80,530,-340,-560,-1360,-970,-1640,-1810,-840,-2470,250,-2600,1270,-1950,1580,-880],["Vale da n\xE9voa",180,1650,850,980,1130,-20,610,-760,-520,-810,-1630,-420,-1900,580,-990,1150,130,970,1140,1430],["Mar de cristal",-120,1550,-480,620,-220,-580,660,-980,1680,-720,2350,60,2090,1120,1190,1990,0,2350,-1210,2150,-2090,1370],["Tr\xEAs geleiras",170,1660,1150,1360,2220,730,2350,-440,1410,-940,300,-720,-830,-930,-1890,-1460,-1900,-2100,-860,-2560,260,-2190,370,-1060],["Rota boreal",-110,1540,-810,830,-1840,810,-2410,-90,-1840,-930,-1460,-1940,-390,-2300,690,-2160,1700,-1600,2190,-610,1740,470,740,940,-210,560,-320,-490],["Grande degelo",180,1570,860,1270,1770,1500,2450,620,1900,-320,1050,-1150,550,-2200,-640,-2560,-1750,-1880,-2310,-810,-2060,310,-1400,1350,-450,1740,170,760,-320,-530,130,-1610],["Coroa polar",-150,1630,-980,1410,-1850,910,-2090,-170,-1290,-820,-320,-850,750,-570,1540,330,1590,1450,670,2100,-410,1960,-810,990,-90,-120,0,-1420,870,-2280,1970,-1730,2490,-550,2140,710,1260,1870,120,2350]],$3=[["Rio de cinzas",0,1620,-160,760,130,-120,40,-940,-240,-1910,0,-2670],["L\xEDngua de fogo",120,1670,940,1400,1880,1120,2390,250,1930,-680,930,-730,0,-1270,-280,-2380],["Ba\xEDa de enxofre",-120,1690,-370,670,-1240,190,-2220,240,-2570,-810,-1780,-1810,-650,-2200,420,-2370],["Duas crateras",180,1600,440,470,1130,-340,2100,-790,2240,-1570,1300,-2260,130,-2400,-970,-2140,-2040,-1320],["Fenda rubra",-200,1620,-1070,1160,-1990,570,-1970,-510,-1e3,-1030,-30,-520,490,560,1370,1320,2160,810,2430,-320],["Pedra negra",-380,1750,-1150,1540,-2040,1150,-2490,390,-2300,-810,-1560,-1790,-420,-2210,610,-1740,1130,-690,880,320,90,1330],["Arco de magma",110,1520,820,970,1590,210,1690,-910,990,-1800,-30,-2090,-750,-1290,-1160,-190,-2050,580,-2020,1500,-910,2150,150,2290],["Chuva de brasas",130,1570,1020,1420,1970,980,2440,-50,1830,-1130,730,-1070,-200,-420,-1340,190,-2140,-460,-1900,-1600,-870,-2380,310,-2620,1430,-2140,1990,-870],["Olho do vulc\xE3o",-190,1610,-920,890,-1900,630,-2380,-320,-1650,-1100,-500,-930,570,-300,1590,170,2180,1090,1400,1940,240,1840,-310,750,30,-390,90,-1590,-920,-2390,-2110,-1730],["Trono de fogo",130,1630,370,520,1150,-250,1920,-990,1690,-1910,760,-2450,-360,-2560,-1510,-1980,-2010,-870,-1270,-20,-170,80,790,820,1460,1640,950,2350,-80,2370,-1260,1760,-1500,650,-830,-480,190,-1180,1530,-650]],Jg=[];function nu(n=0){return Jg[n]||(Jg[n]=[Z3,K3,$3][n].map(([e,...t],i)=>{if(n){let l=t;t=[];for(let h=0;h<l.length;h+=2)t.push([l[h],320+90*Math.sin(h+i),l[h+1]])}let r=new Za([$e(Yr(0)),new I(0,185,2450),...t.map(l=>new I(...l))]),s=r.getLength(),a=Math.round(s/(740-i*13)),o=Array.from({length:a},(l,h)=>{let u=(h+1)/a;return Object.assign(r.getPointAt(u),{normal:r.getTangentAt(u),radius:104-i*4})});if(n){let l=[$e(Yr(0)),...o];for(let h=1;h<l.length;h++){let u=l[h-1],f=l[h];for(let d=0;d<=40;d++){let g=$e(u).lerp(f,d/40),v=Cn(g.x,g.z,n)+185;h>1&&(u.y=Math.max(u.y,v)),f.y=Math.max(f.y,v)}}for(let h=a-1;h>1;h--)l[h].y=Math.max(l[h].y,l[h+1].y-224);l[1].y=225,s=0;for(let h=1;h<=a;h++){let u=l[h];u.y=Math.max(u.y,l[h-1].y-224),u.normal.subVectors(l[Math.min(a,h+1)],l[h-1]).normalize(),s+=en(u,l[h-1])}}let c=[Math.ceil(2.3+s/(191+4*i)),Math.ceil(3+s/(151+3*i)),Math.ceil(5+s/(109+3*i))];return{i,arena:n,key:n*10+i,name:e,gates:o,length:s,targets:c}})),Jg[n]}var mP=nu();function j3(n,e){let t=n.targets.findIndex(i=>e<=i+1e-7);return t<0?0:3-t}function Mr(n){let e=Math.max(0,Math.round(n*100));return Math.floor(e/6e3)+":"+String(Math.floor(e/100)%60).padStart(2,"0")+"."+String(e%100).padStart(2,"0")}function mM(n,e){n.boxes=[],n.crown={x:0,y:8e3,z:0},n.drop=1/0,n.trial={course:nu(n.arena)[e],index:0,points:0,stars:0,bonus:0,last:-10}}function J3(n,e,t){let i=$e(e).sub(n).dot(n.normal),r=$e(t).sub(n).dot(n.normal);if(i===r||i*r>0)return null;let s=i/(i-r),a=en($e(e).lerp(t,s),n);return a<=n.radius?{t:s,distance:a}:null}function gM(n,e){let t=n.trial,i=n.planes[0],r=$e(i),s=1/60;if(t.done||(Ud(n,[e],s),n.time<0))return;if(i.dead){t.crash??=n.time;return}if(t.crash!=null){t.done="Impacto",t.time=t.crash;return}let a=t.course.gates[t.index],o=J3(a,r,i),c=o?n.time-s*(1-o.t):n.time,l=t.course.targets[2];if(c>l+1e-7){t.time=l,t.done="Tempo esgotado";return}o&&(t.index++,t.split=c,t.last=n.time,t.bonus=o.distance<=a.radius*.35?150:100,t.points+=t.bonus,t.index===t.course.gates.length&&(t.time=c,t.stars=j3(t.course,c),t.points+=Math.round((l-c)*10),t.done="Percurso conclu\xEDdo"))}function vM(){let n,e,t,i,r,s,a,o=[];function c(){n=e=t=i=r=s=void 0,o.length=0}function l(p,m){for(o.push({c:p,now:m});o.length&&o[0].now<m-.55;)o.shift()}function h(p,m){p.x=m.x,p.y=m.y,p.z=m.z,p.q=m.q,p.yaw=m.yaw,p.bank=m.bank,p.pitch=m.pitch}function u(p,m,M){p.x+=m.x*M,p.y+=m.y*M,p.z+=m.z*M}function f(p,m,M){for(;M>1e-6;){let y=Math.min(M,.016666666666666666);q0(p,m,y),M-=y}}function d(p,m){if(!o.length||!Number.isFinite(p.ack))return;let M=Math.max(p.ack,m-.25,o[0].now);for(let y=0;y<o.length&&M<m;y++){let x=Math.min(m,o[y+1]?.now??m);x<=M||(f(p,o[y].c,x-M),M=x)}}function g(p,m,M,y){if((!m||p.time<m.time||y-t>.65||a!==M)&&c(),a=M,t=y,n=ge((n??1/0)+6e-4,y-p.time-.2,y-p.time),i=y-n,r=p.planes.map(x=>({...x})),s=void 0,!(p.time<0||p.win>=0))for(let x of p.planes){if(x.out||x.dead)continue;let T=m?.planes[x.i];if(x.i===M&&(s={...x},T&&!T.dead&&T.deaths===x.deaths&&d(s,e??y)),!(e==null||!T||T.dead||T.out||T.deaths!==x.deaths||T.j!==x.j||en(T,x)>130)&&(h(x,T),x.i===M&&s.vx!=null))for(let w of["vx","vy","vz","alpha","beta","speed","omega","wx","wy","wz","weatherTime"])x[w]=s[w]}}function v(p,m,M,y){if(!r||p.time<0||p.win>=0)return;let x=Math.min(M,t+.25),T=ge(x-(e??M-y),0,.1);e=x,i=ge(x-n,p.time,p.time+.25);let w=i-p.time;if(!(T<=0)){for(let S of p.planes){if(S.dead||S.out)continue;let A=S.i===a,_=A?s:r[S.i];if(!_)continue;let b=1-Math.exp(-T*(A?8:18)),R=0,B;A?(f(_,m,T),f(S,m,T)):(B=po(_),u(S,B,T),R=w),S.x+=(_.x+(B?.x??0)*R-S.x)*b,S.y+=(_.y+(B?.y??0)*R-S.y)*b,S.z+=(_.z+(B?.z??0)*R-S.z)*b,(_.q||S.q||S.bot)&&Ns(S,qt(S).slerp(qt(_),b))}for(let S of p.shots)u(S,S.v,(w-(S.drawAge||0))*(S.speed??(S.m?430:900))),S.drawAge=w}}return{reset:c,record:l,receive:g,frame:v,get time(){return i}}}function xM(){let n=-1,e=0,t=0;function i(){n=-1,e=0}function r(s,a,o,c,l){if(a.dead||a.out||s.time<0||s.win>=0){i();return}let h=y=>(n>=0&&(o.aim||a.lock)&&(o.cancel=!0),i(),y);if(l&&n>=0)return h("Voo manual");if(!l&&n<0)return;if(Math.max(Math.abs(o.roll),Math.abs(o.pitch),Math.abs(o.yaw))>.24)return h(l?"Neutralize o manche":"Voo manual");if(a.speed<70)return h("Acelere para perseguir");let u=s.patrol?qr(s.time):Ci,f=Zn(a),d=y=>y&&y!==a&&!gr(s,a,y)&&!y.out&&!y.dead&&!y.protect;if(l){let y=1200;for(let x of s.planes){if(!d(x))continue;let T=en(x,a);T<48||T>=y||f.dot($e(x).sub(a).normalize())<.5||!vr(a,x,u,s.arena)||Wr(a,x,s.time,s.arena)||(y=T,n=x.i,t=x.deaths)}if(n<0)return"Sem alvo \xE0 frente at\xE9 1.200 m"}let g=s.planes[n];if(!d(g)||g.deaths!==t||en(a,g)>1500)return h("Alvo perdido");let v=$e(g).sub(a).applyQuaternion(qt(a).invert());if(v.z>=0||v.length()<38)return h("Voo manual \u2022 alvo passou");if(!vr(a,g,u,s.arena)||Wr(a,g,s.time,s.arena))return h("Alvo encoberto");let p=$e(a).addScaledVector(f,Math.max(85,a.speed*.86));if(p.y-=8,p.length()>3560||!vr(a,p,u,s.arena))return h("Retome o controle \u2022 obst\xE1culo");e+=c;let m=Math.min(1,e/.36)*.48,M=xr[a.j]/135;o.free=!0,o.roll=0,o.yaw=ge(Math.atan2(v.x,-v.z)*3.2,-m,m)/(.75*M),o.pitch=ge(Math.atan2(v.y,Math.hypot(v.x,v.z))*3.2,-m,m)/(1.14*M),o.yaw=ge(o.yaw),o.pitch=ge(o.pitch),o.follow=n}return{update:r,reset:i,get id(){return n}}}var yM=new I(0,0,-1);function iu(n,e,t,i){let r=new Yn(e,t,i);return r.frustumCulled=!1,r.instanceMatrix.setUsage(bi),r.count=0,n.add(r),r}function _M(n,e,t){let i=new gn,r=new zt;n.add(i);let s=A=>new At(A),a={transparent:!0,depthWrite:!1,blending:_i},o=e.getObjectByProperty("isMesh",!0),c=iu(i,o.geometry,new fi({vertexColors:!0,roughness:.37,metalness:.34,side:Et}),16),l=new Zi(1,.045,1,7).rotateX(-Math.PI/2),h=iu(i,l,s({color:16774853}),192),u=iu(i,l,s({transparent:!0,depthWrite:!1,side:Tn,opacity:.82,color:16732177}),192),f=new an,d=iu(i,f,s({...a,map:t,color:16744996,side:Et}),200),g=iu(i,f,s({transparent:!0,map:t,opacity:.35,depthWrite:!1,color:14870761,side:Et}),384),v=[c,h,u,d,g],p=A=>{A.count>=A.instanceMatrix.count||(r.updateMatrix(),A.setMatrixAt(A.count++,r.matrix))};function m(A,_,b,R=d){A.distanceToSquared(b)<_*_*.86||(r.position.copy(A),r.lookAt(b),r.scale.setScalar(_),p(R))}function M(A,_,b,R){r.quaternion.setFromUnitVectors(yM,_),r.position.copy(A).addScaledVector(_,-R*.5),r.scale.set(b,b,R),p(h),r.scale.set(b*2.18,b*2.18,R*1.06),p(u)}let y=new Map,x=new Map,T=-1,w=[];function S(A,_,b,R,B){if(i.visible=!!A,!((!A||b-T>.22)&&(y.clear(),w.length=0,x.clear(),!A))){T=b;for(let U of v)U.count=0;for(let U of A.shots){let F=$e(U.v).normalize(),W=$e(U),V=W.distanceTo(_);if(U.m){r.position.copy(W),r.quaternion.setFromUnitVectors(yM,F),r.scale.setScalar(1),p(c);let X=W.clone().addScaledVector(F,-3.61),q=4+.48*Math.sin(b*93+U.k);M(X,F,.278,q),m(X,3.6,_),m(X.clone().addScaledVector(F,-1.5),2.6,_);let Z=y.get(U.k);Z||y.set(U.k,Z=[]);let ie=Z.at(-1);(!ie||ie.point.distanceToSquared(X)>17)&&(ie&&ie.point.distanceToSquared(X)>1e4&&(Z.length=0),Z.push({point:X,time:b}))}else{if(V<4)continue;let X=Math.min(19,Math.max(1,(1.23-U.life)*(U.speed??900)),V*.64),q=Math.min(.27,.072+V*.00115);if(M(W,F,q,X),m(W,q*11,_),U.life>1.174){let Z=A.planes[U.k];if(!Z||Z.dead||Z.out)continue;let ie=W.clone().sub(Z).applyQuaternion(qt(Z).invert()).x<0?-1:1,he=Z.i*2+(ie>0?1:0);x.has(he)||x.set(he,{side:ie,p:Z,life:U.life})}}}for(let{side:U,p:F,life:W}of x.values()){let V=_r[F.j],X=R&&F.i===B,q=new I(U*V.gun,-.25,-V.nose-.35).applyQuaternion(qt(F)).add(F),Z=kt.smoothstep(W,1.174,1.23);m(q,(X?1.55:4.6)*Z,_);let ie=Zn(F);M(q.clone().addScaledVector(ie,2*Z),ie,.09*Z,2*Z)}x.clear();for(let[U,F]of y){for(;F.length&&b-F[0].time>.71;)F.shift();F.length||y.delete(U);for(let{point:W,time:V}of F){let X=b-V;if(X<.018)continue;let q=(3.4+X*13)*(1-kt.smoothstep(X,.37,.71));W.distanceToSquared(_)<225||m(W,q,_,g)}}for(let U=w.length-1;U>=0;U--){let F=w[U],W=b-F.time;if(W>F.life){w.splice(U,1);continue}let V=1-W/F.life,X=F.origin.clone().addScaledVector(F.d,W*F.speed);X.y-=W*W*20,X.distanceToSquared(_)>36&&M(X,F.d,.118*V,4.4*V)}for(let U of v)U.visible=U.count>0,U.visible&&(U.instanceMatrix.needsUpdate=!0)}}return S.impact=(A,_)=>{for(let b=0;b<11&&w.length<72;b++)w.push({origin:$e(A),time:_,d:new I().randomDirection(),speed:39+Math.random()*65,life:.12+.17*Math.random()})},S}function MM(n,e,t){let i=new bs,r=new pr(-1,1,1,-1,0,1),s=new Ne,a=new I(.32,.23,-.89).normalize(),o=new I,c={style:{value:new Ne},picture:{value:null},zbuf:{value:null},pixel:{value:new Ne},light:{value:new I},toneMappingExposure:{value:.86},planes:{value:new Ne}},l=new Ft({uniforms:c,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});i.add(new nt(new an(2,2),l));let h=e.getObjectByName("Sun"),u,f,d=!1,g=n.extensions.has("EXT_color_buffer_float");return n.shadowMap.type=Cf,n.shadowMap.autoUpdate=!1,(v,p,m,M)=>{if(v&&f!==h.userData.arena&&(n.shadowMap.needsUpdate=!0,f=h.userData.arena),v!==d&&(d=v,h.castShadow=n.shadowMap.enabled=d,n.shadowMap.needsUpdate=d,d||(u?.dispose(),u=null)),!d){n.render(e,t);return}c.style.value.set(m?1:0,M&&p?1:0),n.getDrawingBufferSize(s);let y=Math.min(1,Math.sqrt((p?415e4:235e4)/(s.x*s.y)));if(s.multiplyScalar(y).floor(),!u){let T=g?kr:Ki,w=n.getContext(),S=w.getInternalformatParameter(w.RENDERBUFFER,g?w.RGBA16F:w.RGBA8,w.SAMPLES);u=new Ti(s.x,s.y,{type:T,depthTexture:new Ya(s.x,s.y),samples:Math.min(4,S?.[0]||0)}),c.picture.value=u.texture,c.zbuf.value=u.depthTexture}u.setSize(s.x,s.y),c.pixel.value.set(1/s.x,1/s.y),c.planes.value.set(t.near,t.far),n.setRenderTarget(u);try{n.render(e,t)}finally{n.setRenderTarget(null)}o.copy(a).transformDirection(t.matrixWorldInverse);let x=kt.smoothstep(-o.z,.36,.82);o.applyMatrix4(t.projectionMatrix),c.light.value.set(.5+.5*o.x,.5+.5*o.y,x),n.render(i,r)}}var Qg=new Zi(.12,1,1,16,56,!0);Qg.translate(0,.5,0).rotateX(Math.PI/2);function bM(n,e,t){let i=[.57,.483,.54,.43][t],r=new Xa(new ha({map:e,color:16750912,blending:_i,depthWrite:!1}));r.position.z=.22,r.scale.setScalar(i*8);let s=new nt(new Fi(i*.24,16,8),new At({color:16775629}));s.scale.z=.55;let a=new nt(Qg,new Ft({transparent:!0,blending:_i,depthWrite:!1,side:Et,uniforms:{tick:{value:0},burn:{value:0}},vertexShader:`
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
   }`}));a.material.forceSinglePass=!0,a.scale.set(i,i,1),Qg.boundingSphere??=new qn(new I(0,0,.5),1.3),n.add(a,r,s),n.userData.thrust=(o,c,l)=>{let h=Math.min(1,c/205);a.material.uniforms.tick.value=o,a.material.uniforms.burn.value=l?1:0,a.visible=c>10||l,a.scale.z=(l?9.4:1.6+4.3*h)*(.98+.025*Math.sin(o*42)),r.material.opacity=l?.74:.11+h*.17,r.scale.setScalar(i*(l?6.6:5))}}function wM(n){let e=new bs,t=new pr(-1,1,1,-1,0,1),i={picture:{value:null},power:{value:0},inside:{value:0}},r=new Ft({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});e.add(new nt(new an(2,2),r));let s=new Ne,a=null;return(o,c)=>{if(o<.01||n.xr.isPresenting)return;n.getDrawingBufferSize(s),(!a||s.x!==a.image.width||s.y!==a.image.height)&&(a?.dispose(),a=new Vc(s.x,s.y),a.minFilter=a.magFilter=Xt,i.picture.value=a),i.power.value=o,i.inside.value=c?1:0,n.copyFramebufferToTexture(a);let l=n.autoClear;n.autoClear=!1;try{n.render(e,t)}finally{n.autoClear=l}}}var xp=class extends Br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new a1(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new c1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new u1(t)}),this.register(function(t){return new f1(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new _1(t)})}load(e,t,i,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Rs.extractUrlBase(e);a=Rs.resolveURL(l,this.path)}else a=Rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new vl(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===CM){try{a[_t.KHR_BINARY_GLTF]=new M1(e)}catch(u){r&&r(u);return}s=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new C1(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:a[u]=new r1;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[u]=new b1(s,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[u]=new w1;break;case _t.KHR_MESH_QUANTIZATION:a[u]=new S1;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function Q3(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},i1=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ni);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new eo(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qa(h),l.distance=u;break;case"spot":l=new Jc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ws(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},r1=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,i){let r=[];e.color=new Me(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ni),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,sn))}return Promise.all(r)}},s1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},a1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(s)}},o1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},l1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},c1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ni)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,sn)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},h1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},u1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],ni),Promise.all(s)}},f1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},d1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],ni),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,sn)),Promise.all(s)}},p1=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},m1=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ei}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},g1=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},v1=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},x1=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},y1=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},_1=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==er.TRIANGLES&&l.mode!==er.TRIANGLE_STRIP&&l.mode!==er.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let v=new qe,p=new I,m=new Tt,M=new I(1,1,1),y=new Yn(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(p,m,M));for(let x in c)if(x==="_COLOR_0"){let T=c[x];y.instanceColor=new si(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);zt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},CM="glTF",ru=12,SM={JSON:1313821514,BIN:5130562},M1=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ru),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==CM)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ru,s=new DataView(e,ru),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===SM.JSON){let l=new Uint8Array(e,ru+a,o);this.content=i.decode(l)}else if(c===SM.BIN){let l=ru+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},b1=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=A1[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=A1[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=ec[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}u(d)},o,l,ni,f)})})}},w1=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},S1=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},yp=class extends As{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=r-t,u=(i-t)/h,f=u*u,d=f*u,g=e*l,v=g-l,p=-2*d+3*f,m=d-f,M=1-p,y=m-f+u;for(let x=0;x!==o;x++){let T=a[v+x+o],w=a[v+x+c]*h,S=a[g+x+o],A=a[g+x]*h;s[x]=M*T+y*w+p*S+m*A}return s}},eC=new Tt,T1=class extends yp{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return eC.fromArray(s).normalize().toArray(s),s}},er={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ec={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},TM={9728:Fn,9729:Xt,9984:Of,9985:yl,9986:io,9987:di},AM={33071:Dr,33648:ll,10497:xi},e1={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},A1={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ba={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tC={CUBICSPLINE:void 0,LINEAR:Ga,STEP:Va},t1={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new fi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dr})),n.DefaultMaterial}function Io(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ws(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iC(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function rC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sC(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+n1(t.attributes):e=n.indices+":"+n1(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+n1(n.targets[i]);return e}function n1(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function E1(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var oC=new qe,C1=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?this.textureLoader=new ja(this.options.manager):this.textureLoader=new Qc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Io(s,o,r),Ws(o,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){i.load(Rs.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=e1[r.type],o=ec[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new vt(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=e1[r.type],l=ec[r.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,p;if(d&&d!==u){let m=Math.floor(f/d),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,y=t.cache.get(M);y||(v=new l(o,m*d,r.count*d/h),y=new Wa(v,d/h),t.cache.add(M,y)),p=new ca(y,c,f%d/h,g)}else o===null?v=new l(r.count*c):v=new l(o,f,r.count*c),p=new vt(v,c,g);if(r.sparse!==void 0){let m=e1.SCALAR,M=ec[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,T=new M(a[1],y,r.sparse.count*m),w=new l(a[2],x,r.sparse.count*c);o!==null&&(p=new vt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,A=T.length;S<A;S++){let _=T[S];if(p.setX(_,w[S*c]),c>=2&&p.setY(_,w[S*c+1]),c>=3&&p.setZ(_,w[S*c+2]),c>=4&&p.setW(_,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=TM[f.magFilter]||Xt,h.minFilter=TM[f.minFilter]||di,h.wrapS=AM[f.wrapS]||xi,h.wrapT=AM[f.wrapT]||xi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fn&&h.minFilter!==Xt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let p=new Ln(v);p.needsUpdate=!0,f(p)}),t.load(Rs.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ws(u,a),u.userData.mimeType=a.mimeType||aC(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new gl,ri.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ws,ri.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return fi}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],a,o={},c=s.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let u=r[_t.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],ni),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,sn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Et);let h=s.alphaMode||t1.OPAQUE;if(h===t1.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===t1.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==At&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==At){let u=s.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],ni)}return s.emissiveTexture!==void 0&&a!==At&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,sn)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ws(u,s),t.associations.set(u,{materials:e}),s.extensions&&Io(r,u,s),u})}createUniqueName(e){let t=Qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return EM(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=sC(l),u=r[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=EM(new It,l,t),r[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?nC(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],p=a[d],m,M=l[d];if(p.mode===er.TRIANGLES||p.mode===er.TRIANGLE_STRIP||p.mode===er.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Oc(v,M):new nt(v,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===er.TRIANGLE_STRIP?m.geometry=w0(m.geometry,hh):p.mode===er.TRIANGLE_FAN&&(m.geometry=w0(m.geometry,bl));else if(p.mode===er.LINES)m=new qa(v,M);else if(p.mode===er.LINE_STRIP)m=new Ss(v,M);else if(p.mode===er.LINE_LOOP)m=new zc(v,M);else if(p.mode===er.POINTS)m=new kc(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&rC(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ws(m,s),p.extensions&&Io(r,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Io(r,u[0],s),u[0];let f=new gn;s.extensions&&Io(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Sn(kt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new pr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ws(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new qe;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bc(o,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],v=d.target,p=v.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let M=0,y=f.length;M<y;M++){let x=f[M],T=d[M],w=g[M],S=v[M],A=p[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let _=i._createAnimationTracks(x,T,w,S,A);if(_)for(let b=0;b<_.length;b++)m.push(_[b])}return new Kc(s,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,oC)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new pl:l.length>1?h=new gn:l.length===1?h=l[0]:h=new zt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ws(h,s),s.extensions&&Io(i,h,s),s.matrix!==void 0){let u=new qe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new gn;i.name&&(s.name=r.createUniqueName(i.name)),Ws(s,i),i.extensions&&Io(t,s,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof ri||f instanceof Ln)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];ba[s.path]===ba.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(ba[s.path]){case ba.weights:l=Nr;break;case ba.rotation:l=Fr;break;case ba.position:case ba.scale:l=Or;break;default:i.itemSize===1?l=Nr:l=Or;break}let h=r.interpolation!==void 0?tC[r.interpolation]:Ga,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ba[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=E1(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Fr?T1:yp;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lC(n,e,t){let i=e.attributes,r=new ii;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=E1(ec[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,c=new I;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=E1(ec[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let a=new qn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function EM(n,e,t){let i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=A1[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return Mt.workingColorSpace!==ni&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Ws(n,e),lC(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?iC(n,e.targets,t):n})}function cC(){let e=new Uint8Array(147456);for(let[i,r,s,a,,o]of Hr){if(o)continue;let c=(i-.36*r)/9e3*384+384/2,l=(s+r*.78)/9e3*384+384/2,h=a*384/9e3;for(let u=Math.max(0,Math.floor(l-h));u<=l+h&&u<384;u++)for(let f=Math.max(0,Math.floor(c-h));f<=c+h&&f<384;f++){let d=u*384+f;e[d]=Math.max(e[d],255*(1-Gr(.04,1,((f-c)**2+(u-l)**2)/(h*h))))}}let t=new ui(e,384,384,Ml);return t.minFilter=t.magFilter=Xt,t.needsUpdate=!0,t}function RM(n,e,t){let i=new ul(e,80,48,160);i.format=rh,i.minFilter=i.magFilter=Xt,i.needsUpdate=!0;let r={value:new xt},s={value:new Me},a={value:cC()},o={front:r,airTint:s,cloudShade:a},c=new Is().copy(new Fi(1,16,10)),l=new si(new Float32Array(Hr.length*4),4),h=new si(new Float32Array(Hr.length*4),4);c.setAttribute("centerR",l),c.setAttribute("shape",h);let u=new Ft({uniforms:{...o,volume:{value:i}},transparent:!0,side:Tn,depthWrite:!1,vertexShader:`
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
        float extinction=sampleRG.r*mix(.0057,.0011,haze)*(.55+.76*front.z);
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
    }`}),f=new nt(c,u);f.frustumCulled=!1,f.renderOrder=-8,n.add(f);let d=Hr.map((v,p)=>({i:p,d:0}));function g(v,p,m){let M=Sd(v,m),y=Td(p,M);r.value.set(M.x,M.z,M.strength,y),s.value.setRGB(...[[.83,.88,.94],[.71,.82,.93],[.93,.72,.63]][m]);for(let T of d){let w=Hr[T.i];T.d=(p.x-w[0]-M.x)**2+(p.y-w[1])**2+(p.z-w[2]-M.z)**2}d.sort((T,w)=>w.d-T.d);let x=0;for(let{i:T,d:w}of d){let[S,A,_,b,R]=Hr[T];w>(4900+b)**2||(l.setXYZW(x,S+M.x,A,_+M.z,b),h.setXYZW(x++,R,T%2,Math.cos(T*2.4),Math.sin(T*2.4)))}return l.needsUpdate=h.needsUpdate=!0,c.instanceCount=x,y}return{uniforms:o,update:g}}function IM(n,e){let t=mh(n),i=new Float32Array(t.length*3),r=new Float32Array(i.length),s=[];for(let l=0;l<t.length;l++){let h=l%301,u=Math.floor(l/301),f=t[l];i[l*3]=h*24-3600,i[l*3+1]=f,i[l*3+2]=u*24-3600;let d=1;if(f>0)for(let g=1;g<56;g=Math.ceil(g*1.46)){let v=t[l+Math.round(g*.36)-g*301]-f-24*g*.25;v>0&&(d=Math.min(d,1-.65*Math.min(1,v/(15+g*2))))}r.set([d,.14+.86*d,.32+.68*d],3*l),h<300&&u<300&&Math.max(f,t[l+1],t[l+301],t[l+301+1])>-12&&s.push(l,l+301,l+1,l+1,l+301,l+301+1)}let a=new It;a.setAttribute("position",new vt(i,3)),a.setAttribute("color",new vt(r,3)),a.setIndex(s),a.computeVertexNormals();let o=e.clone();o.customProgramCacheKey=()=>"island-"+n,o.onBeforeCompile=l=>{e.onBeforeCompile(l),l.uniforms.vents={value:U0.map(h=>new xt(...h))},l.fragmentShader=`uniform vec4 vents[4];
`+l.fragmentShader.replace("diffuseColor.rgb*=texture2D(bayShade,loc.xz/7200.+.5).rgb;",n===1?`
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
   `)};let c=new nt(a,o);return c.castShadow=c.receiveShadow=!0,c}function PM(n,e){let t=Fs(426),i=[],r=[];for(let h=0;h<56;h++){let u=h<24?0:h<44?1:2,f=En*(h+t()*.73)/[24,20,12][u],d=[5300,3050,1570][u]+t()*790,g=(.65+t()*.65)*[2250,1430,990][u];i.push(Math.cos(f)*d,[1250,880,1320][u]+t()*[640,470,360][u],Math.sin(f)*d),r.push(g,g*(.33+.19*t()),Math.floor(6*t()),t()*En)}let s=new an(1,1),a=new Is;a.index=s.index,a.attributes=s.attributes,a.setAttribute("base",new si(new Float32Array(i),3)),a.setAttribute("sizeTile",new si(new Float32Array(r),4)),a.instanceCount=i.length/3;let o={arena:{value:0},inside:{value:0},atlas:{value:e},time:{value:0},eye:{value:new I}},c=new Ft({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),l=new nt(a,c);return l.frustumCulled=!1,l.renderOrder=-10,n.add(l),(h,u,f,d=0)=>{o.inside.value=d,o.arena.value=f,o.time.value=h,o.eye.value.copy(u)}}var tc=kt.smoothstep;function hC(n,e,t=0){if(n.dead||n.out||n.y>65||n.speed<85||Cn(n.x,n.z,t)>0)return 0;let i=Math.max(0,n.y-e);return(1-tc(i,4,57))*tc(n.speed,85,293)}function LM(n,e,t){let a=new It,o=new vt(new Float32Array(5888*3),3),c=new vt(new Float32Array(5888*2),2);a.setAttribute("position",o.setUsage(bi)),a.setAttribute("spray",c.setUsage(bi)),a.setIndex(new vt(new Uint16Array(5888*6),1).setUsage(bi));let l=new Ft({uniforms:e,transparent:!0,side:Et,depthWrite:!1,defines:{WAKE:1},vertexShader:t,fragmentShader:`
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
      }`}),h=new nt(a,l);h.frustumCulled=!1,h.visible=!1,n.add(h);let u=uC(n,e),f=Array.from({length:8},()=>[]),d=[0,.18,.33,.43,.53,.66,.81,1],g=-1;return(v,p,m)=>{if(!v||p<g||p-g>.2)for(let T of f)T.length=0;if(g=p,h.visible=!1,!v){u.flush();return}let M=0,y=0,x=a.index.array;for(let T of v){let w=f[T.i];for(;w.length&&p-w[0].t>1.45;)w.shift();let S=hC(T,T.y<65?m(T.x,T.z,p):0,e.arena?.value),A=w.at(-1);if(S>.005){let _=Zn(T).setY(0);if(_.lengthSq()>.12){_.normalize();let b={x:T.x+_.x*9,z:T.z+_.z*9,dx:-_.z,dz:_.x,t:p,s:S};A&&Math.hypot(b.x-A.x,b.z-A.z)>Math.max(65,T.speed*.18)&&(w.length=0),w.length<2||p-w.at(-2).t>=.035?w.push(b):w[w.length-1]=b,w.length>46&&w.shift()}}if(!(w.length<2))for(let _ of[-1,1]){let b;for(let R of w){let B=p-R.t,U=Math.sqrt(B),F=R.s,W=2.8+U*(8+14*F),V=2.4+U*(6+10*F),X=(1-Math.exp(-B*23))*Math.exp(-B*3.7)*F*12,q=Math.sqrt(F)*(1-tc(B,.16,1.45))*tc(B,0,.07);if(B<.67&&Math.hypot(R.x-e.centre.value.x,R.z-e.centre.value.y)<650){let Z=m(R.x,R.z,p),ie=Math.abs(Math.sin(Math.floor(R.t*23)*373+_*17)*9001);for(let he=0;he<15;he++){let Oe=ie*(he+1)*1.73%1,Be=ie*(he+4)*7.31%1,z=_*(W+(Oe-.25)*(3+U*10)),j=Z+X*(.23+Be)*(.5+.5*Oe)+F*(.27+Oe*.86),re=he<6?(2.35+Be*3.7+U*2)*(.4+.6*F):.12+.31*Be,J=(Be-.5)*9;u.emit(R.x+R.dx*z+R.dz*J,j,R.z+R.dz*z-R.dx*J,re,Math.sqrt(F)*(1-tc(B,.08,.56))*(he<6?.24:.96),Oe)}}if(b&&R.t-b.t<.16)for(let Z=0;Z<7;Z++){let ie=M-8+Z;x[y++]=ie,x[y++]=ie+8,x[y++]=ie+1,x[y++]=ie+1,x[y++]=ie+8,x[y++]=ie+8+1}for(let Z of d){let ie=(W+V*(Z-.43)*2)*_,he=.18+Math.exp(-Math.abs(Z-.43)*12)*F*.78+tc(Z,.44,1)*X*(.38+.17*Math.cos(R.z*1.4+R.x));o.setXYZ(M,R.x+R.dx*ie,R.z+R.dz*ie,he),c.setXY(M++,Z,q)}b=R}}}u.flush(),y&&(a.setDrawRange(0,y),a.index.needsUpdate=o.needsUpdate=c.needsUpdate=!0,h.visible=!0)}}function uC(n,e){let t=new Is;t.copy(new an(1,1));let i=4096,r=new si(new Float32Array(i*4),4),s=new si(new Float32Array(i*2),2);t.setAttribute("at",r.setUsage(bi)),t.setAttribute("style",s.setUsage(bi));let a=new nt(t,new Ft({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
      }`}));a.frustumCulled=!1,a.renderOrder=1,n.add(a);let o=0;return{emit(c,l,h,u,f,d){o>=i||f<.012||(r.setXYZW(o,c,l,h,u),s.setXY(o++,f,d))},flush(){a.visible=o>0,t.instanceCount=o,o&&(r.needsUpdate=s.needsUpdate=!0),o=0}}}var NM=[[.41,148,1.18,.21],[1.02,83,.76,.19],[-.29,54,.49,.16],[1.83,32,.31,.15],[.64,19,.19,.13]].map(([n,e,t,i])=>{let r=En/e;return{x:Math.cos(n),z:Math.sin(n),k:r,h:t,s:i,w:Math.sqrt(9.81*r)}});function au(n,e,t){let i=n,r=e,s;for(let a=0;a<4;a++){let o=0,c=0;s=0;for(let l of NM){let h=(i*l.x+r*l.z)*l.k-t*l.w,u=l.s/l.k*Math.cos(h);o+=l.x*u,c+=l.z*u,s+=l.h*Math.sin(h)}i=n-o,r=e-c}return s}function DM(n,e,t){let i=Float32Array.from(n,a=>a>=0?0:450);for(let a of[1,-1])for(let o=a>0?0:i.length-1;o>=0&&o<i.length;o+=a)if(i[o])for(let c of[1,e,e-1,e+1]){let l=o-c*a;if(l<0||l>=i.length||Math.abs(l%e-o%e)>1)continue;let h=n[l]>0?n[o]/(n[o]-n[l]):1;i[o]=Math.min(i[o],i[l]+h*t*(c===1||c===e?1:Math.SQRT2))}let r=new Uint8Array(i.length*4);i.forEach((a,o)=>{r[4*o]=ge(128-n[o]*3,0,255),r[4*o+1]=Math.min(255,a*.6),r[4*o+2]=Math.min(255,a*4)});let s=new ui(r,e,e);return s.magFilter=s.minFilter=Xt,s.needsUpdate=!0,s}function fC(){let e=Fs(822),t=new Float32Array(256*256),i=new Uint8Array(256*256*4);for(let a=4;a<=128;a*=2){let o=Float32Array.from({length:a*a},()=>e()-.5);for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=l*a/256,u=c*a/256,f=Math.floor(h),d=Math.floor(u),g=h-f,v=u-d,p=g*g*(3-2*g),m=v*v*(3-2*v),M=(f+1)%a,y=(d+1)%a;t[c*256+l]+=((1-m)*((1-p)*o[d*a+f]+p*o[d*a+M])+m*((1-p)*o[y*a+f]+p*o[y*a+M]))*(4/a)**.62}}let r=(a,o)=>t[(a&255)+256*(o&255)];for(let a=0;a<256*256;a++){let o=a%256,c=a>>8;i[a*4]=ge(128+820*(r(o+1,c)-r(o-1,c)),0,255),i[a*4+1]=ge(128+820*(r(o,c+1)-r(o,c-1)),0,255),i[a*4+2]=ge(128+t[a]*178,0,255),i[a*4+3]=ge(128+550*(r(o,c)-r(o+4,c+3)),0,255)}let s=new ui(i,256,256);return s.wrapS=s.wrapT=xi,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=Hm,s.needsUpdate=!0,s}var UM=`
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
 ${NM.map(({x:n,z:e,k:t,h:i,s:r,w:s})=>"wave(vec2("+n+","+e+"),"+[t,i,r,s].join(",")+",p,v,dx,dz);").join(`
`)}
 float fade=1.-smoothstep(320.,970.,length(p-centre));
 worldPos=mix(vec3(p.x,0.,p.y),v,fade);
 #ifdef WAKE
 worldPos.y+=position.z;
 #endif
 normalSea=mix(vec3(0.,1.,0.),cross(dz,dx),fade);
 compression=fade*(1.-(dx.x*dz.z-dx.z*dz.x));
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`,dC=`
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
}`;function FM(n,e={}){function t(l){let h=new an(2,2,l,l),u=h.attributes.position;function f(d){return d*242+d**7*1190+d**21*8500}for(let d=0;d<u.count;d++)u.setXY(d,f(u.getX(d)),f(u.getY(d)));return h}let i=t(192),r=t(96),s=[DM(An,xn,yr)],a={...e,arena:{value:0},time:{value:0},centre:{value:new Ne},coast:{value:s[0]},detail:{value:fC()},washData:{value:Ci.map(()=>new Ne)},vessels:{value:Ci.map(([l,h,u])=>new xt(l,h,Math.sin(u),Math.cos(u)))}},o=new nt(i,new Ft({uniforms:a,vertexShader:UM,fragmentShader:dC,side:Et}));o.frustumCulled=!1,n.add(o);let c=LM(n,a,UM);return(l,h,u,f,d=qr(l),g=l,v=0)=>{h.y>420&&(o.geometry=r),h.y<350&&(o.geometry=i),a.arena.value=v,a.coast.value=s[v]??=DM(mh(v),301,24),f!==void 0&&c(f,l,au),a.time.value=l,a.centre.value.set(h.x,h.z),!v&&u.forEach((p,m)=>{let[M,y,x,T=0]=d[m],w=Math.sin(x),S=Math.cos(x);a.vessels.value[m].set(M,y,w,S);let A=a.washData.value[m];if(T){let[U,F,W]=z0(m,g-6),V=(U+28*Math.sin(W)-M)*S-(F+28*Math.cos(W)-y)*w;A.set(T,ge(V/(6*T)**2,-.005,.005))}else A.set(0,0);let _=au(M-23*w,y-23*S,l),b=au(M+23*w,y+23*S,l),R=au(M-8*S,y+8*w,l),B=au(M+8*S,y-8*w,l);p.position.set(M,(_+b+R+B)*.25,y),p.rotation.set(Math.atan((_-b)/46),x,Math.atan((B-R)/16),"YXZ")})}}var Hi=Uint8Array,nc=Uint16Array,pC=Int32Array,OM=new Hi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),BM=new Hi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),mC=new Hi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zM=function(n,e){for(var t=new nc(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new pC(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},kM=zM(OM,2),VM=kM.b,gC=kM.r;VM[28]=258,gC[258]=28;var GM=zM(BM,0),vC=GM.b,WP=GM.r,P1=new nc(32768);for(Gt=0;Gt<32768;++Gt)Xs=(Gt&43690)>>1|(Gt&21845)<<1,Xs=(Xs&52428)>>2|(Xs&13107)<<2,Xs=(Xs&61680)>>4|(Xs&3855)<<4,P1[Gt]=((Xs&65280)>>8|(Xs&255)<<8)>>1;var Xs,Gt,ou=(function(n,e,t){for(var i=n.length,r=0,s=new nc(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new nc(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new nc(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[P1[u]>>c]=l}else for(o=new nc(i),r=0;r<i;++r)n[r]&&(o[r]=P1[a[n[r]-1]++]>>15-n[r]);return o}),lu=new Hi(288);for(Gt=0;Gt<144;++Gt)lu[Gt]=8;var Gt;for(Gt=144;Gt<256;++Gt)lu[Gt]=9;var Gt;for(Gt=256;Gt<280;++Gt)lu[Gt]=7;var Gt;for(Gt=280;Gt<288;++Gt)lu[Gt]=8;var Gt,HM=new Hi(32);for(Gt=0;Gt<32;++Gt)HM[Gt]=5;var Gt;var xC=ou(lu,9,1);var yC=ou(HM,5,1),R1=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},br=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},I1=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},_C=function(n){return(n+7)/8|0},MC=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Hi(n.subarray(e,t))};var bC=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],wr=function(n,e,t){var i=new Error(e||bC[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,wr),!t)throw i;return i},wC=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Hi(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Hi(r*3));var l=function(st){var ft=t.length;if(st>ft){var Qe=new Hi(Math.max(ft*2,st));Qe.set(t),t=Qe}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,p=e.n,m=r*8;do{if(!d){h=br(n,u,1);var M=br(n,u+1,3);if(u+=3,M)if(M==1)d=xC,g=yC,v=9,p=5;else if(M==2){var w=br(n,u,31)+257,S=br(n,u+10,15)+4,A=w+br(n,u+5,31)+1;u+=14;for(var _=new Hi(A),b=new Hi(19),R=0;R<S;++R)b[mC[R]]=br(n,u+R*3,7);u+=S*3;for(var B=R1(b),U=(1<<B)-1,F=ou(b,B,1),R=0;R<A;){var W=F[br(n,u,U)];u+=W&15;var y=W>>4;if(y<16)_[R++]=y;else{var V=0,X=0;for(y==16?(X=3+br(n,u,3),u+=2,V=_[R-1]):y==17?(X=3+br(n,u,7),u+=3):y==18&&(X=11+br(n,u,127),u+=7);X--;)_[R++]=V}}var q=_.subarray(0,w),Z=_.subarray(w);v=R1(q),p=R1(Z),d=ou(q,v,1),g=ou(Z,p,1)}else wr(1);else{var y=_C(u)+4,x=n[y-4]|n[y-3]<<8,T=y+x;if(T>r){c&&wr(0);break}o&&l(f+x),t.set(n.subarray(y,T),f),e.b=f+=x,e.p=u=T*8,e.f=h;continue}if(u>m){c&&wr(0);break}}o&&l(f+131072);for(var ie=(1<<v)-1,he=(1<<p)-1,Oe=u;;Oe=u){var V=d[I1(n,u)&ie],Be=V>>4;if(u+=V&15,u>m){c&&wr(0);break}if(V||wr(2),Be<256)t[f++]=Be;else if(Be==256){Oe=u,d=null;break}else{var z=Be-254;if(Be>264){var R=Be-257,j=OM[R];z=br(n,u,(1<<j)-1)+VM[R],u+=j}var re=g[I1(n,u)&he],J=re>>4;re||wr(3),u+=re&15;var Z=vC[J];if(J>3){var j=BM[J];Z+=I1(n,u)&(1<<j)-1,u+=j}if(u>m){c&&wr(0);break}o&&l(f+131072);var pe=f+z;if(f<Z){var ve=s-Z,Se=Math.min(Z,pe);for(ve+f<0&&wr(3);f<Se;++f)t[f]=i[ve+f]}for(;f<pe;++f)t[f]=t[f-Z]}}e.l=d,e.p=Oe,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=p)}while(!h);return f!=t.length&&a?MC(t,0,f):t.subarray(0,f)};var SC=new Hi(0);var TC=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&wr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},AC=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function WM(n,e){var t=TC(n);return t+8>n.length&&wr(6,"invalid gzip data"),wC(n.subarray(t,-8),{i:2},e&&e.out||new Hi(AC(n)),e&&e.dictionary)}var EC=typeof TextDecoder<"u"&&new TextDecoder,CC=0;try{EC.decode(SC,{stream:!0}),CC=1}catch{}async function XM(n){let e={},t=new ja().loadAsync("assets/bay/Cumulus.webp?v=060");return await Promise.all(["Baia","Ponte","Mata","Base","Workshop","Cidade","Relevo","Clouds3D"].map(async i=>{let r=await fetch("assets/bay/"+i+".bin?v="+(i==="Clouds3D"?"0180":"060"));if(!r.ok)throw Error("Ba\xEDa / "+i+" "+r.status);let s=new Uint8Array(await r.arrayBuffer()),a=s[0]===31?WM(s):s;if(i==="Clouds3D"){e.volume=a;return}let o=a.buffer.slice(a.byteOffset,a.byteOffset+a.length);if(i==="Relevo"){e.relief=o;return}let{scene:c}=await n.parseAsync(o,"");c.traverse(l=>{l.isMesh&&(e[l.name]=l,["BridgeLights","Lamp","Taxi"].includes(l.name)&&(l.material=new At({vertexColors:!0})))})})),e.clouds=await t,e}function RC(n,e,t){let i=["Palm","Fir","Canopy","Grove","Distant0","Distant1"],r=Dd.map(([c,l,h,u,f],d)=>{let g=l-u*.44<50?0:l-u*.44>220?1:d%7===0?3:2,v=new qe().makeRotationY(d*2.39996).scale(new _n(u,u,u)).setPosition(c,l,h),p=new Me().setScalar((t[f]||1)*(.78+.42*(d*37%71)/71));return{x:c,y:l,z:h,m:v,tint:p,species:g}}),s=new Map;function a(c,l){let h=c<4?"near":Math.floor(l.x/1200)+","+Math.floor(l.z/1200),u=c+"/"+h,f=s.get(u);return f||(f={i:c,limit:0,bounds:new ii},s.set(u,f)),f.limit++,f.bounds.expandByPoint(new _n(l.x,l.y,l.z)),f}for(let c of r)c.near=a(c.species,c),c.far=a(c.species===1?5:4,c);for(let c of s.values()){let l=e[i[c.i]];c.mesh=new Yn(l.geometry,l.material,c.limit),c.mesh.boundingSphere=c.bounds.expandByScalar(40).getBoundingSphere(new qn),c.mesh.instanceMatrix.setUsage(bi),n.add(c.mesh)}let o=new _n(1e6,0,0);return c=>{if(!(c.distanceToSquared(o)<42**2)){o.copy(c);for(let l of s.values())l.mesh.count=0;for(let l of r){let h=(c.x-l.x)**2+(c.z-l.z)**2+(c.y-l.y)**2;if(h>4750**2)continue;let u=(h<550**2?l.near:l.far).mesh;u.setMatrixAt(u.count,l.m),u.setColorAt(u.count++,l.tint)}for(let{mesh:l}of s.values())l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0)}}}var _n=I,qM=new Ai,_p=new Fi(1,16,10),IC=n=>new fi({color:n,roughness:.68}),qs=n=>new At({color:n}),yn=(n,e=0,t=0,i=0)=>{let r=new gn;return n.add(r),r.position.set(e,t,i),r};function Vn(n,e,t,i=0,r=0,s=0,a=1,o=a,c=a){let l=new nt(e,typeof t=="number"?IC(t):t);return n.add(l),l.position.set(i,r,s),l.scale.set(a,o,c),l}function YM(n,e,t=!1){let i=RM(n,e.volume,t),r=new Me;Fd(e.Hangar);let s=new eo(16767134,3.2);s.name="Sun",s.position.set(320,230,-890).multiplyScalar(5),Object.assign(s.shadow.camera,{left:-3220,right:3220,bottom:-2350,top:2350,near:40,far:10100}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(3072,3072),s.shadow.bias=-11e-5,s.shadow.normalBias=1.45;for(let[z,j,re]of[["Suspenders",.34,.53],["Road",.68,.22],["Pylons",.45,.42],["GlassCity",.22,.39],["Skyline",.58,.14],["Beacon",.49,.18],["Hangar",.51,.26],["Ship",.37,.31],["Taxi",.89,.02]]){let J=e[z];J.material=J.material.clone(),Object.assign(J.material,{roughness:j,metalness:re}),J.castShadow=z!=="Ship",J.receiveShadow=!0}let a=new $c(11063039,7891321,1.27),o=yn(n);n.add(s,a),n.background=new Me(11193590),n.fog=new Fc(12240097,31e-5);let c=[];function l(z){let[j,re,J,pe,ve,Se]=[[16770756,4481909,4361702,599878,.72,.34],[15334143,9614793,3305129,4221058,.94,1.08],[16756343,9982016,5388136,2957365,.39,.13]][z],st=new Uint16Array(256*128*4);for(let Qe=0;Qe<st.length/4;Qe++){let N=(Qe%256/256-.5)*En,Wn=(Math.floor(Qe/256)/128-.5)*Math.PI,ct=Math.sin(Wn),yt=Math.max(0,(Math.cos(Wn)*(Math.cos(N)*.32-Math.sin(N)*.89)+.23*ct)/.974),Ge=new Me(ct>0?j:re).lerp(new Me(ct>0?J:pe),Math.sqrt(Math.abs(ct))),Yt=32*yt**540+1.6*yt**18;[Ge.r+Yt,Ge.g+ve*Yt,Ge.b+Se*Yt,1].forEach((He,L)=>st[Qe*4+L]=Pc.toHalfFloat(He))}let ft=new ui(st,256,128,Mi,kr);return ft.mapping=xl,ft.needsUpdate=!0,ft}n.environmentIntensity=.72;let h=Fs(725),u=Vn(n,new Fi(11e3,48,32),new Ft({side:Tn,depthWrite:!1,uniforms:{...i.uniforms,arena:{value:0},time:{value:0}},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec4 front;uniform vec3 airTint; varying vec3 v;uniform float arena,time;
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
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(c,1.)));}`}));u.renderOrder=2;let f=FM(n,i.uniforms),d=PM(n,e.clouds),g=new It,v=e.relief,p=new Uint32Array(v,0,2),m=new DataView(v),M=new Float32Array(p[0]*3),y=[],x=new Float32Array(An.length);for(let z=0;z<p[0];z++){let j=m.getUint16(8+z*8,!0),re=m.getUint16(10+z*8,!0),J=j*yr-3600,pe=re*yr-3600,ve=m.getFloat32(12+z*8,!0);M.set([J,ve,pe],3*z);let Se=1;if(ve>0)for(let st=16;st<1200;st*=1.19){let ft=Cn(J+st*.32,pe-st*.89)-ve-.23*st;Se=Math.min(Se,1-.57*ge(ft/(15+st*.032),0,1))}x[re*xn+j]=Se,y.push(Se,Se*.89+.11,Se*.68+.32)}let T=RC(o,e,x);g.setAttribute("position",new vt(M,3)),g.setIndex(new vt(new Uint16Array(v,8+8*p[0],3*p[1]),1)),g.computeVertexNormals(),g.setAttribute("color",new bt(y,3));let w=new fi({vertexColors:!0,roughness:.92,metalness:0}),S=new ui(Uint8Array.from({length:256*256*4},()=>h()*255),256,256);S.wrapS=S.wrapT=xi,S.magFilter=Xt,S.minFilter=di,S.generateMipmaps=!0,S.needsUpdate=!0;let A=document.createElement("canvas");A.width=A.height=1536;let _=A.getContext("2d");_.fillStyle="white",_.fillRect(0,0,1536,1536),_.scale(1536/7200,1536/7200),_.translate(3600,3600),_.fillStyle="rgba(12,21,49,.36)";for(let[z,j,re,J]of Dd)_.beginPath(),_.ellipse(z-J*.21,re+J*.56,J*.91,J*1.44,.35,0,En),_.fill();_.fillStyle="rgba(22,32,65,.49)";for(let[z,j,re,J]of xh){let pe=Math.max(8,J-Cn(z,j))*.73;_.beginPath(),_.moveTo(z-re,j-re),_.lineTo(z+re,j+re),_.lineTo(z+re-.34*pe,j+re+pe),_.lineTo(z-re-.34*pe,j+re+pe),_.lineTo(z-re-.34*pe,j-re+pe),_.fill()}let b=new yi(A);b.flipY=!1;let R=new Uint8Array(256*256*4),B=(z,j)=>S.image.data[4*((z&255)+256*(j&255))]/255;for(let z=0;z<65536;z++){let j=z%256,re=z>>8,J=new _n(B(j-1,re)-B(j+1,re),B(j,re-1)-B(j,re+1),1.1).normalize();R.set([127.5*(1+J.x),127.5*(1+J.y),127.5*(1+J.z),255],4*z)}let U=new ui(R,256,256);U.wrapS=U.wrapT=xi,U.generateMipmaps=!0,U.minFilter=di,U.magFilter=Xt,U.needsUpdate=!0,w.onBeforeCompile=z=>{Object.assign(z.uniforms,i.uniforms),z.uniforms.stoneNormals={value:U},z.uniforms.bayShade={value:b},z.uniforms.grain={value:S},z.vertexShader=`varying vec3 loc;varying float slopeY;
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
    `)};let F=Vn(o,g,w);F.castShadow=F.receiveShadow=!0,e.Arch.castShadow=e.Arch.receiveShadow=!0;let W=e.GlassCity.material.clone();W.onBeforeCompile=z=>{z.vertexShader=`varying vec3 wp; varying vec3 norm;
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
 `)},e.GlassCity.material=W;let V=e.Arch.geometry,X=V.getAttribute("color");for(let z=0;z<X.count;z++){let j=.72+X.getX(z)*.55;X.setXYZ(z,j,j,j)}e.Arch.material=w.clone(),e.Arch.material.side=Et,e.Arch.material.onBeforeCompile=w.onBeforeCompile,o.add(e.Skyline,e.GlassCity,e.Arch),yn(o,0,0,1650).add(e.Pylons,e.Road,e.Suspenders,e.BridgeLights),yn(o,895,0,2214).add(e.Beacon,e.Lamp);let ie=Ci.map(([z,j,re])=>{let J=e.Ship.clone();return o.add(J),J.position.set(z,0,j),J.rotation.y=re,J});for(let z=0;z<8;z++){let j=Yr(z),re=yn(n,j.x,j.y,j.z);re.rotation.y=j.yaw,re.add(e.Hangar.clone(),e.Taxi.clone())}let he=Vn(n,new Fi(4e3,128,64,0,En,0,Math.PI/2),new Ft({transparent:!0,depthWrite:!1,side:Et,uniforms:{time:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;uniform float time;
 void main(){vec3 dir=normalize(p);vec2 uv=48.*dir.xz/(1.+dir.y);
 vec2 d=vec2(1.,1.73205);vec2 a=mod(uv,d)-d*.5,b=mod(uv-d*.5,d)-d*.5;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);float h=max(dot(g,vec2(.5,.866)),g.x);
 float edge=smoothstep(.5-max(fwidth(h)*1.5,.009),.5,h);float k=1.-smoothstep(0.,1450.,distance(cameraPosition,p));
 gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(length(p)<3950.?vec3(1.,.37,.17):vec3(.19,.91,1.),(.044+.68*k)*edge+.009+k*(.1+.07*sin(time*5.-uv.y*2.)))));}`}));he.material.forceSinglePass=!0;let Oe=-1,Be=[];return(z,j,re,J,pe,ve=0,Se=4e3)=>{Oe!==ve&&(Oe=ve,ve&&!Be[ve]&&(Be[ve]=IM(ve,w),n.add(Be[ve])),o.visible=!ve,Be.forEach((Qe,N)=>Qe.visible=ve===N),s.userData.arena=ve,n.environment=c[ve]??=l(ve),a.groundColor.setHex([7891321,8891837,11556660][ve]),s.color.setHex([16767134,14479359,16750676][ve]),a.color.setHex([11063039,10213631,14856943][ve]),n.fog.color.setHex([12240097,10144224,13208185][ve]),n.fog.density=[31e-5,27e-5,33e-5][ve],u.material.uniforms.arena.value=ve);let st=pe??z,ft=i.update(st,j,ve);n.fog.density=[31e-5,27e-5,33e-5][ve]+ft*.008,n.fog.color.setHex([12240097,10144224,13208185][ve]).lerp(r.copy(i.uniforms.airTint.value).convertSRGBToLinear(),ft),s.intensity=3.2*(1-.62*ft),u.material.uniforms.time.value=st,f(z,j,ie,re,J,pe,ve),d(st,j,ve,ft),he.scale.setScalar(Se/4e3),he.material.uniforms.time.value=z,ve||T(j),u.position.copy(j)}}function ZM(n){let e=yn(n),t=qs(16762149);Vn(e,new Zi(15,12,9,20,1,!0),t);for(let i=0;i<8;i++){let r=i*En/8;Vn(e,new Ka(7,14,4),t,14*Math.sin(r),9,14*Math.cos(r)).rotation.y=r,Vn(e,_p,qs(16775853),14*Math.sin(r),15,14*Math.cos(r),1.8)}return Vn(e,new Ts(13,1.8,6,28),qs(16774559),0,-4,0).rotation.x=1.57,e}var oc=xM(),U1=0,Aa=!1,pu=!1,Ep=!1,N1=!1,uu=!1,fc=n=>document.getElementById(n),Gn=fc("hud"),tb=Gn.getContext("2d"),jt=new _d({canvas:fc("view"),antialias:!0,alpha:!1}),dn=new bs,Bt=new Sn(72,1,.046,15500),Jt=yn(dn),Cr=yn(Jt),No=yn(Cr),PC=new eh;No.add(Bt);jt.xr.enabled=!0;jt.xr.setReferenceSpaceType("local");var LC=new URLSearchParams(location.search),Ir=matchMedia("(pointer:coarse)").matches,nb="coroa-1",te={j:0,volume:.6,engines:.3,ghost:!0,ultra:!1,cinema:!Ir&&!/OculusBrowser|Quest|Android/i.test(navigator.userAgent),effects:.8,soft:!0,free:!0,motion:!0,left:!1,sens:1,inv:!1,third:!1,tap:!1,gasAuto:!0,veteran:!1,scale:1,seat:[{},{},{},{}],...JSON.parse(localStorage.getItem(nb)||"{}")};te.directFlight||(te.directFlight=!0,te.free=!0,Ii());te.arena=uo(te.arena);var Fo="home",wa=0;function cu(){Fo=dc,wa=te.arena,Lt("arenas")}function DC(n,e){ee("COROA DO C\xC9U    /    SELE\xC7\xC3O DE ARENA",n,55,17,Ye),ee("Arenas",n,122,62,ze,"left","italic 900");let t=[["Ponte, cidade e ilhas tropicais","Passe sob a ponte e siga a frota."],["Montanhas de gelo e canais estreitos","Use os vales para despistar rivais."],["Ilhas vulc\xE2nicas ao p\xF4r do sol","Contorne as crateras e corte pela costa."]];Ji.forEach((i,r)=>rt("0"+(r+1)+"    "+i,n,204+r*78,385,65,()=>{wa=r,Nn=3},r===wa)),rt(Fo==="training"?"Decolar":"Confirmar arena",n,480,385,60,()=>{te.arena=wa,Ii(),Fo==="training"?xu(!1,!0):Lt(Fo)},!0),rt("Voltar",n,610,240,57,sr),Ce(e-530,516,530,151,"#061a2bee"),Ce(e-530,516,5,151,Ve),ee(Ji[wa].toUpperCase(),e-506,551,26,Ve,"left","italic 900"),ee(t[wa][0],e-506,597,22,ze),ee(t[wa][1],e-506,632,20,Ye)}var UC=wM(jt),Mp=0;function Ii(){localStorage.setItem(nb,JSON.stringify(te))}var Zs=null,zo,bp,bu=()=>{jt.xr.isPresenting||Zs||(Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),jt.setPixelRatio(Math.min(devicePixelRatio,Ir?1.28:1.65)*te.scale),jt.setSize(innerWidth,innerHeight,!1),Gn.width=Math.round(720*Bt.aspect),Gn.height=720)};bu();addEventListener("resize",bu);var Cp,ib,CL=yn(dn),wi=yn(dn),Rr=yn(Jt),rb=yn(Rr),rr=yn(rb),ko=yn(rb),sb,D,St=0,dc="home",Nn=-1,Hn=[],ab="",F1=0,it=0,NC=!1,xe=!1,kp=!1,ls,rn,Jn,Sr=LC.get("sala")||"",Ys=localStorage.piloto||"",Sa="crown",ac=!1,fu=!0,Ks="home",hc=0,ob=!1,FC=0,Oo=[],Pe,Dp={},wn=.85,jn={},cs={},Tr={x:0,y:0},wu=!1,Rp=0,O1=-1,Ip=0,B1=0,Vp=!1,Qn=0,ei=0,js=!1,Uo=[],mu=[],q1=[],Gp=[],lb=[],Y1,Qs=[],Z1=[],lc=vM(),OC=0,ke=n=>n===dc,Ar=()=>D?.planes[St],hn=()=>ke("fly")&&!!D,Un=n=>{ab=n,F1=it+3.2};function K1(n,e,t,i,r,s){let a=document.createElement("canvas");a.width=n,a.height=e;let o=new yi(a);return o.colorSpace=sn,o.minFilter=Xt,o.generateMipmaps=!1,{m:Vn(i,new an(t,t*e/n),new At({map:o,transparent:!0,depthWrite:!1}),0,s,r),c:a,x:a.getContext("2d"),tex:o}}var KM=K1(960,248,.866,Rr,-.635,-.36),hu=K1(960,600,1.12,Rr,-1.16,0),oi=K1(1280,720,2.34,Jt,-1.64,0);oi.m.visible=!1;oi.m.material.depthTest=!1;oi.m.renderOrder=50;var Ea=Hy(),cb=[],as=!1,$s=Vn(dn,new Ts(5.42,.043,6,96),qs(3342335));$s.rotation.x=Math.PI/2;$s.position.copy(ph);$s.visible=!1;var Hp=[],Wp=[],is=new Qa(16774636,440,32);is.position.set(1.2,6,-4);Jt.add(is);var ic=ZM(dn),L1=Vn(dn,new Zi(2,12,650,10),new At({color:16764985,transparent:!0,opacity:.32,depthWrite:!1})),$M=n_(),BC=Ay(),hb=[];var zC=[16740675,4976127,16768583,8060818,12289535];for(let n=0;n<16;n++){let e=yn(dn),t=zC[n%5];Vn(e,$M.geometry,$M.material,0,0,0,19,19,19),e.add(new qa(new Hc(new Ai(21,21,21)),new ws({color:t}))),Vn(e,BC,qs(t)),lb.push(e)}for(let n=0;n<8;n++){let e=yn(dn),t=yn(e),i=Vn(e,_p,new At({color:4841471,transparent:!0,opacity:.23,depthWrite:!1}),0,0,0,9),r=yn(e);Gp.push({root:e,hull:t,shield:i,fire:r,j:-1});for(let s=0;s<2;s++){let a=new It,o=new Float32Array(90);a.setAttribute("position",new vt(o,3));let c=new Ss(a,new ws({color:16777215,opacity:.66,transparent:!0}));c.frustumCulled=!1,dn.add(c),Z1.push({arr:o,line:c})}}function kC(n,e){let t=Gp[n];if(e!==t.j){t.j=e,t.far&&t.far.removeFromParent(),t.far=hb[e].clone(),t.root.add(t.far),t.hull.clear(),t.fire.clear(),t.controls=Nd(e),t.hull.add(Uo[e].clone()),t.mist=Vn(t.hull,new Ka(6,5,32,1,!0),new At({map:gu,transparent:!0,opacity:.32,depthWrite:!1,side:Et}),0,0,1),t.mist.rotation.x=-Math.PI/2;for(let i of e?[1,-1]:[1]){let[r,s,a]=_r[e].engine;bM(yn(t.fire,r*i,s,a+.05),gu,e)}}}var Po=new Yn(new Wc(1),qs(16777215),400),ns=new zt;Po.frustumCulled=!1;dn.add(Po);var Up=document.createElement("canvas");Up.width=Up.height=128;var $1=Up.getContext("2d"),ub=$1.createRadialGradient(64,64,0,64,64,64);["#ffffffff","#ffffffe0","#ffffff72","#ffffff20","#ffffff00"].forEach((n,e)=>ub.addColorStop(e/4,n));$1.fillStyle=ub;$1.fillRect(0,0,128,128);var gu=new yi(Up),fb=Array.from({length:7},()=>{let n=new Xa(new ha({map:gu,transparent:!0,depthWrite:!1,blending:_i}));return dn.add(n),n.visible=!1,n}),VC=new an(1,1),Lo=new Yn(VC,new At({map:gu,transparent:!0,depthWrite:!1,opacity:.8,side:Et}),400);Lo.frustumCulled=!1;dn.add(Lo);var Do=Vn(dn,new $a(.93,1,64),new At({color:16764006,transparent:!0,depthWrite:!1,side:Et,blending:_i}));Do.visible=!1;var Wi=9;function Np(n,e=1){e===1&&(Wi=0,Do.position.copy(n),fb.forEach((t,i)=>{t.position.copy(n).addScaledVector(new _n().randomDirection(),i*1.7),t.material.color.set(i===0?16742688:i%2?16757805:16732176)}));for(let t=0;t<(e===1?92:10);t++)Qs.push({v:new _n().randomDirection().multiplyScalar(Math.random()*74*e),p:$e(n),size:e,t:0,life:(.32+Math.random()*1.56)*e,ash:t%4===0})}function GC(n,e){let t=0;Do.visible=Wi<.75,Do.visible&&(Do.lookAt(e),Do.scale.setScalar(5+Wi*55),Do.material.opacity=.52*Math.max(0,1-Wi/.75)**2),Wi+=n,fb.forEach((r,s)=>{r.visible=Wi<1.85,r.visible&&(r.position.y+=n*s*1.9,r.scale.setScalar((s?27:85)*(1+Wi*.62)),r.material.opacity=Math.max(0,1-Wi/1.85)**1.45*(s?1.6:.9))});let i=0;Qs=Qs.filter(r=>{if(r.t+=n,r.t>r.life||i>=400)return!1;let s=r.t/r.life;return ns.position.copy(r.p).addScaledVector(r.v,r.t*(1-s*.52)),ns.position.y+=r.ash?-16*r.t*r.t:r.t*8,r.ash?(ns.scale.set(.74,.27,2.56).multiplyScalar(r.size*(1-s)),ns.rotation.set(s*8,s*11,s*6),ns.updateMatrix(),Po.setMatrixAt(i,ns.matrix),Po.setColorAt(i++,new Me(s<.32?16757806:2240580))):t<400&&(ns.scale.setScalar(r.size*(4+19*Math.sin(s*2.9))*(1-s**3)),ns.lookAt(e),ns.updateMatrix(),Lo.setMatrixAt(t,ns.matrix),Lo.setColorAt(t++,new Me(s<.15?16775083:s<.36?16747793:s<.55?16726289:s<.78?6503222:3422275))),!0}),Lo.count=t,Lo.instanceMatrix.needsUpdate=!0,t&&(Lo.instanceColor.needsUpdate=!0),Po.count=i,Po.instanceMatrix.needsUpdate=!0,i&&(Po.instanceColor.needsUpdate=!0)}var wp=new xp;async function HC(){let[n,e,t,i]=await Promise.all([XM(wp),Promise.all(["Jet","Cabin"].flatMap(r=>[0,1,2,3].map(async s=>{let a=r==="Cabin"&&s!==1?"0111":r==="Jet"?"0160":"0110";return(await wp.loadAsync("assets/"+r+s+".glb?v="+a)).scene}))),wp.loadAsync("assets/Lanca.glb?v=071"),wp.loadAsync("assets/Pilot.glb?v=0190")]);for(let r of Pi)r.animate=zy(i.scene,r.glove,r.arm);Y1=_M(dn,t.scene,gu),Cp=YM(dn,n,Ir||/OculusBrowser|Quest|Android/i.test(navigator.userAgent)),sb=MM(jt,dn,Bt),ib=a_(dn,n),Uo=e.slice(0,4),hb.push(...Uo.map(Ty)),mu=e.slice(4),e.forEach((r,s)=>Dy(r,s>=4));for(let r=0;r<4;r++){for(let[s,a]of[["Grip",Hp],["Power",Wp]]){let o=mu[r].getObjectByName(s);o.userData.mount=o.position.clone(),o.removeFromParent(),o.position.set(0,0,0),o.userData.shadow=ky(o,s==="Power"),a.push(o)}cb[r]=Vy(mu[r]),Uo[r].traverse(s=>{s.material?.name==="Visor"&&(s.material.envMapIntensity=1.65,s.material.roughness=.115)})}for(let r=0;r<4;r++){let s=Uo[r].clone();s.position.set(0,-1.23,[1.52,2.21,1.9,1.62][r]),s.traverse(a=>{if(!a.isMesh||a.userData.hinge||a.userData.fan)return;let o=a.geometry.clone(),c=o.attributes.position,l=[];for(let h=0;h<o.index.count;h+=3){let u=[0,1,2].map(f=>o.index.getX(h+f));(u.some(f=>Math.abs(c.getX(f))>1.35)||u.every(f=>c.getZ(f)>1.6))&&l.push(...u)}o.setIndex(l),a.geometry=o}),q1.push(s),Rr.add(s)}NC=!0,Xp(te.j),fc("boot").remove(),Sr&&(dc="online"),jt.setAnimationLoop(gR),navigator.xr?.isSessionSupported("immersive-vr").then(r=>kp=r).catch(()=>{})}function Xp(n){te.j=(n+4)%4,Ii(),wi.clear(),wi.add(Uo[te.j].clone()),q1.forEach((e,t)=>e.visible=t===te.j);for(let e of mu)Rr.remove(e);Rr.add(mu[te.j]),rr.clear(),ko.clear(),rr.add(Hp[te.j]),ko.add(Wp[te.j]),hc=0,vu()}function vu(){let n=te.seat[te.j],e=te.left?-1:1,t=Hp[te.j].userData.mount,i=Wp[te.j].userData.mount;Rr.position.set(-(n.x||0),-(n.y||0),-(n.z||0)),rr.position.set(e*t.x,t.y+(n.h||0),t.z+(n.d||0)),ko.position.set(e*i.x,i.y+(n.h||0),i.z+(n.d||0))}function Su(n){as=n,Ea.reset(),Hn=[],Nn=-1,Er()}function Lt(n){as&&Su(!1),$s.visible=!1,Qn=ei=0,dc=n,Nn=-1,Hn=[],jn={},Tr={x:0,y:0},cs={},Er(),n!=="fly"&&document.exitPointerLock?.()}function uc(){lc.reset(),Jn&&(Jn.onclose=null,Jn.close(),Jn=null),rn=null,D=null,St=0,Pe=null,Oo=[],Qs=[],Lt("home")}function xu(n=!1,e=!1,t=null){n||(D=jy(ac,e||t!=null,t==null,t==null?te.arena:ss),St=0,D.veteran=!!te.veteran,D.planes[0]=_h(0,te.j,Ys||"Voc\xEA"),!e&&t==null&&Ey(D,Sa),t!=null&&(mM(D,t),j1=hM(D.trial.course,te.j),zo=sM(D.trial.course),Bo=te.ghost?tu(D.trial.course):null),e&&(D.planes[0].miss=1,D.planes[0].item=1)),!(hn()&&n)&&(H1="",Lt("fly"),wn=te.gasAuto?.84:0,Ip=Rp=0,Oo=[],Pe=null,O1=-1,Qn=ei=0,FC=0,OC=0,Qs=[],Wi=9,cn(),!Ir&&!xe&&!ls&&navigator.userActivation.isActive&&fc("hud").requestPointerLock?.()?.catch(()=>{}))}var rc=0;function z1(n,e){e||(Lt("wait"),rc=0);let t=Jn=new WebSocket(location.hostname==="localhost"||location.hostname==="127.0.0.1"?"ws://"+location.hostname+":8080":"wss://coroa-do-ceu.onrender.com");t.onopen=()=>t.send(JSON.stringify({code:n,session:e,j:te.j,bots:fu,shared:ac,mode:Sa,battle:1,veteran:!!te.veteran,arena:te.arena,name:Ys})),t.onclose=()=>{if(t===Jn){if(rn?.live&&D&&D.win<0&&(rc||(rc=Date.now()+4800),Date.now()<rc)){Un("Reconectando \xE0 sala\u2026"),setTimeout(()=>{t===Jn&&z1(rn.code,rn.session)},400);return}uc(),Un("Conex\xE3o encerrada. Tente novamente.")}},t.onerror=()=>Un("Servidor indispon\xEDvel"),t.onmessage=i=>{if(t!==Jn)return;let r=JSON.parse(i.data);if(r.notice)return Un(r.notice);if(r.error){uc(),Un(r.error);return}if(r.code&&(rc&&(rc=0,Un("Conex\xE3o recuperada")),rn=r,St=r.i,rn.live?ke("score")&&Lt("room"):Lt("room")),r.s){let s=D;D=r.s,!hn()&&D.mode&&D.win>=0&&s?.win<0&&!ke("room")&&(Pe=null,Lt("score")),hn()||lc.reset(),lc.receive(D,s,St,performance.now()/1e3),(!s||ke("room"))&&xu(!0)}}}function Fp(n){Jn?.readyState===1&&Jn.send(JSON.stringify(n))}function Er(){Ea.release(),oc.reset(),Aa=pu=Ep=N1=!1,U1=0,uu=!!Ar()?.lock,Ar()&&(Ar().lock=0,Ar().target=-1);for(let n of Pi)n.hold=!1,n.trackStart=null,n.armed=!1;wu=!1,Vp=!1,js=!1,Dp={cancel:!0},Fp({c:Dp})}function db(){Lt("fly"),!Ir&&!xe&&!ls&&!Pe?.watch&&fc("hud").requestPointerLock?.()?.catch(()=>{})}function sr(){if(as)return Su(!1);hn()?(Lt("pause"),Ks="pause"):ke("pause")?db():ke("arenas")?Lt(Fo==="training"?"home":Fo):ke("finish")?Op(Mn):ke("home")||(["options","calibrate","controls"].includes(dc)?Lt(Ks):uc())}var ze="#f5f6ed",Ve="#ffcc48",Ye="#68efff",Vo="#071a2a",os="#a4c2d2",cc="#ff7454",le=tb,Ct=1280,Ri=720,fe=640,bn=360;function Ce(n,e,t,i,r){le.fillStyle=r,le.fillRect(n,e,t,i)}function ee(n,e,t,i=24,r=ze,s="left",a=750,o="Arial"){le.fillStyle=r,le.textAlign=s,le.textBaseline="middle",le.font=a+" "+i+"px "+o,le.fillText(String(n),e,t)}function fn(n,e,t,i,r,s=2){le.strokeStyle=r,le.lineWidth=s,le.beginPath(),le.moveTo(n,e),le.lineTo(t,i),le.stroke()}function Rn(n,e,t,i,r=2,s=0,a=En){le.beginPath(),le.arc(n,e,t,s,a),le.lineWidth=r,le.strokeStyle=i,le.stroke()}function rt(n,e,t,i,r,s,a=!1,o=!1){let c=Hn.length,l=Nn===c;Hn.push({x:e,y:t,w:i,h:r,fn:s,label:n}),Ce(e,t,i,r,l?Ye:a?Ve:"#102d41ef"),Ce(e,t,4,r,l?ze:a?"#fff2a4":"#36728b"),ee(n,o?e+i/2:e+21,t+r/2+1,o?19:24,l||a?Vo:ze,o?"center":"left",800),o||ee("\u203A",e+i-24,t+r/2-1,29,l||a?Vo:Ye,"center")}function yu(n){let e=Hn[n];e&&(gp(),cn(470,810,.095,.11),e.fn())}var WC=Iy(dn),XC=aM(dn),qC=pM(dn),j1,Bo,Sp,k1=-1,ss=0,_u=nu(0);function pb(){return ss?(te.extraRuns??={})[ss]??={}:te.runs??={}}var Js=pb();function mb(n){ss=n,_u=nu(n),Js=pb(),Mn=Math.min(9,_u.filter(e=>Js[e.i]?.stars).length),Nn=-1}var sc=n=>String(n+1).padStart(2,"0"),YC=()=>_u.reduce((n,e)=>n+(Js[e.i]?.stars||0),0),Mn=0;function Pp(n){n>0&&!Js[n-1]?.stars||(Mn=n,xu(!1,!1,n))}function Op(n){uc(),n==null?mb(te.arena):Mn=n,Lt("trials")}var nr=rM(n=>{bp={s:D,gas:wn},Zs=zo.player(D,zo.splits,Bo),Zs.third=n,D=Zs.state,Lt("clip"),jt.setPixelRatio(1),jt.setSize(1280,720,!1),Gn.width=1280,Gn.height=720,Bt.aspect=16/9,Bt.fov=n?72:84,Bt.updateProjectionMatrix(),Qs=[],Wi=9;for(let e of Pi)e.glove.visible=e.arm.visible=e.laser.visible=!1;return Zs},()=>{D=bp.s,wn=bp.gas,bp=Zs=null,Bt.fov=72,Qs=[],Wi=9,bu(),Lt("finish")},te);async function ZC(){let n=D.trial;if(xe)try{await jt.xr.getSession().end()}catch{Un("Saia do VR para abrir o replay");return}nr.show(zo,n.course.name+"  /  "+Mr(n.time),"Coroa-do-Ceu-"+(ss+1)+"-"+sc(Mn))}function KC(n){let e=n.course.i,t=Js[e];n.stars&&(n.fast=!t||n.time<t.time,Js[e]={time:Math.min(t?.time??1/0,n.time),stars:Math.max(t?.stars||0,n.stars),points:Math.max(t?.points||0,n.points)},Ii(),n.time<(tu(n.course)?.time??1/0)&&(n.saved=dM(n.course,j1.finish(n.time)),k1=-1)),cn(n.stars?650:380,n.stars?1400:115,.5,.26),Lt("finish")}function Lp(n,e,t,i){for(let r=0;r<3;r++){le.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,o=i*(s%2?.48:1);le.lineTo(n+r*i*2.45+o*Math.cos(a),e+o*Math.sin(a))}le.closePath(),le.fillStyle=r<t?Ve:"#416077",le.fill()}}function $C(){let n=D?.trial,e=ke("finish"),t=_u[Mn],i=Js[Mn],r=56,s=Ct-480;if(k1!==t.key&&(k1=t.key,Sp=tu(t)),ee("CONTRARREL\xD3GIO     /     "+Ji[ss].toUpperCase(),r,51,17,Ye),e||rt("Trocar arena   \u2022   "+Ji[ss],s-39,85,463,56,()=>{mb((ss+1)%3),te.arena=ss,Ii()},!1,!0),ee(e?n.done:"Circuito de aros",r,110,49,ze,"left","italic 900"),ee(YC()+" / 30",Ct-96,65,28,Ve,"right"),ee("\u2605",Ct-69,65,31,Ve,"center"),e)zo?.available&&rt(xe?"Sair do VR e gravar replay":"Gravar replay",s,86,424,55,ZC,!1,!0),ee(sc(Mn)+"    /    "+t.name.toUpperCase(),r,199,23,Ye),Lp(r+42,296,n.stars,43),ee(Mr(n.time),r,407,70,ze,"left","italic 900"),ee(n.points+" pts    /    "+n.index+" de "+t.gates.length+" aros",r,482,28,Ve),ee(n.stars?n.fast?"Novo recorde de tempo!":"Percurso completo!":"Recomece no hangar para tentar novamente.",r,544,23,Ye),n.stars&&Mn<9&&rt("Pr\xF3xima fase",r,610,313,63,()=>Pp(Mn+1),!0),rt("Tentar de novo",r+(n.stars&&Mn<9?326:0),610,311,63,()=>Pp(Mn),!n.stars||Mn===9),rt("Percursos",s,610,424,63,()=>Op(Mn)),Mn===9&&n.stars&&ee("10 / 10   \u2022   Circuito completo",r+335,296,24,Ve);else{let u=(s-r-44)/2;_u.forEach((d,g)=>{let v=r+g%2*(u+12),p=173+Math.floor(g/2)*83,m=g===Mn,M=Js[g],y=!g||Js[g-1]?.stars,x=y&&Nn===Hn.length;y&&Hn.push({x:v,y:p,w:u,h:73,label:d.name,fn:()=>{Mn=g,Nn=f}}),Ce(v,p,u,73,x?"#225770":m?"#20435b":"#0c283bd9"),Ce(v,p,4,73,x?ze:m?Ve:y?Ye:"#315068"),ee(sc(g),v+16,p+25,21,y?Ve:os),ee(d.name,v+59,p+25,21,y?ze:os),y?(Lp(v+68,p+51,M?.stars||0,10),ee(M?Mr(M.time):"Sem tempo",v+u-16,p+51,16,Ye,"right")):ee("Conclua a fase "+sc(g-1),v+59,p+51,16,"#83a1b1")});let f=Hn.length;rt("Decolar   /   "+sc(Mn),s,610,424,63,()=>Pp(Mn),!0),rt("Voltar",r,610,194,63,uc),rt(zi[te.j]+"   \u2022   Trocar avi\xE3o",r+208,610,322,63,()=>Xp(te.j+1),!1,!0)}Ce(s,173,424,405,"#0b2c43f5"),ee(sc(Mn)+"   /   "+t.name,s+22,205,24,ze),ee(t.gates.length+" AROS    \u2022    "+(t.length/1e3).toFixed(1).replace(".",",")+" KM",s+22,238,16,Ye);let a=s+302,o=332;Rn(a,o,83,"#29526a",2),fn(a-83,o,a+83,o,"#1a415a"),fn(a,o-83,a,o+83,"#1a415a");let c=a,l=o+74;for(let u of t.gates){let f=a+u.x*.023,d=o+u.z*.023;fn(c,l,f,d,Ye,2.5),c=f,l=d}Rn(a,o+74,4,Ve,4),Rn(c,l,4,"#63ffc8",4),t.targets.forEach((u,f)=>{Lp(s+31,286+f*44,3-f,10),ee(Mr(u),s+108,286+f*44,20,ze)}),ee("Recorde   "+(i?Mr(i.time)+"   /   "+i.points+" pts":"\u2014"),s+22,445,20,Ve),fn(s+22,469,s+400,469,"#28536a");let h=n?.saved==="session"?"Salvo s\xF3 nesta sess\xE3o":Sp?zi[Sp.j]+"   /   "+Mr(Sp.time):"Conclua para gravar seu primeiro voo";rt("Fantasma   \u2022   "+(te.ghost?"Ligado":"Desligado"),s+20,480,384,50,()=>{te.ghost=!te.ghost,Ii()},te.ghost,!0),ee(h,s+212,554,18,Ye,"center"),e||ee("100 pts por aro   \u2022   150 pelo centro   \u2022   +10 por segundo restante",r,145,16,os)}function gb(n,e){let t=D.trial,i=t.course.gates[t.index];if(!i)return;let r=t.course.targets[2]-D.time,s=t.course.targets.findIndex(g=>g>=D.time-1e-7),a=$e(i).sub(n).applyQuaternion(qt(n).invert());e||a.applyQuaternion(No.quaternion.clone().invert()).sub(Bt.position).applyQuaternion(Bt.quaternion.clone().invert());let o=e?960*1.16/1.12:Ri/(2*Math.tan(Bt.fov*Math.PI/360)),c=a.x*o/Math.max(1,-a.z),l=-a.y*o/Math.max(1,-a.z);a.z>=0&&(c=a.x<0?-Ct:Ct,l=0);let h=Math.max(Math.abs(c)/(fe-80),Math.abs(l)/(bn-135),1),f=t.index===t.course.gates.length-1?"#67ffc3":Ve;if(h>1&&(le.save(),le.translate(fe+c/h,bn+l/h),le.rotate(Math.atan2(l,c)),le.beginPath(),le.moveTo(19,0),le.lineTo(-12,-14),le.lineTo(-5,0),le.lineTo(-12,14),le.closePath(),le.fillStyle=f,le.fill(),le.restore()),Ce(fe-290,20,580,62,"#041928e8"),ee("ARO  "+(t.index+1)+" / "+t.course.gates.length,fe-270,40,19,f),ee(Math.round(en(i,n))+" m",fe-270,64,19,ze),ee(Mr(D.time),fe,50,33,r<10?cc:ze,"center"),ee(t.points+" PTS",fe+267,40,19,Ve,"right"),Lp(fe+135,63,3-s,9),ee(Ra(t.course.targets[s]??0),fe+267,64,19,Ye,"right"),Ce(fe-290,82,580,4,"#316079"),Ce(fe-290,82,580*t.index/t.course.gates.length,4,f),D.time<1&&(ee(D.time<0?Math.ceil(-D.time):"V\xC1",fe,bn-85,57,Ve,"center"),ee(t.course.name.toUpperCase()+"   /   "+Ra(t.course.targets[2])+" PARA CONCLUIR",fe,119,20,ze,"center")),D.time-t.last<.85&&ee(t.bonus===150?"CENTRO   +150":"+100",fe,133,23,Ye,"center"),Bo&&D.time>=1){let g=t.delta,v=g==null?"FANTASMA   "+Mr(Bo.time):"FANTASMA   "+(g>0?"+":"\u2212")+Math.abs(g).toFixed(2).replace(".",",")+" s";Ce(fe-132,88,264,28,"#021523cc"),ee(v,fe,102,17,g>0?Ve:Ye,"center")}let d=e?478:Zs?.third??te.third?Ri-52:165;Ce(fe-147,d-17,294,34,"#031727df"),ee(Math.round(n.speed*3.6)+" km/h",fe-133,d,17,ze),ee("NITRO",fe-25,d,15,Ye),Ce(fe+38,d-3,95,6,"#476375"),Ce(fe+38,d-3,n.nitro*95,6,n.turbo?Ve:Ye),Rn(fe,bn,4,ze,2)}function jC(){if(as)return;let n=21,e=te.j;Ce(0,0,448,720,"#071927f8"),Ce(0,0,6,720,Ve),ee("T W I N   T A I L S    /    0"+(e+1),n,31,16,Ye),ee("HANGAR",n,82,55,ze,"left","italic 900"),zi.forEach((t,i)=>rt("0"+(i+1)+"     "+t,n,128+i*55,406,48,()=>Xp(i),i===e));for(let[t,i]of["KM/H","CASCO","ROLAGEM"].entries())ee(i,n+t*138,370,15,os),ee([Math.round(fo[e]*3.6),ma[e],xr[e]+"\xB0/s"][t],n+t*138,399,24);rt("Explorar hangar",n,433,406,56,()=>Su(!0),!0),rt("Experimentar cabine",n,498,406,47,()=>{Ks="jets",Lt("calibrate")}),rt("Confirmar",n,554,197,46,()=>Lt("home"),!1,!0),rt("Voltar",n+207,554,199,46,()=>Lt("home"),!1,!0),ee("Gatilho na base \u2022 segure e arraste para girar",n,627,17,Ye),ee("Esq. move    /    Dir. gira e muda a altura",n,657,17,ze),ee("X recentra    /    B ou Y volta ao painel",n,686,17,ze)}function JC(){if(Hn=[],xe&&ke("controls")){Ce(0,0,Ct,Ri,"#061828fa"),ee("COMO PILOTAR",56,53,38,ze,"left","italic 900"),ee(Jn?"ONLINE   /   VOO EM ANDAMENTO":D?"QUEST 3   /   PAUSA":"QUEST 3   /   HANGAR",1222,53,23,Ve,"right"),fn(56,91,1224,91,"#385267"),uv(le,Pi,te),fn(56,557,1224,557,"#385267"),ee(D?.trial?"Percurso de aros   /   Armas e persegui\xE7\xE3o desativadas":"M\xEDssil   /   A menos de 850 m, segure at\xE9 TRAVADO e solte.",56,597,23,ze),ee(te.tap?"Aproxime a m\xE3o e aperte a lateral para pegar ou soltar.":"Segure a lateral perto do manche ou da manete.",56,654,22,Ye),Ce(934,595,288,66,Ve),ee(Ks==="fly"?"Y    Retomar voo":"Y    Voltar",1078,628,25,Vo,"center");return}if(xe&&ke("jets"))return jC();let n=le.createLinearGradient(0,0,Ct,0);n.addColorStop(0,"#041425fc"),n.addColorStop(.33,"#062239e6"),n.addColorStop(.74,"#0d2d4612"),n.addColorStop(1,"#0d2d4600"),Ce(0,0,xe&&ke("home")?458:Ct,Ri,ke("home")||ke("jets")||ke("arenas")?n:xe?"#061828f5":"#061828ef");let e=56,t=Ct-56;if(ke("arenas"))return DC(e,t);if(ke("trials")||ke("finish"))return $C();if(ke("home")||ke("jets")){for(let h=0;h<3;h++)fn(e+9+h*11,48,e+h*11,63,Ve,6);if(ee("T W I N   T A I L S",e+48,57,16,ze),ke("home")?(ee("COROA",e-4,132,87,ze,"left","italic 1000"),ee("DO C\xC9U",e-4,209,83,Ve,"left","italic 1000"),xe?rt("Arenas  /  "+Ji[te.arena],e,245,332,46,cu,!1,!0):ee(Ji[te.arena].toUpperCase()+"    /    COMBATE A\xC9REO",e,276,16,Ye),[["Jogar",()=>Lt("play")],["Multiplayer",()=>Lt("online")],["Circuito de aros",()=>Op()],["Aeronaves",()=>Lt("jets")],["Treino livre",()=>{cu(),Fo="training"}],["Op\xE7\xF5es",()=>{Ks="home",Lt("options")}]].forEach(([h,u],f)=>rt(h,e,302+f*55,332,48,u,f===0)),xe||rt("Arenas   /   "+Ji[te.arena],t-485,482,485,54,cu,!1,!0),kp||xe?rt(xe?"Sair do VR":"Entrar em VR",e,639,332,47,eR,!0,!0):ee(Ir?"TOQUE    /    GAMEPAD":"MOUSE + TECLADO    /    GAMEPAD",e,662,16,os)):(ee("HANGAR",e,122,60,ze,"left","italic 900"),zi.forEach((h,u)=>rt("0"+(u+1)+"    "+h,e,190+u*72,339,61,()=>Xp(u),u===te.j)),rt("Experimentar cabine",e,510,339,56,()=>{Ks="jets",Lt("calibrate")}),rt("Confirmar",e,579,339,56,()=>Lt("home"),!0),rt("\u2039  Girar",t-283,88,130,46,()=>hc-=.55,!1,!0),rt("Girar  \u203A",t-140,88,140,46,()=>hc+=.55,!1,!0)),xe)return;Ce(t-485,549,485,132,"#061a2bee"),Ce(t-485,549,5,132,Ve);let l=te.j;ee("0"+(l+1)+"   /   "+zi[l].toUpperCase(),t-459,582,28,ze,"left","italic 900"),ee(["AGILIDADE","INTERCEPTA\xC7\xC3O","RESIST\xCANCIA","EQUIL\xCDBRIO"][l],t-20,582,15,Ye,"right"),["KM/H","CASCO","ROLAGEM"].forEach((h,u)=>{let f=t-458+u*150;ee(h,f,620,14,os),ee([fo[l]*3.6,ma[l],xr[l]+"\xB0/s"][u],f,652,25)}),xe||(Ce(t-177,35,177,35,"#071c2ddd"),ee("ALFA     /     0.20.5",t-88,53,16,ze,"center"));return}let i={play:"Escolha o combate",wait:"Conectando\u2026",pause:"Menu de voo",options:"Op\xE7\xF5es",online:"Multiplayer",room:"Sala  /  "+rn?.code,score:"Resultado",controls:"Como pilotar"}[dc];ee("TWIN TAILS     /     COROA DO C\xC9U",e,54,17,Ye),ee(i,e,116,52,ze,"left","italic 900");let r=(l,h,u,f=!1)=>rt(l,e,189+h*76,421,62,u,f),s=(l,h,u=os)=>ee(l,530,216+h*42,22,u),a=()=>S0({mode:Sa,shared:ac}),o=l=>{ac=l===1,Sa=["crown","crown","last","squad"][l]},c=Sa==="last"?2:Sa==="squad"?3:ac?1:0;if(ke("play")){r("Decolar",0,()=>xu(),!0),rt("Bots    /    "+(te.veteran?"Veterano":"Casual"),530,586,345,52,()=>{te.veteran=!te.veteran,Ii()},!1,!0);for(let[l,h]of["Coroa \u2022 5 min seguidos","Coroa \u2022 Tempo herdado","\xDAltimo Sobrevivente","Esquadr\xE3o"].entries())rt(h,e,261+l*54,421,47,()=>o(l),c===l,!0);r("Controles",3.9,()=>{Ks="play",Lt("controls")}),r("Arena   /   "+Ji[te.arena],4.8,cu),Sa==="squad"?(s("ESQUADR\xC3O    /    4 \xD7 4",0,Ve),s("Derrube todo o time rival antes que algu\xE9m volte.",1),s("Em 5 min, vence o time com mais abates.",2),s("\uFF0B  Aliado     \u2022     \u25C7  Rival     \u2022     Sem fogo amigo",3,Ye),s("Retorno em 5 s, depois +3 s por queda at\xE9 20 s.",5),s("Enquanto espera, acompanhe seus aliados.",6),s("Voc\xEA voa pelo time Azul no modo solo.",8,mi[0])):Sa==="last"?(s("\xDALTIMO SOBREVIVENTE    /    1 VIDA",0,Ve),s("Elimine os rivais e seja o \xFAltimo no ar.",1),s("O domo fecha com 3 min e 1 min restantes.",3,Ye),s("Fora dele, o casco perde resist\xEAncia.",4),s("Aos 5 min, vence quem estiver vivo com mais",6),s("abates. Desempate por casco e dist\xE2ncia ao centro.",7)):(s("01    Atravesse a coroa dourada.",0,Ve),s("02    Sobreviva at\xE9 o fim da contagem.",1,ze),s("03    O tiro fatal transfere a coroa.",2,ze),s(ac?"O pr\xF3ximo piloto herda o tempo restante.":"Cada roubo reinicia os cinco minutos.",4),s("Voc\xEA e 7 rivais \u2022 "+zi[te.j],6,Ye),s("Pegue caixas para obter armas e defesa.",7))}if(ke("online")&&(r("Criar sala",0,()=>z1(""),!0),r("Entrar  /  "+Sr.padEnd(4,"_"),1,()=>Sr.length===4?z1(Sr):Un("Digite os quatro caracteres")),r("Modo  /  "+a(),2,()=>o((c+1)%4)),r("Bots    /    "+(fu?te.veteran?"Veterano":"Casual":"N\xE3o"),3,()=>{fu?te.veteran?fu=!1:te.veteran=!0:(fu=!0,te.veteran=!1),Ii()}),r("Piloto    "+(Ys||"Autom\xE1tico"),4,()=>{xe?Ys=Pd[(Pd.indexOf(Ys)+1)%8]:(Ys=(prompt("Nome do piloto",Ys)??Ys).slice(0,14),localStorage.piloto=Ys)}),rt("Arena   /   "+Ji[te.arena],530,553,484,58,cu),s("C\xF3digo da sala",0,Ye),[..."0123456789ABCDEF","\u232B"].forEach((l,h)=>rt(l,530+h%6*82,255+Math.floor(h/6)*66,74,57,()=>Sr=l==="\u232B"?Sr.slice(0,-1):(Sr+l).slice(-4),!1,!0)),s("A primeira conex\xE3o pode demorar.",7)),ke("wait")&&s("Aguardando o servidor no Render\u2026",0),ke("room")&&(r(rn.host?"Iniciar partida":"Aguardando anfitri\xE3o",0,()=>rn.host&&Fp({start:!0}),rn.host),r("Copiar convite",1,()=>navigator.clipboard.writeText(location.href.split("?")[0]+"?sala="+rn.code).then(()=>Un("Convite copiado")).catch(()=>Un(rn.code))),s(S0(rn)+(rn.bots?"  \u2022  Bots "+(rn.veteran?"Veterano":"Casual"):"  \u2022  S\xF3 jogadores"),0,Ye),rn.mode==="squad"&&rn.myTeam!=null&&ee("SEU TIME  /  "+mr[rn.myTeam].toUpperCase(),e,512,25,mi[rn.myTeam]),ee("ARENA",e,401,17,Ye),ee(Ji[uo(rn.arena)],e,439,29,Ve),rn.players.forEach((l,h)=>s((rn.mode==="squad"?mr[h%2]:"0"+(h+1))+"     "+l,h+1,rn.mode==="squad"?mi[h%2]:ze))),ke("pause")){if(r("Continuar",0,db,!0),r("Ajustar assento",1,()=>Lt("calibrate")),r("Op\xE7\xF5es",2,()=>Lt("options")),r(xe?"Controles   /   Segure Y em voo":"Controles",3,()=>Lt("controls")),D.trial){r("Reiniciar no hangar",4,()=>Pp(Mn)),r("Percursos",5,()=>Op(Mn)),s(D.trial.course.name,0,Ve),s(D.trial.index+" aros   /   "+D.trial.points+" pontos",1),s("Voe pelo centro e ganhe 50 pontos extras.",3),s("Tempo limite   "+Mr(D.trial.course.targets[2]),4,Ye);return}r("Sair da partida",4,uc),s(Jn?"A partida online continua em andamento.":"Simula\xE7\xE3o pausada.",0,Ye),D.mode==="squad"&&s("Seu time  /  "+mr[D.teams[St]],4,mi[D.teams[St]]),s("Casco  "+Math.ceil(Ar().hp)+"     \u2022     Abates  "+Ar().kills,2)}if(ke("options")&&([["M\xFAsica","volume"],["Efeitos","effects"],["Motores","engines"],["Sensibilidade","sens"],["Inverter dire\xE7\xE3o Y","inv"],["M\xE3o esquerda","left"],["Reten\xE7\xE3o por clique","tap"],["Decolagem assistida","gasAuto"],["C\xE2mera externa","third"],["Suavizar curvas assistidas","soft"],["Rolagem livre","free"],["Resolu\xE7\xE3o","scale"],["Pular replay","noReplay"],...xe?[]:[["Desfoque no turbo","motion"]]].forEach(([h,u],f)=>{let d=te[u],g=typeof d=="number";if(["engines","effects","volume"].includes(u)){let v=e+f%2*536,p=155+Math.floor(f/2)*61,m=M=>{te[u]=ge(Math.round(te[u]*10)+M,0,10)/10,Ii()};Ce(v,p,516,55,"#102d41ef"),ee(h,v+18,p+24,19,ze),ee(Math.round(d*100)+"%",v+332,p+24,19,Ye,"right"),Ce(v+18,p+42,314,4,"#355569"),Ce(v+18,p+42,314*d,4,Ye),rt("\u2212",v+350,p,78,55,()=>m(-1),!1,!0),rt("+",v+438,p,78,55,()=>m(1),!1,!0);return}rt(h+"    "+(g?Math.round(d*100)+"%":d?"Sim":"N\xE3o"),e+f%2*536,155+Math.floor(f/2)*61,516,55,()=>{te[u]=g?u==="scale"?d>=1?.65:d<.8?.85:1:u==="sens"?d>=1.8?.6:d+.2:d>.95?0:d+.2:!d,u==="scale"&&bu(),Ii(),vu()},!1,!0)}),xe||rt("Luz e sombras    "+(te.cinema?te.ultra?"Ultra":"Cinema":"Leve"),e+315,619,390,55,()=>{te.cinema?te.ultra?te.ultra=te.cinema=!1:te.ultra=!0:te.cinema=!0,Ii()},!1,!0),rt("Controles",e+(xe?536:723),619,xe?516:329,55,()=>Lt("controls"),!1,!0)),ke("controls")&&["Mouse ou setas   /   inclinar e rolar      \u2022      W S   /   pot\xEAncia      \u2022      A D   /   leme","Clique esquerdo   /   atirar      \u2022      Direito   /   segurar para travar e soltar para lan\xE7ar","Espa\xE7o   /   utilit\xE1rio      \u2022      E   /   trocar caixa      \u2022      V   /   c\xE2mera      \u2022      Esc   /   menu","GameSir    \u2022    esquerdo pilota, direito ajusta pot\xEAncia e leme, LB olha ao redor.","RT atira, LT mira, RB usa o item, X troca, Y muda a c\xE2mera, Start abre o menu.","Perseguir e cancelar \u2022 T no teclado, B no GameSir ou SEGUIR na tela.","Toque    \u2022    arraste \xE0 esquerda para pilotar. Arraste a barra para ajustar pot\xEAncia.","Turbo \u2022 segure Shift, A no GameSir ou TURBO na tela. Solte para recarregar."].forEach((h,u)=>ee(h,e,214+u*54,23,u%3===0?Ye:ze)),ke("score")){let l=D.mode==="squad",h=l?(D.winner<0?"Empate":"Vit\xF3ria \u2022 "+mr[D.winner])+"    "+D.points.join(" \xD7 "):"Vit\xF3ria de "+D.planes[D.win].name;ee(h,e,177,29,Ve),D.mode&&ee(D.result,e+975,177,21,Ye,"right"),ee("PILOTO",e,229,20,Ye),(D.mode?[l?"TIME":"TEMPO","ABATES","ASSIST.","MORTES"]:["POSSE","ROUBOS","ABATES","MORTES"]).forEach((f,d)=>ee(f,e+[316,494,690,870][d],229,20,Ye)),D.planes.filter(f=>!f.out).sort(l?(f,d)=>D.teams[f.i]-D.teams[d.i]||d.kills-f.kills:D.mode?A0:(f,d)=>d.hold-f.hold).forEach((f,d)=>(D.mode?[f.name,l?mr[D.teams[f.i]]:Ra(Math.min(300,f.fell??D.time)),f.kills,f.assists,f.deaths]:[f.name,Ra(f.hold),f.steals,f.kills,f.deaths]).forEach((g,v)=>ee(g,e+[0,316,494,690,870][v],268+d*40,23,f.i===St?Ve:l?mi[D.teams[f.i]]:ze))),rt(Jn&&!rn.host?"Aguardar revanche":"Revanche",e+327,619,340,57,()=>Jn?rn.host&&Fp({start:!0}):xu(),!0)}ke("pause")||rt(ke("score")?"Hangar":"Voltar",e,619,296,57,sr)}var Pi=[],Tp=new th,QC=new _n(0,0,-1),Mu=!1,D1={};function eR(){if(xe)return jt.xr.getSession().end();if(!kp)return Un("Abra no navegador do Quest para entrar em VR");navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}).then(async n=>{n.addEventListener("end",()=>{Su(!1),$s.visible=!1,rs=null,du=!1,xe=!1,Bt.fov=72,Bt.updateProjectionMatrix(),oi.m.visible=!1,Gn.style.display="",Cr.position.set(0,0,0),Cr.rotation.set(0,0,0),Er(),bu()}),n.addEventListener("visibilitychange",()=>Er()),n.addEventListener("inputsourceschange",()=>Er()),Jt.rotation.set(0,0,0),await jt.xr.setSession(n),jt.xr.setFoveation(.65),xe=!0,Mu=!0,Gn.style.display="none",Lt("home"),jt.xr.getReferenceSpace()?.addEventListener("reset",()=>{Mu=!0,Er()})}).catch(()=>Un("N\xE3o foi poss\xEDvel abrir a sess\xE3o XR"))}for(let n=0;n<2;n++){let e=jt.xr.getControllerGrip(n),t=jt.xr.getController(n),i=yn(Jt),r=yn(Jt);Cr.add(e,t);let s=Vn(t,qM,qs(8257535),0,0,-.78,.002,.002,1.55),a=Vn(t,_p,qs(4456430),0,0,-1,.018,.018,.018);a.visible=!1;let o={pose:e,aim:t,glove:i,arm:r,laser:s,cursor:a,hold:!1,buttons:[],stick:!1};t.addEventListener("connected",c=>o.src=c.data),t.addEventListener("disconnected",()=>{o.src=null,o.hold=!1,o.trackStart=null,o.buttons=[],Er()}),Pi.push(o),i.visible=r.visible=!1}function tR(){if(!xe)return;let n=jt.xr.getFrame()?.getViewerPose(jt.xr.getReferenceSpace())?.transform;if(!n){Mu=!0;return}let e=new vn().setFromQuaternion(new Tt().copy(n.orientation),"YXZ");Cr.rotation.set(0,-e.y,0),Cr.position.copy(n.position).applyQuaternion(Cr.quaternion).negate(),Er()}function Ca(n){n.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,55)}var rs=null,du=!1;function nR(){let n=Pi.find(t=>t.src?.handedness==="left"&&t.aim.visible),e=n?.src.gamepad?.buttons[5]?.pressed;if(ke("controls")||du){let t=ke("controls")&&e&&rs===null;rs=e?-1:null;let i=!1;for(let r of Pi){r.laser.visible=r.cursor.visible=!1;let s=r.src?.gamepad;!s||!r.aim.visible||(r.buttons=s.buttons.map(a=>a.pressed),(s.buttons[0]?.value>.2||r.buttons[4]||r.src.handedness==="right"&&r.buttons[5]||Math.hypot(s.axes[2],s.axes[3])>.25)&&(i=!0))}return t?(Ca(n),sr(),du=i):du&&!i&&(du=!1),!0}if(e){if(hn()&&!Pe&&!as&&(rs??=n.buttons[5]?-1:performance.now(),rs>0&&performance.now()-rs>=600)){rs=-1,Ks="fly",Lt("controls"),Ca(n);for(let t of Pi)t.laser.visible=t.cursor.visible=!1;return!0}}else{let t=rs>0&&n&&hn();if(rs=null,t)return sr(),!0}return!1}function iR(n,e){if(!xe||(Mu&&jt.xr.getFrame()&&(Mu=!1,tR()),nR()))return;let t=!1,i=-1,r=0,s=0,a=0,o=0;$s.visible=!1;for(let c of Pi)c.cursor.visible=!1;for(let c of Pi){let l=c.src,h=l?.gamepad;if(!h||!c.aim.visible){Ea.release(c),c.trackStart=null,c.hold&&(n.cancel=!0),c.hold=!1,c.glove.visible=c.arm.visible=c.laser.visible=!1;continue}let u=l.handedness==="left",f=u===te.left,d=h.buttons.map(x=>x.pressed),g=x=>d[x]&&!c.buttons[x],v=V1(h.axes[2]),p=V1(h.axes[3]),m=as;m?g(5)?Su(!1):u?(r=v,s=p,g(4)&&Ea.reset()):(o=v,a=p):u&&g(5)&&rs===null&&sr(),hn()&&Pe?.watch&&u&&g(4)&&ea(-1),u&&hn()&&!Pe&&(n.turbo=!!d[4]);let M=ke("jets");if(c.laser.visible=(oi.m.visible||M)&&(!hn()||!!Pe),c.laser.visible){c.aim.updateWorldMatrix(!0,!1),oi.m.updateWorldMatrix(!0,!1);let x=c.aim.matrixWorld;Tp.ray.origin.setFromMatrixPosition(x),Tp.ray.direction.copy(QC).transformDirection(x);let T=!m&&oi.m.visible&&Tp.intersectObject(oi.m)[0],w=T?.uv,S=w?J1(w.x*1280,(1-w.y)*720):-1,A=w&&(M?w.x*1280<448:ke("home")?w.x*1280<458:!ke("calibrate")||w.x*1280<360),_=M?Ea.drag(c,d[0],g(0)&&!A,Tp.ray):null,b=A?T.distance:1.35;_?.holding||_?.over&&!A?(hc+=_.delta,_.holding&&g(0)&&Ca(c),$s.visible=!0,$s.material.color.set(_.holding?16760118:3603194),b=_.distance>0?Math.min(_.distance,38):1.35,c.cursor.visible=_.over,c.cursor.position.z=-b,c.cursor.scale.setScalar(Math.max(.014,b*.005))):S>=0&&(i=S,g(0)&&(Ca(c),yu(S))),c.laser.position.z=-b*.5,c.laser.scale.set(Math.max(.002,b*66e-5),Math.max(.002,b*66e-5),b),m||(Math.abs(p)>.6&&!c.scroll&&Bp(p>0?1:-1),c.scroll=Math.abs(p)>.6,!u&&g(4)&&!ke("calibrate")&&(hn()&&Pe?.watch?ea(1):yu(Nn<0?0:Nn)),!u&&g(5)&&sr())}let y=hn()&&!Pe||ke("calibrate");if(c.pose.visible||(c.hold=!1),y&&c.pose.visible){let x=c.pose.position.clone().applyQuaternion(Cr.quaternion).add(Cr.position).sub(Rr.position),T=f?rr:ko,w=f?new _n(0,.201,0).applyQuaternion(rr.quaternion).add(rr.position):ko.position.clone().add(new _n(0,.113,0)),S=c.pose.visible&&x.distanceTo(w)<.115;if(te.tap&&g(1)&&c.hold?(c.hold=!1,c.latched=!1):!c.hold&&S&&g(1)&&(c.hold=!0,c.pitch=rr.rotation.x/.46,c.roll=-rr.rotation.z/.46,c.latched=te.tap,c.start=x.clone(),c.val=f?[rr.rotation.z,rr.rotation.x]:[wn],Ca(c)),c.hold&&(!d[1]&&!c.latched||x.distanceTo(w)>.44)&&(c.hold=!1,Ca(c)),c.close=S,f)if(n.fire=d[0],c.hold){let A=x.sub(c.start),_=R=>Math.abs(R)<.04?0:Math.sign(R)*Math.pow((Math.abs(R)-.04)/.96,1.24),b=1-Math.exp(-e*30);c.roll=(c.roll||0)*(1-b)+b*_(ge(A.x*8*te.sens-c.val[0]/.46)),c.pitch=(c.pitch||0)*(1-b)+b*_(ge(A.z*8*te.sens+c.val[1]/.46)),n.roll=c.roll,n.pitch=c.pitch}else n.roll=v,n.pitch=p;else t=!0,n.aim=d[0]||h.buttons[0]?.value>.35,n.yaw=v,c.hold?wn=ge(c.val[0]+(c.start.z-x.z)*4.2,0,1):wn=ge(wn-p*e*.7,0,1);u||(n.use=d[4],hn()&&!Pe&&(g(5)&&(c.trackStart=it),c.trackStart!=null&&(n.swap=d[5]&&it-c.trackStart>=.38,d[5]||(it-c.trackStart<.38&&(Aa=!0),c.trackStart=null))))}c.buttons=d}as&&Ea.move(r,s,a,o,Bt.getWorldDirection(new _n),e),ke("jets")||($s.visible=!1),!t&&pu&&(n.cancel=!0),i>=0&&(Nn=i)}function rR(n,e){let t=Hp[te.j].userData.shadow,i=Wp[te.j].userData.shadow;t.value=i.value=0;for(let r of Pi){let s=r.src?.gamepad;if(!xe||!s||!r.pose.visible||!r.aim.visible||!(e||ke("home")||ke("jets"))){r.glove.visible=r.arm.visible=r.cursor.visible=!1,xe||(r.laser.visible=!1);continue}let a=r.src.handedness==="left",o=a?-1:1,c=a===te.left,l=f=>s.buttons[f]?.value??0,h=r.hold&&e,u=r.glove;if(u.visible=r.arm.visible=!0,h){let f=c?rr:ko;u.position.set(0,c?.201:.115,0).applyQuaternion(f.quaternion).add(f.position).add(Rr.position),u.quaternion.copy(f.quaternion),c||u.rotateZ(o*Math.PI/2),(c?t:i).value=1}else By(u,Cr,r.pose,r.aim,o);r.animate(o,l(0),l(1),s.buttons.slice(3).some(f=>f.touched)?1:0,h,!c,r.close&&e,n)}}function J1(n,e){return Hn.findIndex(t=>n>=t.x&&n<=t.x+t.w&&e>=t.y&&e<=t.y+t.h)}function Bp(n){Hn.length&&(Nn=(Nn+n+Hn.length)%Hn.length,cn(520,600,.06,.08))}var V1=n=>Math.abs(n||0)<.09?0:n;function sR(n){let e={roll:0,pitch:0,yaw:0,soft:te.soft,free:te.free,manual:!te.gasAuto};if(xe)iR(e,n);else{let t=[...navigator.getGamepads()].find(i=>i?.connected);if(t){let i=t.axes.map(V1),r=t.buttons.map(a=>a.pressed),s=a=>r[a]&&!D1[a];if(ls=!0,s(9)&&sr(),hn()&&Pe?.watch)(s(4)||s(14))&&ea(-1),(s(5)||s(15)||s(0))&&ea(1),s(1)&&sr();else if(!hn()||Pe){let a=r[13]||i[1]>.5||r[15]?1:r[12]||i[1]<-.5||r[14]?-1:0;a&&!D1.dir&&Bp(a),r.dir=a,s(0)&&yu(Nn<0?0:Nn),s(1)&&sr()}else e.roll=i[0],e.pitch=i[1],r[4]?(Qn=-i[2]*2,ei=-i[3]):(Qn=ei=0,e.yaw=i[2],wn-=i[3]*n*.68),e.turbo=r[0],e.fire=r[7],e.aim=r[6],e.use=r[5],e.swap=r[2],s(1)&&(Aa=!0),s(3)&&Q1();D1=r}else ls=!1;if(hn()){for(let i of Object.values(cs))i.k==="joy"?(e.roll=ge((i.x-i.a)/82),e.pitch=ge((i.y-i.b)/82)):i.k==="gas"?wn=ge((562-i.y)/250,0,1):i.k==="rudder"?e.yaw=ge((i.x-i.a)/85):i.k==="look"?(Qn=ge((i.x-i.a)/160)*2,ei=ge((i.y-i.b)/170)):e[i.k]=!0;e.turbo=!!(e.turbo||jn.ShiftLeft||jn.ShiftRight),e.fire=!!(e.fire||wu||jn.KeyF),e.aim=!!(e.aim||Vp),e.use=!!(e.use||jn.Space),e.swap=!!(e.swap||jn.KeyE),wn=ge(wn+((jn.KeyW||0)-(jn.KeyS||0))*n*.75,0,1),e.yaw=ge(e.yaw+(jn.KeyD||0)-(jn.KeyA||0)),e.pitch=ge(e.pitch+Tr.y+(jn.ArrowDown||0)-(jn.ArrowUp||0)),e.roll=ge(e.roll+Tr.x+(jn.ArrowRight||0)-(jn.ArrowLeft||0)),Tr.x*=Math.exp(-n*(te.free?10:2.8)),Tr.y*=Math.exp(-n*(te.free?10:2.8))}}if(e.gas=wn,te.inv&&(e.pitch*=-1),hn()&&Pe?.watch)return{cancel:!0,gas:te.gasAuto?.84:0};if(hn()&&D.trial)return Aa=!1,e.fire=e.aim=e.use=e.swap=!1,e;if(hn()&&!Pe&&!Ar().dead){let t=Ar(),i=oc.update(D,t,e,n,Aa);i&&Un(i),e.cancel&&(uu||(B1=0),uu=!0,t.lock=0,t.target=-1),uu&&(e.aim||(uu=!1),e.aim=!1,e.cancel=!0),e.use&&!Ep&&t.item<1&&Un(t.miss?"M\xEDssil \u2022 segure "+zp():"Sem item \u2022 colete uma caixa"),e.aim&&!pu&&!t.miss&&Un("Sem m\xEDssil \u2022 procure a caixa vermelha"),!e.aim&&pu&&t.miss&&t.lock<1&&!e.cancel&&!i&&Un(t.lock?"Segure at\xE9 completar o c\xEDrculo":"Mire em um rival a menos de 850 m"),pu=!!e.aim,e.use&&!Ep&&t.item>0&&(U1=it+.1),Ep=!!e.use,it<U1&&(e.use=!0)}return Aa=!1,e}function Q1(){te.third=!te.third,Ii()}addEventListener("keydown",n=>{if(nr.open){n.code==="Escape"&&(n.preventDefault(),nr.close());return}if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){sr();return}if(!hn()){ke("online")&&/^[a-f0-9]$/i.test(n.key)&&(Sr=(Sr+n.key.toUpperCase()).slice(-4)),n.code==="Backspace"&&(Sr=Sr.slice(0,-1)),["ArrowUp","ArrowLeft"].includes(n.code)&&Bp(-1),["ArrowDown","ArrowRight"].includes(n.code)&&Bp(1),n.code==="Enter"&&yu(Nn<0?0:Nn);return}if(Pe?.watch){(n.code==="ArrowLeft"||n.code==="KeyA")&&ea(-1),(n.code==="ArrowRight"||n.code==="KeyD"||n.code==="Enter")&&ea(1);return}Pe&&n.code==="Enter"&&!n.repeat&&it-Pe.start>.48&&(Pe.skip=!0),!xe&&!n.repeat&&n.code==="KeyT"&&(Aa=!0),!xe&&n.code==="KeyV"&&Q1(),!xe&&n.code==="KeyC"&&(Qn=ei=0),jn[n.code]=1,n.altKey&&(js=!0)}});addEventListener("keyup",n=>{jn[n.code]=0,!n.altKey&&js&&(js=!1,Qn=ei=0)});addEventListener("blur",()=>{Er(),jn={},cs={},Tr={x:0,y:0}});Gn.oncontextmenu=n=>n.preventDefault();var vb=n=>{let e=hn()?1:Math.max(1,1220/Gn.width);return[n.clientX/innerWidth*Gn.width*e,n.clientY/innerHeight*720*e]};Gn.onpointerdown=n=>{gp();let[e,t]=vb(n),i=J1(e,t);if(Ir&&!xe&&!document.fullscreenElement&&(!kp||!ke("home"))&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),i>=0){yu(i);return}if(!(!hn()||Pe?.watch))if(n.pointerType==="touch"){if(Gn.setPointerCapture(n.pointerId),!D.trial&&Math.hypot(e-(Ct-236),t-290)<54){Aa=!0;return}let r=e<113?"gas":e<fe?"joy":Math.hypot(e-(Ct-96),t-290)<62?"turbo":D.trial?"rudder":e>Ct-180&&t>487?"fire":e>Ct-318&&t>488?"aim":e>Ct-165&&t>350?"use":e>Ct-319&&t>350?"swap":"look";cs[n.pointerId]={k:r,x:e,y:t,a:e,b:t}}else document.pointerLockElement||Gn.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(wu=!0),n.button===2&&(Vp=!0)};Gn.onpointermove=n=>{let[e,t]=vb(n),i=cs[n.pointerId];if(i){i.x=e,i.y=t;return}if(!hn()){Nn=J1(e,t),Gn.style.cursor=Nn>=0?"pointer":"default";return}n.pointerType!=="touch"&&(js?(Qn=ge(Qn-n.movementX*.005,-2.55,2.55),ei=ge(ei-n.movementY*.005)):(document.pointerLockElement||wu)&&(Tr.x=ge(Tr.x+n.movementX*.013*te.sens),Tr.y=ge(Tr.y+n.movementY*.013*te.sens)))};Gn.onpointerup=Gn.onpointercancel=n=>{cs[n.pointerId]?.k==="look"&&(Qn=ei=0),delete cs[n.pointerId],n.button===0&&(wu=!1),n.button===2&&(Vp=!1)};function aR(){Hn=[];let n=te.seat[te.j];for(let[e,t,i]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"],[3,"h","Manche \u2195"],[4,"d","Manche \u2194"]]){let r=100+e*74;Ce(28,r,314,64,"#081f30ed"),ee(i,42,r+32,19),ee(Math.round((n[t]||0)*100)+" cm",208,r+32,16,Ye,"right");for(let s of[-1,1])rt(s>0?"+":"\u2212",219+(s+1)*30,r+5,54,54,()=>{n[t]=ge((n[t]||0)+.01*s,-.14,.14),vu(),Ii()},!1,!0)}rt("Restaurar ajustes da cabine",28,487,314,46,()=>{te.seat[te.j]={},Ii(),vu()},!1,!0),ee("Quest \u2022 centraliza\xE7\xE3o pelo sistema",28,550,15,os),rt("Concluir",28,565,314,58,()=>Lt(Ks),!0)}function Ra(n){return Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0")}var jM=0;function oR(n){le=KM.x;let e=n.j,t=["#72dbff","#ff654a","#ffd04b","#38fdd2"][e],i=["#081c32","#210e1a","#18160c","#021e22"][e];Ce(0,0,960,248,i);let r=480,s=124,a=D?.trial,o=n.nitro,c=["KM/H","ALT M",a?"AROS":"CASCO",a?"SEG":"CALOR"];for(let l=0;l<4;l++){let h=l<2?17:672,u=l%2?122:10,f=[n.speed*3.6,Math.max(0,n.y-Cn(n.x,n.z,D?.arena)),a?a.index:n.hp,a?Math.ceil(a.course.targets[2]-Math.max(0,D.time)):100*n.heat][l],d=ge(f/[fo[e]*3.6,1500,a?a.course.gates.length:ma[e],a?a.course.targets[2]:100][l],0,1),g=a?l===3&&f<10?cc:t:l===3&&d>.78||l===2&&d<.3?cc:t;if(e===2){let v=l<2?1:-1,p=h+(l<2?41:222),m=u+52,M=2.4+4.62*d;Ce(h,u,270,104,"#070805"),Rn(p,m,36,"#5e4b2f",7,2.4,7.02),Rn(p,m,36,g,7,2.4,M),fn(p,m,p+Math.cos(M)*27,m+Math.sin(M)*27,ze,4),ee(c[l],p+v*(l===3?77:103),m-26,21,g,"center"),ee(Math.round(f),p+v*(l===3?76:103),m+18,48,ze,"center",900,"monospace")}else{let v=l===3?39:8;if(e===3){let p=l<2?1:-1;fn(h+139-p*119,u+77,h+139+p*119,u+77,"#24545c",5),fn(h+139-p*119,u+77,h+139-p*119+p*238*d,u+77,g,7),Rn(h+139-p*119+p*238*d,u+77,8,ze,4)}else if(e===1){for(let p=0;p<16;p++)fn(h+v+4+p*14,u+86,h+v+13+p*14,u+68,p<Math.round(16*d)?g:"#562733",8);Ce(h+v,u+14,4,37,g)}else{Ce(h,u,271,99,"#000711aa"),Ce(h+v,u+73,218,10,"#23405c"),Ce(h+v,u+73,218*d,10,g);for(let p=0;p<=10;p++)Ce(h+v+21.8*p,u+70,2,16,ze)}ee(c[l],h+v+9,u+33,24,g),ee(Math.round(f),h+261,u+33,51,ze,"right",900,"monospace")}}for(let l of[-1,1]){let h=r+l*151;if(e===2||e===0){Rn(h,121,28,"#627381",4),Rn(h,121,25,t,5,2.35,2.36+(l<0?wn:o)*4.72);let u=2.35+(l<0?wn:o)*4.72;fn(h,121,h+20*Math.cos(u),121+20*Math.sin(u),ze,4)}else for(let u=0;u<13;u++)Ce(h-10,190-u*12,20,8,u<(l<0?wn:o)*13?t:"#48535d");ee(l<0?"POT":"NITRO",h,30,l<0?20:15,t,"center"),ee(Math.round((l<0?wn:o)*100),h,215,22,ze,"center")}for(let l of[48,86,113])Rn(r,s,l,t+"76",2);for(let l=0;l<32;l++){let h=l*En/32,u=Math.sin(h),f=-Math.cos(h);fn(r+u*105,s+f*105,r+u*112,s+f*112,t,2)}if(fn(r-111,s,r+111,s,t+"65"),fn(r,s-111,r,s+111,t+"65"),ee("\u25B2",r,s,28,ze,"center"),D)for(let l of D.trial?D.trial.course.gates.slice(D.trial.index,D.trial.index+3):[...D.planes,...!D.mode&&D.king<0?[D.crown]:[]]){if(n.i===l.i||l.out||l.dead)continue;let h=$e(l).sub(n).applyAxisAngle(new _n(0,1,0),-n.yaw);h.y=0,h.multiplyScalar(.052).clampLength(0,107);let u=D.trial?l===D.trial.course.gates[D.trial.index]:l.i===D.king||l.i===void 0;Rn(r+h.x,s+h.z,u?10:6,u?Ve:D.trial?Ye:D.mode==="squad"?mi[D.teams[l.i]]:cc,6)}KM.tex.needsUpdate=!0}function zp(){return xe?te.left?"GAT. DIR.":"GAT. ESQ.":Ir&&!ls?"SEGURE":ls?"LT":"MOUSE DIR."}var lR=Array.from({length:8},()=>({until:0}));function G1(n,e,t,i){let r=lR[e.i];return r?((r.until<=it||r.arena!==i||Math.abs(t-r.time)>.15||Math.abs(n.x-r.x)+Math.abs(n.z-r.z)+Math.abs(n.y-r.y)>32||Math.abs(e.x-r.ax)+Math.abs(e.y-r.ay)+Math.abs(e.z-r.az)>32)&&(r.arena=i,r.time=t,r.until=it+.064,r.x=n.x,r.y=n.y,r.z=n.z,r.ax=e.x,r.ay=e.y,r.az=e.z,r.value=Wr(n,e,t,i)),r.value):Wr(n,e,t,i)}function Ta(n,e,t,i,r,s="center"){le.font="800 "+i+"px Arial",le.textAlign=s,le.textBaseline="middle",le.strokeStyle="#03121edb",le.lineWidth=3,le.lineJoin="round",le.strokeText(n,e,t),le.fillStyle=r,le.fillText(n,e,t)}var H1="",JM=0;function cR(n,e){let t=D.mode==="squad",i=D.teams?.[St],r=t?D.points.join("/"):D.mode==="last"?D.planes.filter(ji).length:D.king;r!==H1&&(H1=r,JM=it+2.2);let s=Math.max(ge((JM-it)*2,0,1),ge(3-n.age,0,1),ge(11-D.left,0,1));if(le.save(),le.globalAlpha=.26+.34*s,Ce(fe-224,9,448,40,Vo),le.globalAlpha=.89+.11*s,t){for(let a of[i,1-i]){let o=a===i,c=fe+(o?-213:63),l=mi[a];Ta((o?"VOC\xCA \u2022 ":"")+mr[a].toUpperCase(),c,26,o?16:17,l,"left"),Ta(D.points[a],c+(o?175:149),26,21,ze,"right");let h=0;for(let u of D.planes)D.teams[u.i]===a&&(Ce(c+h*32,41,27,3,ji(u)?l:"#041526aa"),h++)}Ta(Ra(D.left),fe+5,29,23,D.left<=10?Ve:ze)}else Ta(D.mode==="last"?r+" NO AR  /  "+Math.ceil(D.radius)+" m":e,fe-191,29,20,D.mode==="last"?Ye:Ve,"left"),Ta(Ra(D.left),fe+191,29,23,ze,"right"),D.mode==="last"&&Ce(fe-224,47,448*D.radius/4e3,2,Ve);le.restore()}function QM(n,e){if(D.trial)return gb(n,e);let t=D.king===St,i=D.planes[D.king]||D.crown,r=en(i,n),s=fe,a=e||!te.third?bn:bn-66;e||(le.shadowColor="#00111e",le.shadowBlur=5),Rn(s,a,19,Ye,2),Rn(s,a,2,ze);for(let x of[-1,1])fn(s+x*12,a,s+x*31,a,Ye,2);if(n.vx!=null&&n.speed>15&&!js&&!ei&&!Qn){let x=H0(n).applyQuaternion(qt(n).invert());e||x.applyQuaternion(No.quaternion.clone().invert()).applyQuaternion(Bt.quaternion.clone().invert());let T=e?994:Ri/(2*Math.tan(Bt.fov*Math.PI/360));if(x.z<-.5){let w=fe-T*x.x/x.z,S=bn+T*x.y/x.z;if(Math.hypot(w-s,S-a)>27&&S>95&&S<Ri-82){Rn(w,S,7,Ve,2);for(let A of[-1,1])fn(w+A*7,S,w+A*16,S,Ve,2);fn(w,S-7,w,S-13,Ve,2)}}Math.abs(n.load-1)>.35&&ee(n.load.toFixed(1)+" G",s+52,a-36,16,Ve)}if(n.wx!=null&&!n.dead&&n.age>3&&!D.trial){let x=new _n(n.wx,n.wy,n.wz).applyQuaternion(qt(n).invert()).x;if(Math.abs(x)>1.5||n.wake>.3||n.wy>1.6){let T=n.wake>.3?"ESTEIRA":n.wy>1.6?"CORRENTE \u2191":"VENTO "+(x<0?"\u2190 ":"\u2192 ")+Math.round(Math.abs(x)*3.6)+" km/h";ee(T,s,a+53,15,n.wake>.3?Ve:ze,"center")}}if(Dp.aim&&n.miss){let x=n.lock>=1?"TRAVADO \u2022 SOLTE PARA LAN\xC7AR":n.lock?"SEGURE \u2022 "+Math.floor(n.lock*100)+"%":oc.id>=0&&en(n,D.planes[oc.id])>=850?"APROXIME-SE \u2022 850 m":"ALINHE A MIRA \u2022 AT\xC9 850 m";Ce(s-173,a+44,346,33,"#03162bea"),ee(x,s,a+61,19,n.lock>=1?Ve:ze,"center")}if(n.lock&&Rn(s,a,36,Ve,5,-Math.PI/2,-Math.PI/2+En*n.lock),e||!js&&!ei&&!Qn){le.save(),le.translate(s,a),le.globalAlpha*=ge(Math.cos(n.pitch)*4,0,1),le.rotate(-n.bank);let x=ge(n.pitch*145,-108,108);for(let T of[-1,1]){fn(T*52,x,T*121,x,"#85fff5c9",1.5),fn(T*121,x,T*121,x+7,"#85fff5c9",1.5);for(let w=-1;w<=1;w+=2)fn(T*73,x+35*w,T*91,x+35*w,"#85fff5aa",1.5)}le.restore()}let o=t?"VOC\xCA \xC9 O REI":D.king<0?"COROA LIVRE":i.name.toUpperCase(),c=e&&xe;if(c)cR(n,o);else{if(Ce(fe-189,18,378,56,"#041b2ce6"),D.mode==="squad"){let x=D.teams[St];for(let[T,w]of[x,1-x].entries()){let S=fe-175+T*121;T||Ce(S-7,22,115,48,mi[w]);let A=T?mi[w]:Vo;ee(T?"RIVAL":"SEU TIME",S,32,13,A),ee(mr[w].toUpperCase(),S,49,16,A),ee(D.points[w],S+100,43,19,A,"right");let _=0;for(let b of D.planes)D.teams[b.i]===w&&(Ce(S+_*25,61,21,4,ji(b)?A:T?"#546271":"#ffffff55"),_++)}}else D.mode==="last"?(ee(D.planes.filter(ji).length+" NO AR  /  "+Math.ceil(D.radius)+" m",fe-171,47,21,Ye),Ce(fe-189,71,378*D.radius/4e3,3,Ve)):ee(o,fe-173,47,22,Ve);ee(Ra(D.left),fe+167,47,30,ze,"right")}let l=D.planes[oc.id],h=(x,T,w)=>{if(!T&&x.j!=null&&G1(n,x,D.time,D.arena))return;let S=$e(x).sub(n).applyQuaternion(qt(n).invert());e||S.applyQuaternion(No.quaternion.clone().invert()).sub(Bt.position).applyQuaternion(Bt.quaternion.clone().invert());let A=e?960*1.16/1.12:Ri/(2*Math.tan(Bt.fov*Math.PI/360)),_=S.x*A/Math.max(1,-S.z),b=-S.y*A/Math.max(1,-S.z);if(S.z>=0&&!T&&D.mode)return;S.z>=0&&T&&(_=(S.x>=0?1:-1)*Ct,b=Ri*.4);let R=Math.max(Math.abs(_)/(fe-76),Math.abs(b)/(bn-110),1);if(R>1&&!T)return;let B=fe+_/R,U=bn+b/R,F=D.mode==="squad"&&x.j!=null?mi[D.teams[x.i]]:x===l?"#66ffad":T?Ve:x.type!==void 0?Ye:cc;if(R>1)le.save(),le.translate(B,U),le.rotate(Math.atan2(b,_)),le.fillStyle=Ve,le.beginPath(),le.moveTo(16,0),le.lineTo(-11,-11),le.lineTo(-5,0),le.lineTo(-11,11),le.fill(),le.restore();else{let W=T?20:13;for(let V of[-1,1])fn(B+V*W,U-8,B+V*W,U+8,F,2),fn(B+V*W,U-8,B+V*(W-6),U-8,F,2)}if(D.mode==="squad"&&x.j!=null&&R<=1){let W=gr(D,n,x);if(Ce(B-11,U-34,22,21,"#041929dd"),ee(W?"+":"\u25C7",B,U-23,21,F,"center"),w&&U>130){le.font="750 16px Arial";let V=le.measureText(w).width+14;Ce(B-V/2,U-59,V,23,"#041929db"),ee(w,B,U-47,16,F,"center")}return}w&&ee(w,B,U-27,18,F,"center")};if(D.time>1)for(let x of D.boxes)!x.cd&&en(x,n)<475&&Zn(n).dot($e(x).sub(n).normalize())>.86&&h(x,!1,yh[x.type]);if(D.mode==="last"&&Us(n)>D.radius*.83&&h({x:0,y:Math.min(450,D.radius*.38),z:0},!0,"CENTRO"),!D.mode&&!t&&D.time>1&&i!==l&&h(i,!0,Math.round(r)+" m"),l){h(l,!0,"");let x=e?147:182;Ce(fe-222,x-17,444,34,"#041b2cee"),ee("SEGUINDO  \u2022  "+l.name+"  \u2022  "+Math.round(en(n,l))+" m",fe,x,20,"#66ffad","center")}if(!js&&!ei&&!Qn){let x=.91,T=l;if(!l){for(let w of D.planes)if(!w.dead&&!w.out&&w!==n&&!gr(D,n,w)&&en(w,n)<1040){let S=Zn(n).dot($e(w).sub(n).normalize());S>x&&(T=w,x=S)}}if(T&&!G1(n,T,D.time,D.arena)){let w=$e(T).sub(n).addScaledVector(po(T),en(T,n)/Ld(n.speed)).applyQuaternion(qt(n).invert());e||w.sub(Bt.position).applyQuaternion(Bt.quaternion.clone().invert());let S=e?994:Ri/(2*Math.tan(Bt.fov*Math.PI/360));if(w.z<0){let A=fe-w.x*S/w.z,_=bn+w.y*S/w.z;Rn(A,_,8,"#f8ffbe",2),Rn(A,_,2,"#f8ffbe")}}}for(let x of D.planes)!x.out&&!x.dead&&x!==l&&x.i!==St&&x.i!==D.king&&en(x,n)<(D.mode==="squad"?8e3:1800)&&h(x,!1,en(x,n)<700?x.name:"");let u=D.shots.some(x=>x.target===St)?"\u26A0 M\xCDSSIL":n.hot?"RESFRIANDO":D.mode==="last"&&Us(n)>D.radius?"FORA DO DOMO \u2022 VOLTE AO CENTRO":D.mode==="last"&&(D.left>180&&D.left<=190||D.left>60&&D.left<=70)?"DOMO FECHA EM "+Math.ceil(D.left-(D.left>180?180:60))+" s":D.mode==="last"&&Us(n)>D.radius*.88?"LIMITE DO DOMO":$e(n).length()>3510?"DOMO \u2022 RETORNE":n.shield?"ESCUDO":n.boost?"IMPULSO":n.heal?"REPARANDO":n.stall&&!n.dead?"ESTOL \u2022 ALIVIE E ACELERE":n.speed<46&&n.age>5?"ACELERE":n.protect?"PROTE\xC7\xC3O DE SA\xCDDA":"";u&&ee(u,fe,e?106:145,21,n.protect?Ye:cc,"center");let f=e?435:te.third?Ri-48:105,d=xe?"A":Ir&&!ls?"ITEM":ls?"RB":"ESPA\xC7O",g=n.item>0?yh[n.item].toUpperCase():"SEM ITEM",v=n.miss?"M\xCDSSIL \xD71":"SEM M\xCDSSIL";for(let[x,T,w,S]of[[fe-143,d,g,n.item>0],[fe+143,zp(),v,!!n.miss]]){if(c){if(S){le.save();let _=T+"  \u2022  "+w;le.font="800 18px Arial";let b=le.measureText(_).width+26;Ce(x-b/2,f-16,b,32,"#03172948"),Ta(_,x,f,18,x<fe?Ye:Ve),le.restore()}continue}let A=S?x<fe?Ye:Ve:os;Ce(x-139,f-22,278,44,"#031729ec"),Ce(x-139,f-22,4,44,A),ee(T+"  \u2022  "+w,x,f,e?20:17,A,"center")}e||te.third&&(Ce(19,21,272,103,"#061929dc"),ee(Math.round(n.speed*3.6)+" km/h",35,49,26),ee(Math.round(n.hp)+" HP",275,49,21,Ye,"right"),ee("ALT "+Math.round(n.y)+" m",35,85,19,os),ee("POT "+Math.round(wn*100)+"%",275,85,19,ze,"right"),Ce(35,105,n.heat*241,6,Ve));let p=ge(n.nitro??1,0,1),m=n.turbo?Ve:Ye,M=e?fe-120:30,y=e?486:te.third?150:54;if(c?(n.turbo||n.exhausted||p<.999)&&(le.save(),Ce(fe-80,y-3,160,6,"#04152680"),Ce(fe-80,y-3,160*p,6,m),n.exhausted&&Ta("SOLTE",fe,y-17,16,Ve),le.restore()):(Ce(M-10,y-18,234,36,"#051b30dd"),ee(n.turbo?"TURBO":n.exhausted?"SOLTE":"NITRO",M,y,17,m),Ce(M+72,y-4,143,8,"#375267"),Ce(M+72,y-4,143*p,8,m)),D.mode==="squad"&&(D.time<1||n.age<2.5)){let x=D.teams[St];c?(le.save(),le.globalAlpha=ge((2.5-n.age)*1.6,0,1),Ta("VOC\xCA \xC9 DO TIME "+mr[x].toUpperCase(),fe,bn-144,23,mi[x]),le.restore()):(Ce(fe-194,bn-168,388,48,mi[x]),ee("VOC\xCA \xC9 DO TIME "+mr[x].toUpperCase(),fe,bn-144,23,Vo,"center"))}D.time<1&&ee(D.time<0?Math.ceil(-D.time):"V\xC1",fe,bn-90,62,Ve,"center"),xe&&D.time<0&&ee("Grip para pegar \u2022 X ativa o turbo \u2022 Y abre o menu",fe,bn+75,19,ze,"center"),!l&&D.training&&D.time<15&&D.time>1&&ee(D.time<4?"TREINO  \u2022  ACELERE E PUXE PARA SUBIR":D.time<9?"ATRAVESSE O ALVO DOURADO":xe?"B PERSEGUE  \u2022  SEGURE "+zp()+" AT\xC9 TRAVAR E SOLTE":"SIGA OS RIVAIS E DISPARE",fe,180,19,ze,"center"),e||(le.shadowBlur=0)}function hR(){if(Hn=[],Ir&&!ls){let n=Object.values(cs).find(i=>i.k==="joy"),e=n?.a||225,t=n?.b||549;Rn(e,t,84,"#eaffff88",4),Rn(e+(n?ge((n.x-e)/82)*82:0),t+(n?ge((n.y-t)/82)*82:0),31,"#b5efffab",12),Ce(37,312,34,250,"#041323a1"),Ce(42,562-250*wn,24,wn*250,Ye),ee("POT",54,288,17,ze,"center"),D.trial&&ee("\u2039   LEME   \u203A",Ct-137,533,21,ze,"center");for(let[i,r,s,a]of[[oc.id>=0?"SOLTAR":"SEGUIR",Ct-236,290,48],["TURBO",Ct-96,290,50],["FOGO",Ct-95,568,72],["M\xCDSSIL",Ct-240,562,57],["ITEM",Ct-94,415,52],["TROCAR",Ct-236,415,47]]){if(D.trial&&i!=="TURBO")continue;let o=Object.values(cs).some(c=>c.k==={TURBO:"turbo",FOGO:"fire",ITEM:"use",M\u00CDSSIL:"aim",TROCAR:"swap"}[i]);i==="SOLTAR"&&(o=!0),le.fillStyle=o?"#ffce4dc0":"#051a2eb5",le.beginPath(),le.arc(r,s,a,0,En),le.fill(),Rn(r,s,a,o?Ve:"#e1faffbb",3),ee(i,r,s,18,o?Vo:ze,"center")}}rt("II",Ct-81,18,61,48,sr,!1,!0),rt("CAM",Ct-151,18,59,48,Q1,!1,!0)}var xb=new Ti(960,540),W1=Vn(Jt,new an(2.34,1.316),new At({map:xb.texture}),0,0,-1.66),ir=new Sn(58,16/9,.2,15e3);W1.visible=!1;var Ap=0;function uR(n){D.shots.some(e=>e.target===St)&&it>Ap&&(cn(1220,870,.18,.29,"square"),Ap=it+.43),n.y<Cn(n.x,n.z,D?.arena)+65&&n.pitch<-.1&&it>Ap&&(cn(660,340,.26,.22),Ap=it+.47),!D.mode&&(D.time>=O1+.048||n.dead)&&!Pe&&(O1=D.time,Oo.push({t:D.time,planes:D.planes.map(e=>({...e})),shots:D.shots.map(e=>({...e}))}),Oo.length>75&&Oo.shift()),n.dead&&!Pe&&!D.events.some(e=>e.t==="death"&&e.i===St&&e.id>Rp)&&eb({...$e(n),i:St,k:-1,extra:"Impacto"});for(let e of D.events)if(e.id>Rp){Rp=e.id;let t=e.i===St;e.t==="death"&&(t?n.dead&&!Pe&&eb(e):(Np(e),en(n,e)<900&&cn(740,51,1.4,.65,"noise")),e.k===St&&Un("Abate  \u2022  "+D.planes[e.i].name)),e.t==="hit"&&((!t||!xe&&te.third)&&(Np(e,.19),Y1.impact(e,it)),t?(cn(95,25,.3,.24,"square"),ob=it+.13):e.k===St&&cn(1250,1850,.04,.12)),e.t==="crown"&&(Un(t?"Coroa capturada":D.planes[e.i].name+" pegou a coroa"),cn(370,1100,.6,.26)),(e.t==="use"||e.t==="item")&&t&&(Un(e.t==="use"?yh[e.k]+" ativado":e.k===0?"M\xEDssil \u2022 segure "+zp()+" e solte":yh[e.k]+" equipado"),cn(470,1450,.33,.2)),e.t==="missile"&&t&&Un("M\xEDssil lan\xE7ado"),e.t==="missile"&&e.k===St&&cn(1480,430,.71,.48,"square")}!n.dead&&Pe&&(Pe.watch&&(Hn=[],Nn=-1,jn={},Tr={x:0,y:0},cs={}),Pe=null,Qs=[],Wi=9,wn=te.gasAuto?.84:0,ei=Qn=0,Er())}function eb(n){D.mode?(Pe={watch:!0,start:it,id:-1},Nn=-1,document.exitPointerLock?.()):Pe={start:it,e:n,frames:Oo.slice(),boom:!1,skip:te.noReplay},Oo=[],Qs=[],Wi=9,Er(),ei=Qn=0,cn(440,30,.65,.93,"noise")}function X1(n,e,t){let i=$e(n),r=Zn(n).negate(),s=new _n(-r.z,0,r.x);s.length()<.1&&s.set(1,0,0),s.normalize();let a=new _n(0,1,0);for(let o of[e,e*.6,12])for(let c of[.72,-.72,0,1.6,-1.6,3,-3]){let l=r.clone().addScaledVector(s,c).addScaledVector(a,.34).normalize().multiplyScalar(o).add(i);if(l.y=Math.max(Cn(l.x,l.z,D.arena)+5,l.y),!Os(l,t,D.arena)&&vr(l,i,t,D.arena))return l}return i.addScaledVector(a,e)}function ea(n){if(!Pe?.watch)return;let e=T0(D,St);if(!e.length)return;let t=e.findIndex(i=>i.i===Pe.id);Pe.id=e[t<0?0:(t+n+e.length)%e.length].i}function fR(n){ea(0);let e=D.planes[Pe.id];if(!e)return D;let t=Zn(e).multiplyScalar(-24);t.y+=7;let i=$e(e).add(t);return(!vr(i,e,n,D.arena)||Os(i,n,D.arena))&&i.copy(X1(e,24,n)),ir.position.copy(i),ir.lookAt($e(e).addScaledVector(Zn(e),12)),D}function dR(n){Hn=[];let e=D.planes[Pe.id],t=D.mode==="squad",i=t?mi[D.teams[St]]:Ve;Ce(fe-281,23,562,65,"#031728eb"),Ce(fe-281,23,4,65,i),ee(t?"SEU TIME \u2022 "+mr[D.teams[St]].toUpperCase()+"   /   "+D.points[D.teams[St]]+" \xD7 "+D.points[1-D.teams[St]]:D.planes.filter(ji).length+" NO AR",fe-265,55,16,i),ee(t?"RETORNO EM "+Math.ceil(n.dead)+" s":"ELIMINADO",fe+66,55,19,ze,"center"),ee(Ra(D.left),fe+255,55,23,ze,"right"),Ce(fe-155,585,310,68,"#031728ed"),ee(e?.name??"Aguardando",fe,607,22,i,"center"),ee(e?zi[e.j]+"   /   "+Math.ceil(e.hp)+" HP":"",fe,634,16,ze,"center"),T0(D,St).length>1&&(rt("\u2039  Anterior",fe-294,585,136,68,()=>ea(-1),!1,!0),rt("Pr\xF3ximo  \u203A",fe+158,585,136,68,()=>ea(1),!1,!0),ee(xe?"X   /   A":ls?"LB   /   RB":Ir?"Toque para trocar":"\u2190   /   \u2192",fe,679,17,ze,"center")),rt("II",Ct-74,20,54,52,sr,!1,!0)}function pR(){let{frames:n,e,start:t}=Pe,i=Math.max(it-t,5-Ar().dead),r=n.length-1;if(r<0)return D;let s=n[r].t,a=Math.max(n[0].t,s-Math.max(0,2.65-i)**1.65*.52),o=r;for(;o>0&&n[o-1].t>=a;)o--;let c=n[Math.max(o-1,0)],l=n[o],h=ge((a-c.t)/(l.t-c.t||1),0,1),u=c.planes.map((v,p)=>{let m={...v,...$e(v).lerp(l.planes[p],h)};return Ns(m,qt(v).slerp(qt(l.planes[p]),h)),m}),f=u[St],d=D.patrol?qr(a):Ci;f.dead=i<2.65?0:5,f.dead&&!Pe.boom&&(Np($e(e).lerp(X1(f,34,d),.17)),Pe.boom=!0,cn(780,44,1.4,.84,"noise"));let g=X1(f,29+ge((i-2.1)*1.2,0,1)*26,d);return ir.position.copy(g),ir.lookAt($e(f).add(new _n(0,f.dead?Math.min(7,(i-2.65)*5):0,0))),{...c,planes:u,fleet:d,time:a}}function mR(n,e,t,i,r,s){for(let a of n.planes){let o=Gp[a.i];kC(a.i,a.j),o.root.position.copy(a),o.root.quaternion.copy(qt(a)),o.root.visible=!(a.dead||a.out||t&&a.i===St);let c=a.i!==St&&s.distanceToSquared(o.root.position)>(o.far.visible?345**2:390**2);if(o.far.visible=c,o.hull.visible=o.fire.visible=!c,!c&&!a.dead&&!a.out){let h=a.i===St,u=o.controls(o.root.quaternion,a.speed,r,h?i:null);Rl(o.hull.children[0],u),h&&t&&Rl(q1[a.j],u)}o.shield.visible=a.shield>0||a.protect;let l=!!(a.boost||a.turbo);if(o.mist.visible=l&&a.speed>281&&a.speed<360,!c&&o.root.visible)for(let h of o.fire.children)h.userData.thrust(it+a.i,a.speed,l);for(let h=0;h<2;h++){let{arr:u,line:f}=Z1[a.i*2+h],d=new _n(..._r[a.j].tip).multiply(new _n(h?1:-1,1,1)).applyQuaternion(o.root.quaternion).add(a);if(Math.abs(u[0]-d.x)+Math.abs(u[2]-d.z)>80||!f.visible)for(let g=0;g<30;g++)d.toArray(u,g*3);u.copyWithin(3,0,87),d.toArray(u),f.geometry.attributes.position.needsUpdate=!0,f.visible=o.root.visible&&a.speed>115&&(Math.abs(a.bank)>.24||l)}}}function gR(){let n=Math.min(.12,PC.getDelta());if(nr.open&&(!Zs||nr.waiting))return;let e=nr.time!=null?1/30:n;it+=e;let t=Zs,i=t?t.cmd:sR(e);if(t){let A=performance.now();t.start??=A;let _=nr.time??(A-t.start)/1e3,b=t.seek(_);wn=i.gas,b&&nr.time==null&&cn(680,D.trial.bonus===150?1450:950,.16,.17),_>=D.trial.time&&!t.ended&&(t.ended=!0,D.trial.done==="Impacto"?(Np($e(Ar())),nr.time==null&&cn(780,44,1.4,.84,"noise")):nr.time==null&&cn(D.trial.stars?650:380,D.trial.stars?1400:115,.5,.26))}Dp=i;let r=Ar(),s=hn(),a=!s&&!ke("calibrate");if(s&&hn()){if(Jn){let A=performance.now()/1e3;it>=B1&&Jn.readyState===1&&Jn.bufferedAmount<4096&&(Fp({c:i,stamp:A}),lc.record(i,A),B1=it+.03),lc.frame(D,i,A,e)}else for(Ip+=e;Ip>=1/60;){if(D.trial){let A=D.trial.index;gM(D,i),j1.sample(D);let _=xe?jt.xr.getFrame()?.getViewerPose(jt.xr.getReferenceSpace())?.transform:null;if(zo.capture(D,i,_,Cr,Qn,ei),D.trial.index!==A&&(zo.splits.push({time:D.trial.split,bonus:D.trial.bonus}),Bo&&(D.trial.delta=D.trial.split-Bo.splits[A]),cn(680,D.trial.bonus===150?1450:950,.16,.17),xe))for(let b of Pi)Ca(b)}else Ud(D,[i]);Ip-=1/60}if(!r.dead&&r.lock>=1&&!N1&&(cn(920,1530,.13,.2),xe))for(let A of Pi)A.src?.handedness===(te.left?"right":"left")&&Ca(A);N1=r.lock>=1,uR(r),D.trial?.done?(KC(D.trial),Pe=null,a=!0,s=!1):D.win>=0&&(Lt("score"),Pe=null,a=!0,s=!1)}let o=D&&(t||s||ke("pause")||ke("calibrate")||ke("options")||ke("controls")),c=ke("calibrate"),l=o&&Pe&&!Pe.skip,h=c||o&&(t?!t.third:xe||!te.third)&&!l,u=o?Jn&&s?lc.time??D.time:D.time:it,f=o?uo(D.arena):ke("arenas")?wa:ke("room")?uo(rn.arena):ke("trials")||ke("finish")?ss:te.arena,d=f?[]:o&&!D.patrol?Ci:qr(u),g=o?r:{..._h(0,te.j,"Teste"),gas:0};wi.visible=!o&&!c&&!ke("arenas"),Rr.visible=!!h;let v=ke("jets");wi.visible&&Qy(wi.children[0],it,v);let p=v||!o&&c?0:o&&(!l||xe)?s_(u,t?0:g.dead):1;No.position.set(0,0,0),No.rotation.set(0,0,0),xe||(Bt.position.set(0,0,0),Bt.rotation.set(0,0,0));let m=!1;if(is.intensity=wi.visible?440:0,v&&xe?(is.parent!==dn&&dn.add(is),is.position.set(1.2,131.55,3209)):is.parent!==Jt&&(Jt.add(is),is.position.set(1.2,6,-4)),v)Jt.position.copy(as?Ea.position:new _n(0,125.55,3214)),Jt.rotation.set(xe?0:-.12,as?Ea.yaw:0,0),wi.position.set(xe?3.4:4.45,123.45,3200),wi.scale.setScalar([1,.874,.875,.91][te.j]),wi.rotation.set(xe?0:-.06,2.21+hc+(xe?0:.11*Math.sin(it*.33)),xe?0:.035,"YXZ");else if(ke("arenas"))Jt.position.set(50,990,3100),Jt.rotation.set(xe?0:-.23,0,0);else if(wi.visible)Jt.position.set(0,f?1180:790,1400),Jt.rotation.set(xe?0:-.165,0,0),wi.position.copy(Jt.position).add(new _n(xe?3.45:4.38,xe?0:.39,xe?-16:-13.78).applyQuaternion(Jt.quaternion)),wi.scale.setScalar([1,.874,.875,.91][te.j]),wi.rotation.set(-.47,2.21+hc+.11*Math.sin(it*.33),.39,"YXZ");else{let A=l&&xe||Pe?.skip?{...g,...Yr(St),q:null,pitch:0,bank:0}:g;if(Jt.position.copy(A),Jt.quaternion.copy(qt(A)),!h&&!xe&&!l){Bt.position.set(0,4.9,18);let _=Bt.position.clone().applyQuaternion(Jt.quaternion);for(let b=.1;b<=1.01;b+=.1)if(Os($e(g).addScaledVector(_,b),d,D.arena)){Bt.position.multiplyScalar(Math.max(.04,b-.12)),b<.55&&(m=!0);break}Bt.rotation.x=-.147}t&&h?(Bt.position.copy(t.position),Bt.quaternion.copy(t.rotation)):!xe&&(js||Qn||ei)&&No.rotation.set(ei,Qn,0,"YXZ")}h&&(vu(),rr.rotation.set((i.pitch||0)*.46,0,-(i.roll||0)*.46),ko.position.z+=.117-wn*.234,(!xe||!s||it>=jM)&&(oR(g),jM=it+1/36),hu.m.visible=!!(xe&&s&&!Pe||t&&!t.ended||c),le=hu.x,hu.m.visible&&le.clearRect(0,0,960,600),xe&&s&&!Pe||t&&!t.ended?(Ct=960,Ri=600,fe=480,bn=300,QM(r,!0)):c&&(Rn(480,300,18,Ye),ee("POSI\xC7\xC3O NEUTRA",480,244,18,Ye,"center")),hu.m.visible&&(hu.tex.needsUpdate=!0));let M=!!o&&!Pe?.skip,y=M?l?Pe.watch?fR(d):pR():D:null;if(M)mR(y,it,h||m||t?.ended&&D.trial.done==="Impacto",l?null:i,l?y.time:u,l?ir.position:Jt.position),l&&!xe&&(Jt.position.copy(ir.position),Jt.quaternion.copy(ir.quaternion));else{for(let A of Gp)A.root.visible=!1;for(let A of Z1)A.line.visible=!1}if(XC(M&&D.trial,it),qC(M&&D.trial&&!l&&!r.dead?Bo:null,u,r,Uo),ic.visible=!!M&&!D.trial&&!D.mode&&!l&&(D.king!==St||!h),L1.visible=!!M&&!D.trial&&!D.mode&&!l&&D.king<0,ic.visible){let A=D.planes[D.king]||D.crown;ic.position.copy(A),ic.position.y+=D.king>=0?21:Math.sin(it*2)*4,ic.scale.setScalar(D.king>=0?.46:1),ic.rotation.y=it,L1.position.copy(A),L1.position.y+=325}if(lb.forEach((A,_)=>{A.visible=!!M&&!D.trial&&!D.boxes[_].cd,A.visible&&(A.position.copy(D.boxes[_]),A.rotation.y=it,A.position.y+=Math.sin(it*2+_)*3)}),rR(e,h&&!l),h&&cb[te.j](Pi,Rr.position),xe){let A=ke("jets")||ke("home")||c;oi.m.rotation.y=A?.51:0,oi.m.position.set(0,0,-1.64),A&&oi.m.position.set(-.92,-.07,-1.64).add(new _n(.76,0,0).applyQuaternion(oi.m.quaternion))}WC(M?D:null,St,l?ir.position:Jt.position,G1);let x=l?ir.position:Bt.getWorldPosition(new _n),T=ib(x,y?.planes,St,g.j,o?u:it,p,v,wi);wi.visible||(is.intensity=T*188);let w=l&&y.fleet||d,S=l?y.time:u;if(Cp(it,Jt.position,y?y.planes:null,w,S,f,y?.radius),Y1(y,x,it,h,St),GC(e,l?ir.position:Jt.position),eM(s||t&&nr.time==null&&!t.ended?r:null,D,i,te.volume,te.effects,te.engines),W1.visible=!1,oi.m.visible=!1,l&&xe&&(!Pe.watch||!Pe.nextFeed||it>=Pe.nextFeed||Pe.lastId!==Pe.id)){Pe.nextFeed=it+1/30,Pe.lastId=Pe.id;let A=jt.getRenderTarget();try{jt.xr.enabled=!1,Cp(it,ir.position,void 0,w,S,f,y?.radius),jt.setRenderTarget(xb),jt.render(dn,ir)}finally{jt.setRenderTarget(A),jt.xr.enabled=!0,Cp(it,Jt.position,void 0,w,S,f,y?.radius)}}W1.visible=!!(l&&xe),le=xe?oi.x:tb,Ct=xe?1280:Gn.width,Ri=720,fe=Ct/2,bn=360,le.setTransform(1,0,0,1,0,0),le.clearRect(0,0,Ct,Ri),!xe&&!s&&Ct<1220&&(le.scale(Ct/1220,Ct/1220),Ct=1220,fe=610),t?(!h&&!t.ended&&gb(r,!1),t.ended&&(Ce(fe-317,bn-77,634,154,"#041928ed"),Ce(fe-317,bn-77,634,4,Ve),ee(D.trial.done.toUpperCase(),fe,bn-38,24,Ve,"center"),ee(Mr(D.trial.time)+"    /    "+D.trial.points+" PTS",fe,bn+4,32,ze,"center"),ee(D.trial.course.name+"    \u2022    "+zi[r.j],fe,bn+48,21,Ye,"center")),Ce(24,22,216,40,"#041928df"),ee("COROA DO C\xC9U",132,42,21,Ve,"center","italic 900")):c?aR():s?Pe?.watch?dR(r):Pe?(Hn=[],Ce(fe-302,35,604,71,"#081828ee"),ee("REPLAY     /     "+(D.planes[Pe.e.k]?.name||"Terreno")+"    \u2022    "+Pe.e.extra,fe,71,23,Ve,"center"),rt(Pe.skip?"Preparando\u2026":"Pular replay",fe-151,601,302,55,()=>{Pe&&it-Pe.start>.48&&(Pe.skip=!0)},!1,!0),ee((D.trial?"Resultado em ":"Decolagem em ")+Math.ceil(r.dead)+" s",fe,684,21,ze,"center")):xe?Hn=[]:(QM(r,!1),hR(),ob>it&&(le.strokeStyle="#ff492d99",le.lineWidth=24,le.strokeRect(0,0,Ct,Ri))):JC(),!t&&it<F1&&!Pe&&!ke("controls")&&(Ce(fe-230,509,460,45,"#081b2dfa"),ee(ab,fe,532,21,Ve,"center")),xe&&(oi.m.visible=!as&&(!s||!!Pe||it<F1),oi.m.visible&&(oi.tex.needsUpdate=!0)),sb(!t&&!xe&&te.cinema,te.ultra,!h,!o&&!h),t&&nr.frame(jt.domElement,Gn,t.elapsed,t.duration),xe||!te.motion||!s||Pe||r.dead?Mp=0:(Mp+=((r.turbo||r.boost?1:0)-Mp)*(1-Math.exp(-e*9)),UC(Mp,h))}HC().catch(n=>{fc("msg").textContent=n.message,console.error(n)});})();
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
