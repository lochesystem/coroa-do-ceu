"""Run from repo root with blender -b --python-exit-code 1 -P tools/clearance.py"""
import os
from itertools import combinations
from math import radians
import bpy
from mathutils import Quaternion, Vector
from mathutils.bvhtree import BVHTree

def tree(obj, rotation):
    return BVHTree.FromPolygons([rotation @ v.co + obj.location for v in obj.data.vertices],
                               [p.vertices[:] for p in obj.data.polygons])

def sweep(obj):
    if 'fan' in obj:
        # 13 identical blades. A little over a full blade pitch.
        axis, limit = (0, 1, 0), 14
    else:
        x, y, z = obj['hinge']
        axis = (x, -z, y)
        limit = dict(Flap=23, Elevon=29, Canard=19, Aileron=22, Elevator=25, Rudder=27)[obj['control']]
    start = 0 if obj.get('control') == 'Flap' else -12
    for k in range(start, 13):
        a = limit * k / 12
        yield a, tree(obj, Quaternion(axis, radians(a)))

for j in range(4):
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath('assets/Jet%d.blend' % j))
    body = bpy.data.objects['Jet%d' % j]
    shapes = {body.name: [(0, tree(body, Quaternion()))]}
    for obj in bpy.data.objects:
        if obj != body:
            shapes[obj.name] = list(sweep(obj))
    for left, right in combinations(shapes, 2):
        for a, one in shapes[left]:
            for b, two in shapes[right]:
                assert not one.overlap(two), (j, left, a, right, b)
    print('Jet', j, len(shapes)-1, 'moving parts clear')
