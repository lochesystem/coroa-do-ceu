"""Flight line crew and service equipment. blender -b -t 2 -P tools/workshop.py"""
import gzip
import bpy as b, bmesh, os
from math import tau,sin,cos
from mathutils import Vector
from functools import lru_cache
out=os.path.abspath('assets/bay/')
b.ops.wm.read_factory_settings(use_empty=True)
b.context.preferences.filepaths.save_version=0
scene=b.context.scene
scene.unit_settings.system='METRIC'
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
# Articulated crew parts are centred on the corresponding joint. +Z faces the pilot.
rubber=0x101925;ink=0x192c41;cloth=0x2c4962;lime=0xeaff52
def suit(rows,c,n=10):
 ring([[(r*cos(a*tau/n),y,z+d*sin(a*tau/n)) for a in range(n)] for y,r,d,z in rows],c)
suit([(-.08,.16,.11,0),(.05,.175,.13,0),(.32,.23,.14,0),(.48,.235,.113,0),(.55,.094,.087,0)],cloth)
suit([(.08,.18,.14,0),(.29,.24,.158,0),(.48,.25,.124,0),(.53,.14,.103,0)],orange)
for y in [.13,.245]:cyl(0,y,0,.208 if y<.2 else .232,.036,lime,n=12)
for s in [-1,1]:
 beam((.117*s,.235,.143),(.137*s,.5,.103),.029,white)
 beam((.117*s,.235,-.143),(.137*s,.5,-.103),.029,white)
 box(s*.164,.04,0,.104,.146,.153,rubber,.02)
 box(s*.164,.071,0,.115,.028,.161,steel,.01)
box(0,.02,0,.38,.072,.288,rubber,.043)
box(0,.023,.147,.087,.055,.015,silver)
box(-.12,.345,.155,.086,.123,.04,ink,.008)
box(-.11,.368,.177,.048,.015,.009,ice)
cyl(0,.54,0,.095,.13,rubber)
finish('Vest')
suit([(0,.088,.09,.01),(.07,.112,.122,.008),(.19,.127,.13,0),(.26,.08,.09,0)],rubber,14)
suit([(.088,.112,.132,.01),(.134,.134,.14,.01),(.195,.128,.135,.012)],0x21739a,14)
suit([(.185,.147,.156,.014),(.252,.134,.146,0),(.296,.076,.075,0)],gold,14)
box(0,.184,.127,.21,.024,.11,gold,.018)
for s in [-1,1]:
 box(.131*s,.12,-.018,.068,.132,.109,ink,.025)
 box(.164*s,.12,-.018,.024,.084,.083,orange,.01)
beam((.15,.108,.009),(.046,.05,.155),.012,steel)
finish('Helmet')
suit([(.055,.071,.068,0),(-.057,.097,.092,0),(-.27,.068,.071,0),(-.315,.066,.062,0)],cloth)
cyl(0,-.112,0,.093,.054,orange)
cyl(0,-.16,0,.088,.035,white)
finish('Sleeve')
suit([(.044,.051,.062,0),(-.04,.074,.076,0),(-.243,.049,.051,0)],navy)
cyl(0,-.212,0,.061,.071,lime)
cyl(0,-.276,0,.056,.08,rubber)
box(0,-.343,.014,.116,.128,.119,rubber,.027)
box(.047,-.324,.061,.049,.069,.063,steel,.01)
finish('Glove')
cyl(0,-.326,0,.027,.18,rubber)
cyl(0,-.429,0,.044,.052,silver)
finish('Baton')
cyl(0,-.644,0,.038,.4,0xff5930)
cyl(0,-.843,0,.04,.022,white)
finish('Wand',True)
suit([(.04,.109,.097,0),(-.14,.111,.106,0),(-.371,.081,.079,.006),(-.451,.079,.078,0)],cloth)
box(0,-.375,.06,.145,.145,.09,rubber,.014)
cyl(0,-.29,0,.099,.038,white)
finish('Thigh')
suit([(.03,.078,.081,0),(-.106,.083,.085,0),(-.36,.059,.062,0)],navy)
cyl(0,-.198,0,.081,.04,orange)
cyl(0,-.34,0,.086,.16,rubber)
box(0,-.408,.047,.153,.108,.274,rubber,.041)
box(0,-.452,.046,.159,.027,.281,steel,.043)
finish('Boot')
# Service cart, latches, tool drawers and gas cylinders.
for s in [-1,1]:
 for z in [-.54,.54]:
  beam((1.17*s,.235,z),(1.34*s,.235,z),.234,rubber,14)
  beam((1.16*s,.235,z),(1.35*s,.235,z),.127,silver,10)
box(0,.397,0,2.54,.134,1.35,steel,.07)
box(-.28,.92,0,1.78,.96,1.2,red,.05)
for k in range(6):
 y=.552+k*.151
 box(-.28,y,.604,1.63,.133,.06,rust)
 box(-.28,y+.041,.645,1.39,.028,.027,silver)
box(-.28,1.41,0,1.87,.084,1.27,rubber,.04)
for i in [-1,1]:
 cyl(.93,1.08,i*.272,.221,1.22,gold if i<0 else steel)
 cyl(.93,1.74,i*.272,.219,.125,steel,.103)
 cyl(.93,1.85,i*.272,.063,.14,gold)
 for y in [.682,1.313]:cyl(.93,y,i*.272,.227,.059,ink)
finish('Cart')
# Turbofan on a cradle. Stations use different installations.
def axial(z,r,w,c,R=None,n=28):
 ring([[(t*cos(i*tau/n),2.19+t*sin(i*tau/n),Z)for i in range(n)]for t,Z in [(r,z-w/2),(r if R==None else R,z+w/2)]],c)
box(0,.43,0,4,.32,5,steel,.2)
for s in [-1,1]:
 for z in [-1.83,1.83]:
  cyl(1.68*s,.242,z,.231,.42,ink)
  beam((1.82*s,.5,z),(1.36*s,2.27,z),.145,gold)
axial(0,1.41,4.2,ink)
for i in range(8):axial(-1.97+.51*i,1.47,.12,steel)
axial(2,1.55,.61,silver)
axial(2.29,1.36,.09,rubber)
for k in range(22):
 a=k*tau/22
 face([(r*cos(a+t),2.19+r*sin(a+t),2.36)for r,t in [(.22,0),(1.3,.34),(1.29,.52),(.22,.25)]],0x63839b)
axial(2.58,.419,.5,steel,.095,16)
finish('Fan')
# Gantries, service galleries, pipes, shutter frame and overhead lighting.
for s in [-1,1]:
 box(25.9*s,4.24,1,4.1,.34,68,ink)
 for y in [4.5,5.09,5.65]:box(23.98*s,y,1,.08,.077,68,gold)
 for i in range(28):box(23.98*s,5.02,-32+i*2.45,.081,1.23,.08,steel)
 for y,c in [(6.48,steel),(7.06,orange),(7.54,steel),(15.5,steel)]:
  beam((27.92*s,y,-33),(27.92*s,y,38),.202,c,8)
 for z in [-31,-20,-9,2,13,24,35]:
  # Wrap the legacy concrete blocks with reinforced fenders and chevrons.
  box(s*27.55,-1.66,z,3.6,2.46,6.32,ink,.48)
  for y in [-2.58,-.54]:
   box(s*27.55,y,z,3.79,.18,6.43,steel,.49)
  for k in range(6):
   a=z-2.56+k*.84
   beam((s*25.684,-2.22,a),(s*25.684,-.96,a+.71),.223,gold,4)
  for q in [-1,1]:
   box(s*27.55,-1.61,z+q*3.17,1.74,1.25,.19,rubber,.04)
   for y in [-1.2,-1.63,-2.06]:box(s*27.55,y,z+q*3.29,1.62,.174,.098,gold)
  box(s*26.14,9,z,1.04,23,1.19,ink,.19)
  box(s*26.14,1,z,1.24,7,1.39,steel,.2)
  beam((s*26,14.2,z),(s*18,20.5,z),.61,steel)
  for y in [18.1,20.38]:box(s*12.8,y,z,25.6,.32,.52,navy)
  for k in range(10):
   a=2.55*k
   beam((s*a,18.15 if k%2 else 20.32,z),(s*(a+2.55),20.32 if k%2 else 18.15,z),.143,steel)
  for i in [-1,1]:box(s*16,17.73,z+i*.37,9,.38,.75,ink)
 for z in [-29,-18,-7,4,15,26]:
  for k in range(3):box(s*25.8,1.08+k*.4,z,1.31,.13,1.46,gold,.18)
 for y in [-.85,1.12,3.12,5.12,7.12,9.12,11.12,13.12,15.12,17.12]:
  box(s*24.53,y,-32.41,3.4,1.81,2.07,navy,.26)
 box(s*22.69,8,-32.65,.55,22,1.55,steel)
for s in [-1,1]:
 x=s*9.35
 for k in range(3):
  box(x+s*k*.45,-2.635,-18,1.42,.53,1.65,navy,.12)
  box(x+s*k*.45,-2.323,-18,1.42,.087,1.65,gold,.12)
 box(x+s*.46,-2.066,-18,2.34,.42,1.48,ink,.08)
 for k in range(6):
  box(x+s*(k*.36-.43),-2.065,-17.24,.19,.293,.044,gold)
 box(x+s*.46,-1.813,-18,2.34,.115,1.54,steel,.08)
finish('Gantry')
for s in [-1,1]:
 for z in [-31,-20,-9,2,13,24,35]:
  box(s*25.56,10.63,z,.18,6.15,.43,ice)
  box(s*15.95,17.475,z,8.8,.17,1.38,white)
  box(s*24.34,3.99,z+4,1.02,.17,5.94,white)
 box(s*22.28,8.12,-31.93,.168,21.43,.13,white)
finish('Strips',True)
# Turntable and the hydraulic cradle under the selected airframe.
cyl(0,.085,0,5.45,.17,ink,n=64)
cyl(0,.2,0,5.32,.12,steel,n=64)
cyl(0,.282,0,5.24,.06,navy,n=64)
for i in range(48):
 a=i*tau/48
 beam((4.83*cos(a),.312,4.83*sin(a)),(5.12*cos(a),.312,5.12*sin(a)),.051,white if i%4 else gold,6)
for s in [-1,1]:
 box(s*.67,.414,0,.4,.22,3.81,rubber,.03)
 for k in [-1,1]:
  beam((s*.66,.52,k*1.65),(s*.66,1.3,-k*1.35),.167,gold)
  cyl(s*.64,1.19,k*.97,.129,.428,silver)
 box(s*.65,1.34,0,.48,.18,3.21,rubber,.056)
finish('Lift')
for i in range(24):
 a=i*tau/24
 beam((5.4*cos(a),.175,5.4*sin(a)),(5.4*cos(a+.21),.175,5.4*sin(a+.21)),.038,white,6)
finish('LiftLight',True)
export('Workshop',*parts)
path=out+'/Workshop.glb'
b.ops.wm.save_as_mainfile(filepath=out+'/Workshop.blend',compress=True)
with gzip.GzipFile(out+'/Workshop.bin','wb',mtime=0) as f:f.write(open(path,'rb').read())
os.remove(path)
