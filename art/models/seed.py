"""Build the editable seed and its web asset with Blender 4.3."""
import bpy
from math import sin, cos, pi, exp
from mathutils import Vector
from pathlib import Path

root = Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, rgb, metal, rough, emission):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Emission Color"].default_value = (*emission, 1)
    shader.inputs["Emission Strength"].default_value = 1
    return mat


amber = material("Sunstone", (1, .35, .035), .28, .26, (0, 0, 0))
gold = material("Gilt", (1, .55, .12), .56, .24, (.38, .095, .005))
light = material("Light", (1, .83, .37), .18, .22, (1, .56, .1))


def surface(t, a, offset=0):
    radius = .51 * sin(pi*t)**.78 * (1.22 - .66*t)
    radius *= 1 + .036*cos(6*a - 5*t)
    return Vector((.19*t**5 + (radius+offset)*sin(a),
                   -(radius+offset)*cos(a), 1.52*t-.85))


def grid(name, rows, mat, wrap=False):
    n = len(rows[0])
    faces = []
    for j in range(len(rows)-1):
        for k in range(n if wrap else n-1):
            a, b = j*n+k, j*n+(k+1)%n
            faces.append((a, b, b+n, a+n))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([v for row in rows for v in row], [], faces)
    mesh.materials.append(mat)
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def strand(name, points, radius, mat):
    rows = []
    for i, p in enumerate(points):
        axis = (points[min(i+1,len(points)-1)] - points[max(i-1,0)]).normalized()
        u = axis.cross(Vector((0,1,0))).normalized()
        v = axis.cross(u)
        r = radius * (.08 + .92*sin(pi*i/(len(points)-1))**.55)
        rows.append([p + r*(cos(k*pi/3)*u+sin(k*pi/3)*v) for k in range(6)])
    grid(name, rows, mat, True)


def leaf(base, start, side):
    rows = []
    spine = []
    for i in range(13):
        f = i/12
        t = start + .205*f
        angle = base + t*1.22 + side*(.46*f + .09*sin(f*pi))
        width = .14*sin(pi*f)**.8
        row = []
        for j in range(-2,3):
            height = .012 + (.044-.016*abs(j))*sin(pi*f)
            row.append(surface(t, angle + width*j/2, height))
        rows.append(row)
        spine.append(row[2])
    grid("Embossed leaf", rows, gold)
    strand("Midrib", spine, .007, light)


body = grid("Kernel", [[surface(j/48, i*pi/32) for i in range(64)]
                       for j in range(49)], amber, True)
for i in range(4):
    base = i*pi/2 - .6
    strand("Stem", [surface(j/48, base+j/48*1.22, .012) for j in range(49)], .017, light)
    for k in range(5):
        leaf(base, .09 + .132*k, (-1)**k)
curl = [Vector((.19+.135*(cos(pi*f)-1)+.055*sin(pi*f), 0,
                .67+.295*sin(2.38*f))) for f in (j/32 for j in range(33))]
strand("Tendril", [surface(.92, pi/2), surface(.98, pi/2)] + curl, .024, gold)
bpy.context.view_layer.objects.active = body
bpy.ops.object.select_all(action='SELECT')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'art/models/seed.blend'), compress=True)
bpy.ops.object.join()
bpy.ops.export_scene.gltf(filepath=str(root/'src/seed.glb'), export_format='GLB')
