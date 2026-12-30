"""Right glove, deform rig and flight-jacket sleeve. Run blender -b -P tools/pilot.py."""
import bpy as B, math, os
from math import sin, cos, pi, tau
from mathutils import Vector
B.ops.wm.read_factory_settings(use_empty=True)
B.context.preferences.filepaths.save_version=0
# Author in cockpit millimetres, with the lever centre at the origin.
def xyz(v): return (v[0]*.001,-v[2]*.001,v[1]*.001)
def mat(name,col,rough,metal=0):
 m=B.data.materials.new(name); m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF')
 b.inputs['Base Color'].default_value=(*[(a/255)**2.2 for a in bytes.fromhex(col)],1)
 b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
 return m
hide=mat('FlightHide','334457',.64)
rubber=mat('GripRubber','131e2b',.7)
guard=mat('Knuckle','536c80',.42,.24)
gold=mat('Rescue','ffaf24',.52)
thread=mat('Thread','c9dfd7',.48)
fabric=mat('Nomex','496467',.89)
band=mat('Webbing','20323c',.81)
steel=mat('Latch','83929e',.31,.73)
def reset():
 global vs,faces,mats,ws,uvs,ao
 vs=[];faces=[];mats=[];ws=[];uvs=[];ao=[]
reset()
def loft(rows,m,bone='Palm',loop=True):
 start=len(vs);n=len(rows[0])
 for j,row in enumerate(rows):
  for i,v in enumerate(row):
   vs.append(xyz(v))
   ws.append(bone(v) if callable(bone) else {bone:1})
   ao.append(.62 if j==0 or j==len(rows)-1 else 1)
   if i==0 or j==0:continue
   q=len(vs)-1
   faces.append((q-n-1,q-n,q,q-1));mats.append(m)
   uvs.append([(k/(n-1)*2,l/(len(rows)-1)*max(.35,len(rows)*.11)) for k,l in [(i-1,j-1),(i,j-1),(i,j),(i-1,j)]])
  if loop:
   # Stitch UV seam with shared normals via mesh cleanup below.
   pass
 for j in [0,len(rows)-1]:
  faces.append(tuple(range(start+n*j,start+n*(j+1)-1)));mats.append(m)
  uvs.append([(.5+cos(tau*i/(n-1))*.48,.5+sin(tau*i/(n-1))*.48) for i in range(n-1)])
def sp(v,p):return math.copysign(abs(v)**p,v)
def ring(x,y,z,w,h,p=.82,n=16):
 return [(x+w*sp(cos(i*tau/n),p),y+h*sp(sin(i*tau/n),p),z) for i in range(n+1)]
def pad(x,y,z,w,h,d,m,bone='Palm',p=.57):
 loft([ring(x,y,z+d*t,w*r,h*r,p,12) for t,r in [(-1,.68),(-.76,.95),(0,1),(.76,.95),(1,.68)]],m,bone)
def cord(points,r,m,bone='Palm'):
 rows=[]
 for i,a in enumerate(points):
  v=(Vector(points[min(i+1,len(points)-1)])-Vector(points[max(i-1,0)])).normalized()
  u=v.orthogonal().normalized();w=v.cross(u)
  rows.append([Vector(a)+r*(cos(k*tau/6)*u+sin(k*tau/6)*w) for k in range(7)])
 loft(rows,m,bone)
def finish(name,skin):
 mesh=B.data.meshes.new(name);mesh.from_pydata(vs,[],faces);mesh.update()
 obj=B.data.objects.new(name,mesh);B.context.collection.objects.link(obj)
 B.context.view_layer.objects.active=obj;obj.select_set(True)
 uv=mesh.uv_layers.new(name='Fabric')
 color=mesh.color_attributes.new(name='Ambient',type='FLOAT_COLOR',domain='POINT')
 for k,a in enumerate(ao):color.data[k].color=(a,a,a,1)
 used=list(dict.fromkeys(mats))
 for m in used:mesh.materials.append(m)
 for f,mt,coords in zip(mesh.polygons,mats,uvs):
  f.material_index=used.index(mt);f.use_smooth=True
  for k,co in zip(f.loop_indices,coords):uv.data[k].uv=co
 if skin:
  for k,d in enumerate(ws):
   for name,w in d.items():
    if w>0:(obj.vertex_groups.get(name) or obj.vertex_groups.new(name=name)).add([k],w,'REPLACE')
 B.ops.object.mode_set(mode='EDIT');B.ops.mesh.select_all(action='SELECT')
 B.ops.mesh.remove_doubles(threshold=.000001);B.ops.mesh.normals_make_consistent(inside=False)
 B.ops.object.mode_set(mode='OBJECT');obj.select_set(False)
 reset()
 return obj
bones=[('Palm',(45,0,78),None)]
# Thenar mound, tapered heel, protective back plate and contrast piping.
loft([ring(*a) for a in [(50,0,-30,7,31),(51,0,-23,13,43),(52,0,-6,16,47),(51,1,19,17,46),(48,2,42,19,42),(43,0,61,21,36),(39,-2,82,25,32),(38,-3,97,22,29)]],hide)
pad(38,12,35,11,24,22,rubber,p=.9)
pad(66,0,19,6,37,22,rubber)
pad(69,0,19,5,34,19,guard)
for y in [-22,0,22]:
 pad(74,y,20,1.6,7,12,rubber)
for s in [-1,1]:
 cord([(60,s*37,-14),(64,s*39,9),(62,s*36,30),(56,s*35,52)],1.25,gold)
 for k in range(7):cord([(64-k*.6,s*35,k*6),(64-k*.6,s*35,k*6+3)],.45,thread)
for i,(y,L,r) in enumerate([(33,91,11.1),(11,96,11.5),(-11,89,10.7),(-31,74,9.6)]):
 z=-21+[0,-3,0,6][i];x=49-(i==3)*2
 names=['Digit%d_%d'%(i,j) for j in range(3)]
 for h,t in enumerate([0,.44,.75]):bones.append((names[h],(x,y,z-t*L),names[h-1] if h else 'Palm'))
 def weights(v):
  t=(z-v[2])/L
  for j,u in enumerate([0,.44,.75]):
   if t<u+.10:
    a=min(1,max(0,(t-u+.10)/.20));return {names[j]:a,names[j-1] if j else 'Palm':1-a}
  return {names[2]:1}
 loft([ring(x,y,z-t*L,r*w,r*w*.92,.82,12) for t,w in [(-.15,.74),(-.07,1),(0,1.06),(.13,1),(.32,.91),(.39,.98),(.44,.91),(.5,.95),(.62,.86),(.71,.87),(.75,.78),(.80,.85),(.91,.81),(.97,.64),(1,.27)]],hide,weights)
 pad(x+11,y,z+3,5,r*.89,12,rubber,weights,.74)
 pad(x+14,y,z+3,4,r*.73,9,guard,weights,.75)
 for t in [.24,.59,.868]:pad(x+r*.81,y,z-t*L,2.7,r*.71,L*(.094 if t<.7 else .106),rubber,weights,.82)
 for t in [.36,.53,.67]:pad(x+r*.85,y,z-t*L,1.5,r*.63,1.35,guard,weights)
 pad(x-r*.75,y,z-.86*L,2.5,r*.62,L*.105,rubber,weights,.85)
 pad(x+11,y,z-.17*L,1,r*.68,1.6,gold if i==0 else thread,weights)
# Thumb wraps across the back of the grip. Its joints close independently.
bones.extend([('Thumb0',(38,18,58),'Palm'),('Thumb1',(12,42,63),'Thumb0'),('Thumb2',(-6,53,62),'Thumb1')])
def th(v):
 for i,p in enumerate([34,12,-6]):
  if v[0]>p-7:
   a=min(1,max(0,(p+7-v[0])/14))
   return {'Thumb%d'%i:a,'Thumb%d'%(i-1) if i else 'Palm':1-a}
 return {'Thumb2':1}
loft([[(x+sin(t*tau/14)*r*.45,y+sin(t*tau/14)*r,z+cos(t*tau/14)*r*.93) for t in range(15)] for x,y,z,r in [(48,10,52,12),(37,17,55,20),(26,30,59,17),(13,42,62,14),(5,47,63,13),(-5,53,63,12),(-14,56,62,12),(-22,58,61,10),(-27,59,60,4)]],hide,th)
pad(10,42,74,10,7,3,rubber,th,.83)
pad(-12,55,72,9,7,3,guard,th,.8)
# Gauntlet, buckle, ribbed closure and double chevron.
loft([ring(38,-3,z,w,h) for z,w,h in [(63,25,34),(68,29,38),(82,32,39),(103,34,41),(111,31,38)]],rubber)
for z in [69,74,79,104,108]:
 loft([ring(38,-3,z+k,33+k*.2,40+k*.2) for k in [-1.6,0,1.6]],band)
pad(71,0,92,4,23,10,steel);pad(75,0,92,2,19,7,rubber)
for z in [87,94]:cord([(78,-10,z),(78,0,z+4),(78,10,z)],1.6,gold)
glove=finish('Gauntlet',True)
# Sleeve longitudinal axis +Z, local origin inside cuff.
rows=[]
for i in range(49):
 t=i/48;z=t*268
 row=[]
 for k in range(29):
  a=tau*k/28
  q=sin(9*tau*t+.95*sin(a*2+5*t)+.4*cos(3*a-7*t))
  r=38+30*t**.72+3.1*q+1.7*sin(4*a+13*t)+1.7*sin(19*tau*t+cos(a))
  row.append((r*cos(a),1.06*r*sin(a),z))
 rows.append(row)
loft(rows,fabric)
for z,r,m in [(6,43,band),(12,44,band),(18,45,gold),(24,46,band),(254,71,band)]:
 loft([ring(0,0,z+k,r+e,(r+e)*1.06,1,24) for k,e in [(-3,-2),(-2,0),(2,0),(3,-2)]],m)
for s in [-1,1]:
 cord([(s*(47+t*.10),12,t) for t in range(33,242,8)],1.3,band)
pad(56,2,146,8,28,51,band)
pad(62,2,146,5,24,47,hide)
for y in [-11,11]:cord([(67,y,109),(68,y,184)],1.8,steel)
pad(68,11,129,2.8,4,12,gold)
sleeve=finish('Jacket',False)
arm=B.data.armatures.new('Pilot');rig=B.data.objects.new('Pilot',arm)
B.context.collection.objects.link(rig);B.context.view_layer.objects.active=rig;rig.select_set(True)
B.ops.object.mode_set(mode='EDIT')
for name,head,parent in bones:
 b=arm.edit_bones.new(name);b.head=xyz(head);b.tail=b.head+Vector((0,.016,0))
 if parent:b.parent=arm.edit_bones[parent]
B.ops.object.mode_set(mode='OBJECT')
glove.parent=rig;glove.modifiers.new('Finger motion','ARMATURE').object=rig
sleeve.location=xyz((38,-3,98))
out=os.path.abspath('assets/Pilot')
B.ops.wm.save_as_mainfile(filepath=out+'.blend',compress=True)
B.ops.export_scene.gltf(filepath=out+'.glb',export_format='GLB',export_animations=False,export_yup=True,export_vertex_color='ACTIVE')
