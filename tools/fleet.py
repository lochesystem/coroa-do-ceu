"""Coroa do Céu / Série 03. From game/: blender -b -t 6 -P tools/fleet.py
Distances in metres. Authoring frame x right, y up, z aft.
"""
import bpy as B, os, math as M, bmesh
from mathutils import Vector
from math import sin,cos,pi,tau
out=os.path.abspath("assets")
B.context.preferences.filepaths.save_version=0
def material(name,c,metal=.25,rough=.35,glow=0):
 m=B.data.materials.new(name);m.use_nodes=True
 col=tuple((int(c[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
 m.diffuse_color=col;m.roughness=rough;m.metallic=metal
 bs=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',col),('Roughness',rough),('Metallic',metal),('Emission Color',col),('Emission Strength',glow)]:bs.inputs[k].default_value=v
 if name=='Visor':bs.inputs['Coat Weight'].default_value=.9;bs.inputs['Coat Roughness'].default_value=.085
 return m
def reset():
 global verts,faces,slots,soft
 verts=[];faces=[];slots=[];soft=[]
def geo(v,f,c,smooth=False):
 n=len(verts)
 verts.extend((x,-z,y) for x,y,z in v)
 for face in f:
  faces.append(tuple(i+n for i in face));slots.append(c);soft.append(smooth)
def finish(name):
 me=B.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 ob=B.data.objects.new(name,me);B.context.collection.objects.link(ob)
 mats=list(dict.fromkeys(slots))
 for m in mats:me.materials.append(m)
 for f,c,sm in zip(me.polygons,slots,soft):f.material_index=mats.index(c);f.use_smooth=sm
 bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(me);bm.free()
 reset()
def joinrings(rows,c,sm=False):
 n=len(rows[0]);N=n*len(rows)
 geo(sum(rows,[]),[(i,k,k+n,i+n) for i in range(N-n) for k in [i+1 if (i+1)%n else i+1-n]]+[tuple(range(n)),tuple(range(N-n,N))],c,sm)
def loft(x,sections,c,n=16,exp=1,smooth=True):
 def powr(t):return M.copysign(abs(t)**exp,t)
 joinrings([[(x+w*powr(cos(a*tau/n)),y+h*powr(sin(a*tau/n)),z) for a in range(n)] for z,w,h,y in sections],c,smooth)
def tube(x,y,z,Z,r,c,R=None,n=16):
 R=r if R==None else R
 loft(x,[(z,r,r,y),(Z,R,R,y)],c,n)
def edge(a,b,r,c,n=6):
 A=Vector(a);d=(Vector(b)-A).normalized()
 u=d.orthogonal().normalized()*r;v=d.cross(u)
 joinrings([[tuple(Vector(P)+u*cos(i*tau/n)+v*sin(i*tau/n)) for i in range(n)] for P in [a,b]],c)
def poly(points,y,h,c):
 joinrings([[(x,Y,z) for x,z in points] for Y in [y-h/2,y+h/2]],c)
def block(x,y,z,w,h,d,c,b=0):
 a=w/2;t=d/2;b=min(b,a*.84,t*.84)
 pts=[(-a+b,-t),(a-b,-t),(a,-t+b),(a,t-b),(a-b,t),(-a+b,t),(-a,t-b),(-a,-t+b)] if b else [(-a,-t),(a,-t),(a,t),(-a,t)]
 poly([(x+u,z+v) for u,v in pts],y,h,c)
def label(text,x,y,z,size,c,vertical=False,angle=0):
 cu=B.data.curves.new('Mark','FONT');cu.body=text;cu.size=size;cu.align_x='CENTER';cu.align_y='CENTER';cu.resolution_u=2;cu.shear=.13
 o=B.data.objects.new('Mark',cu);B.context.collection.objects.link(o)
 B.context.view_layer.update()
 mesh=B.data.meshes.new_from_object(o.evaluated_get(B.context.evaluated_depsgraph_get()))
 pts=[]
 for v in mesh.vertices:
  a=v.co.x*cos(angle)-v.co.y*sin(angle);b=v.co.y*cos(angle)+v.co.x*sin(angle)
  pts.append((x+a,y+b,z) if vertical else (x+a,y,z-b))
 for f in mesh.polygons:
  face=[pts[k] for k in f.vertices]
  geo(face,[tuple(range(len(face)))],c)
 B.data.objects.remove(o,do_unlink=True);B.data.meshes.remove(mesh);B.data.curves.remove(cu)
def arc(x,y,z,r,c,t=.012,n=24,start=0,end=tau):
 for i in range(n):
  a=start+(end-start)*i/n;b=start+(end-start)*(i+1)/n
  edge((x+r*cos(a),y+r*sin(a),z),(x+r*cos(b),y+r*sin(b),z),t,c,4)
def wing(s,sections,base,depth=.24,Y=.12):
 # adaptive swept profile with clipped edges, separate slats, inboard and outboard flaps
 def pt(k,t,h):
  x,a,b=sections[k];return (x*s,Y+h,a+(b-a)*t)
 for k in range(len(sections)-1):
  def band(u,v,h,c):
   geo([pt(k,u,h),pt(k+1,u,h),pt(k+1,v,h),pt(k,v,h)],[(0,1,2,3)],c)
  joinrings([[pt(i,t,h) for t,h in [(0,-depth*.28),(.10,0),(.8,0),(1,-depth*.38),(.78,-depth*.84),(.18,-depth)]] for i in [k,k+1]],base)
  band(.10,.157,.008,carbon);band(.16,.179,.009,trim)
  band(.73,.75,.008,carbon);band(.756,.79,.009,metal)
  for t in [.28,.56,.94]:
   def interpolate(h):
    a=Vector(pt(k,h,.014));return a.lerp(Vector(pt(k+1,h,.014)),t)
   edge(interpolate(.748),interpolate(.79),.015,black,4)
  edge(pt(k,.17,.004),pt(k,.74,.004),.009,carbon,4)
def fin(x,y,a,b,h,sweep,cant,c):
 def P(t,z):return (x+cant*t,y+t*h,a+t*sweep+(b-a-t*sweep*.83)*z)
 for lo,hi,col in [(0,.65,c),(.65,.68,carbon),(.68,.76,trim),(.76,.92,c),(.92,1,carbon)]:
  joinrings([[(X+side*.047*(1-.53*t),Y,Z) for t,z in [(lo,0),(hi,0),(hi,1),(lo,1)] for X,Y,Z in [P(t,z)]] for side in [-1,1]],col)
 for side in [-1,1]:
  def on(t,z):return tuple(Vector(P(t,z))+Vector((side*.05*(1-.53*t),0,0)))
  edge(on(.08,.72),on(.9,.72),.012,black,4)
  edge(on(.37,.18),on(.51,.48),.043,white,5)
  edge(on(.28,.18),on(.42,.48),.043,white,5)
def turbine(x,y,z,r,length):
 a=z-length
 for lo,hi,R,Q,c in [(0,.06,.93,1,metal),(.06,.13,1,1.05,carbon),(.13,.68,1.05,1,paint),(.68,.71,1.02,1.02,trim),(.71,.8,1,1,white),(.8,.9,.99,.82,carbon),(.9,.95,.85,.84,metal),(.95,1,.78,.73,black)]:
  tube(x,y,a+lo*length,a+hi*length,r*R,c,r*Q,20)
 tube(x,y,a-.012,a+.025,r*.84,black)
 tube(x,y,a-.19*r,a-.02,r*.07,steel,r*.26)
 for i in range(14):
  t=i*tau/14
  def blade(u,d):return (x+r*u*cos(t+d),y+r*u*sin(t+d),a-.033)
  geo([blade(.21,0),blade(.8,.21),blade(.78,.36),blade(.24,.25)],[(0,1,2,3)],steel)
  def petal(u,d,l):return (x+r*u*cos(t+d),y+r*u*sin(t+d),z+l*r)
  joinrings([[petal(u+v,d,l) for u,d,l in [(.88,0,-.58),(.88,.425,-.58),(.76,.4,.02),(.76,.05,.02)]] for v in [0,.023]],steel if i%2 else metal)
 for R,offset,col in [(.68,.012,metal),(.61,.018,black),(.50,.024,signal),(.41,.031,carbon),(.28,.038,signal)]:
  tube(x,y,z+offset-.026,z+offset,R*r,col,n=20)
def plane():
 L=[6.35,8.18,5.75,6.7][j];w=[.87,.75,1.12,1.47][j]
 body=[white,carbon,carbon,carbon][j]
 end=[4.2,4.6,4.2,3.28][j]
 loft(0,[(-L,.045,.044,-.15),(-L*.82,.30,.28,-.08),(-3.75,w*.57,.49,.06),(-2.2,w*.87,.67,.09),(-.2,w,.78,.06),(1,w*1.09,.75,.1),(end-.65,w*.73,.59,.07),(end,w*.38,.39,.12)],body,20,[.9,.62,.51,.6][j])
 loft(0,[(-L-.055,.025,.027,-.15),(-L*.82,.328,.3,-.077)],carbon if j==0 else paint,20)
 tube(0,-.15,-L-.38,-L,.014,metal,.039,8)
 # Teardrop canopy with layered sill, two structural hoops and dorsal fairing
 f=[-3.54,-4.23,-3.92,-3.64][j];h=[1.54,1.37,1.71,1.30][j]
 def bubble(t,k=1):
  a=sin(pi*t)**.64
  return (f+4.03*t,(.032+.676*a)*k,(.05+(h-.55)*a)*k,.55+.05*t)
 loft(0,[bubble(i/14) for i in range(15)],glass,24)
 loft(0,[(f-.18,.08,.08,.46),(f+.74,.6,.17,.55),(f+2.15,.78,.19,.6),(f+3.52,.66,.14,.65),(f+4.45,.16,.11,.6)],paint,16)
 for p in [.24,.73]:
  loft(0,[bubble(t,1.016) for t in [p,p+.023]],carbon,24)
  loft(0,[bubble(t,1.026) for t in [p+.019,p+.024]],metal,24)
 loft(0,[(f+2.94,.45,.36,.86),(f+3.5,.61,.44,.85),(1.7,.5,.33,.76),(end,.15,.11,.51)],paint,16)
 for s in [-1,1]:
  def panel(arr,y,t,c):poly([(s*x,z) for x,z in arr],y,t,c)
  if j==0:
   wing(s,[(.55,-.74,3.15),(2.02,-.96,2.67),(4.67,-1.93,.08),(5.6,-2.2,-.67)],paint)
   wing(s,[(.38,-3.24,-1.81),(2.36,-2.24,-1.86)],white,.135,.28)
   wing(s,[(.42,2.58,4.46),(2.66,3.81,4.58)],white,.14,.18)
   panel([(1.93,-.48),(4.67,-1.60),(4.67,-1.01),(2,1.48)],.136,.012,white)
   panel([(2.19,1.67),(4.63,-.91),(4.61,-.68),(2.24,1.98)],.14,.012,trim)
   fin(s*5.55,.01,-2.19,-.68,.93,.94,s*.18,white)
   fin(.52*s,.39,1.47,4.21,1.8,1.73,s*.85,paint)
   tip=(5.57,-.73);serial=(3.04,.02,.28)
  elif j==1:
   wing(s,[(.52,-4.09,3.41),(1.83,-2.22,3.51),(4.32,1.31,3.49),(5.15,2.56,3.45)],paint,.29)
   wing(s,[(.65,2.92,5.18),(3.45,4.34,5.31)],carbon,.15,-.03)
   panel([(1.84,-1.17),(4.99,2.99),(4.01,2.72),(1.87,.21)],.139,.015,white)
   panel([(1.88,.4),(3.89,2.75),(3.68,2.75),(1.88,.77)],.145,.014,carbon)
   fin(1.16*s,.25,.85,4.22,2.34,2.24,.81*s,paint)
   tip=(5.12,3.31);serial=(2.67,2.17,-.3)
  elif j==2:
   wing(s,[(.61,-1.81,2.47),(3.32,-1.64,2.31),(6.87,-1.11,1.57),(7.5,-.55,1.12)],steel,.44)
   wing(s,[(.53,2.54,4.65),(3.3,3.2,4.57)],paint,.24,.18)
   fin(3.18*s,.13,2.92,4.55,1.8,.59,.05*s,carbon)
   panel([(3.32,-1.19),(5.94,-.77),(5.94,1.06),(3.32,1.46)],.142,.022,paint)
   for i in range(3):
    x=5.82+i*.31;panel([(x,-.7),(x+.17,-.68),(x+.48,.81),(x+.29,.85)],.15,.02,black)
   block(2.04*s,.28,1.13,.78,1.05,4.28,carbon,.16)
   for u in [3.84,5.27]:
    block(u*s,-.43,.08,.22,.43,1.78,carbon,.08)
    tube(u*s,-.69,-1.54,1.39,.19,steel)
    tube(u*s,-.69,-1.98,-1.51,.02,paint,.19)
   tip=(7.45,.85);serial=(4.54,.06,-.1)
  else:
   wing(s,[(.41,-4.63,3.08),(2.12,-2.77,4.3),(3.38,-1.54,2.62),(4.54,-.13,3.38),(6.95,1.91,2.49)],paint,.37)
   panel([(1.28,-3.07),(5.87,1.61),(4.02,1.25),(2.3,.21)],.135,.018,carbon)
   panel([(1.83,-1.8),(3.86,1.19),(2.06,.02)],.15,.02,white)
   panel([(3.38,1.43),(6.83,2.08),(6.65,2.26),(3.34,1.83)],.14,.018,trim)
   fin(4.16*s,.04,.17,2.96,.89,1.82,1.15*s,carbon)
   tip=(6.92,2.29);serial=(2.39,1.12,0)
  x,z=tip
  block(x*s,.105,z,.111,.109,.4,signal,.04)
  u,v,ang=serial
  label('0'+str(j+1) if s<0 else 'T T',s*u,.177,v,.62 if s<0 else .46,black if j in [0,2] else white,False,s*ang+(pi if s<0 else 0))
  # Armoured shoulders, intakes, cooling gills and hardpoints
  x=[1.03,1.08,1.37,1.35][j];z=[-1.62,-3.34,-2.45,-2.77][j]
  loft(s*x,[(z,.32,.32,.11),(z+.54,.46,.46,.14),(.42,.51,.43,.22),(2.74,.32,.31,.15)],paint if j!=3 else steel,12,.47)
  for k,c in enumerate([metal,black]):
   a=z-.018*k
   loft(s*x,[(a-.04,.33-.05*k,.328-.05*k,.11),(a+.09,.35-.05*k,.35-.05*k,.11)],c,12,.46)
  for k in range(4):block(s*x,.11+(k-1.5)*.095,z-.07,.46,.021,.031,steel)
  block(x*s,.653,.18,.53,.094,1.32,carbon,.096)
  for k in range(6):
   block(x*s,.71,k*.184-.29,.42,.035,.078,metal if k!=0 else trim)
  block(x*s,.587,-1.01,.49,.052,.64,white if j==1 else carbon,.066)
  for i in range(3):block((x+.13*(i-1))*s,.615,-1,.058,.02,.43,trim if i==0 else paint)
  gun=[1.65,1.78,2.41,2.1][j]*s
  tube(gun,-.19,-2.25,.81,.128,carbon,n=10)
  tube(gun,-.19,-2.46,-2.12,.096,metal,n=10)
  tube(gun,-.19,-2.49,-2.44,.062,black,n=10)
  if j==2:turbine(s*2.04,.86,3.39,.87,3.68)
  elif j==1:turbine(s*.815,.04,5.12,.715,4.57)
  elif j==3:turbine(s*1.34,.11,3.63,.59,3.73)
 if j==0:turbine(0,.06,4.98,.82,3.8)
 finish('Jet'+str(j))
def gauge(x,y,r,z=-.608):
 for k,(f,c) in enumerate([(1,steel),(.89,metal),(.82,black)]):
  tube(x,y,z-.045,z+k*.002,r*f,c,n=18)
 for k in range(13):
  a=-.74+k*.38
  edge((x+r*.64*cos(a),y+r*.64*sin(a),z+.006),(x+r*.77*cos(a),y+r*.77*sin(a),z+.006),r*.029,signal if k%3==0 else white,4)
 a=pi*abs(sin(x*7+y*8))
 edge((x,y,z+.007),(x+r*.59*cos(a),y+r*.59*sin(a),z+.007),.0025,trim,4)
 tube(x,y,z+.005,z+.011,r*.12,steel,n=8)
def cockpit():
 # Sill and lap tub. The optical centre is (0,0,0); the instrument face ends at z=-.635.
 block(0,-.93,-.16,1.33,.08,2.05,black,.12)
 block(0,-.65,.05,.54,.13,.61,carbon,.05)
 block(0,-.30,.37,.58,.89,.18,black,.08)
 block(0,.05,.315,.34,.28,.17,carbon,.05)
 for s in [-1,1]:
  block(s*.20,-.26,.25,.078,.68,.04,steel,.013)
  block(s*.20,-.19,.22,.09,.09,.03,metal,.01)
  block(s*.622,-.545,-.19,.113,.86,1.69,carbon,.05)
  block(s*.577,-.117,-.15,.082,.039,1.65,paint,.02)
  block(s*.538,-.121,-.14,.016,.02,1.54,steel)
  for k in range(10):
   block(.554*s,-.092,.47-.14*k,.015,.012,.028,metal)
  # Each canopy has its own arch profile and rake. No strut across the aiming line.
  if j==0:
   path=[(.57*cos(k*pi/16),-.112+.605*sin(k*pi/16),-.62+.24*sin(k*pi/16)) for k in range(9)]
  elif j==1:path=[(.57,-.11,-.67),(.45,.24,-.55),(.24,.44,-.39),(0,.48,-.38)]
  elif j==2:path=[(.58,-.117,-.65),(.48,.29,-.59),(.39,.41,-.56),(0,.43,-.55)]
  else:path=[(.57,-.11,-.42),(.485,.168,-.33),(.319,.39,-.28),(0,.51,-.24)]
  for chain,width in [(path,[.021,.023,.034,.018][j]),([(.57,-.13,.4),(.415,.32,.36),(0,.485,.34)],.042)]:
   for a,b in zip(chain,chain[1:]):
    edge((s*a[0],*a[1:]),(s*b[0],*b[1:]),width,carbon,8)
    edge((s*a[0],a[1],a[2]+width),(s*b[0],b[1],b[2]+width),width*.27,steel if j==2 else paint,6)
  # consoles, recessed toggle banks and arming covers
  block(s*.485,-.535,-.12,.22,.23,1.21,black,.025)
  block(s*.517,-.39,-.13,.128,.074,1.12,steel,.02)
  for k in range(3):
   z=.229-k*.35
   block(.515*s,-.349,z,.115,.015,.319,carbon,.015)
   for l in range(4):
    u=z-.116+l*.074
    block(.49*s,-.336,u,.041,.019,.045,paint if l==0 else black,.006)
    block(.49*s,-.325,u,.027,.005,.01,signal if (l+k)%3==0 else trim)
    edge((s*.546,-.344,u),(s*.546,-.31,u+.012),.007,metal)
  block(.364*s,-.524,-.27,.156,.07,.53,carbon,.016)
  for k in range(9):block(.421*s,-.486,k*.046-.46,.026,.005,.007,white if k%4==0 else steel)
  for k in range(2):
   x=s*(.126+k*.046)
   edge((x,-.89,-.45),(x,-.735,-.675),.012,steel)
  block(s*.15,-.73,-.66,.161,.052,.14,steel,.017)
  for k in range(4):block(s*.15,-.70,-.712+k*.032,.13,.009,.01,black)
 block(0,-.545,-.843,1.27,.70,.333,carbon,.045)
 block(0,-.356,-.671,.924,.294,.052,steel,.018)
 block(0,-.36,-.654,.898,.26,.034,black,.013)
 block(0,-.194,-.776,1.17,.038,.287,black,.04)
 # Dashboard eyebrows
 for s in [-1,1]:
  if j==0:
   for k in range(2):gauge(.519*s,-.294-.139*k,.061)
   edge((.593*s,-.208,-.61),(.224*s,-.163,-.63),.022,paint,8)
   edge((0,-.163,-.63),(.224*s,-.163,-.63),.022,steel,8)
   for k in range(6):block((.067+.053*k)*s,-.213,-.625,.034,.013,.014,signal if k<3 else black)
  elif j==1:
   block(.521*s,-.349,-.644,.121,.266,.056,black,.016)
   for k in range(10):
    block(.514*s,-.446+.021*k,-.612,.075-.002*k,.012,.012,signal if k<5 else steel)
   edge((.594*s,-.225,-.606),(.29*s,-.152,-.632),.028,paint)
   edge((.29*s,-.152,-.632),(.135*s,-.212,-.627),.024,steel)
   for k in range(4):block((.21+.047*k)*s,-.206,-.616,.034,.021,.013,trim if k==1 else carbon)
  elif j==2:
   block(.529*s,-.363,-.647,.14,.358,.056,steel,.012)
   for k in range(3):gauge(.525*s,-.248-.11*k,.052)
   block(.337*s,-.165,-.69,.388,.082,.139,steel,.015)
   block(.337*s,-.164,-.612,.364,.065,.021,black,.006)
   for k in range(6):
    x=(.199+.055*k)*s
    block(x,-.163,-.599,.038,.029,.01,trim if k in [0,2] else carbon)
    block(x,-.162,-.592,.019,.006,.004,black)
   for k in range(5):block(.598*s,-.217-k*.072,-.605,.019,.021,.023,metal)
  else:
   for k in range(7):
    x=(.494+abs(k-3)*.014)*s
    edge((x,-.439+.028*k,-.625),(x+s*.032,-.421+.028*k,-.625),.006,signal if k%3 else trim,5)
   for k in range(7):
    u=k/7;v=(k+1)/7
    def arch(t):return (s*.54*t,-.152-.077*t*t,-.626)
    edge(arch(u),arch(v),.021,carbon)
    edge(tuple(Vector(arch(u))+Vector((0,.011,.016))),tuple(Vector(arch(v))+Vector((0,.011,.016))),.004,signal)
  for k in range(5):
   x=s*(.064+k*.075)
   block(x,-.535,-.626,.059,.04,.067,steel,.006)
   block(x,-.532,-.588,.04,.019,.012,trim if k==0 else black)
   block(x,-.532,-.58,.02,.006,.006,signal if k==2 else metal)
  tube(s*.408,-.534,-.652,-.584,.028,metal,n=12)
  tube(s*.408,-.534,-.592,-.578,.022,black,n=12)
  block(s*.408,-.524,-.575,.004,.016,.008,signal)
 block(0,-.203,-.622,.30,.04,.03,black,.012)
 label(['TT  /  ANDORINHA','VX  /  FALCAO','A-03  CONDOR','ARRAIA   IV'][j],0,-.203,-.603,.026,white,True)
 # Faceted instrument shrouds and identified master switches.
 for s in [-1,1]:
  if j==0:
   edge((.605*s,-.2,-.646),(.465*s,-.489,-.647),.016,steel)
   block(.49*s,-.191,-.652,.185,.025,.11,black,.01)
   for q in range(5):block((.438+q*.024)*s,-.176,-.653,.013,.008,.074,metal)
  elif j==1:
   edge((.466*s,-.212,-.612),(.421*s,-.498,-.611),.012,steel)
   block(.521*s,-.185,-.656,.083,.069,.129,carbon,.012)
   block(.521*s,-.19,-.59,.06,.024,.014,trim,.005)
   label('ARM' if s>0 else 'PWR',s*.521,-.19,-.581,.016,black,True)
  elif j==2:
   for a in range(4):
    x=(.38+a*.054)*s
    block(x,-.569,-.657,.034,.052,.102,paint if a%2 else steel,.005)
    edge((x,-.569,-.605),(x,-.549,-.577),.005,black)
   for q in [-1,1]:
    tube((.337+q*.179)*s,-.164,-.614,-.592,.008,metal,n=8)
  else:
   edge((.461*s,-.211,-.634),(.545*s,-.341,-.64),.014,paint)
   edge((.545*s,-.341,-.64),(.452*s,-.476,-.64),.014,paint)
  for q,name in enumerate(['AUX','NAV','COM','SYS','EXT'] if s<0 else ['RAD','HUD','DEF','ATK','PWR']):
   label(name,s*(.064+q*.075),-.49,-.627,.0145,white,True)
  for q in range(5):
   block(s*.601,-.213-q*.029,-.604,.022,.011,.132,black)
  edge((s*.579,-.138,.05),(s*.579,-.138,-.58),.009,signal,6)
 finish('Cabin'+str(j))
 # Controls are exported in pivot space. Client attaches them to tracked grip nodes.
 edge((0,0,0),(0,.195,0),.017,steel,12)
 for k in range(5):edge((0,k*.016,0),(0,k*.016+.012,0),.055-k*.006,black,10)
 edge((0,.144,-.01),(0,.279,.007),.034,black,10)
 for k in range(6):
  edge((0,.167+.014*k,-.006+.001*k),(0,.171+.014*k,-.005+.001*k),.035,carbon,10)
 block(0,.267,.006,.091,.057,.078,paint,.017)
 if j==2:
  for x in [-.046,.046]:block(x,.268,.009,.01,.06,.067,steel,.004)
 elif j==1:
  block(.032,.228,.011,.036,.048,.078,carbon,.014)
 elif j==3:
  edge((-.042,.26,.032),(.042,.26,.032),.006,signal)
 else:
  edge((-.032,.207,0),(-.048,.265,.02),.009,paint)
 block(0,.267,.043,.08,.049,.019,carbon,.009)
 tube(-.018,.269,.052,.061,.015,trim,n=10)
 tube(.018,.269,.052,.065,.012,black,n=10)
 block(.018,.269,.066,.019,.006,.004,signal)
 block(0,.228,-.043,.036,.051,.019,trim,.005)
 finish('Grip')
 block(0,.056,0,.04,.105,.063,steel,.009)
 edge((-.074,.115,0),(.074,.115,0),.04,black,12)
 for s in [-1,1]:
  edge((.051*s,.115,0),(.068*s,.115,0),.044,paint,12)
 for k in range(5):block(-.034+k*.017,.155,0,.011,.004,.016,signal if k<4 else trim)
 finish('Power')
for j in range(4):
 for cabin in (False,True):
  B.ops.wm.read_factory_settings(use_empty=True);reset();B.context.preferences.filepaths.save_version=0
  paint=material("Enamel",['0967e3','ec2030','ffb414','00c0ac'][j],.26,.25)
  trim=material("Flash",['25e6ff','ff9c16','ffda52','afff51'][j],.19,.27,.17)
  white=material("Ceramic","edf3fc",.22,.28)
  carbon=material("Carbon","1c2b40",.44,.32)
  black=material("Rubber","080f1c",.11,.49)
  steel=material("Gunmetal","485869",.71,.29)
  metal=material("Nickel","a1adbd",.81,.23)
  signal=material("Signal",['68edff','ff9563','ffc356','5effdb'][j],0,.28,2.1)
  glass=material("Visor",['153664','391737','343652','102b45'][j],.67,.105)
  if cabin:
   cockpit()
   B.data.objects['Grip'].location=(.345 if j==1 else .09,.323,-.535)
   B.data.objects['Power'].location=(-.375,.28,-.403)
  else:plane()
  path=out+'/'+('Cabin' if cabin else 'Jet')+str(j)
  B.ops.wm.save_as_mainfile(filepath=path+'.blend',compress=True)
  B.ops.export_scene.gltf(filepath=path+'.glb',export_format='GLB',export_yup=True)
