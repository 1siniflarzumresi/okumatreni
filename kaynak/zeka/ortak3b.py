# Akıl ve Zekâ Oyunları görselleri: 3B modeller (Blender/Cycles, `pip install bpy`). Ortak malzeme, ışık, kamera.
import bpy, math, os, sys
from mathutils import Vector
CIK = os.environ.get('CIKTI') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ham')
HIZ = float(os.environ.get('HIZ', 1))      # 0.5: taslak
os.makedirs(CIK, exist_ok=True)

def bas(ornek=160):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    s.cycles.samples = max(16, int(ornek * HIZ)); s.cycles.use_denoising = True; s.cycles.max_bounces = 10
    s.cycles.transmission_bounces = 10; s.cycles.caustics_refractive = False; s.cycles.caustics_reflective = False
    s.render.film_transparent = True; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .25
    return s

def renk(h):
    h = h.lstrip('#'); v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in v) + (1,)

def dugum(m, tur, **k):
    n = m.node_tree.nodes.new(tur)
    for a, v in k.items():
        if a in n.inputs: n.inputs[a].default_value = v
        else: setattr(n, a, v)
    return n

def malz(ad, taban='#c98d4f', puru=.45, cila=.35, **k):
    m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = renk(taban); b.inputs['Roughness'].default_value = puru
    b.inputs['Coat Weight'].default_value = cila; b.inputs['Coat Roughness'].default_value = .18
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m

# ahşap: uzun damar (yon ekseninde) + ince gözenek; tonlar açıktan koyuya
def ahsap(ad, tonlar=('#e2b57c', '#b97a3f', '#7d4a22'), yon=0, olcek=1.0, puru=.5, cila=.18, tohum=0, boya=None, boya_k=.0):
    m = malz(ad, puru=puru, cila=cila); t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links.new
    co = dugum(m, 'ShaderNodeTexCoord'); mp = dugum(m, 'ShaderNodeMapping'); L(co.outputs['Object'], mp.inputs['Vector'])
    e = [2.6 * olcek] * 3; e[yon] = .22 * olcek; mp.inputs['Scale'].default_value = e; mp.inputs['Location'].default_value = (tohum * 3.7, tohum * 1.9, tohum * 5.3)
    n1 = dugum(m, 'ShaderNodeTexNoise', Scale=1.1, Detail=3.0, Roughness=.5, Distortion=.5); L(mp.outputs[0], n1.inputs['Vector'])
    # yıl halkaları: gürültüyü testere dişine çevir
    c = dugum(m, 'ShaderNodeMath', operation='MULTIPLY'); c.inputs[1].default_value = 9; L(n1.outputs['Fac'], c.inputs[0])
    f = dugum(m, 'ShaderNodeMath', operation='PINGPONG'); f.inputs[1].default_value = 1; L(c.outputs[0], f.inputs[0])
    r = dugum(m, 'ShaderNodeValToRGB'); L(f.outputs[0], r.inputs['Fac']); el = r.color_ramp.elements; el[0].color = renk(tonlar[0]); el[1].color = renk(tonlar[2]); el[1].position = 1; o = el.new(.55); o.color = renk(tonlar[1])
    mp2 = dugum(m, 'ShaderNodeMapping'); L(co.outputs['Object'], mp2.inputs['Vector']); e2 = [34 * olcek] * 3; e2[yon] = 1.4 * olcek; mp2.inputs['Scale'].default_value = e2
    n2 = dugum(m, 'ShaderNodeTexNoise', Scale=1.0, Detail=4.0, Roughness=.65); L(mp2.outputs[0], n2.inputs['Vector'])
    r2 = dugum(m, 'ShaderNodeValToRGB'); L(n2.outputs['Fac'], r2.inputs['Fac']); r2.color_ramp.elements[0].position = .32; r2.color_ramp.elements[0].color = (.45, .45, .45, 1); r2.color_ramp.elements[1].position = .62
    mx = dugum(m, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mx.inputs[0].default_value = .55; L(r.outputs[0], mx.inputs[6]); L(r2.outputs[0], mx.inputs[7]); son = mx.outputs[2]
    if boya:   # saydam boya: damar altından görünür
        mb = dugum(m, 'ShaderNodeMix', data_type='RGBA', blend_type='MIX'); mb.inputs[0].default_value = boya_k; L(son, mb.inputs[6]); mb.inputs[7].default_value = renk(boya); son = mb.outputs[2]
    L(son, b.inputs['Base Color'])
    bp = dugum(m, 'ShaderNodeBump', Strength=.12, Distance=.02); L(n2.outputs['Fac'], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    return m

def cam(ad, c, koyu=.0):
    m = malz(ad, c, puru=.03, cila=0); b = m.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value = .82; b.inputs['IOR'].default_value = 1.46; return m

def nesne(): return bpy.context.object
def ver(o, m, puruzsuz=True):
    o.data.materials.clear(); o.data.materials.append(m)
    if puruzsuz:
        for p in o.data.polygons: p.use_smooth = True
    return o
def pah(o, g=.06, n=4):
    b = o.modifiers.new('pah', 'BEVEL'); b.width = g; b.segments = n; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40); b.harden_normals = True; return o
def kutu(x, y, z, w, d, h, m, g=.06):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = nesne(); o.scale = (w, d, h); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); ver(o, m, False); return pah(o, g)
# köşeleri yuvarlak levha (üstten bakışta), z0'dan z1'e
def levha(w, d, r, z0, z1, m, g=.08, x=0, y=0, n=14):
    p = []
    for cx, cy, a0 in ((w / 2 - r, d / 2 - r, 0), (-w / 2 + r, d / 2 - r, 90), (-w / 2 + r, -d / 2 + r, 180), (w / 2 - r, -d / 2 + r, 270)):
        for i in range(n + 1): a = math.radians(a0 + 90 * i / n); p.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return cokgen(p, z0, z1, m, g, x, y)
def cokgen(p, z0, z1, m, g=.05, x=0, y=0):
    me = bpy.data.meshes.new('c'); n = len(p); v = [(a, b, z0) for a, b in p] + [(a, b, z1) for a, b in p]
    f = [tuple(reversed(range(n))), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('c', me); bpy.context.collection.objects.link(o); o.location = (x, y, 0); bpy.context.view_layer.objects.active = o; ver(o, m, False); return pah(o, g) if g else o
def kes(o, k):
    b = o.modifiers.new('kes', 'BOOLEAN'); b.operation = 'DIFFERENCE'; b.object = k; b.solver = 'EXACT'; k.hide_render = True; k.hide_viewport = True
    k.display_type = 'WIRE'; return o
def yumusat(o, aci=40):
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    for p in o.data.polygons: p.use_smooth = True
    m = o.modifiers.new('agn', 'WEIGHTED_NORMAL'); m.keep_sharp = True

def isik(guc=1, sicak=True, yumusak=3.2, dolgu=.55):
    w = bpy.data.worlds.new('d'); bpy.context.scene.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
    # yumuşak gök: üst açık, alt sıcak kahve (cam ve cila yansıması için)
    t = w.node_tree; co = t.nodes.new('ShaderNodeTexCoord'); sx = t.nodes.new('ShaderNodeSeparateXYZ'); r = t.nodes.new('ShaderNodeValToRGB'); t.links.new(co.outputs['Generated'], sx.inputs[0]); t.links.new(sx.outputs['Z'], r.inputs[0]); t.links.new(r.outputs[0], bg.inputs[0])
    e = r.color_ramp.elements; e[0].color = (.30, .20, .12, 1); e[1].color = (.86, .93, 1, 1); e[1].position = .75; o = e.new(.3); o.color = (.8, .74, .66, 1); bg.inputs[1].default_value = dolgu
    def alan(x, y, z, b, g, c):
        bpy.ops.object.light_add(type='AREA', location=(x, y, z)); l = nesne(); l.data.energy = g * guc; l.data.size = b; l.data.color = c; l.rotation_euler = (Vector((0, 0, 0)) - Vector((x, y, z))).to_track_quat('-Z', 'Y').to_euler(); return l
    alan(-9, 2.5, 10, yumusak, 1500, (1, .93, .82) if sicak else (1, 1, 1)); alan(8, -3, 9, 6, 260, (.85, .92, 1))

# dik (ortografik) kamera; egim: düşeyden sapma (0 = tam üstten). Ölçek: genişlik (dünya birimi) = kare genişliği
def kamera(gen, w, h, egim=0, hedef=(0, 0, 0)):
    s = bpy.context.scene; c = bpy.data.cameras.new('k'); o = bpy.data.objects.new('k', c); s.collection.objects.link(o); s.camera = o; c.type = 'ORTHO'
    c.ortho_scale = gen if w >= h else gen * h / w; a = math.radians(egim); o.location = Vector(hedef) + Vector((0, -math.sin(a) * 30, math.cos(a) * 30)); o.rotation_euler = (a, 0, 0); c.clip_end = 100
    s.render.resolution_x = int(w * min(1, HIZ * 1)) if HIZ < 1 else w; s.render.resolution_y = int(h * HIZ) if HIZ < 1 else h; return o
def zemin(z=0):   # yalnız gölgeyi yakalar
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, z)); o = nesne(); o.is_shadow_catcher = True; return o
def ciz(ad):
    s = bpy.context.scene; s.render.filepath = os.path.join(CIK, ad + '.png'); bpy.ops.render.render(write_still=True); print('çizildi', ad, flush=True)
