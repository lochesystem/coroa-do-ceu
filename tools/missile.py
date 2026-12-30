"""Blender -Z flight axis after glTF conversion. Run from the project root."""
import bpy, math, os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
verts, faces, colors = [], [], []
white='e0e9ed'; steel='52667a'; dark='182a40'; red='ed4023'; gold='ffb82f'; glass='20c6eb'
def face(ids,color):
    faces.append(ids)
    colors.append(color)
def ring(z,r,end,r2,c,n=24):
    start=len(verts)
    for h,a in ((z,r),(end,r2)):
        for i in range(n):
            angle=i*math.tau/n
            verts.append((a*math.cos(angle),-h,a*math.sin(angle)))
    for i in range(n):
        j=start+i;k=start+(i+1)%n
        face([j,k,k+n,j+n],c)
# Seeker dome, ceramic radome, narrow stencils, motor casing, recessed exhaust
profile=[(-3.9,.002,glass),(-3.87,.11,glass),(-3.8,.18,dark),(-3.61,.26,dark),(-3.55,.28,steel),(-3.5,.285,white),(-3.11,.347,white),(-2.78,.365,red),(-2.52,.37,white),(-2.41,.37,dark),(-2.35,.37,white),(-1.31,.37,steel),(-1.27,.37,white),(-.3,.37,gold),(-.15,.37,white),(1.55,.37,dark),(1.61,.37,red),(2.12,.37,white),(2.27,.37,steel),(2.33,.37,white),(3.03,.37,red),(3.3,.368,dark),(3.41,.342,steel),(3.67,.326,dark),(3.68,.25,dark),(3.35,.199,gold),(3.35,.001,gold)]
for (z,a,c),(h,b,_) in zip(profile,profile[1:]):ring(z,a,h,b,c)
def fin(angle,poly,c,width=.042):
    start=len(verts);n=len(poly)
    for s in (-width,width):
        for z,r in poly:
            verts.append((math.cos(angle)*r-s*math.sin(angle),-z,math.sin(angle)*r+s*math.cos(angle)))
    face(list(range(start,start+n)),c)
    face(list(reversed(range(start+n,start+2*n))),c)
    for i in range(n):
        j=start+i;k=start+(i+1)%n
        face([j,k,k+n,j+n],steel)
for i in range(4):
    a=math.pi*(.25+.5*i)
    fin(a,[(1.64,.33),(2.74,1.18),(3.54,1.18),(3.15,.33)],dark)
    fin(a,[(2.74,1.18),(2.94,1.33),(3.61,1.33),(3.54,1.18)],red)
    fin(a,[(-1.9,.33),(-1.19,.805),(-.78,.805),(-.91,.33)],steel)
    fin(a,[(-.65,.34),(.07,.49),(2.17,.49),(2.0,.34)],white,.065)
    fin(a+math.pi/4,[(-1.26,.356),(-1.15,.406),(2.92,.406),(3.05,.356)],steel,.051)
    for k in range(4):
        z=.31+.15*k
        fin(a+math.pi/4,[(z,.402),(z,.415),(z+.07,.415),(z+.07,.402)],dark,.052)
m=bpy.data.meshes.new("Lança");m.from_pydata(verts,[],faces);m.update()
o=bpy.data.objects.new('Lança',m);bpy.context.collection.objects.link(o)
bpy.context.view_layer.objects.active=o;o.select_set(True)
attr=m.color_attributes.new(name='Color',type='BYTE_COLOR',domain='CORNER')
for p,c in zip(m.polygons,colors):
    for i in p.loop_indices:
        attr.data[i].color_srgb=[int(c[k:k+2],16)/255 for k in (0,2,4)]+[1.]
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.export_scene.gltf(filepath=os.path.abspath('assets/Lanca.glb'),export_format='GLB',export_materials='NONE')
