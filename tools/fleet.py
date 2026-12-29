import bpy as B, math as M, os
from mathutils import Vector
out=os.path.abspath('assets/')
def mat(n,c,m=.24,r=.4):
 a=B.data.materials.new(n);a.diffuse_color=tuple((int(c[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,);a.metallic=m;a.roughness=r;return a
def mesh(n,v,f,c,bevel=0):
 a=B.data.meshes.new(n);a.from_pydata([(x,-z,y) for x,y,z in v],[],f);a.update();o=B.data.objects.new(n,a);B.context.collection.objects.link(o);o.data.materials.append(c)
 if bevel:
  b=o.modifiers.new('Edge','BEVEL');b.width=bevel;b.segments=2
 return o
def plate(points,y,t,c,b=0):
 n=len(points);return mesh('Foil',[(x,h,z) for h in [y-t/2,y+t/2] for x,z in points],[tuple(range(n)),tuple(reversed(range(n,n*2)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],c,b)
def box(x,y,z,w,h,d,c,b=0):
 return plate([(x-w/2,z-d/2),(x+w/2,z-d/2),(x+w/2,z+d/2),(x-w/2,z+d/2)],y,h,c,b)
def loft(rings,c,x=0,n=16):
 v=[(x+w*M.cos(i*M.tau/n),y+h*M.sin(i*M.tau/n),z) for z,w,h,y in rings for i in range(n)]
 f=[tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))]+[(i,j,j+n,i+n) for i in range(len(v)-n) for j in [i+1 if (i+1)%n else i+1-n]]
 return mesh('Airfoil',v,f,c)
def bar(a,b,w,c):
 v=Vector(b)-Vector(a);o=box(0,0,0,w,w,v.length,c);x,y,z=(Vector(a)+Vector(b))*.5;o.location=x,-z,y;o.rotation_mode='QUATERNION';o.rotation_quaternion=Vector((v.x,-v.z,v.y)).to_track_quat('Y','Z')
def disk(x,y,z,r,d,c):loft([(z,r,r,y),(z+d,r,r,y)],c,x,16)
for j in range(4):
 B.ops.wm.read_factory_settings(use_empty=True)
 paint=mat('Enamel',['177ada','dc3115','ffc52f','0cb5aa'][j]);white=mat('Ivory','f5f1dd' if j!=2 else '4b5760');dark=mat('Carbon','172536');steel=mat('Alloy','647688',.65);black=mat('Graphite','0b1421');blue=mat('Glass','09547b',.55,.14);ice=mat('Signal','64faff',0);red=mat('Rescue','ff5322');gold=mat('Brass','ffb22a')
 for cab in [False,True]:
  B.ops.object.select_all(action='SELECT');B.ops.object.delete()
  if not cab:
   L=[6,8,5.7,6.4][j];w=[.91,.8,1.34,1.1][j]
   loft([(-L,.035,.04,-.04),(-L*.8,.33,.34,0),(-3,w*.72,.55,.13),(-1,w,.88,.21),(1,w*1.25,.83,.19),(3.9,w*.86,.61,.14),(4.7,.6,.5,.15)],white)
   loft([(-L-.03,.03,.03,-.04),(-L*.79,.38,.38,0)],dark)
   loft([(-3,.12,.16,.58),(-2,.63,.65,.76),(-.9,.71,.79,.86),(.4,.65,.6,.89),(1.65,.19,.14,.88)],blue)
   loft([(-1.25,.72,.79,.86),(-1.12,.735,.815,.86)],dark)
   loft([(.53,.64,.62,.9),(1.8,.49,.44,.86),(4,.24,.21,.67)],paint)
   for s in [-1,1]:
    X=[5.6,5.15,7.5,6.95][j];A=[1.55,2.65,.15,3.3][j];Z=[2.8,3.5,1.82,4.22][j];front=[-2.3,-3.3,-1.5,-3.8][j]
    def wing(arr,y,t,c,b=0):plate([(s*x,z) for x,z in arr][::s],y,t,c,b)
    wing([(.46,front),(X,A),(X,Z),(1,3.1 if j!=3 else 4.25)],.09,.23,white,.055)
    def edge(u):return front+(A-front)*(u-.46)/(X-.46)
    wing([(.53,front+.04),(X,A),(X,A+.35),(1,edge(1)+.46)],.213,.034,dark)
    for a,b,c in [(.5,.62,paint),(.67,.70,dark),(.86,1,paint)]:
     def back(u):return (4.25 if j==3 else 3.1)+(Z-(4.25 if j==3 else 3.1))*(u-1)/(X-1)
     a*=X;b*=X;wing([(a,edge(a)),(b,edge(b)),(b,back(b)),(a,back(a))],.225,.044,c)
    bar((s*X,.17,A),(s*X,.4,Z),.14,paint);box(s*X,.32,Z,.16,.12,.24,ice if s>0 else red)
    if j==3:wing([(.45,-3.7),(2.95,-2),(2.6,-1.73),(.3,-2.2)],.32,.13,paint)
    if j!=3:wing([(.28,2.6),(3.2,4.56),(3.28,5.23),(.32,4.63)],.31,.16,paint,.032)
    a=[.18,.88,2.1,1.65][j]
    if s==1 or j>0:
     for h,k,c in [(0,.78,paint),(.78,.86,white),(.86,1,dark)]:
      def fin(t,z):return (s*(a+t*(.07 if j==0 else .67)),.37+2.4*t,z)
      v=[fin(h,1.18+2.41*h),fin(h,4.67+.04*h),fin(k,4.67+.04*k),fin(k,1.18+2.41*k)]
      mesh('Deriva',v+[(x+.11,y,z) for x,y,z in v],[(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],c)
    if j==2:box(a*s,.2,2.7,.42,.46,4.4,white,.08)
    ex=s*[0,.8,1.72,1][j]
    if j!=0 or s==1:
     loft([(-1.4,.52,.51,-.04),(-.8,.69,.68,0),(3.4,.78,.73,0),(4.54,.61,.61,.06)],paint,ex)
     disk(ex,-.04,-1.42,.46,.08,black);disk(ex,.06,4.45,.63,.39,steel);disk(ex,.06,4.85,.56,.13,black);disk(ex,.06,4.99,.43,.03,ice)
    disk(s*2.41,-.17,-1.56,.145,3.55,dark);disk(s*2.41,-.17,-1.65,.09,.17,steel)
    wing([(w*.69,-3.3),(w*1.53,-1.58),(w*1.33,2),(.62,1.2)],.42,.24,paint,.05)
    box(s*1.3,-.61,1.48,.22,.35,.82,black,.06)
  else:
   box(0,-.91,0,1.39,.08,2.45,black)
   box(0,-.45,.34,.54,.94,.18,dark,.05);box(0,-.06,.34,.33,.31,.2,black,.05)
   box(0,-.63,-.88,1.53,.77,.35,dark,.065)
   box(0,-.39,-.684,1.22,.36,.07,black,.021)
   box(0,-.191,-.858,1.2,.045,.39,steel,.016)
   for s in [-1,1]:
    box(.63*s,-.54,0,.12,.88,1.77,dark,.032);box(.56*s,-.122,-.03,.085,.054,1.6,paint,.014)
    box(.488*s,-.57,-.12,.202,.19,1.07,black,.023)
    for i in range(9):
     box(.49*s,-.46,.26-i*.085,.128,.028,.049,steel if i%3 else paint,.006)
    bar((.55*s,-.13,-.48),(.39*s,.29,-.39),.035+j*.005,dark)
    bar((.39*s,.29,-.39),(0,.46,-.33),.045,dark)
    bar((.55*s,-.13,.32),(.36*s,.3,.32),.06,dark)
    bar((.36*s,.3,.32),(0,.45,.32),.063,dark)
    for i in range(5):
     x=s*(.09+i*.085);box(x,-.548,-.639,.062,.043,.04,steel,.005);box(x,-.534,-.615,.04,.009,.012,[red,ice,gold][(i+j)%3])
    for i in range(3):
     disk(s*(.49+j*.006),-.285-i*.093,-.656,.042,.018,steel);disk(s*(.49+j*.006),-.285-i*.093,-.636,.033,.006,black)
     bar((s*.49,-.285-i*.093,-.626),(s*.47,-.263-i*.093,-.626),.006,ice)
    box(s*.53,-.26,-.72,.14,.079,.124,paint,.012)
    box(s*.16,-.77,-.6,.18,.07,.2,steel,.02)
    bar((s*.45,-.16,-.62),(s*.34,-.2,-.75),.023,paint)
   for i in range(8+j):box((i-4)*.058,-.211,-.65,.046,.012,.016,paint if i<5 else ice)
  B.ops.object.select_all(action='SELECT');B.context.view_layer.objects.active=B.context.selected_objects[0];B.ops.object.convert(target='MESH');B.ops.object.join();o=B.context.object;o.name=('Cabin' if cab else 'Jet')+str(j)
  B.ops.object.transform_apply(location=True,rotation=True,scale=True)
  B.ops.object.mode_set(mode='EDIT');B.ops.mesh.select_all(action='SELECT');B.ops.mesh.normals_make_consistent(inside=False);B.ops.object.mode_set(mode='OBJECT')
  path=out+'/'+o.name
  B.ops.wm.save_as_mainfile(filepath=path+'.blend',compress=True)
  B.ops.export_scene.gltf(filepath=path+'.glb',export_format='GLB')
