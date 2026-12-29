"""Baía da Coroa. Run node tools/bay-input.mjs then blender -b -P tools/bay.py from game root.
Positions in metres in aircraft frame (east, altitude, south)."""
import bpy as b, bmesh, os,json,random,struct
from math import pi,tau,sin,cos,sqrt
from mathutils import Vector
from functools import lru_cache
data=json.load(open('bay-input.json'))
out=os.path.abspath('assets/bay/')
b.ops.wm.read_factory_settings(use_empty=True)
b.context.preferences.filepaths.save_version=0
scene=b.context.scene
scene.unit_settings.system='METRIC'
random.seed(221)
V=[];F=[];C=[];parts={}
@lru_cache(None)
def color(c):
 return tuple(((c>>k&255)/255)**2.2 for k in (16,8,0))+(1,)
def mat(name,lit=False):
 m=b.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes;bs=n.get('Principled BSDF');v=n.new('ShaderNodeVertexColor');v.layer_name='Tint';v.location=(-380,200)
 m.node_tree.links.new(v.outputs[0],bs.inputs['Base Color'])
 bs.inputs['Roughness'].default_value=.66
 if lit:
  m.node_tree.links.new(v.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=2.2
 return m
paint=mat('Marine enamel');glow=mat('Navigation lights',True)
def geo(v,f,c):
 n=len(V);V.extend([(x,-z,y) for x,y,z in v])
 for face in f:
  F.append(tuple(i+n for i in face));C.append(c)
def ring(rows,c,cap=True):
 m=len(rows[0]);n=len(rows)*m
 geo(sum(rows,[]),[(i,k,k+m,i+m)for i in range(n-m)for k in [i+1 if (i+1)%m else i+1-m]]+([tuple(range(m)),tuple(range(n-m,n))] if cap else []),c)
def box(x,y,z,w,h,d,c,t=0):
 a=w/2;k=d/2;t=min(t,.88*a,.88*k)
 pts=[(-a+t,-k),(a-t,-k),(a,-k+t),(a,k-t),(a-t,k),(-a+t,k),(-a,k-t),(-a,-k+t)] if t else [(-a,-k),(a,-k),(a,k),(-a,k)]
 ring([[(x+i,Y,z+j) for i,j in pts] for Y in (y-h/2,y+h/2)],c)
def cyl(x,y,z,r,h,c,q=None,n=12):
 ring([[(x+R*cos(i*tau/n),Y,z+R*sin(i*tau/n)) for i in range(n)] for Y,R in [(y-h/2,r),(y+h/2,r if q is None else q)]],c)
def beam(a,d,w,c,n=4):
 v=(Vector(d)-Vector(a)).normalized();u=v.orthogonal().normalized()*w;k=v.cross(u)
 ring([[tuple(Vector(A)+u*cos((i+.5)*tau/n)+k*sin((i+.5)*tau/n))for i in range(n)] for A in (a,d)],c)
def face(points,c):geo(points,[tuple(range(len(points)))],c)
def finish(name,lit=False):
 mesh=b.data.meshes.new(name);mesh.from_pydata(V,[],F);mesh.update()
 tint=mesh.color_attributes.new(name='Tint',type='BYTE_COLOR',domain='CORNER')
 tint.data.foreach_set('color',[k for c,f in zip(C,F) for k in color(c)*len(f)])
 mesh.color_attributes.active_color=tint
 mesh.materials.append(glow if lit else paint)
 bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
 mesh.validate();mesh.update()
 ob=b.data.objects.new(name,mesh);scene.collection.objects.link(ob);parts[name]=ob
 V.clear();F.clear();C.clear()
 return ob
def export(name,*objects):
 b.ops.object.select_all(action='DESELECT')
 for n in objects:parts[n].select_set(True)
 b.ops.export_scene.gltf(filepath=out+'/'+name+'.glb',export_format='GLB',use_selection=True,export_vertex_color='ACTIVE',export_yup=True)
 print(name,os.stat(out+'/'+name+'.glb').st_size)
dark=0x152238;navy=0x283b51;steel=0x536a7e;silver=0x9fb9c5;white=0xf9f3dc
red=0xcb3626;rust=0x772331;orange=0xff6635;gold=0xffb433;ice=0x65feff
# Twin suspension towers, pier aprons and stepped bearing housings.
for s in [-1,1]:
 x=s*404
 box(x,6,0,55,16,81,navy,9)
 box(x,15,0,49,4,74,silver,8)
 box(x,22,0,40,11,64,steel,7)
 for side in [-1,1]:
  z=side*21
  box(x,178,z,25,312,13,red,2)
  for dx in [-1,1]:
   box(x+12.3*dx,177,z,1.8,304,7.8,rust)
   box(x+13*dx,178,z,1.1,302,2.6,orange)
  box(x,179,z+side*6.6,14,293,.6,rust)
  for dx in [-8,8]:box(x+dx,180,z+side*6.8,1.3,291,1,orange)
  for y in [31,68,108,137,184,230,279,313,331]:
   box(x,y,z,27,3.7,15,rust,1)
   box(x,y+2,z,27.5,1.2,15.4,orange,1)
  box(x,334,z,21,4,12,steel,1)
  box(x,338,z,15,5,9,red,1)
  for dx in [-7,7]:cyl(x+dx,342,z,1.4,4,navy,n=8)
 for y in [66,126,268,311]:
  box(x,y,0,21,11,37,red)
  for dy in [-5,5]:box(x,y+dy,0,23,2,38,orange)
  for side in [-1,1]:
   box(x+10.6*side,y,0,.4,7,29,rust)
   for k in range(-12,15,6):beam((x+11*side,y-3,k-3),(x+11*side,y+3,k+2),.78,orange)
 for h,H in [(32,60),(72,120),(274,305)]:
  for a in [-1,1]:beam((x,h,a*15),(x,H,-a*15),3,red)
finish('Pylons')
# Road, guard rails and triangulated red steel fascia.
box(0,153,0,1600,6,36,navy)
box(0,155.82,0,1600,.5,31,0x394459)
for s in [-1,1]:
 box(0,156.15,.36*s,1600,.06,.22,gold)
 box(0,156.14,14*s,1600,.05,.3,white)
 box(0,157.2,17*s,1600,2.5,1.6,silver)
 box(0,158.6,17*s,1600,.6,1.8,red)
 for x in range(-792,800,16):
  face([(x,156.19,6.9*s),(x+8,156.19,6.9*s),(x+8,156.19,7.23*s),(x,156.19,7.23*s)],white)
 for y in [141,151]:box(0,y,16*s,1600,2,3,red)
 for i in range(-50,50):
  x=i*16
  beam((x,141 if i%2 else 151,16*s),(x+16,151 if i%2 else 141,16*s),1.34,orange)
  if i%2==0:
   box(x,145,0,2.5,6,32,rust)
   box(x,146,16*s,2.4,12,3.5,red)
  if i%5==0:
   box(x,162,16*s,.65,10,.65,steel)
   box(x,167,14.6*s,.8,.8,3.6,steel)
 for i in range(21):
  x=random.uniform(-545,650);z=s*random.choice([4,10])
  box(x,157,z,7,1.9,3.3,random.choice([gold,white,steel,red,ice]),.48)
  box(x,158.4,z,4,1.2,3,navy,.56)
finish('Road')
def cable(x):return 178+153*(1-abs(abs(x)-404)/404)**2
for s in [-1,1]:
 z=s*17
 for i in range(-40,40):
  x=i*20
  beam((x,cable(x),z),(x+20,cable(x+20),z),2.08,0xffb577,6)
  if abs(i)!=20:
   box(x,(cable(x)+157)/2,z,.96,cable(x)-157,1.02,red)
   box(x,cable(x),z,2.8,4.6,4.4,rust)
finish('Suspenders')
for s in [-1,1]:
 for x in range(-800,801,80):box(x,166.4,13.6*s,.9,.6,2.1,0xffdb89)
 for x in [-404,404]:
  for dx in [-7,7]:cyl(x+dx,344,s*21,1.5,3,0xff2514,n=6)
  for y in [68,137,230,311]:box(x,y,s*29,14,1,.52,0xffbd59)
finish('BridgeLights',True)
export('Ponte','Pylons','BridgeLights','Road','Suspenders')
# Faceted canopies, trunk forks, layered needles and coastal palms.
def tuft(x,y,z,w,h,d,c,n=6):
 rows=[]
 phase=random.random()
 for k,(v,r) in enumerate([(-.8,.54),(-.17,1),(.46,.81),(.93,.32)]):
  row=[]
  for i in range(n):
   a=tau*i/n+phase+k*.36
   q=r*random.uniform(.84,1.13)
   row.append((x+w*q*cos(a),y+h*(v+random.uniform(-.095,.095)),z+d*q*sin(a)))
  rows.append(row)
 ring(rows,c)
def trunk(h):cyl(0,(h-.85)/2,0,.122,h+.85,0x554333,.052,6)
trunk(.28)
for i in range(5):
 a=i*tau/5
 x,z=.47*cos(a),.44*sin(a)
 beam((0,-.22,0),(x,.25,z),.056,0x594231,4)
 tuft(x,.15+sin(i*3)*.145,z,.48,.51,.47,[0x21624a,0x447c3e,0x316a32,0x629134,0x447738][i],5)
tuft(0,.58,0,.64,.55,.62,0x76a943)
finish('Canopy')
trunk(.95)
for i in range(5):
 w=.82-i*.115;z=-.17+i*.247
 rows=[]
 for j in range(3):
  pts=[]
  for k in range(14):
   a=tau*k/14+i*.545
   u=(.62 if k%2 else 1)*w*random.uniform(.87,1.12)
   r=[u,u*.65,.035][j];h=[.10*(k%2),.195,.6-.032*i][j]
   pts.append((cos(a)*r,z+h+random.uniform(-.054,.058),sin(a)*r))
  rows.append(pts)
 ring(rows,[0x0e433a,0x155744,0x227554,0x398c62,0x74a96d][i])
finish('Fir')
trunk(.54)
for i in range(3):
 a=i*tau/3
 x=.41*cos(a);z=.47*sin(a)
 beam((0,-.02,0),(x,.43,z),.065,0x654531,5)
 tuft(x,.25+i*.11,z,.53,.64,.47,[0x597522,0x93aa26,0xb3bf40][i])
tuft(.12,.76,.14,.47,.39,.44,0xd0c446)
finish('Grove')
beam((0,-.86,0),(.07,.21,0),.105,0x67513e,6)
beam((.07,.21,0),(0,.71,0),.083,0x886338,6)
for i in range(13):
 a=tau*i/13;h=.91+.18*sin(i*4);l=.9+.18*cos(i*3)
 def palm(u,v,q):return (u*cos(a)-v*sin(a),q,u*sin(a)+v*cos(a))
 A=palm(0,0,.71);B=palm(.44,0,h);D=palm(l,0,h-.42);L=palm(.46,-.202,h-.11);R=palm(.46,.202,h-.11)
 geo([A,B,D,L,R],[(0,3,1),(1,3,2),(2,4,1),(1,4,0)],[0x437421,0x508c31,0x8aad32][i%3])
finish('Palm')
for i in range(2):
 if i:
  cyl(0,.08,0,.8,1,0x285541,.05,5);cyl(0,.65,0,.62,1.3,0x429764,.04,5)
 else:
  ring([[(r*cos(t*tau/5+a),y,r*sin(t*tau/5+a))for t in range(5)]for r,y,a in [(.32,-.55,0),(.89,.16,.25),(.45,.91,.52)]],0x4c853a)
 finish('Distant'+str(i))
export('Mata','Canopy','Fir','Grove','Palm','Distant0','Distant1')
# Lighthouse, wave breaker and rotating optic housing
for i in range(13):
 a=tau*i/13
 tuft(24*cos(a),1,24*sin(a),13,10,13,random.choice([steel,navy,0x685858]),5)
cyl(0,7,0,30,17,navy,28,20)
for i in range(7):
 r=24-i*1.5
 cyl(0,i*24+12,0,r,24,white if i%2==0 else red,r-1.5,24)
 cyl(0,i*24+1,0,r+.5,1.9,silver if i%2==0 else rust,n=24)
 for k in range(6):
  a=k*tau/6
  x,z=(r-.73)*cos(a),(r-.73)*sin(a)
  cyl(x,i*24+12,z,2.2,8,navy,n=8)
  cyl(x,i*24+9,z,2.6,1,silver,n=8)
cyl(0,168,0,14,8,steel,22,24);cyl(0,173,0,22,3,navy,n=24)
cyl(0,176,0,15,3,white,n=16)
cyl(0,197,0,18,4,navy,n=16)
cyl(0,202,0,18,8,red,3,16)
for i in range(16):
 a=i*tau/16;u=a+tau/16
 cyl(14*cos(a),186,14*sin(a),.84,20,navy,n=6)
 cyl(21*cos(a),177,21*sin(a),.48,6,steel,n=5)
 beam((21*cos(a),180,21*sin(a)),(21*cos(u),180,21*sin(u)),.59,white)
finish('Beacon')
cyl(0,186,0,13.5,19,0xffc44f,n=24)
finish('Lamp',True)
# Patrol launch. Hard chines, pilot house, dark glazing, radar and aft rails.
def hull(y,w,length):return [(x*w,y,z*length)for x,z in [(0,-1),(.78,-.65),(1,-.31),(.94,.87),(.69,1),(-.69,1),(-.94,.87),(-1,-.31),(-.78,-.65)]]
ring([hull(-3,6.8,26),hull(4.7,9.5,30)],navy)
ring([hull(2,8.72,29.1),hull(2.78,9.25,29.6)],red)
ring([hull(4.7,9.5,30),hull(5.4,9.65,30)],white)
ring([hull(5.4,9.32,29.65),hull(5.55,9.32,29.65)],steel)
for i in range(9):
 a=hull(7.3,9.38,29.6)
 beam(a[i-1],a[i],.12,white);beam(a[i],(a[i][0],5.45,a[i][2]),.13,white)
box(0,7,6,14,4,24,white,2)
box(0,10.45,4,13,3.25,18,0x0b3444,2)
box(0,12.65,4,15,1.4,20,white,2)
box(0,14.7,9,6,3,6,orange,1)
cyl(0,16.4,7,.52,6,steel,n=6)
box(0,19,7,6,.75,1.2,white)
for s in [-1,1]:
 for k in range(5):
  box(6.46*s,10.5,-2+3.3*k,.22,3.2,.32,white)
 box(3.34*s,10.54,-4.99,.34,3.4,.31,white)
cyl(0,6.5,-14,4,2,navy,n=10);cyl(0,8,-14,3,2,white,1.8,10)
beam((0,8,-14),(0,10,-21),.48,steel,6)
finish('Ship')
# Eroded arch with fractured strata and a broken grass cap
# Contiguous basalt strata. The tunnel follows the collision parabola.
def stone(i,t,k):
 x=i*10.5-252
 bottom=220-.0024*x*x
 y=bottom+(data['archHeights'][i]-bottom)*t+sin(i*1.53+t*2)*2.3*(1-t)
 z=(48+sin(.54*i)*3+sin(1.81*i)*3+2*cos(t*11+i)) * k
 return (x,y,z)
for side in [-1,1]:
 for i in range(48):
  for a,h,c in [(0,.22,0x554e50),(.22,.52,0x71635d),(.52,.73,0x8d7864),(.73,.91,0xa89075),(.91,.96,0x59543c),(.96,1,0x758c3a)]:
   face([stone(i,a,side),stone(i+1,a,side),stone(i+1,h,side),stone(i,h,side)],c)
  x=-246.75+i*10.5;bottom=220-.0024*x*x
  z=stone(i,.4,side)[2]
  cap=(stone(i,1,side)[1]+stone(i+1,1,side)[1])/2
  h=(cap-9-bottom)*random.uniform(.33,.93)
  cyl(x,cap-9-h/2+random.uniform(-3,1),z-3*side,random.uniform(1.5,5.5),h,random.choice([0x746558,0x89725d,0x998572]),6.8,6)
  if side<0:continue
  for t,c in [(0,0x504745),(1,0x677d39)]:
   face([stone(i,t,1),stone(i+1,t,1),stone(i+1,t,-1),stone(i,t,-1)],c)
  if i%2==0:
   tuft(x,cap-1,random.uniform(-36,36),15,6,21,random.choice([0x769645,0x4d7338,0x749237]))
finish('Arch')
export('Baia','Arch','Ship','Lamp','Beacon')
# Offshore flight deck, gantries and retractable hangar door. Origin at the seat.
box(0,-65,0,98,121,164,navy,10)
box(0,-4,-118,65,2,380,steel)
box(0,-3.07,-115,53,.32,366,0x303f52)
for y in [-118,-89,-44,-9]:box(0,y,0,100,3,166,steel,11)
for s in [-1,1]:
 for z in [-62,-22,18,58]:
  box(s*48,-57,z,5,102,6,steel)
  box(s*50,-24,z,1,11,6,gold)
 for i in range(3):
  z=-80-i*74
  box(s*26,-10,z-36,4,10,78,navy)
  beam((s*26,-8,z-72),(s*26,-41,z),3.1,steel)
  box(s*26,-18,z,5,22,6,navy)
 box(35*s,11,6,3,29,86,navy)
 box(32*s,3,6,3,11,84,steel)
 box(s*32,9,6,3,1.2,84,gold)
 for k in range(7):
  z=35-11*k
  box(s*30,9,z,2.7,24,3,dark,.3)
  beam((s*30,15,z),(s*22,22,z),1.85,steel)
  box(s*29,-1.7,z,6,2.4,6,gold,.62)
  box(s*29,4.6,z,1.6,.47,3.12,silver)
  box(s*29,3.5,z,1.6,.47,3.12,orange)
  box(s*18,22,z,36,1.85,2,steel)
  box(s*30,24,z,6,5,3,steel)
 for k in range(8):box(s*(7+k*2),-2.86,-55,1,.08,14,white)
 for k in range(14):box(s*23,-2.86,-62-k*17,1.25,.1,10,gold)
 for k in range(6):
  box(s*14,-2.87,34-k*13,.26,.09,9,white)
  box(s*19,-2.87,34-k*13,10,.09,.25,white)
 for k in range(5):
  x=s*(23-k*1.66)
  box(x,0,34,1.4,5.8,8,red)
box(0,24,6,72,3,85,navy)
box(0,10,45,70,29,3,steel)
box(0,11,43,36,19,3,dark)
for k in range(28):box(0,-2.86,-k*11,1,.096,6,white)
for k in range(3):
 z=-276-k*9
 for s in [-1,1]:beam((s*8,-2.85,z),(0,-2.85,z-6),.42,gold)
finish('Hangar')
for s in [-1,1]:
 for k in range(7):
  box(28.5*s,13,35-11*k,.38,9,.62,ice)
  box(s*15,20.96,35-11*k,9,.21,.81,white)
 for k in range(28):box(s*26,-2.78,38-k*12,1,.17,8,ice if k%3 else gold)
 for k in range(-1,2):box((7+7*k)*s,22,3,.76,.77,76,ice)
 box(s*31,7,0,.6,1,74,gold)
finish('Taxi',True)
box(0,0,0,67,27,1,steel)
for y in range(-12,14,3):
 box(0,y,.54,66,.28,.22,navy)
for s in [-1,1]:
 for x in [2,21,31]:box(x*s,0,.7,1,26,.66,dark)
 box(12*s,1,.89,15,12,.49,navy)
 for k in range(4):beam(((7+k*3)*s,-2,1.23),((10+k*3)*s,4,1.23),1.18,gold)
 box(s*26,0,.65,6,22,.48,red)
 box(s*26,0,.94,.54,17,.15,white)
finish('Door')
export('Base','Door','Hangar','Taxi')
# Four families of high-rise, recessed curtain walls and mechanical terraces
for i,(x,z,w,h) in enumerate(data['blocks']):
 if i%4==1:
  box(x,h*.33,z,w*2,h*.66,w*2,0x254760,7)
  box(x,h*.83,z,w*1.67,h*.34,w*1.67,0x375675,6)
 else:
  box(x,h/2,z,2*w,h,2*w,[0x244159,0x3a5779,0x35405a,0x176070][i%4],w*[.15,.2,.31,.49][i%4])
finish('GlassCity')
for i,(x,z,w,h) in enumerate(data['blocks']):
 m=i%4
 c=[white,silver,0xd49958,0x6be3db][m]
 for side in [-1,1]:
  u=w*(.82 if m==1 else 1)
  box(x+side*u,h*.58,z,2,h*.84,7,c)
  box(x+side*.53*u,h*.58,z-u,4,h*.84,2,steel)
  if m==0:box(x-u*.34*side,h*.51,z+u,2,h*.98,2,c)
 for y in range(86,int(h-6),[48,84,38,64][m]):
  u=w*(.84 if m==1 and y>h*.66 else 1)
  box(x,y,z,u*2+1.2,2.7,u*2+1.2,steel if m==2 else c,w*[.16,.2,.31,.49][m])
 u=w*(.83 if m==1 else 1)
 box(x,h,z,2*u+2,6,2*u+2,c,w*[.16,.2,.31,.49][m])
 box(x,h+3,z,u*1.84,2,u*1.84,navy,w*.32)
 if m==3:cyl(x,h+8,z,.51*w,11,steel,.21*w,10)
 else:
  box(x,h+7,z,w,8,w,steel,3)
  box(x,h+13,z,w*.71,4,w*.68,c,2)
  for s in [-1,1]:cyl(x+s*w*.21,h+15,z,w*.09,3,dark,n=6)
# Low roads and terraced city blocks follow the same diagonal as the terrain.
def elev(x,z):
 u=(x+3600)/16;v=(z+3600)/16;i=int(u)+451*int(v);u%=1;v%=1
 H=data['heights'];a,b,c,d=[H[k] for k in [i,i+1,i+451,i+452]]
 return a+(b-a)*u+(c-a)*v if u+v<=1 else d+(c-d)*(1-u)+(b-d)*(1-v)
def boulevard(x,z,along,length):
 def pt(t,w,h):
  X=x+(w if along else t);Z=z+(t if along else w)
  return X,elev(X,Z)+h,Z
 for i in range(0,length,12):
  if min(pt(i,0,0)[1],pt(i+12,0,0)[1])<48:continue
  for lo,hi,h,c in [(-11,0,1.3,navy),(0,11,1.3,navy),(-14,-11,1.55,silver),(11,14,1.55,silver),(-.45,.45,1.71,gold)]:
   face([pt(i,lo,h),pt(i,hi,h),pt(i+12,hi,h),pt(i+12,lo,h)],c)
  if i%36==0:
   X,Y,Z=pt(i,-12,1.6)
   box(X,Y+2,Z,3.4,5,3.4,0x516738)
   tuft(X,Y+5,Z,4.8,4.5,4.8,0x628337,4)
for i in range(10):
 boulevard(1318+i*104,192,True,672)
 if 0<i<8:boulevard(1318,80+112*i,False,936)
for j,(x,z,w,h) in enumerate(data['blocks']):
 base=elev(x,z)
 box(x,base-6,z,w*2+7,20,w*2+7,steel,4)
 if j%6==1:
  cyl(x,h+16.4,z,16,.8,navy,n=14)
  for i in range(16):
   a=i*tau/16;t=(i+1)*tau/16
   beam((x+12*cos(a),h+17,z+12*sin(a)),(x+12*cos(t),h+17,z+12*sin(t)),.66,white)
  for a in [-4,4]:box(x+a,h+17,z,2,.6,14,gold)
  box(x,h+17,z,8,.6,2,gold)
finish('Skyline')
export('Cidade','GlassCity','Skyline')
# Terrain baked from the authoritative airspace. Export only islands and coastal fringe.
N=data['cells']+1;H=data['heights'];scale=data['spacing']
ids={};tri=[]
for z in range(N-1):
 for x in range(N-1):
  i=x+N*z
  for t in ((i,i+N,i+1),(i+N,i+N+1,i+1)):
   if max(H[k]for k in t)>0:tri.append(tuple(ids.setdefault(k,len(ids)) for k in t))
land=b.data.meshes.new('Relief')
land.from_pydata([((i%N)*scale-3600,3600-(i//N)*scale,H[i])for i in ids],[],tri)
land.update()
ob=b.data.objects.new('Relief',land);scene.collection.objects.link(ob)
tint=land.color_attributes.new(name='Tint',type='BYTE_COLOR',domain='POINT')
for i,v in zip(ids,land.vertices):
 tint.data[v.index].color=color(0xffe59e if H[i]<13 else 0x759644 if v.normal.z>.64 else 0x786357)
land.materials.append(paint)
# grid address + exact float32 height + triangle indices
assert len(ids)<65536
with open(out+'/Relevo.raw','wb') as file:
 file.write(struct.pack('<II',len(ids),len(tri)))
 for v in land.vertices:
  x,y,z=v.co;file.write(struct.pack('<HHf',round((3600+x)/scale),round((3600-y)/scale),z))
 for f in land.polygons:file.write(struct.pack('<HHH',*f.vertices))
import gzip
for n in ['Ponte','Base','Baia','Mata','Cidade','Relevo']:
 f=out+'/'+n
 with open(f+'.bin','wb') as z:z.write(gzip.compress(open(f+('.raw' if n=='Relevo' else '.glb'),'rb').read(),compresslevel=7,mtime=0))
# Editable scene with linked instances. The runtime animates the ships and moves the gate.
def place(o,x,y,z,angle=0,size=1):
 o.location=(x,-z,y);o.rotation_euler.z=angle;o.scale=(size,)*3
def clone(n):
 o=parts[n].copy();scene.collection.objects.link(o);return o
for n in ['Pylons','Road','Suspenders','BridgeLights']:place(parts[n],0,0,1650)
for n in ['Lamp','Beacon']:place(parts[n],895,0,2214)
for i,(x,z,t) in enumerate(data['ships']):place(parts['Ship'] if not i else clone('Ship'),x,0,z,t)
for i,p in enumerate(data['spawn']):
 for n in ['Hangar','Taxi']:
  place(parts[n] if not i else clone(n),p['x'],p['y'],p['z'],p['yaw'])
place(parts['Door'],0,135,3164)
for n in ['Canopy','Grove','Fir','Palm','Distant0','Distant1']:
 parts[n].hide_render=True;parts[n].hide_viewport=True
collection=b.data.collections.new('Forest');scene.collection.children.link(collection)
for i,(x,y,z,k,idx) in enumerate(data['forest']):
 h=y-.44*k
 n='Palm' if h<50 else 'Fir' if h>220 else 'Grove' if i%7==0 else 'Canopy'
 o=b.data.objects.new(n,parts[n].data);collection.objects.link(o)
 place(o,x,y,z,i*2.39996,k)
box(0,-1,0,17000,2,17000,0x187a98);finish('Ocean')
b.ops.object.light_add(type='SUN',location=(200,800,1900))
sun=b.context.object;sun.data.energy=3;sun.rotation_euler=Vector((-.32,-.89,-.42)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(675,-2370,315))
cam=b.context.object;cam.rotation_euler=(Vector((0,-1650,160))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=32;cam.data.clip_end=25000;scene.camera=cam
scene.world=b.data.worlds.new('Luz da baia');scene.world.color=(.38,.51,.68)
scene.render.engine='CYCLES';scene.cycles.samples=8;scene.cycles.use_denoising=False
scene.render.resolution_x=1600;scene.render.resolution_y=900
for a in b.context.screen.areas:
 if a.type=='VIEW_3D':
  a.spaces.active.clip_end=30000;a.spaces.active.shading.color_type='VERTEX';a.spaces.active.region_3d.view_distance=4400
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Baia-da-Coroa.blend'),compress=True)
