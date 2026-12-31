// All coordinates use the same 1200 × 440 viewBox as the leader lines.
const defs=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`
const gold='#ffca38',cyan='#63e6fa',white='#f6f9ff'
const txt=(x,y,s,n=20,col=white,anchor='middle',font='Bar,Arial,sans-serif')=>`<text x="${x}" y="${y}" fill="${col}" text-anchor="${anchor}" font-size="${n}" font-family="${font}" font-weight="700">${s}</text>`
const rect=(x,y,w,h,r,c,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`
const dot=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`
const path=(d,c,stroke='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const flip=(s,body)=>s?`<g transform="translate(1200 0) scale(-1 1)">${body}</g>`:body
const key=(x,y,r,t,col=white)=>dot(x,y+3,r+2,'#050b12')+dot(x,y,r,'url(#cap)','#627185')+txt(x,y+r*.39,t,r*1.12,col)
const stick=(x,y,r)=>dot(x,y+5,r+10,'#070e19','#687684')+dot(x,y+4,r+5,'url(#face)')+dot(x,y,r,'url(#cap)','#768695')+dot(x,y,r-6,'url(#knurl)','#121d29')

function label(side,y,title,sub,x,ty,bend=337,mid=ty){
 const a=side?1182:18,align=side?'end':'start',accent=side?gold:cyan
 const route=`M278 ${y}H${bend}L${bend+Math.min(68,Math.abs(mid-y))} ${mid}L${x} ${ty}`
 return `<g class="pin">`+flip(side,path(route,'none','#0b1321',5)+path(route,'none',accent,2)+dot(x,ty,5.5,accent,'#0e1927'))+
 txt(a,y-(sub.length>1?17:4),title,26,white,align)+sub.map((v,i)=>txt(a,y+(sub.length>1?9:22)+i*24,v,20,accent,align)).join('')+'</g>'
}
function quest(left,tap){
 const half=path('M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z','url(#side)','#edf4ff',3)+
 path('M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203','url(#shell)')+
 path('M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z','url(#knurl)')+
 path('M539 103Q581 101 581 155L574 193L538 208L527 165Z','#798795','#0e1827',3)+
 path('M540 112Q570 111 576 141L572 184L545 193Z','url(#shell)')+
 path('M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z','#334456','#586c82',3)+
 path('M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z','url(#shell)')+
 path('M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z','url(#shell)','#ecf7ff',3)+
 path('M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z','url(#face)','#8694a4',3)+
 path('M411 139Q455 68 530 73','none','#93a2b6',2)+stick(460,118,26)+
 dot(421,170,12,'#131d2e','#718193')+dot(533,113,3,'#afffff')
 return [0,1].map(s=>flip(s,half)+key(s?686:514,145,19,s?'B':'Y')+key(s?732:468,186,19,s?'A':'X')+
 (s?rect(771,166,16,8,4,'none','#dbe5f1'):path('M415 166h12M415 170h12M415 174h12','none',white,1.6))+
 txt(s?795:405,32,s?'DIREITO':'ESQUERDO',18,s?gold:cyan)+
 label(s,43,!!s!==left?'Metralhadora':'Míssil', [!!s!==left?'Gatilho · Disparar':'Gatilho · Travar'],575,142,534,51)+
 label(s,128,'Analógico',!!s!==left?['↔ Rolar','↕ Inclinar']:['↔ Leme','↕ Potência'],432,117,350)+
 label(s,230,s?'B · Perseguir':'Y · Menu',s?['Segure · Trocar item']:['Segure · Guia'],498,151,339,151)+
 label(s,304,s?'A · Utilitário':'X · Nitro',[s?'Aperte para usar':'Segure para ativar'],451,195,331,256)+
 label(s,389,!!s!==left?'Manche':'Manete',[tap?'Lateral · Pegar / soltar':'Segure a lateral'],487,269,316,352)).join('')
}

// Rasterize the static drawing once per control layout. Only the rings change per frame.
let image, layout
export function drawQuest(g,hands,pref){
 const key=Number(pref.left)*2+Number(pref.tap)
 if(layout!==key){
  layout=key
  image=new Image()
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="880" viewBox="0 0 1200 440">${defs}${quest(!!pref.left,pref.tap)}</svg>`
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 }
 if(!image.naturalWidth)return
 g.save()
 g.translate(40,103)
 g.drawImage(image,0,0,1200,440)
 for(const h of hands){
  const p=h.src?.gamepad
  if(!p||!h.aim.visible)continue
  const right=h.src.handedness==='right'
  g.strokeStyle=g.shadowColor=right?gold:cyan
  g.shadowBlur=9
  g.lineWidth=5
  for(const [i,x,y,r,k] of [[0,570,156,14,1.9],[1,482,254,23,1.5],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){
   if(!(p.buttons[i]?.value>.12||i===3&&Math.hypot(p.axes[2],p.axes[3])>.3))continue
   g.beginPath()
   g.ellipse(right?1200-x:x,y,r,r*k,0,0,Math.PI*2)
   g.stroke()
  }
 }
 g.restore()
}
