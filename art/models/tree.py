"""Blender 4.3. Guide points in the approved 440 px square Tree C composition."""
from pathlib import Path
from math import sin, cos, pi
from random import Random
import bpy

root = Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
rng = Random(17)


def finish(name, rgb, emission):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (*rgb, 1)
    bsdf.inputs['Roughness'].default_value = .46
    bsdf.inputs['Emission Color'].default_value = (*emission, 1)
    bsdf.inputs['Emission Strength'].default_value = 1
    return mat


bark = finish('Chestnut', (.16,.042,.024), (.026,.004,.002))
ridge = finish('Copper', (.38,.112,.038), (.05,.016,.002))
light = finish('Sap', (1,.51,.08), (1,.34,.018))


def limb(name, points, mat=bark, detail=3):
    data = bpy.data.curves.new(name, 'CURVE')
    data.dimensions = '3D'
    data.resolution_u = detail
    data.bevel_depth = 1/56
    data.bevel_resolution = 2 if name == 'Heartwood' else 0
    data.use_fill_caps = True
    data.materials.append(mat)
    spline = data.splines.new('BEZIER')
    spline.bezier_points.add(len(points)-1)
    for p, (x,y,z,r) in zip(spline.bezier_points, points):
        p.co = ((x-220)/56, -z/56, (314-y)/56)
        p.radius = r
        p.handle_left_type = 'AUTO'
        p.handle_right_type = 'AUTO'
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)


trunk = [(220,314,0,23),(216,294,0,14),(213,268,1,12),(229,246,0,10),
         (255,221,-1,8),(252,202,0,7),(236,181,1,6),(246,165,1,5),
         (281,141,0,4),(277,129,0,3),(259,116,0,2),(261,94,0,.5)]
limb('Heartwood', trunk, detail=6)
for k in range(13):
    path = []
    for i,(x,y,z,r) in enumerate(trunk):
        a = 2*pi*k/13 + i*.89
        path.append((x+r*.93*cos(a),y,z+r*.93*sin(a),r*.16))
    limb('Fluted bark', path, ridge if k%2 else bark, 4)
# Narrow ridges follow the twisting heartwood, with occasional amber fissures.
for k in range(23):
    path = []
    for i,(x,y,z,r) in enumerate(trunk[:9]):
        a = 2*pi*k/23 + i*.89 + .09*sin(i+k)
        path.append((x+r*cos(a),y,z+r*sin(a),.055*r))
    limb('Grain', path, light if k%7 == 0 else ridge, 3)
for k in range(16):
    a = k*pi/8
    length = rng.uniform(62,101)
    path = [(215,279,0,7)]
    for j in range(1,6):
        f = j/5
        x = 220+cos(a)*length*f + sin(k+j*2)*5
        z = sin(a)*length*f*.69 + cos(j*2+k)*4
        path.append((x,314-28*(1-f)**5+rng.uniform(-2,2),z,9*(1-f)**2+.28))
    limb('Root', path)
    for j in (2,3):
        x,y,z,r = path[j]
        angle = a + (-1)**j * .55
        limb('Feeder root', [(x,y,z,r*.72),
             (x+12*cos(angle),313,z+12*sin(angle),.85),
             (x+26*cos(angle+.18),315,z+23*sin(angle+.18),.13)], ridge, 2)
    limb('Root vein', [(x,y-r*.85,z+r*.4,.09+r*.09) for x,y,z,r in path], light)
for pts in [
    [(229,246,0,7),(195,225,0,5),(154,227,0,4),(120,237,0,2),(85,222,0,.4)],
    [(253,224,0,5),(282,207,0,4),(312,198,1,3),(348,193,0,.4)],
    [(237,182,0,5),(214,168,0,4),(183,161,0,3),(136,151,0,.4)],
    [(279,144,0,3),(304,132,0,2),(340,129,0,.4)],
]:
    limb('Bough', pts, detail=5)
    limb('Gold seam', [(x,y,z+r,.12+r*.1) for x,y,z,r in pts], light)
for x,y,dx,dy in [(120,237,91,217),(154,227,143,204),(195,225,193,205),
                   (282,207,275,178),(312,198,318,181),(348,193,355,195),
                   (183,161,159,142),(214,168,193,143),(237,182,230,155),
                   (259,116,234,100),(277,129,276,95),(304,132,310,114),(340,129,343,130)]:
    for k in range(-2,3):
        limb('Twig', [(x,y,0,1.65),((x+dx)/2+k*4, (y+dy)/2,k*2,1),
                      (dx+k*12,dy+rng.uniform(-9,6),k*4,.22)], detail=2)
for side in [-1,1]:
    path = []
    for j in range(38):
        u = j/37
        a = side*pi+u*14
        path.append((225+19*sin(6*u-2)+(21+6*sin(u*15))*cos(a),311-142*u,22*sin(a),.36*(1-u)+.1))
    limb('Wish ribbon', path, light, 2)

bpy.ops.object.select_all(action='SELECT')
bpy.context.view_layer.objects.active = bpy.context.scene.objects[0]
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'art/models/tree.blend'), compress=True)
bpy.ops.object.convert(target='MESH')
bpy.ops.object.join()
bpy.ops.export_scene.gltf(filepath=str(root/'src/tree.glb'), export_format='GLB')
