import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {V,box,sphere,lit,mesh,world,crown,group} from './world.js'
import {jets,hp,max,roll,items,colors,names,vec,rot,dir,dist,create,pilot,step,clamp,tau,ground,spawn,move} from './sim.js'
import {init,audio,fx} from './audio.js'
const $=v=>document.getElementById(v),canvas=$('hud'),ctx=canvas.getContext('2d'),R=new T.WebGLRenderer({canvas:$('view'),antialias:true,alpha:false}),scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.046,15500),rig=group(scene),origin=group(rig),camRig=group(origin),clock=new T.Clock()
camRig.add(cam);R.xr.enabled=true;R.xr.setReferenceSpaceType('local')
const params=new URLSearchParams(location.search),mobile=matchMedia('(pointer:coarse)').matches,storage='coroa-1'
let pref={j:0,volume:.6,effects:.8,soft:true,free:false,left:false,sens:1,inv:false,third:false,tap:false,gasAuto:true,scale:1,seat:[{},{},{},{}],...JSON.parse(localStorage.getItem(storage)||'{}')}
function save(){localStorage.setItem(storage,JSON.stringify(pref))}
const saveSize=()=>{if(R.xr.isPresenting)return;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.28:1.65)*pref.scale);R.setSize(innerWidth,innerHeight,false);canvas.width=Math.round(720*cam.aspect);canvas.height=720}
saveSize();addEventListener('resize',saveSize)
const sky=world(scene),base=group(scene),showcase=group(scene),cabin=group(rig),control=group(cabin),stick=group(control),throttle=group(control)
let s,me=0,page='home',focus=-1,buttons=[],note='',until=0,tm=0,ready=false,vr=false,immersive=false,pad,room,ws,code=params.get('sala')||'',pilotName=localStorage.piloto||'',shared=false,bots=true,back='home',preview=0,hot=false,previous=0,trail=[],replay,command={},gas=.85,keys={},touch={},mouse={x:0,y:0},pointer=false,lastSeq=0,lastSample=-1,acc=0,nextSend=0,lock=false,viewYaw=0,viewPitch=0,look=false
let model=[],cab=[],actors=[],supply=[],pool=[],flashes=[],ribbons=[],lastNet=0,offset=0
const on=p=>p===page,player=()=>s?.planes[me],fly=()=>on('fly')&&!!s,show=v=>{note=v;until=tm+3.2}
function panel(w,h,width,parent,z,y){
 let c=document.createElement('canvas');c.width=w;c.height=h
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearFilter;tex.generateMipmaps=false
 let m=mesh(parent,new T.PlaneGeometry(width,width*h/w),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),0,y,z)
 return {m,c,x:c.getContext('2d'),tex}
}
const dash=panel(960,248,.866,cabin,-.635,-.36),glass=panel(960,600,1.12,cabin,-1.16,0),ui=panel(1280,720,2.34,rig,-1.64,0)
ui.m.visible=false;ui.m.material.depthTest=false;ui.m.renderOrder=50
const gunmetal=0x253343
mesh(stick,new T.CylinderGeometry(.014,.018,.22),gunmetal,0,.11,0)
mesh(stick,box,0x102234,0,.236,.005,.061,.126,.068).rotation.x=-.1
mesh(stick,box,0xff511f,0,.292,-.023,.036,.027,.024)
mesh(stick,box,lit(0x38ebff),0,.277,.04,.045,.008,.003)
mesh(throttle,box,gunmetal,0,.05,0,.025,.1,.04)
mesh(throttle,box,0x263245,0,.113,0,.145,.068,.07)
mesh(throttle,box,lit(0xffcc47),0,.148,0,.11,.003,.009)
const emblem=crown(scene),beam=mesh(scene,new T.CylinderGeometry(2,12,650,10),new T.MeshBasicMaterial({color:0xffd039,transparent:true,opacity:.32,depthWrite:false}))
const plumes=[],hues=[0xff7143,0x4bedff,0xffde47,0x7aff92,0xbb85ff]
let door=mesh(scene,box,0x283e4d,0,0,0,67,27,1)
for(let i=-4;i<=4;i++)mesh(door,box,lit(i===0?0xffdc4c:0x55ccd4),i*.106,0,.55,.005,.84,.06)
for(let i=0;i<16;i++){
 let a=group(scene),c=hues[i%5]
 mesh(a,box,0x132638,0,0,0,19,19,19)
 a.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(21,21,21)),new T.LineBasicMaterial({color:c})))
 for(let k=0;k<4;k++){let g=group(a);g.rotation.y=k*Math.PI/2;mesh(g,box,lit(c),0,0,9.7,12,3,1);mesh(g,box,lit(c),0,0,9.7,3,12,1)}
 mesh(a,new T.TorusGeometry(27,1.05,5,40),lit(c)).rotation.x=1.57;supply.push(a)
}
for(let i=0;i<8;i++){
 let root=group(scene),hull=group(root),shield=mesh(root,sphere,new T.MeshBasicMaterial({color:0x49dfff,transparent:true,opacity:.23,depthWrite:false}),0,0,0,9),fire=group(root)
 actors.push({root,hull,shield,fire,j:-1})
 for(let k=0;k<2;k++){
 let geom=new T.BufferGeometry(),arr=new Float32Array(3*30)
 geom.setAttribute('position',new T.BufferAttribute(arr,3))
 let line=new T.Line(geom,new T.LineBasicMaterial({color:0xffffff,opacity:.66,transparent:true}));line.frustumCulled=false;scene.add(line);ribbons.push({arr,line})
 }
}
function equip(i,j){
 let a=actors[i];if(j===a.j)return
 a.j=j;a.hull.clear();a.fire.clear();a.hull.add(model[j].clone())
 for(let x of j?[1,-1]:[1]){
 let engine=group(a.fire,[0,.8,1.72,1][j]*x,.06,5)
 for(let k=0;k<3;k++)mesh(engine,sphere,lit(k===0?0x75edff:0x417aff),0,0,.47+k*.95,.38-k*.093,.38-k*.093,.72-k*.08)
 }
}
const burstMesh=new T.InstancedMesh(new T.IcosahedronGeometry(1),lit(0xffffff),400),dummy=new T.Object3D()
burstMesh.frustumCulled=false;scene.add(burstMesh)
function explode(p,size=1){
 for(let i=0;i<(size===1?92:10);i++)flashes.push({v:new V().randomDirection().multiplyScalar(Math.random()*74*size),p:vec(p),size,t:0,life:(.32+Math.random()*1.56)*size,ash:i%4===0})
}
function effects(dt){
 let n=0
 flashes=flashes.filter(f=>{f.t+=dt;if(f.t>f.life||n>=400)return false
 let k=f.t/f.life;dummy.position.copy(f.p).addScaledVector(f.v,f.t*(1-k*.52));dummy.position.y+=f.ash?-16*f.t*f.t:f.t*8
 dummy.scale.setScalar(f.size*(f.ash?1.5:(2+9*Math.sin(k*3.14)))*(1-k*k))
 dummy.rotation.set(k*5,k*8,k*4);dummy.updateMatrix();burstMesh.setMatrixAt(n,dummy.matrix);burstMesh.setColorAt(n++,new T.Color(f.ash?0x233241:k<.09?0xffffcd:k<.27?0xffad22:k<.48?0xff5020:k<.75?0x643d39:0x384556));return true})
 burstMesh.count=n;burstMesh.instanceMatrix.needsUpdate=true;if(n)burstMesh.instanceColor.needsUpdate=true
}
const loader=new GLTFLoader()
async function boot(){
 let all=await Promise.all(['Jet','Cabin'].flatMap(n=>[0,1,2,3].map(async j=>(await loader.loadAsync('assets/'+n+j+'.glb')).scene)))
 model=all.slice(0,4);cab=all.slice(4)
 for(let a of all)a.traverse(m=>{if(m.material?.name==='Signal'){m.material.emissive.set(0x42dcea);m.material.emissiveIntensity=.9}})
 ready=true;select(pref.j);$('boot').remove()
 if(code)page='online'
 R.setAnimationLoop(frame)
 navigator.xr?.isSessionSupported('immersive-vr').then(v=>immersive=v).catch(()=>{})
}
function select(j){
 pref.j=(j+4)%4;save();showcase.clear();showcase.add(model[pref.j].clone())
 for(let a of cab)cabin.remove(a);cabin.add(cab[pref.j]);preview=0;seat()
}
function seat(){
 let a=pref.seat[pref.j],sign=pref.left?-1:1
 cabin.position.set(-(a.x||0),-(a.y||0),-(a.z||0))
 stick.position.set(sign*(pref.j===1?.345:.09),-.535+(a.h||0),-.323+(a.d||0))
 throttle.position.set(-sign*.375,-.403+(a.h||0),-.28+(a.d||0))
}
function nav(p){
 page=p;focus=-1;buttons=[];keys={};mouse={x:0,y:0};touch={};release();if(p!=='fly')document.exitPointerLock?.()
}
function leave(){if(ws){ws.onclose=null;ws.close();ws=null}room=null;s=null;me=0;replay=null;trail=[];flashes=[];nav('home')}
function launch(online=false,training=false){
 if(!online){s=create(shared,training,true);me=0;s.planes[0]=pilot(0,pref.j,pilotName||'Você')}
 if(fly()&&online)return
 nav('fly');gas=pref.gasAuto?.84:0;acc=lastSeq=0;trail=[];replay=null;lastSample=-1;viewYaw=viewPitch=0;previous=0;offset=0;flashes=[];fx()
 if(!mobile&&!vr&&!pad&&navigator.userActivation.isActive)$('hud').requestPointerLock?.()?.catch(()=>{})
}
function join(id){
 nav('wait')
 let sock=ws=new WebSocket(location.hostname==='localhost'||location.hostname==='127.0.0.1'?'ws://'+location.hostname+':8080':'wss://coroa-do-ceu.onrender.com')
 sock.onopen=()=>sock.send(JSON.stringify({code:id,j:pref.j,bots,shared,name:pilotName}))
 sock.onclose=()=>{if(sock!==ws)return;leave();show('Conexão encerrada. Tente novamente.')}
 sock.onerror=()=>show('Servidor indisponível')
 sock.onmessage=e=>{if(sock!==ws)return;let m=JSON.parse(e.data)
 if(m.error){leave();show(m.error);return}
 if(m.code){room=m;me=m.i;if(!room.live)nav('room');else if(on('score'))nav('room')}
 if(m.s){
 let old=s;s=m.s;lastNet=performance.now()
 if(!old||on('room'))launch(true)
 else if(!player().dead&&!old.planes[me].dead&&s.time>0&&old.time>0){
 let a=old.planes[me],p=player()
 if(dist(a,p)<95){for(let k of ['x','y','z','pitch','bank','yaw'])if(Math.abs(a[k]-p[k])<3||k.length===1)p[k]+=(a[k]-p[k])*.64}
 }
 }}
}
function send(o){if(ws?.readyState===1)ws.send(JSON.stringify(o))}
function release(){for(let h of hands){h.hold=false;h.armed=false}pointer=false;lock=false;look=false;command={cancel:true};send({c:command})}
function resume(){nav('fly');if(!mobile&&!vr&&!pad)$('hud').requestPointerLock?.()?.catch(()=>{})}
function pause(){if(fly()){nav('pause');back='pause'}else if(on('pause'))resume();else if(!on('home')){if(['options','calibrate','controls'].includes(page))nav(back);else leave()}}
const white='#f5f6ed',gold='#ffcc48',cyan='#68efff',ink='#071a2a',muted='#a4c2d2',red='#ff7454'
let g=ctx,W=1280,H=720,X=640,Y=360
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function txt(v,x,y,size=24,c=white,align='left',weight=750,font='Arial'){
 g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';g.font=weight+' '+size+'px '+font;g.fillText(String(v),x,y)}
function line(x,y,u,v,c,w=2){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function ring(x,y,r,c,w=2,start=0,end=tau){g.beginPath();g.arc(x,y,r,start,end);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function btn(label,x,y,w,h,fn,primary=false,small=false){
 let i=buttons.length,sel=focus===i
 buttons.push({x,y,w,h,fn,label})
 rect(x,y,w,h,sel?cyan:primary?gold:'#102d41ef');rect(x,y,4,h,sel?white:primary?'#fff2a4':'#36728b')
 txt(label,small?x+w/2:x+21,y+h/2+1,small?19:24,sel||primary?ink:white,small?'center':'left',800)
 if(!small)txt('›',x+w-24,y+h/2-1,29,sel||primary?ink:cyan,'center')
}
function activate(i){let b=buttons[i];if(b){init();fx(470,810,.095,.11);b.fn()}}
function menu(){
 buttons=[]
 let grad=g.createLinearGradient(0,0,W,0);grad.addColorStop(0,'#041425fc');grad.addColorStop(.33,'#062239e6');grad.addColorStop(.74,'#0d2d4612');grad.addColorStop(1,'#0d2d4600')
 rect(0,0,W,H,vr?'#061828f5':on('home')||on('jets')?grad:'#061828ef')
 let l=56,r=W-56
 if(on('home')||on('jets')){
 for(let i=0;i<3;i++)line(l+9+i*11,48,l+i*11,63,gold,6)
 txt('T W I N   T A I L S',l+48,57,16,white)
 if(on('home')){
 txt('COROA',l-4,132,87,white,'left','italic 1000')
 txt('DO CÉU',l-4,209,83,gold,'left','italic 1000')
 txt('BAÍA DA COROA    /    COMBATE AÉREO',l,276,16,cyan)
 ;[['Jogar',()=>nav('play')],['Multiplayer',()=>nav('online')],['Aeronaves',()=>nav('jets')],['Treino livre',()=>launch(false,true)],['Opções',()=>{back='home';nav('options')}]].forEach(([a,f],i)=>btn(a,l,318+i*62,332,53,f,i===0))
 if(immersive||vr)btn(vr?'Sair do VR':'Entrar em VR',l,639,332,47,enterVR,true,true);else txt(mobile?'TOQUE    /    GAMEPAD':'MOUSE + TECLADO    /    GAMEPAD',l,662,16,muted)
 }else{
 txt('HANGAR',l,122,60,white,'left','italic 900')
 jets.forEach((n,j)=>btn('0'+(j+1)+'    '+n,l,190+j*72,339,61,()=>select(j),j===pref.j))
 btn('Experimentar cabine',l,510,339,56,()=>{back='jets';nav('calibrate')})
 btn('Confirmar',l,579,339,56,()=>nav('home'),true)
 btn('‹  Girar',r-283,88,130,46,()=>preview-=.55,false,true);btn('Girar  ›',r-140,88,140,46,()=>preview+=.55,false,true)
 }
 if(vr){txt('Hangar  /  '+jets[pref.j],X+20,165,29,cyan)}
 rect(r-485,549,485,132,'#061a2bee');rect(r-485,549,5,132,gold)
 let j=pref.j;txt('0'+(j+1)+'   /   '+jets[j].toUpperCase(),r-459,582,28,white,'left','italic 900')
 txt(['AGILIDADE','INTERCEPTAÇÃO','RESISTÊNCIA','EQUILÍBRIO'][j],r-20,582,15,cyan,'right')
 ;['KM/H','CASCO','ROLAGEM'].forEach((v,i)=>{let x=r-458+i*150;txt(v,x,620,14,muted);txt([max[j]*3.6,hp[j],roll[j]+'°/s'][i],x,652,25)})
 if(!vr){rect(r-177,35,177,35,'#071c2ddd');txt('ALFA     /     0.1.0',r-88,53,16,white,'center')}
 return}
 let title={play:'Disputa da coroa',wait:'Conectando…',pause:'Menu de voo',options:'Opções',online:'Multiplayer',room:'Sala  /  '+room?.code,score:'Resultado',controls:'Como pilotar'}[page]
 txt('TWIN TAILS     /     COROA DO CÉU',l,54,17,cyan);txt(title,l,116,52,white,'left','italic 900')
 let action=(t,i,f,a=false)=>btn(t,l,189+i*76,421,62,f,a)
 let info=(v,i,c=muted)=>txt(v,530,216+i*42,22,c)
 let rule=()=>shared?'Tempo herdado':'5 min seguidos'
 if(on('play')){
 action('Decolar',0,()=>launch(),true);action(rule(),1,()=>shared=!shared);action('Controles',2,()=>{back='play';nav('controls')})
 info('01    Atravesse a coroa dourada.',0,gold);info('02    Sobreviva até o fim da contagem.',1,white);info('03    O tiro fatal transfere a coroa.',2,white)
 info(shared?'O próximo piloto herda o tempo restante.':'Cada roubo reinicia os cinco minutos.',4)
 info('Você e 7 rivais • '+jets[pref.j],6,cyan);info('Pegue caixas para obter armas e defesa.',7)
 }
 if(on('online')){
 action('Criar sala',0,()=>join(''),true);action('Entrar  /  '+code.padEnd(4,'_'),1,()=>code.length===4?join(code):show('Digite os quatro caracteres'))
 action(rule(),2,()=>shared=!shared);action('Bots    '+(bots?'Sim':'Não'),3,()=>bots=!bots)
 action('Piloto    '+(pilotName||'Automático'),4,()=>{if(!vr){pilotName=(prompt('Nome do piloto',pilotName)??pilotName).slice(0,14);localStorage.piloto=pilotName}else{pilotName=names[(names.indexOf(pilotName)+1)%8]}})
 info('Código da sala',0,cyan)
 ;[...'0123456789ABCDEF','⌫'].forEach((v,i)=>btn(v,530+i%6*82,255+Math.floor(i/6)*66,74,57,()=>code=v==='⌫'?code.slice(0,-1):(code+v).slice(-4),false,true))
 info('A primeira conexão pode demorar.',7)
 }
 if(on('wait'))info('Aguardando o servidor no Render…',0)
 if(on('room')){
 action(room.host?'Iniciar partida':'Aguardando anfitrião',0,()=>room.host&&send({start:true}),room.host)
 action('Copiar convite',1,()=>navigator.clipboard.writeText(location.href.split('?')[0]+'?sala='+room.code).then(()=>show('Convite copiado')).catch(()=>show(room.code)))
 info((room.shared?'Tempo herdado':'5 min seguidos')+(room.bots?'  •  Com bots':'  •  Só jogadores'),0,cyan)
 room.players.forEach((n,i)=>info('0'+(i+1)+'     '+n,i+1,white))
 }
 if(on('pause')){action('Continuar',0,resume,true);action('Ajustar assento',1,()=>nav('calibrate'));action('Opções',2,()=>nav('options'));action('Controles',3,()=>nav('controls'));action('Sair da partida',4,leave)
 info(ws?'A partida online continua em andamento.':'Simulação pausada.',0,cyan);info('Casco  '+Math.ceil(player().hp)+'     •     Abates  '+player().kills,2)}
 if(on('options')){
 let opts=[['Música','volume'],['Efeitos','effects'],['Sensibilidade','sens'],['Inverter direção Y','inv'],['Mão esquerda','left'],['Retenção por clique','tap'],['Decolagem assistida','gasAuto'],['Câmera externa','third'],['Voo confortável','soft'],['Rolagem livre','free'],['Resolução','scale']]
 opts.forEach(([n,k],i)=>{let a=pref[k],number=typeof a==='number'
 btn(n+'    '+(number?Math.round(a*100)+'%':a?'Sim':'Não'),l+(i%2)*536,170+Math.floor(i/2)*68,516,55,()=>{pref[k]=number?k==='scale'?(a>=1?.65:a<.8?.85:1):k==='sens'?(a>=1.8?.6:a+.2):a>.95?0:a+.2:!a;if(k==='scale')saveSize();save();seat()},false,true)})
 btn('Controles',l+536,510,516,55,()=>nav('controls'),false,true)}
 if(on('controls')){
 let list=vr?['Grip perto do manche e da manete para pegar.','Com retenção, clique no analógico para soltar ou pegar.','Puxe para subir. Incline de lado para rolar.','Gatilho do manche dispara. O outro trava e lança ao soltar.','A usa o item. B troca. Y abre o menu. X recentraliza.','Alternativa • analógico direito pilota e esquerdo acelera.']:['Mouse ou setas   /   inclinar e rolar      •      W S   /   potência      •      A D   /   leme','Clique esquerdo   /   atirar      •      Direito   /   segurar para travar e soltar para lançar','Espaço   /   utilitário      •      E   /   trocar caixa      •      V   /   câmera      •      Esc   /   menu','GameSir    •    esquerdo pilota, direito ajusta potência e leme, LB olha ao redor.','RT atira, LT mira, RB usa o item, X troca, Y muda a câmera, Start abre o menu.','Toque    •    arraste à esquerda para pilotar. Arraste a barra para ajustar potência.','Dourado indica a coroa. Caixas vermelhas contêm mísseis.']
 list.forEach((v,i)=>txt(v,l,214+i*54,23,i%3===0?cyan:white))
 }
 if(on('score')){
 txt('Vitória de '+s.planes[s.win].name,l,177,29,gold)
 txt('PILOTO                               POSSE            ROUBOS          ABATES           MORTES',l,229,20,cyan)
 s.planes.filter(p=>!p.out).sort((a,b)=>b.hold-a.hold).forEach((p,i)=>[p.name,fmt(p.hold),p.steals,p.kills,p.deaths].forEach((v,k)=>txt(v,l+[0,316,494,690,870][k],268+i*40,23,p.i===me?gold:white)))
 btn(ws&&!room.host?'Aguardar revanche':'Revanche',l+327,619,340,57,()=>ws?room.host&&send({start:true}):launch(),true)
 }
 if(!on('pause'))btn(on('score')?'Hangar':'Voltar',l,619,296,57,pause)
}
const hands=[],ray=new T.Raycaster(),axis=new V(0,0,-1)
let recent=false,pressed={},xrActive=false
function enterVR(){
 if(vr)return R.xr.getSession().end()
 if(!immersive)return show('Abra no navegador do Quest para entrar em VR')
 navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']}).then(async session=>{
 session.addEventListener('end',()=>{vr=false;ui.m.visible=false;canvas.style.display='';origin.position.set(0,0,0);origin.rotation.set(0,0,0);release();saveSize()})
 session.addEventListener('visibilitychange',()=>release())
 session.addEventListener('inputsourceschange',()=>release())
 await R.xr.setSession(session);vr=true;recent=true;canvas.style.display='none';nav('home')
 R.xr.getReferenceSpace()?.addEventListener('reset',()=>{recent=true;release()})
 }).catch(()=>show('Não foi possível abrir a sessão XR'))
}
for(let i=0;i<2;i++){
 let pose=R.xr.getControllerGrip(i),aim=R.xr.getController(i),glove=group(cabin),fingers=[]
 origin.add(pose,aim)
 mesh(glove,sphere,0x162536,0,0,0,.046,.065,.045)
 mesh(glove,box,0x41778b,0,0,.028,.074,.073,.027)
 mesh(glove,box,lit(0xffbd3a),0,0,.044,.064,.012,.003)
 for(let k=0;k<4;k++)fingers.push(mesh(glove,sphere,0x343c47,0,.038-.024*k,-.034,.049,.012,.019))
 let thumb=mesh(glove,sphere,0x50657a,0,.025,0,.015,.045,.021)
 let arm=mesh(cabin,new T.CylinderGeometry(.047,.065,1,10),0x203647)
 let laser=mesh(aim,box,lit(0x7dffff),0,0,-.78,.002,.002,1.55)
 let h={pose,aim,glove,fingers,thumb,arm,laser,hold:false,buttons:[],stick:false}
 aim.addEventListener('connected',e=>h.src=e.data)
 aim.addEventListener('disconnected',()=>{h.src=null;h.hold=false})
 hands.push(h);glove.visible=arm.visible=false
}
function recenter(){
 if(!vr)return
 let q=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ')
 origin.rotation.set(0,-q.y,0);origin.position.copy(cam.position).applyQuaternion(origin.quaternion).negate();release()
}
function pulse(h){h.src?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,55)}
function vrInput(c,dt){
 if(!vr)return
 if(recent&&cam.position.lengthSq()>0){recenter();recent=false}
 let hovered=-1
 for(let h of hands){
 let src=h.src,b=src?.gamepad
 if(!b||!h.pose.visible){h.hold=false;h.glove.visible=h.arm.visible=h.laser.visible=false;continue}
 let left=src.handedness==='left',sign=left?-1:1,main=left===pref.left,btns=b.buttons.map(q=>q.pressed),hit=i=>btns[i]&&!h.buttons[i]
 let x=dead(b.axes[2]),y=dead(b.axes[3])
 if(left&&hit(5))pause()
 if(left&&hit(4))recenter()
 h.laser.visible=ui.m.visible&&(!fly()||!!replay)
 if(h.laser.visible){
 h.aim.updateWorldMatrix(true,false);ui.m.updateWorldMatrix(true,false);let m=h.aim.matrixWorld;ray.ray.origin.setFromMatrixPosition(m);ray.ray.direction.copy(axis).transformDirection(m)
 let uv=ray.intersectObject(ui.m)[0]?.uv
 if(uv){let index=at(uv.x*1280,(1-uv.y)*720);if(index>=0){hovered=index;if(hit(0)){pulse(h);activate(index)}}}
 if(Math.abs(y)>.6&&!h.scroll)cycle(y>0?1:-1);h.scroll=Math.abs(y)>.6
 if(!left&&hit(4))activate(focus<0?0:focus)
 if(!left&&hit(5))pause()
 }
 let active=cabin.visible&&(fly()&&!replay||on('calibrate'))
 h.glove.visible=h.arm.visible=active
 if(active){
 let v=h.pose.position.clone().applyQuaternion(origin.quaternion).add(origin.position).sub(cabin.position)
 let target=main?stick:throttle,tip=main?new V(0,.234,0).applyQuaternion(stick.quaternion).add(stick.position):throttle.position.clone().add(new V(0,.113,0))
 let close=v.distanceTo(tip)<.115
 if((hit(3)||pref.tap&&hit(1))&&h.hold){h.hold=false;h.latched=false}
 else if(!h.hold&&close&&(hit(1)||hit(3))){h.hold=true;h.latched=pref.tap||hit(3);h.start=v.clone();h.val=main?[stick.rotation.z,stick.rotation.x]:[gas];pulse(h)}
 if(h.hold&&((!btns[1]&&!h.latched)||v.distanceTo(tip)>.44)){h.hold=false;pulse(h)}
 h.glove.position.copy(h.hold?tip:v);h.glove.quaternion.copy(origin.quaternion).multiply(h.pose.quaternion)
 if(h.hold)h.glove.quaternion.copy(target.quaternion)
 h.thumb.position.x=-sign*.041;h.fingers[0].position.z=btns[0]?-.023:-.048
 let elbow=new V(sign*.29,-.39,.12),d=h.glove.position.clone().sub(elbow)
 h.arm.position.copy(elbow).addScaledVector(d,.5);h.arm.scale.y=d.length();h.arm.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
 h.glove.children[2].material.color.set(h.hold?0x43ffb9:close?0xffffff:0xffbd3a)
 if(main){
 c.fire=btns[0]
 if(h.hold){let delta=v.sub(h.start);c.roll=dead(clamp(delta.x*8*pref.sens-h.val[0]/.46));c.pitch=dead(clamp(delta.z*8*pref.sens+h.val[1]/.46))}
 else{c.roll=x;c.pitch=y}
 }else{
 c.aim=btns[0];c.yaw=x
 if(h.hold)gas=clamp(h.val[0]+(h.start.z-v.z)*4.2,0,1)
 else gas=clamp(gas-y*dt*.7,0,1)
 }
 if(!left){c.use=btns[4];c.swap=btns[5]}
 }
 h.buttons=btns
 }
 if(hovered>=0)focus=hovered
}
function at(x,y){return buttons.findIndex(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)}
function cycle(d){if(buttons.length){focus=(focus+d+buttons.length)%buttons.length;fx(520,600,.06,.08)}}
let dead=v=>Math.abs(v||0)<.09?0:v
function input(dt){
 let c={roll:0,pitch:0,yaw:0,soft:pref.soft,free:pref.free}
 if(vr)vrInput(c,dt)
 else{
 let b=[...navigator.getGamepads()].find(q=>q?.connected)
 if(b){
 let a=b.axes.map(dead),bt=b.buttons.map(x=>x.pressed),hit=i=>bt[i]&&!pressed[i]
 pad=true
 if(hit(9))pause()
 if(!fly()||replay){
 let y=bt[13]||a[1]>.5||bt[15]?1:bt[12]||a[1]<-.5||bt[14]?-1:0
 if(y&&!pressed.dir)cycle(y);bt.dir=y;if(hit(0))activate(focus<0?0:focus);if(hit(1))pause()
 }else{
 c.roll=a[0];c.pitch=a[1];if(bt[4]){viewYaw=-a[2]*2;viewPitch=-a[3]}else{viewYaw=viewPitch=0;c.yaw=a[2];gas-=a[3]*dt*.68}
 c.fire=bt[7];c.aim=bt[6];c.use=bt[5];c.swap=bt[2];if(hit(3))toggle()
 }
 pressed=bt
 }else pad=false
 if(fly()){
 for(let t of Object.values(touch)){
 if(t.k==='joy'){c.roll=clamp((t.x-t.a)/82);c.pitch=clamp((t.y-t.b)/82)}
 else if(t.k==='gas')gas=clamp((562-t.y)/250,0,1)
 else if(t.k==='look'){viewYaw=clamp((t.x-t.a)/160)*2;viewPitch=clamp((t.y-t.b)/170)}
 else c[t.k]=true
 }
 c.fire=!!(c.fire||pointer||keys.KeyF);c.aim=!!(c.aim||lock);c.use=!!(c.use||keys.Space);c.swap=!!(c.swap||keys.KeyE)
 gas=clamp(gas+((keys.KeyW||0)-(keys.KeyS||0))*dt*.75,0,1)
 c.yaw=clamp(c.yaw+(keys.KeyD||0)-(keys.KeyA||0))
 c.pitch=clamp(c.pitch+mouse.y+(keys.ArrowDown||0)-(keys.ArrowUp||0));c.roll=clamp(c.roll+mouse.x+(keys.ArrowRight||0)-(keys.ArrowLeft||0))
 mouse.x*=Math.exp(-dt*2.8);mouse.y*=Math.exp(-dt*2.8)
 }
 }
 c.gas=gas;if(pref.inv)c.pitch*=-1
 return c
}
function toggle(){pref.third=!pref.third;save()}
addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP'){pause();return}
 if(!fly()){
 if(on('online')&&/^[a-f0-9]$/i.test(e.key))code=(code+e.key.toUpperCase()).slice(-4)
 if(e.code==='Backspace')code=code.slice(0,-1)
 if(['ArrowUp','ArrowLeft'].includes(e.code))cycle(-1)
 if(['ArrowDown','ArrowRight'].includes(e.code))cycle(1)
 if(e.code==='Enter')activate(focus<0?0:focus);return
 }
 if(replay&&e.code==='Enter')replay.skip=true;if(e.code==='KeyV')toggle();if(e.code==='KeyC')viewYaw=viewPitch=0
 keys[e.code]=1;if(e.altKey)look=true
})
addEventListener('keyup',e=>{keys[e.code]=0;if(!e.altKey&&look){look=false;viewYaw=viewPitch=0}})
addEventListener('blur',()=>{release();keys={};touch={};mouse={x:0,y:0}})
canvas.oncontextmenu=e=>e.preventDefault()
const coords=e=>{let k=fly()?1:Math.max(1,1220/canvas.width);return [e.clientX/innerWidth*canvas.width*k,e.clientY/innerHeight*720*k]}
canvas.onpointerdown=e=>{
 init();let [x,y]=coords(e),i=at(x,y)
 if(mobile&&!document.fullscreenElement)document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})
 if(i>=0){activate(i);return}
 if(!fly())return
 if(e.pointerType==='touch'){
 canvas.setPointerCapture(e.pointerId)
 let k=x<113?'gas':x<X?'joy':x>W-180&&y>487?'fire':x>W-318&&y>488?'aim':x>W-165&&y>350?'use':x>W-319&&y>350?'swap':'look'
 touch[e.pointerId]={k,x,y,a:x,b:y}
 }else{if(!document.pointerLockElement)canvas.requestPointerLock?.()?.catch(()=>{});if(e.button===0)pointer=true;if(e.button===2)lock=true}
}
canvas.onpointermove=e=>{
 let [x,y]=coords(e),t=touch[e.pointerId]
 if(t){t.x=x;t.y=y;return}
 if(!fly()){focus=at(x,y);canvas.style.cursor=focus>=0?'pointer':'default';return}
 if(e.pointerType==='touch')return
 if(look){viewYaw=clamp(viewYaw-e.movementX*.005,-2.55,2.55);viewPitch=clamp(viewPitch-e.movementY*.005)}
 else if(document.pointerLockElement||pointer){mouse.x=clamp(mouse.x+e.movementX*.013*pref.sens);mouse.y=clamp(mouse.y+e.movementY*.013*pref.sens)}
}
canvas.onpointerup=canvas.onpointercancel=e=>{if(touch[e.pointerId]?.k==='look')viewYaw=viewPitch=0;delete touch[e.pointerId];if(e.button===0)pointer=false;if(e.button===2)lock=false}
function calibrate(){
 buttons=[];let a=pref.seat[pref.j]
 for(let [i,k,n] of [[0,'y','Altura'],[1,'z','Distância'],[2,'x','Lateral'],[3,'h','Manche ↕'],[4,'d','Manche ↔']]){
 let y=100+i*74
 rect(28,y,314,64,'#081f30ed');txt(n,42,y+32,19);txt(Math.round((a[k]||0)*100)+' cm',208,y+32,16,cyan,'right')
 for(let d of [-1,1])btn(d>0?'+':'−',219+(d+1)*30,y+5,54,54,()=>{a[k]=clamp((a[k]||0)+.01*d,-.14,.14);seat();save()},false,true)}
 btn('Restaurar',28,487,149,54,()=>{pref.seat[pref.j]={};save();seat()},false,true)
 btn('Centralizar',187,487,155,54,recenter,false,true)
 btn('Concluir',28,565,314,58,()=>nav(back),true)
}
function fmt(n){return Math.floor(Math.ceil(n)/60)+':'+String(Math.ceil(n)%60).padStart(2,'0')}
function drawDash(p){
 g=dash.x;rect(0,0,960,248,'#061727')
 let j=p.j
 for(let i=0;i<4;i++){
 let x=i<2?20:682,y=i%2?141:18
 let v=[p.speed*3.6,Math.max(0,p.y-ground(p.x,p.z)),p.hp,100*p.heat][i],f=v/[max[j]*3.6,1500,hp[j],100][i]
 txt(['KM/H','ALT   M','CASCO','CALOR'][i],x,y+19,27,cyan)
 txt(Math.round(v),x+251,y+22,47,white,'right',900)
 rect(x,y+62,249,13,'#325065');rect(x,y+62,249*clamp(f,0,1),13,i===3&&f>.78||i===2&&f<.3?red:i===3?gold:cyan)
 }
 let rx=465,ry=121
 for(let r of [48,96,115])ring(rx,ry,r,'#245468',3)
 line(rx-115,ry,rx+115,ry,'#245468');line(rx,ry-115,rx,ry+115,'#245468')
 txt('▲',rx,ry,29,white,'center')
 if(s)for(let a of [...s.planes,...(s.king<0?[s.crown]:[])]){
 if(p.i===a.i||a.out||a.dead)continue
 let v=vec(a).sub(p).applyAxisAngle(new V(0,1,0),-p.yaw);v.y=0;v.multiplyScalar(.052).clampLength(0,107)
 let k=a.i===s.king||a.i===undefined;ring(rx+v.x,ry+v.z,k?10:6,k?gold:red,6)}
 rect(623,225-gas*196,19,gas*196,gold)
 dash.tex.needsUpdate=true
}
function combat(p,inside){
 let own=s.king===me,goal=s.planes[s.king]||s.crown,d=dist(goal,p)
 let center=X,cy=inside||!pref.third?Y:Y-66
 if(!inside){g.shadowColor='#00111e';g.shadowBlur=5}
 ring(center,cy,19,cyan,2);ring(center,cy,2,white)
 for(let u of [-1,1])line(center+u*12,cy,center+u*31,cy,cyan,2)
 if(p.lock)ring(center,cy,36,gold,5,-Math.PI/2,-Math.PI/2+tau*p.lock)
 let msg=own?'VOCÊ É O REI':s.king<0?'COROA LIVRE':goal.name.toUpperCase()
 rect(X-189,18,378,56,'#041b2ce6');txt(msg,X-173,47,22,gold);txt(fmt(s.left),X+167,47,30,white,'right')
 let marker=(a,k,label)=>{
 let v=vec(a).sub(p).applyQuaternion(rot(p).invert())
 if(!inside)v.sub(cam.position).applyQuaternion(cam.quaternion.clone().invert())
 let h=inside?960*1.16/1.12:H/(2*Math.tan(cam.fov*Math.PI/360))
 let x=v.x*h/Math.max(1,-v.z),y=-v.y*h/Math.max(1,-v.z)
 if(v.z>=0&&k){x=(v.x>=0?1:-1)*W;y=H*.4}
 let m=Math.max(Math.abs(x)/(X-76),Math.abs(y)/(Y-110),1)
 if(m>1&&!k)return
 let u=X+x/m,b=Y+y/m,c=k?gold:red
 if(m>1){txt(x>0?'▶':'◀',u,b,31,gold,'center')}
 else{let w=k?20:13;for(let l of [-1,1]){line(u+l*w,b-8,u+l*w,b+8,c,2);line(u+l*w,b-8,u+l*(w-6),b-8,c,2)}}
 if(label)txt(label,u,b-27,18,c,'center')
 }
 if(!own&&s.time>1)marker(goal,true,Math.round(d)+' m')
 for(let a of s.planes)if(!a.out&&!a.dead&&a.i!==me&&a.i!==s.king&&dist(a,p)<1800)marker(a,false,dist(a,p)<700?a.name:'')
 let alert=s.shots.some(a=>a.target===me)?'⚠ MÍSSIL':p.hot?'RESFRIANDO':vec(p).length()>3510?'DOMO • RETORNE':p.shield?'ESCUDO':p.boost?'IMPULSO':p.heal?'REPARANDO':p.speed<46&&p.age>5?'ACELERE':p.protect?'PROTEÇÃO DE SAÍDA':''
 if(alert)txt(alert,X,inside?106:145,21,p.protect?cyan:red,'center')
 let it=(p.miss?'MÍSSIL  ×1':'SEM MÍSSIL')+'     /     '+(items[p.item]?.toUpperCase()||'SEM ITEM')
 if(inside){rect(X-185,426,370,39,'#061b2ae0');txt(it,X,446,21,cyan,'center')}
 else{
 if(pref.third){rect(X-200,H-64,400,44,'#051927d9');txt(it,X,H-42,18,cyan,'center')}
 else {rect(X-176,85,352,34,'#071927bf');txt(it,X,102,17,white,'center')}
 if(pref.third){rect(19,21,245,103,'#061929dc');txt(Math.round(p.speed*3.6)+' km/h',35,49,26);txt(Math.round(p.hp)+' HP',248,49,21,cyan,'right')
 txt('ALT '+Math.round(p.y)+' m',35,85,19,muted);txt('POT '+Math.round(gas*100)+'%',248,85,19,white,'right');rect(35,105,p.heat*214,6,gold)}
 }
 if(s.time<0||s.time<1){txt(s.time<0?Math.ceil(-s.time):'VÁ',X,Y-90,62,gold,'center')}
 if(s.training&&s.time<15&&s.time>1)txt(s.time<4?'TREINO  •  ACELERE E PUXE PARA SUBIR':s.time<9?'ATRAVESSE O ALVO DOURADO':'SIGA OS RIVAIS E DISPARE',X,180,19,white,'center')
 if(!inside)g.shadowBlur=0
}
function overlay(){
 buttons=[]
 if(mobile&&!pad){
 let t=Object.values(touch).find(v=>v.k==='joy'),x=t?.a||225,y=t?.b||549
 ring(x,y,84,'#eaffff88',4);ring(x+(t?clamp((t.x-x)/82)*82:0),y+(t?clamp((t.y-y)/82)*82:0),31,'#b5efffab',12)
 rect(37,312,34,250,'#041323a1');rect(42,562-250*gas,24,gas*250,cyan);txt('POT',54,288,17,white,'center')
 for(let [n,x,y,r] of [['FOGO',W-95,568,72],['MÍSSIL',W-240,562,57],['ITEM',W-94,415,52],['TROCAR',W-236,415,47]]){
 ring(x,y,r,'#07172577',r*.86);ring(x,y,r*1.4,'#efffff99',3);txt(n,x,y,18,white,'center')}
 }
 btn('II',W-81,18,61,48,pause,false,true);btn('CAM',W-151,18,59,48,toggle,false,true)
}
const rt=new T.WebGLRenderTarget(960,540),monitor=mesh(rig,new T.PlaneGeometry(2.34,1.316),new T.MeshBasicMaterial({map:rt.texture}),0,0,-1.66),replayCam=new T.PerspectiveCamera(58,16/9,.2,15000)
monitor.visible=false
function history(p){
 if(s.time>=lastSample+.048&&!replay){
 lastSample=s.time;trail.push({t:s.time,planes:s.planes.map(a=>({...a})),shots:s.shots.map(a=>({...a}))})
 if(trail.length>75)trail.shift()
 }
 for(let e of s.events)if(e.id>lastSeq){
 lastSeq=e.id
 let local=e.i===me
 if(e.t==='death'){
 if(local){replay={start:tm,e,frames:trail.slice(),boom:false};trail=[];release();fx(440,30,.65,.93,'noise')}
 else{explode(e);if(dist(p,e)<900)fx(740,51,1.4,.65,'noise')}
 if(e.k===me)show('Abate  •  '+s.planes[e.i].name)
 }
 if(e.t==='hit'){explode(e,.24);if(local){fx(95,25,.3,.24,'square');hot=tm+.13}else if(e.k===me)fx(1250,1850,.04,.12)}
 if(e.t==='crown'){show(local?'Coroa capturada':s.planes[e.i].name+' pegou a coroa');fx(370,1100,.6,.26)}
 if((e.t==='use'||e.t==='item')&&local){show(items[e.k]);fx(470,1450,.33,.2)}
 if(e.t==='missile'&&e.k===me)fx(1480,430,.71,.48,'square')
 }
 if(!p.dead&&replay){replay=null;flashes=[];gas=pref.gasAuto?.84:0;viewPitch=viewYaw=0;release()}
}
function playback(){
 let {frames,e,start}=replay,elapsed=tm-start,n=frames.length
 let idx=Math.min(n-1,Math.max(0,elapsed*(n-1)/3)),a=frames[Math.floor(idx)],b=frames[Math.ceil(idx)]
 if(!a)return s
 let planes=a.planes.map((p,i)=>({...p,...vec(p).lerp(b.planes[i],idx%1)})),v=planes[me]
 if(elapsed<3)v.dead=0
 else if(!replay.boom){explode(e);replay.boom=true;fx(780,44,1.4,.84,'noise')}
 let q=rot(v),pos=vec(v).add(new V(17,7,29).applyQuaternion(q));pos.y=Math.max(ground(pos.x,pos.z)+9,pos.y)
 replayCam.position.copy(pos);replayCam.lookAt(vec(v))
 return {...a,planes}
}
function renderActors(data,t,hide){
 for(let p of data.planes){
 let a=actors[p.i];equip(p.i,p.j);a.root.position.copy(p);a.root.quaternion.copy(rot(p));a.root.visible=!(p.dead||p.out||hide&&p.i===me)
 a.shield.visible=p.shield>0||p.protect;a.fire.scale.z=p.boost?2.4:1
 for(let k=0;k<2;k++){
 let {arr,line}=ribbons[p.i*2+k],v=new V((k?1:-1)*[5.6,5.15,7.5,6.95][p.j],.16,2.3).applyQuaternion(a.root.quaternion).add(p)
 if(Math.abs(arr[0]-v.x)+Math.abs(arr[2]-v.z)>80||!line.visible)for(let i=0;i<30;i++)v.toArray(arr,i*3)
 arr.copyWithin(3,0,87);v.toArray(arr);line.geometry.attributes.position.needsUpdate=true;line.visible=a.root.visible&&p.speed>115&&(Math.abs(p.bank)>.24||p.boost>0)
 }
 }
 for(let i=0;i<Math.max(data.shots.length,pool.length);i++){
 let m=data.shots[i],o=pool[i]??=mesh(scene,box,lit(0xffdf58))
 o.visible=!!m;if(!m)continue
 o.position.copy(m);o.scale.set(m.m?.95:.24,m.m?.95:.24,m.m?17:9);o.material.color.set(m.m?0xff7432:0xffe271);o.quaternion.setFromUnitVectors(axis,m.v)
 }
}
function frame(){
 const dt=Math.min(.1,clock.getDelta());tm+=dt
 let p=player(),playing=fly(),isMenu=!playing&&!on('calibrate')
 let c=input(dt);command=c
 if(playing&&fly()){
 if(!ws){
 acc+=dt;while(acc>=1/60){step(s,[c]);acc-=1/60}
 }else{
 if(tm>=nextSend){send({c});nextSend=tm+.03}
 if(!p.dead&&s.time>=0&&performance.now()-lastNet<140)move(p,c,dt)
 }
 history(p)
 if(s.win>=0){nav('score');replay=null;isMenu=true;playing=false}
 }
 let active=s&&(playing||on('pause')||on('calibrate')||on('options')||on('controls')),cal=on('calibrate'),rep=active&&replay&&!replay.skip,inside=cal||active&&(vr||!pref.third)&&!rep
 let here=active?p:{...pilot(0,pref.j,'Teste'),gas:0}
 showcase.visible=!active&&!cal;cabin.visible=!!inside
 door.visible=!!(active&&s.time<.75);if(door.visible){let a=spawn(me);door.position.copy(a).add(new V(0,11+clamp(s.time,0,1)*45,-36).applyAxisAngle(new V(0,1,0),a.yaw));door.rotation.y=a.yaw}
 camRig.position.set(0,0,0);camRig.rotation.set(0,0,0)
 if(!vr){cam.position.set(0,0,0);cam.rotation.set(0,0,0)}
 if(showcase.visible){
 rig.position.set(0,790,1400);rig.rotation.set(-.165,0,0)
 showcase.position.copy(rig.position).add(new V(vr?0:4.38,vr?2:-.05,vr?-19:-13.45).applyQuaternion(rig.quaternion))
 showcase.rotation.set(-.32,1.93+preview+.13*Math.sin(tm*.33),.34,'YXZ')
 }else{
 let v=rep&&vr||replay?.skip?{...here,...spawn(me),pitch:0,bank:0}:here
 rig.position.copy(v);rig.quaternion.copy(rot(v))
 if(!inside&&!vr&&!rep){cam.position.set(0,4.9,18);cam.rotation.x=-.147}
 if(!vr&&(look||viewYaw||viewPitch)){camRig.rotation.set(viewPitch,viewYaw,0,'YXZ')}
 }
 if(inside){
 seat();stick.rotation.set((c.pitch||0)*.46,0,-(c.roll||0)*.46)
 throttle.position.z+=.117-gas*.234
 drawDash(here);g=glass.x;g.clearRect(0,0,960,600)
 if(vr&&playing&&!replay){W=960;H=600;X=480;Y=300;combat(p,true)}
 else if(cal){ring(480,300,18,cyan);txt('POSIÇÃO NEUTRA',480,244,18,cyan,'center')}
 glass.tex.needsUpdate=true
 }
 let showWorld=!!active&&!replay?.skip
 if(showWorld){
 let data=rep?playback():s
 renderActors(data,tm,inside)
 if(rep&&!vr){rig.position.copy(replayCam.position);rig.quaternion.copy(replayCam.quaternion)}
 }else{for(let a of actors)a.root.visible=false;for(let a of pool)a.visible=false;for(let a of ribbons)a.line.visible=false}
 emblem.visible=!!showWorld&&!rep&&(s.king!==me||!inside);beam.visible=!!showWorld&&!rep&&s.king<0
 if(emblem.visible){
 let q=s.planes[s.king]||s.crown;emblem.position.copy(q);emblem.position.y+=s.king>=0?21:Math.sin(tm*2)*4;emblem.scale.setScalar(s.king>=0?.46:1);emblem.rotation.y=tm;beam.position.copy(q);beam.position.y+=325}
 supply.forEach((a,i)=>{a.visible=!!showWorld&&!s.boxes[i].cd;if(a.visible){a.position.copy(s.boxes[i]);a.rotation.y=tm;a.position.y+=Math.sin(tm*2+i)*3}})
 sky(tm,rig.position);effects(dt)
 audio(playing?p:null,s,c,pref.volume,pref.effects)
 monitor.visible=false;ui.m.visible=false
 if(rep&&vr){
 R.xr.enabled=false;R.setRenderTarget(rt);R.render(scene,replayCam);R.setRenderTarget(null);R.xr.enabled=true;monitor.visible=true
 }
 g=vr?ui.x:ctx;W=vr?1280:canvas.width;H=720;X=W/2;Y=360;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H)
 if(!vr&&!playing&&W<1220){g.scale(W/1220,W/1220);W=1220;X=610}
 if(cal)calibrate()
 else if(!playing)menu()
 else if(replay){
 buttons=[];rect(X-302,35,604,71,'#081828ee')
 txt('REPLAY     /     '+(s.planes[replay.e.k]?.name||'Terreno')+'    •    '+replay.e.extra,X,71,23,gold,'center')
 btn(replay.skip?'Preparando…':'Pular replay',X-151,601,302,55,()=>replay.skip=true,false,true)
 txt('Decolagem em '+Math.ceil(p.dead)+' s',X,684,21,white,'center')
 }else if(!vr){combat(p,false);overlay();if(hot>tm){g.strokeStyle='#ff492d99';g.lineWidth=24;g.strokeRect(0,0,W,H)}}
 else buttons=[]
 if(tm<until&&!replay){rect(X-230,509,460,45,'#081b2dfa');txt(note,X,532,21,gold,'center')}
 if(vr){ui.m.visible=!playing||!!replay||tm<until;ui.tex.needsUpdate=true}
 R.render(scene,cam)
}
boot().catch(e=>{$('msg').textContent=e.message;console.error(e)})
