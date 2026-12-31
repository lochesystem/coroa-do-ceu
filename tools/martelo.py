"""Blender 4.3.2 • blender -b -P tools/martelo.py from repository root."""
import os
# Shared fleet geometry helpers. Runtime finishes.js supplies texture maps.
import sys
sys.path.insert(0,os.path.abspath("tools"))
import fleet
from fleet import B, reset, material, geo, joinrings, edge, block, loft, tube, collar, hinge, finish, mounts, rotor, cos, sin, pi, tau, out
fleet.cabin=False
fleet.movements=[]
fans=[]
B.ops.object.select_all(action='SELECT');B.ops.object.delete();B.ops.outliner.orphans_purge(do_recursive=True);reset();B.context.preferences.filepaths.save_version=0
paint=material("Enamel",'ffb414',.26,.25)
trim=material("Flash",'ffda52',.19,.27,.17)
white=material("Ceramic","edf3fc",.22,.28)
carbon=material("Carbon","1c2b40",.44,.32)
black=material("Rubber","080f1c",.11,.49)
steel=material("Gunmetal","485869",.71,.29)
fleet.metal=metal=material("Nickel","a1adbd",.81,.23)
signal=material("Signal",'ffc356',0,.28,2.1)
vanes=material('Pás','657489',.45,.33,.04)
glass=material('Visor','123877',.58,.113)
gold=material('Ochre','cf7408',.4,.32)
dark=material('Anthracite','303541',.5,.33)
bladeMat=material('Titanium','677586',.66,.3)

def plate(s,pts,c):
 geo([(s*x,y,z) for x,y,z in pts],[(0,1,2,3) if s==1 else (3,2,1,0)],c)
def side(x,width,pts,c):
 joinrings([[(x+off,y,z) for z,y in pts] for off in [-width/2,width/2]],c)
def frame(z,w,h,y):
 return [(w*u,y+h*v,z) for u,v in [(1,.49),(.73,.90),(.52,1),(-.52,1),(-.73,.9),(-1,.49),(-1,-.57),(-.63,-1),(.63,-1),(1,-.57)]]
def hull(rows,colors):
 for i,(a,b) in enumerate(zip(rows,rows[1:])):
  A=frame(*a);C=frame(*b)
  joinrings([A,C],colors[i])
  if i:
   for p,q in zip(A,A[1:]+A[:1]):edge(p,q,.012,carbon)
hull([(-6.55,.32,.205,-.34),(-5.76,.64,.50,-.19),(-5.25,.78,.62,-.125),(-4.14,.95,.76,-.04),(-2.92,1.075,.85,0),(-1.68,1.075,.89,.02),(-.93,1.13,.93,.03),(1.34,1.14,.95,.04),(2.49,.955,.79,.04),(2.93,.77,.61,0)], [steel,dark,paint,paint,carbon,paint,paint,paint,dark])
# Canopy rails follow the same cross sections as the glazing.
hood=[(-5.00,.24,.075,.51),(-4.79,.426,.238,.552),(-4.38,.59,.457,.604),(-3.8,.708,.633,.70),(-3.12,.755,.726,.77),(-2.48,.75,.724,.835),(-1.9,.728,.625,.878),(-1.58,.69,.53,.90)]
def cap(z,w,h,y):
 return [(w*cos(pi*k/20),y+h*sin(pi*k/20),z) for k in range(21)]+[(-w*.84,y-.12,z),(w*.84,y-.12,z)]
for i,(a,b) in enumerate(zip(hood,hood[1:])):
 for s in [-1,1]:
  p,q=[(s*w,y,z) for z,w,h,y in (a,b)]
  edge(p,q,.058,carbon,8);edge((p[0],p[1]+.044,p[2]),(q[0],q[1]+.044,q[2]),.014,metal)
joinrings([cap(*a) for a in hood],glass,True)
for a in [hood[2],hood[-2],hood[-1]]:
 ring=cap(*a)
 for p,q in zip(ring[:20],ring[1:21]):edge(p,q,.034 if a==hood[-1] else .016,carbon,6)
loft(0,[(-1.6,.76,.49,.965),(-1.34,.825,.53,.931),(-1.12,.81,.5,.94)],carbon,12,.59,False)
loft(0,[(-1.12,.82,.51,.94),(-.6,.89,.49,.94),(1.21,.81,.413,.95),(2.51,.58,.21,.77),(2.91,.414,.155,.52)],paint,12,.59,False)
block(0,1.443,-.399,.646,.052,1.016,carbon,.085)
for n in range(8):block(0,1.477,-.79+.112*n,.52,.024,.045,steel,.01)
for n in range(6):block(0,.32-n*.12,2.935,.92,.065,.065,steel,.02)
for s in [-1,1]:
 side(s*1.084,.035,[(-2.89,.33),(-1.74,.39),(-1.74,-.356),(-2.89,-.4)],dark)
 # stencil 07
 x=1.108*s
 for u,v,w,h in [(-.32,0,.063,.45),(-.055,0,.063,.45),(-.19,.21,.28,.066),(-.19,-.21,.28,.066),(.218,.21,.338,.066)]:
  block(x,v,-2.31-s*u,.012,h,w,white)
 side(x,.015,[(-2.31-s*u,v) for u,v in [(.29,.2),(.38,.2),(.17,-.245),(.082,-.245)]],white)
 for i in range(3):
  a=-5.22+i*.287
  def rad(t):return .78+(t+5.25)*.17/1.11+.009
  plate(s,[(rad(z),y,z) for z,y in [(a,-.365),(a+.16,-.36),(a+.41,.156),(a+.25,.15)]],carbon)
 # chevron side grille
 side(s*.997,.136,[(-4.04,-.31),(-3.83,.13),(-3.05,.21),(-3.05,-.315)],black)
 for i in range(4):block(s*1.07,-.22+.098*i,-3.48+.02*i,.04,.037,.694-i*.05,steel)
# wing flaps and independently actuated ailerons
def aerofoil(s,xa,xb,za,zb,trail,H,th,c,kind):
 def row(x,a):
  return [(s*x,H+k*th,a+(trail-a)*u) for u,k in [(0,-.43),(.072,0),(.94,0),(1,-.14),(1,-.88),(.15,-1)]]
 joinrings([row(xa,za),row(xb,zb)],c)
 if kind:
  rows=[[(s*x,H+th*k,trail+t) for t,k in [(.045,-.5),(.106,-.12),(.51,-.28),(.66,-.51),(.52,-.67),(.105,-.84)]] for x in [xa+.065,xb-.065]]
  hinge(kind,s,(xa*s,H-th*.5,trail+.045),(xb*s,H-th*.5,trail+.045),rows,c if kind!='Aileron' else dark)
for s in [-1,1]:
 for a,b,k in [(.79,2.59,None),(2.59,4.67,'Flap'),(4.67,6.95,'Aileron')]:
  aerofoil(s,a,b,-1.15+.163*a,-1.15+.163*b,1.48,.69,.352,paint,k)
  edge((a*s,.691,-.88+.163*a),(a*s,.691,1.34),.013,carbon)
  edge((a*s,.693,1.31),(b*s,.693,1.31),.012,gold)
  for n in range(2):block((a+(b-a)*(.25+.5*n))*s,.691,1.335,.12,.017,.074,steel)
 aerofoil(s,6.95,7.19,-.018,.142,1.48,.69,.352,carbon,None)
 block(7.183*s,.528,.614,.043,.064,.67,signal)
 for n in range(3):
  a=5.85+.339*n
  plate(s,[(s0,.698,z) for s0,z in [(a,.159),(a+.182,.189),(a-.255,1.335),(a-.44,1.335)]],carbon)
 # Tail booms, vertical stabilizers
 x=s*2.04
 loft(x,[(.05,.168,.105,.66),(.83,.323,.31,.62),(1.45,.333,.381,.56),(4.69,.231,.306,.551),(5.64,.159,.21,.67),(5.84,.111,.15,.69)],carbon,10,.56,False)
 side(x,.245,[(3.46,.72),(4.31,1.83),(4.94,2.62),(5.564,2.62),(5.564,.64)],dark)
 side(x,.258,[(4.32,1.86),(4.973,2.677),(5.51,2.677),(5.566,2.605),(5.566,1.86)],paint)
 side(x,.269,[(4.32,1.86),(4.376,1.93),(5.56,1.93),(5.56,1.86)],gold)
 hinge('Rudder',s,(x,.96,5.62),(x,2,5.62),[[(x+u,Y,z) for u,z in [(-.088,5.622),(-.04,6.06),(.04,6.06),(.088,5.622)]] for Y in [.978,2.573]],carbon)
 aerofoil(s,0,1.791,4.37,4.37,5.325,1.697,.165,dark,'Elevator')
 aerofoil(s,1.791,2.05,4.37,4.37,5.325,1.697,.165,dark,None)
for n in range(6):
 a=-.97+.34*n
 plate(1,[(a,1.701,4.46),(a+.17,1.701,4.46),(a-.103,1.701,5.27),(a-.272,1.701,5.27)],paint)
for s in [-1,1]:
 x,y=3.854*s,-1.253
 side(x,.445,[(-1.251,-.44),(-.385,.398),(.99,.398),(1.31,-.49)],dark)
 side(x,.462,[(-1.162,-.351),(-.411,.335),(-.125,.335),(-.911,-.351)],steel)
 side(x,.609,[(-1.332,-.468),(-1.115,-.232),(.994,-.232),(1.35,-.456)],carbon)
 # open intake, sector paint and stepped exhaust
 collar(x,y,-1.65,1,[(.87,.43),(.876,.045),(.92,-.019),(1,-.014),(1.046,.056),(1.05,.182),(.995,.24),(.93,.43)],metal,48)
 collar(x,y,-1.65,1,[(.932,.16),(1.045,.166),(1.064,.43),(.932,.432)],carbon,48)
 collar(x,y,-1.65,1,[(.82,.41),(.82,.109),(.846,.048),(.867,.04),(.878,.1),(.878,.41)],dark,48)
 tube(x,y,-1.239,-1.13,.854,black,n=48)
 tube(x,y,-1.648,-1.222,.108,carbon,.291,32)
 loft(x,[(-1.712,.019,.019,y),(-1.689,.117,.117,y),(-1.604,.205,.205,y),(-1.478,.258,.258,y),(-1.25,.266,.266,y)],steel,32)
 fans.append((x,y,-1.407,1.145,-1))
 for z,Z,r,R,c in [(-1.23,-1.19,1.065,1.067,steel),(-1.19,-.976,1.064,1.074,dark),(-.976,-.397,1.074,1.073,paint),(-.397,.939,1.073,1.02,dark),(.938,1.01,1.027,1.027,paint),(1.01,1.389,1.02,.948,carbon),(1.389,1.787,.933,.822,steel)]:
  tube(x,y,z,Z,r,c,R,48)
 for i in range(16):
  def fp(a,z,r):return (x+r*cos(a),y+r*sin(a),z)
  a=i*tau/16
  joinrings([[fp(a+b,z,r+h) for b,z,r in [(0,1.42,.928),(.377,1.42,.928),(.351,2.096,.799),(.024,2.096,.799)]] for h in [0,.03]],bladeMat if i%2 else steel)
  if i%4==0:edge(fp(a,-.389,1.073),fp(a,.933,1.02),.012,black)
 collar(x,y,2.071,1,[(.704,-.43),(.704,0),(.73,.028),(.808,.028),(.855,-.43)],carbon)
 collar(x,y,1.907,1,[(.663,-.081),(.663,0),(.714,0),(.714,-.081)],signal)
 tube(x,y,1.782,1.807,.71,black,n=36)
 tube(x,y,1.803,2.018,.367,dark,.184,24)
 tube(x,y,2.016,2.038,.182,gold,.144,24)
finish('Jet4')
mounts()
for f in fans:rotor(*f,blade_material=vanes)

B.ops.wm.save_as_mainfile(filepath=out+'/Jet4.blend',compress=True)
B.ops.export_scene.gltf(filepath=out+'/Jet4.glb',export_format='GLB',export_yup=True,export_extras=True)
