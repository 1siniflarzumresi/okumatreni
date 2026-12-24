from ortak3b import *
# Bölüm girişi (kullanıcının çizimi gelene kadar): oyunlar tek masada, 1600×560. Yazı solda, masanın o yanı boş
s = bas(110); isik(1.0); s.render.film_transparent = False
m = [ahsap(f'p{q}', ('#e9c592', '#dcb07a', '#c9965c'), 0, .45, tohum=q * 3 + 5, puru=.6, cila=.08, boya='#8cc3dc', boya_k=.72) for q in range(5)]; i = 0
for r in range(-5, 6):
    x = -22 + (r * 5.3) % 6
    while x < 22: w = 6 + (r * 7 + int(x)) % 4; kutu(x + w / 2, r * 1.75, 0, w - .04, 1.70, .3, m[(i * 2 + r) % 5], .035); x += w; i += 1
Z = .15; KOYU = ahsap('k', ('#a5683a', '#7c4722', '#46250f'), 0, .8, tohum=3); ACIK = ahsap('a', ('#f3d09a', '#e3b272', '#c48a4a'), 0, 1, tohum=5)
def tas_(x, y, z=.4, c='#0d55d8'):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.27, location=(x, y, z), segments=64, ring_count=32); o = nesne(); ver(o, malz('g' + c, c, puru=.05, cila=1))
# hanoi
def grup(n0, x, y, a, k=1):
    E = bpy.data.objects.new('E', None); bpy.context.collection.objects.link(E)
    for o in list(bpy.data.objects)[n0:]:
        if o.parent is None and o is not E: o.parent = E
    E.location = (x, y, 0); E.rotation_euler = (0, 0, a); E.scale = (k, k, k)
from mathutils import Matrix
def yerlestir(once, x, y, a, k=1):
    M = Matrix.Translation((x, y, Z)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Scale(k, 4); bpy.context.view_layer.update()
    for o in bpy.data.objects:
        if o not in once and o.type in ('MESH', 'FONT') and o.parent is None: o.matrix_world = M @ o.matrix_world
once = set(bpy.data.objects); levha(4.6, 3.6, 1, 0, .4, KOYU, .12)
bpy.ops.mesh.primitive_cylinder_add(radius=.17, depth=3.2, location=(0, 0, 2), vertices=48); o = nesne(); ver(o, ACIK, False); pah(o, .1, 5)
for n, c in enumerate(['#6a24c9', '#0d55d8', '#008a58', '#e8330f', '#ffab00']):
    bpy.ops.mesh.primitive_cylinder_add(radius=1.56 - .2 * n, depth=.46, location=(0, 0, .64 + .47 * n), vertices=96); o = nesne(); ver(o, ahsap('h%d' % n, yon=0, olcek=.9, tohum=n, puru=.34, cila=.5, boya=c, boya_k=.86), False); pah(o, .12, 6); yumusat(o)
yerlestir(once, 8.0, 1.3, .25, .85)
# tangram
q = math.sqrt(2); once = set(bpy.data.objects)
import json, re
D = [json.loads(l.rstrip(',\n')) for l in open(os.path.dirname(os.path.abspath(__file__)) + '/../../deneme/zeka/tangram-veri.js') if l.startswith('{')]; T = next(d for d in D if d['ad'] == 'Tilki')
P = {'b': [(-2, -2 / 3), (2, -2 / 3), (0, 4 / 3)], 'o': [(-q, -q / 3), (q, -q / 3), (0, 2 * q / 3)], 'k': [(-1, -1 / 3), (1, -1 / 3), (0, 2 / 3)], 'kare': [(-q / 2, -q / 2), (q / 2, -q / 2), (q / 2, q / 2), (-q / 2, q / 2)], 'p': [(-1.5, -.5), (.5, -.5), (1.5, .5), (-.5, .5)], 'pt': [(-.5, -.5), (1.5, -.5), (.5, .5), (-1.5, .5)]}
RK = {'b1': '#e8330f', 'b2': '#ff7a1a', 'o': '#ffab00', 'k1': '#ffab00', 'k2': '#e8330f', 'kare': '#ff7a1a', 'p': '#d4145a', 'pt': '#d4145a'}
for t, a, x, y in T['c']:
    c, sn = math.cos(a * math.pi / 4), math.sin(a * math.pi / 4); cokgen([(x + u * c - v * sn, y + u * sn + v * c) for u, v in P[re.sub(r'\d', '', t)]][::1], 0, .3, ahsap('t' + t, yon=0, olcek=.8, tohum=len(t), puru=.36, cila=.45, boya=RK[t], boya_k=.8), .05)
yerlestir(once, 2.6, 1.3, .1, .52)
# sudoku taşları
F = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../fontlar/ttkb.ttf'))
def rakam(n, x, y, a, c, z=0):
    once = set(bpy.data.objects); levha(1.25, 1.25, .25, 0, .46, ahsap('s%s%s' % (n, x), ('#f3d09a', '#e3b272', '#c48a4a'), 0, 1.1, tohum=n), .09)
    cu = bpy.data.curves.new('r', 'FONT'); cu.body = str(n); cu.font = F; cu.size = 1.12; cu.extrude = .015; cu.offset = .016; cu.align_x = 'CENTER'; o = bpy.data.objects.new('r', cu); bpy.context.collection.objects.link(o); cu.materials.append(malz('rr%s' % c, c, puru=.3, cila=.6)); bpy.context.view_layer.update(); b = [Vector(v) for v in o.bound_box]; o.location = (-(min(v.x for v in b) + max(v.x for v in b)) / 2, -(min(v.y for v in b) + max(v.y for v in b)) / 2, .475); yerlestir(once, x, y, a)
    if z:
        for o in bpy.data.objects:
            if o not in once: o.location.z += z
rakam(1, 4.9, -2.9, .12, '#d8290c'); rakam(2, 6.4, -2.75, -.1, '#0d55d8'); rakam(3, 7.9, -3.0, .16, '#008a58'); rakam(4, 6.0, -1.35, -.2, '#d97700')
# taşlar ve araba bloğu
for x, y, c in ((-.4, -2.6, '#0d55d8'), (.35, -2.2, '#e8330f'), (.5, -3.0, '#ffc52e'), (1.2, -2.6, '#008a58'), (2.2, -3.1, '#6a24c9'), (3.0, -2.2, '#0a94a8'), (4.7, -.9, '#d6336c'), (-1.6, -3.2, '#ff8a34')): tas_(x, y, Z + .27, c)
kamera(19.2, 1600, 690, 24, (1.0, -.2, .6)); ciz('giris')
