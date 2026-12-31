"""Coroa do Céu / Série 03. From game/: blender -b -t 6 -P tools/fleet.py
Distances in metres. Authoring frame x right, y up, z aft.
"""
import sys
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
 if cabin:
  # Planar UVs in metres and short-range ambient occlusion in linear RGB.
  from mathutils.bvhtree import BVHTree
  tree=BVHTree.FromPolygons([v.co for v in me.vertices],[p.vertices[:] for p in me.polygons])
  layer=me.uv_layers.new(name='Surface')
  colors=me.color_attributes.new(name='Color',type='BYTE_COLOR',domain='CORNER')
  layer=me.uv_layers['Surface']
  for p in me.polygons:
   n=p.normal;axis=max(range(3),key=lambda i:abs(n[i]))
   u=n.orthogonal().normalized();v=n.cross(u)
   rays=[(n*.72+u*cos(k*tau/8)+v*sin(k*tau/8)).normalized() for k in range(8)]
   scale=18 if mats[p.material_index].name=='Carbon' else 5
   for i in p.loop_indices:
    pos=me.vertices[me.loops[i].vertex_index].co
    layer.data[i].uv=(pos[1 if axis==0 else 0]*scale,pos[1 if axis==2 else 2]*scale)
    origin=pos.lerp(p.center,.035)+n*.0005
    distances=[tree.ray_cast(origin,d,.128)[3] for d in rays]
    value=1-.082*sum(1-t/.128 for t in distances if t!=None)
    colors.data[i].color=(value,value,value,1)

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
# Queue moving parts so the static fuselage remains the first exported mesh.
def hinge(kind,s,a,b,rows,col):
 axis=Vector(b)-Vector(a)
 if kind!='Rudder':axis*=s
 movements.append((kind,s,Vector(a),axis.normalized(),rows,col))

def mounts():
 for kind,s,origin,axis,rows,col in movements:
  name=kind+('R' if s>0 else 'L')
  joinrings([[tuple(Vector(point)-origin) for point in row] for row in rows],col)
  finish(name)
  ob=B.data.objects[name]
  ob.location=(origin.x,-origin.z,origin.y)
  ob['hinge']=list(axis)
  ob['control']=kind
  ob['side']=s

def wing(s,sections,base,depth=.24,Y=.12,role=None):
 def pt(k,t,h):
  x,a,b=sections[k];return (x*s,Y+h,a+(b-a)*t)
 for k in range(len(sections)-1):
  def band(u,v,h,c):
   geo([pt(k,u,h),pt(k+1,u,h),pt(k+1,v,h),pt(k,v,h)],[(0,1,2,3)],c)
  kind=role or (['Flap','Aileron',None] if j!=3 else [None,'Flap',None,'Elevon'])[k]
  cut=.61 if role else .79
  if kind:
   # Keep the inboard strip fixed under the nacelle and fuselage.
   start={'Flap':[1.51,1.61,1.99,2.15][j],'Canard':.87,'Elevator':[.94,1.57,.87,0][j]}.get(kind,0)
   inset=max(.017,(start-sections[k][0])/(sections[k+1][0]-sections[k][0]))
   if inset>.03:
    joinrings([[Vector(pt(k,t,h*depth)).lerp(Vector(pt(k+1,t,h*depth)),u) for t,h in [(cut,0),(1,-.38),(cut,-.82)]] for u in [0,inset-.009]],base)
   profile=[(0,-.28),(.10,0),(cut,0),(cut,-.82),(.18,-1)]
   axis=[pt(i,cut,-.41*depth) for i in (k,k+1)]
   rows=[]
   for i in (k,k+1):
    # Narrow clearance at the root, tip and hinge line.
    row=[]
    gap=min(.116,.34*depth/(sections[i][2]-sections[i][1]))
    for t,h in [(cut+.012,-.39),(cut+gap,-.10),(.95,-.20),(1,-.38),(.95,-.55),(cut+gap,-.71)]:
     row.append(Vector(pt(i,t,depth*h)).lerp(Vector(pt(2*k+1-i,t,depth*h)),inset if i==k else (.08 if j==3 else .085 if j==2 and role else .028)))
    rows.append(row)
   hinge(kind,s,*axis,rows,paint if kind=='Elevon' else base)
  else:profile=[(0,-.28),(.10,0),(.8,0),(1,-.38),(.78,-.84),(.18,-1)]
  joinrings([[pt(i,t,h*depth) for t,h in profile] for i in [k,k+1]],base)
  band(.10,.157,.008,carbon);band(.16,.179,.009,trim)
  band(cut-.06,cut-.04,.008,carbon);band(cut-.034,cut,.009,metal)
  for t in [.28,.56,.94]:
   def interpolate(h):
    a=Vector(pt(k,h,.014));return a.lerp(Vector(pt(k+1,h,.014)),t)
   edge(interpolate(cut-.042),interpolate(cut),.015,black,4)
  edge(pt(k,.17,.004),pt(k,cut-.05,.004),.009,carbon,4)
def fin(x,y,a,b,h,sweep,cant,c):
 def P(t,z):return (x+cant*t,y+t*h,a+t*sweep+(b-a-t*sweep*.83)*z)
 moving=abs(x)<5
 end=.68 if moving else 1
 if moving:
  start=[.29,.185,.236,.38][j]
  joinrings([[(X+side*.046*(1-.53*t),Y,Z) for t,z in [(0,end),(start-.015,end),(start-[.06,.045,.05,.14][j],1),(0,1)] for X,Y,Z in [P(t,z)]] for side in [-1,1]],c)
  rows=[[(X+side*.046*(1-.53*t),Y,Z) for side,z in [(-1,.718),(-.35,1),(.35,1),(1,.718)] for X,Y,Z in [P(t+(.101 if j==3 and z==1 and t==start else 0),z)]] for t in [start,.975]]
  hinge('Rudder',1 if x>0 else -1,P(0,end),P(1,end),rows,c)
 for lo,hi,col in [(0,.65,c),(.65,.68,carbon),(.68,.76,trim),(.76,.92,c),(.92,1,carbon)]:
  joinrings([[(X+side*.047*(1-.53*t),Y,Z) for t,z in [(lo,0),(hi,0),(hi,end),(lo,end)] for X,Y,Z in [P(t,z)]] for side in [-1,1]],col)
 for side in [-1,1]:
  def on(t,z):return tuple(Vector(P(t,z))+Vector((side*.05*(1-.53*t),0,0)))
  edge(on(.08,end-.02),on(.9,end-.02),.012,black,4)
  edge(on(.37,.18),on(.51,.48),.043,white,5)
  edge(on(.28,.18),on(.42,.48),.043,white,5)
def collar(x,y,z,r,profile,col,n=32):
 # Revolve a hollow section around the engine. No caps across the fan aperture.
 rows=[[(x+r*u*cos(t),y+r*u*sin(t),z+r*d) for u,d in profile] for t in [i*tau/n for i in range(n)]]
 m=len(profile)
 geo(sum(rows,[]),[(i*m+k,i*m+(k+1)%m,((i+1)%n)*m+(k+1)%m,((i+1)%n)*m+k) for i in range(n) for k in range(m)],col,True)
def rotor(x,y,z,r,sign,blade_material=None):
 # Physical curved vanes, with a stepped, pitched section rather than a flat decal.
 for i in range(13):
  rows=[]
  for u,sweep,w,h in [(.249,0,.38,.065),(.44,.073,.33,.055),(.59,.216,.245,.047),(.698,.335,.166,.033)]:
   def blade(t,d):
    a=tau*i/13+sign*(sweep+t*w)
    return (r*u*cos(a),r*u*sin(a),sign*r*d)
   rows.append([blade(0,-h),blade(.54,.01),blade(1,h),blade(.94,h-.019),blade(.5,-.012),blade(0,-h-.02)])
  joinrings(rows,blade_material or metal)
 collar(0,0,0,r,[(.242,-.081),(.272,-.081),(.272,.081),(.242,.081)],metal,24)
 name='Rotor'+('Front' if sign<0 else 'Aft')+('L' if x<0 else 'R')
 finish(name)
 ob=B.data.objects[name];ob.location=(x,-z,y);ob['fan']=sign*(-1 if x<0 else 1)
def turbine(x,y,z,r,length):
 a=z-length
 # Engine barrel, inspection bands, recessed stator and slotted nozzle.
 for lo,hi,R,Q,c in [(0,.13,.95,1.01,carbon),(.13,.19,1.015,1.025,white),(.19,.64,1.025,.98,paint),(.64,.68,.99,.99,trim),(.68,.76,.99,.96,carbon)]:
  tube(x,y,a+lo*length,a+hi*length,r*R,c,r*Q,32)
 if j==2:
  collar(x,y,a,r,[(.715,0),(.716,-.30),(.75,-.36),(.86,-.36),(.95,-.23),(.96,.02)],metal)
  collar(x,y,a,r,[(.796,-.361),(.82,-.362),(.82,-.369),(.796,-.369)],black)
  tube(x,y,a-.026,a,.71*r,black,n=32)
  tube(x,y,a-.43*r,a,.055*r,carbon,.253*r,24)
  fans.append((x,y,a-.19*r,r,-1))
 # The old airframes have buried inlets. Their fans are exposed at the exhaust only.
 tube(x,y,a+.76*length,z-.32*r,.94*r,steel,.85*r,32)
 tube(x,y,z-.32*r,z-.265*r,.742*r,black,n=32)
 collar(x,y,z,r,[(.713,-.31),(.713,-.021),(.74,.022),(.802,.022),(.868,-.34)],carbon)
 collar(x,y,z,r,[(.716,-.008),(.736,.024),(.758,.024),(.758,0)],signal)
 collar(x,y,z,r,[(.414,-.256),(.427,-.252),(.682,-.25),(.682,-.27)],trim)
 for i in range(16):
  def p(u,d,l):
   t=i*tau/16+d
   return (x+r*u*cos(t),y+r*u*sin(t),z+l*r)
  joinrings([[p(u+v,d,l) for u,d,l in [(.956,0,-.82),(.956,.372,-.82),(.809,.348,.018),(.809,.03,.018)]] for v in [0,.031]],steel if i%2 else metal)
  edge(p(.948,.19,-.61),p(.902,.19,-.35),.013,black)
 tube(x,y,z-.27*r,z+.01*r,.243*r,steel,.208*r,24)
 tube(x,y,z+.009*r,z+.055*r,.19*r,signal,.13*r,24)
 fans.append((x,y,z-.133*r,r,1))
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
   wing(s,[(.38,-3.24,-1.81),(2.36,-2.24,-1.86)],white,.135,.28,'Canard')
   wing(s,[(.42,2.58,4.46),(2.66,3.81,4.58)],white,.14,.18,'Elevator')
   panel([(1.93,-.48),(4.67,-1.60),(4.67,-1.01),(2,1.48)],.136,.012,white)
   panel([(2.19,1.46),(4.63,-.91),(4.61,-.68),(2.24,1.68)],.14,.012,trim)
   fin(s*5.55,.01,-2.19,-.68,.93,.94,s*.18,white)
   fin(.52*s,.57,1.47,4.21,1.62,1.73,s*.85,paint)
   tip=(5.57,-.73);serial=(3.04,.02,.28)
  elif j==1:
   wing(s,[(.52,-4.09,3.41),(1.83,-2.22,3.51),(4.32,1.31,3.49),(5.15,2.56,3.45)],paint,.29)
   wing(s,[(1.34,3.63,5.18),(3.45,4.34,5.31)],carbon,.15,-.03,'Elevator')
   panel([(1.84,-1.17),(4.99,2.89),(4.01,2.62),(1.87,.21)],.139,.015,white)
   panel([(1.88,.4),(3.89,2.75),(3.68,2.75),(1.88,.77)],.145,.014,carbon)
   fin(1.16*s,.52,.85,4.22,2.07,2.24,.81*s,paint)
   tip=(5.12,3.31);serial=(2.67,2.17,-.3)
  elif j==2:
   wing(s,[(.61,-1.81,2.47),(3.32,-1.64,2.31),(6.87,-1.11,1.57),(7.5,-.55,1.12)],steel,.44)
   wing(s,[(.53,2.54,4.65),(3.3,3.2,4.57)],paint,.24,.18,'Elevator')
   fin(3.18*s,.15,2.92,4.55,1.78,.59,.05*s,carbon)
   panel([(3.32,-1.19),(5.94,-.77),(5.94,1.03),(3.32,1.44)],.142,.022,paint)
   for i in range(3):
    x=5.82+i*.31;panel([(x,-.7),(x+.17,-.68),(x+.48,.81),(x+.29,.85)],.15,.02,black)
   # Paired saddle pylons rise from the aft fuselage, clear of the flap track.
   loft(1.27*s,[(1.13,.12,.1,.46),(1.6,.49,.34,.54),(2.7,.59,.34,.56),(3.32,.34,.24,.58),(3.7,.11,.1,.65)],steel,12,.57)
   loft(1.57*s,[(1.39,.06,.12,.52),(1.92,.32,.32,.60),(3.1,.32,.33,.61),(3.58,.05,.1,.64)],paint,12,.63)
   for u in [3.84,5.27]:
    block(u*s,-.43,.08,.22,.43,1.78,carbon,.08)
    tube(u*s,-.69,-1.54,1.39,.19,steel)
    tube(u*s,-.69,-1.98,-1.51,.02,paint,.19)
   tip=(7.45,.85);serial=(4.54,.06,-.1)
  else:
   wing(s,[(.41,-4.63,2.96),(2.12,-2.77,3.14),(3.38,-1.54,2.62),(4.54,-.13,3.38),(6.95,1.91,2.49)],paint,.37)
   panel([(1.28,-3.07),(5.87,1.61),(4.02,1.25),(2.3,.21)],.135,.018,carbon)
   panel([(1.83,-1.8),(3.86,1.19),(2.06,.02)],.15,.02,white)
   panel([(3.38,1.43),(4.54,1.8),(6.68,2.04),(6.65,2.18),(4.54,2.12),(3.38,1.63)],.14,.018,trim)
   fin(4.16*s,.04,.17,2.96,.89,1.82,.72*s,carbon)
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
  block(x*s,.57,.18,.49,.18,1.32,carbon,.096)
  for k in range(6):
   block(x*s,.661,k*.184-.29,.42,.035,.078,metal if k!=0 else trim)
  block(x*s,.49,-1.01,.47,.218,.64,white if j==1 else carbon,.066)
  for i in range(3):block((x+.13*(i-1))*s,.605,-1,.058,.02,.43,trim if i==0 else paint)
  gun=[1.65,1.78,2.41,2.1][j]*s
  block(gun,-.135,-.52,.21,.24,2.34,steel,.05)
  tube(gun,-.225,-2.25,.81,.128,carbon,n=10)
  tube(gun,-.225,-2.46,-2.12,.096,metal,n=10)
  tube(gun,-.225,-2.49,-2.44,.062,black,n=10)
  if j==2:turbine(s*1.63,1.42,4.31,.78,2.82)
  elif j==1:turbine(s*.815,.04,5.12,.715,4.57)
  elif j==3:turbine(s*1.34,.11,3.63,.59,3.73)
 if j==0:turbine(0,.06,4.98,.82,3.8)
 finish('Jet'+str(j))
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
  edge((.554*s,-.099,.47),(.554*s,-.099,-.79),.003,metal)
  # Each canopy has its own arch profile and rake. No strut across the aiming line.
  if j==0:
   path=[(.57*cos(k*pi/16),-.112+.605*sin(k*pi/16),-.62+.24*sin(k*pi/16)) for k in range(9)]
  elif j==1:path=[(.57,-.11,-.67),(.45,.24,-.55),(.24,.44,-.39),(0,.48,-.38)]
  elif j==2:path=[(.58,-.117,-.65),(.48,.29,-.59),(.39,.41,-.56),(0,.43,-.55)]
  elif j==4:path=[(.58,-.119,-.68),(.513,.187,-.59),(.307,.394,-.499),(0,.394,-.499)]
  else:path=[(.57,-.11,-.42),(.485,.168,-.33),(.319,.39,-.28),(0,.51,-.24)]
  for chain,width in [(path,[.021,.023,.034,.018,.029][j]),([(.57,-.13,.4),(.415,.32,.36),(0,.485,.34)],.042)]:
   for a,b in zip(chain,chain[1:]):
    edge((s*a[0],*a[1:]),(s*b[0],*b[1:]),width,carbon,8)
    edge((s*a[0],a[1],a[2]+width),(s*b[0],b[1],b[2]+width),width*.27,steel if j==2 else paint,6)
  # Padded forearm rests with a rolled seam and a recessed throttle track
  block(s*.485,-.535,-.12,.22,.23,1.21,carbon,.025)
  block(s*.484,-.414,.068,.158,.064,.57,leather,.04)
  for q in [-1,1]:
   edge((s*.484+.061*q,-.382,.30),(s*.484+.061*q,-.382,-.173),.002,steel)
  block(s*.485,-.415,-.429,.158,.02,.391,steel,.024)
  block(s*.485,-.405,-.429,.148,.01,.382,black,.024)
  for q in [-1,1]:
   edge((s*.485+.059*q,-.40,-.587),(s*.485+.059*q,-.40,-.275),.003,metal)
  block(.364*s,-.524,-.27,.156,.07,.53,steel,.016)
  block(.364*s,-.493,-.27,.12,.015,.497,black,.015)
  for k in range(2):
   x=s*(.126+k*.046)
   edge((x,-.89,-.45),(x,-.735,-.675),.012,steel)
  block(s*.15,-.73,-.66,.161,.052,.14,steel,.017)
  for k in range(4):block(s*.15,-.70,-.712+k*.032,.13,.009,.01,black)
 block(0,-.891,-.19,.57,.014,1.4,tread,.04)
 # Machined chamfers, back to front. Keep the entire LCD clear at -.635.
 def plate(x,y,z,w,h,d,c,b=.013):
  def ring(r,t):
   a=w/2-r;v=h/2-r;k=min(b,a*.75,v*.75)
   return [(x+i,y+l,z+t) for i,l in [(-a+k,-v),(a-k,-v),(a,-v+k),(a,v-k),(a-k,v),(-a+k,v),(-a,v-k),(-a,-v+k)]]
  e=min(.004,d*.4,h*.12)
  joinrings([ring(0,-d),ring(0,-e),ring(e,0)],c)
 block(0,-.545,-.843,1.27,.70,.333,carbon,.045)
 plate(0,-.369,-.658,1.16,.36,.046,carbon,.046)
 plate(0,-.36,-.646,.927,.284,.023,steel,.023)
 plate(0,-.36,-.641,.907,.266,.012,metal,.017)
 plate(0,-.36,-.637,.902,.261,.009,black)
 block(0,-.194,-.776,1.17,.038,.287,leather,.04)
 for s in [-1,1]:
  for y in [-.232,-.488]:
   tube(s*.451,y,-.647,-.642,.0055,metal,n=12)
   tube(s*.451,y,-.643,-.641,.0028,black,n=6)
  # Recessed demister vents and aircraft-specific glare shield
  x=.514*s
  plate(x,-.36,-.649,.078,.208,.018,steel,.024)
  plate(x,-.36,-.644,.066,.196,.011,black,.021)
  for k in range(10):
   y=-.433+.016*k
   edge((x-.026,y,-.642),(x+.026,y,-.642),.0035,steel,5)
  path=[[(0,-.169),(.31,-.169),(.58,-.209)],[(0,-.18),(.29,-.154),(.58,-.223)],[(0,-.16),(.44,-.16),(.58,-.228)],[(.58*k/7,-.163-.063*(k/7)**2) for k in range(8)],[(0,-.135),(.15,-.135),(.211,-.174),(.44,-.174),(.58,-.217)]][j]
  for a,b in zip(path,path[1:]):
   for z,r,m in [(-.649,.023,leather),(-.626,.0035,paint)]:
    edge((s*a[0],a[1],z),(s*b[0],b[1],z),r,m,10)
  if j==4:
   for a,b in zip(path,path[1:]):
    edge((s*a[0],a[1]-.014,-.623),(s*b[0],b[1]-.014,-.623),.007,paint,6)
   for k in range(3):
    x=s*(.30+.038*k)
    edge((x,-.208,-.645),(x+.013*s,-.184,-.645),.008,paint,4)
  edge((s*.58,-.221,-.641),(s*.568,-.506,-.641),.009,paint,8)
  edge((s*.579,-.136,.05),(s*.579,-.136,-.58),.003,trim)
 plate(0,-.205,-.626,.296,.041,.034,carbon)
 label(['TT  /  ANDORINHA','VX  /  FALCAO','A-03  CONDOR','ARRAIA   IV','M-07   /   MARTELO'][j],0,-.205,-.625,.024,white,True)
 finish('Cabin'+str(j))
 # Floating controls retain the tracked pivots.
 edge((0,0,0),(0,.195,0),.017,metal,16)
 for k in range(5):edge((0,k*.016,0),(0,k*.016+.012,0),.055-k*.006,black,16)
 edge((0,.133,-.01),(0,.156,-.008),.039,steel,16)
 joinrings([[(r*cos(i*tau/20),y,z+r*1.13*sin(i*tau/20)) for i in range(20)] for y,r,z in [(.15,.037,-.008),(.17,.034,-.006),(.213,.029,0),(.237,.035,.005),(.26,.036,.006)]],leather,True)
 plate(0,.268,.042,.092,.064,.083,steel,.019)
 plate(0,.268,.046,.082,.054,.011,carbon,.016)
 tube(-.012,.269,.046,.049,.019,black,n=20)
 tube(-.012,.269,.049,.054,.015,trim,.013,20)
 edge((.014,.26,.047),(.027,.26,.047),.002,metal)
 block(0,.228,-.043,.036,.051,.019,paint,.005)
 finish('Grip')
 block(0,.056,0,.04,.105,.063,steel,.009)
 edge((-.074,.115,0),(.074,.115,0),.04,leather,20)
 for s in [-1,1]:
  edge((.058*s,.115,0),(.069*s,.115,0),.041,steel,20)
  edge((.055*s,.115,0),(.058*s,.115,0),.041,trim,20)
  edge((.073*s,.115,0),(.076*s,.115,0),.031,steel,20)
  edge((.076*s,.115,0),(.077*s,.115,0),.022,carbon,20)
  edge((.077*s,.115,0),(.078*s,.115,0),.007,metal,6)
 finish('Power')
for j in ([] if __name__ != "__main__" else [4] if "--martelo" in sys.argv else range(5)):
 for cabin in (False,True):
  if j==4 and not cabin:continue # external mesh generated with tools/martelo.py
  if cabin and "--jets-only" in sys.argv:continue
  if not cabin and "--cabins-only" in sys.argv:continue
  B.ops.object.select_all(action='SELECT');B.ops.object.delete();B.ops.outliner.orphans_purge(do_recursive=True);reset();B.context.preferences.filepaths.save_version=0
  paint=material("Enamel",['0967e3','ec2030','ffb414','00c0ac','f9a917'][j],.26,.25)
  trim=material("Flash",['25e6ff','ff9c16','ffda52','afff51','ffe293'][j],.19,.27,.17)
  white=material("Ceramic","edf3fc",.22,.28)
  carbon=material("Carbon","1c2b40",.44,.32)
  black=material("Rubber","080f1c",.11,.49)
  steel=material("Gunmetal","485869",.71,.29)
  metal=material("Nickel","a1adbd",.81,.23)
  signal=material("Signal",['68edff','ff9563','ffc356','5effdb','62ecff'][j],0,.28,2.1)
  glass=material("Visor",['153664','391737','343652','102b45','143877'][j],.67,.105)
  if cabin:
   leather=material("Leather","303c46",0,.67)
   tread=material("Tread","4c5964",.55,.52)
   cockpit()
   B.data.objects['Grip'].location=(.345,.323,-.535)
   B.data.objects['Power'].location=(-.375,.28,-.403)
  else:
   movements=[];fans=[];plane();mounts()
   for fan in fans:rotor(*fan)
  path=out+'/'+('Cabin' if cabin else 'Jet')+str(j)
  B.ops.wm.save_as_mainfile(filepath=path+'.blend',compress=True)
  B.ops.export_scene.gltf(filepath=path+'.glb',export_format='GLB',export_yup=True,export_extras=not cabin,export_vertex_color="ACTIVE")
