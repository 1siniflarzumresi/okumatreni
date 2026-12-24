from ortak3b import *
# Tahta: 12,6 × 5,2 birim; kuyu merkezleri x = -3.75 + 1.5·i, y = ±1.12; hazineler x = ±5.35. Ortografik, 28° eğik; 1 birim = 90 px (oyun birimi)
EG = 28; is_ = sys.argv[1:] or ['tahta', 'tas']
if 'tahta' in is_:
    s = bas(200); isik(1.05); zemin()
    ceviz = ahsap('ceviz', ('#c98a52', '#9a5a2c', '#5b3115'), 0, .8, tohum=2); akca = ahsap('akca', ('#eebd78', '#d99a52', '#b06f30'), 0, .8, tohum=5)
    alt = levha(12.9, 5.3, 1.0, 0, .55, ceviz, .14); ust = levha(12.3, 4.7, .8, .12, .95, akca, .1)
    def elips(x, y, rx, ry, rz, z):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=72, ring_count=36, location=(x, y, z)); o = nesne(); o.scale = (rx, ry, rz); return o
    kes_ = [elips(-3.75 + 1.5 * i, y, .64, .78, .66, .98) for i in range(6) for y in (-1.14, 1.14)] + [elips(x, 0, .64, 1.95, .66, .98) for x in (-5.33, 5.33)]
    bpy.ops.object.select_all(action='DESELECT')
    for o in kes_: o.select_set(True)
    bpy.context.view_layer.objects.active = kes_[0]; bpy.ops.object.join(); k = nesne()
    ust.modifiers.clear(); kes(ust, k); pah(ust, .045, 4); yumusat(ust)
    oy = levha(11.8, 4.2, .7, .1, 1.2, akca, 0); kes(alt, oy); alt.modifiers.move(1, 0); yumusat(alt)
    # ortada ince ceviz çizgi: iki tarafı ayırır
    kutu(0, 0, .945, 9.1, .07, .05, ceviz, .02)
    c = kamera(1200 / 90, 2400, 1000, EG, (0, 0, .5)); ciz('mangala-tahta')
    # dik ekran için aynı tahta, saat yönünde çeyrek tur dönmüş: 594 × 1200 oyun birimi
    E = bpy.data.objects.new('E', None); bpy.context.collection.objects.link(E); bpy.data.objects.remove(c)
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and not o.is_shadow_catcher: o.parent = E
    E.rotation_euler = (0, 0, -math.pi / 2); kamera(594 / 90, 990, 2000, EG, (0, 0, .5)); ciz('mangala-dik')
if 'tas' in is_:
    s = bas(220); isik(1.05); zemin()
    RN = ['#1f7ae0', '#e23b3b', '#12a37a', '#ffc52e', '#8f4fd6', '#ff8a34', '#27b6d9', '#e85a9b']
    kamera(1.0, 160, 160, EG, (0, 0, .16))
    for i, c in enumerate(RN):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=.25, location=(0, 0, .19)); o = nesne(); o.scale = (1, 1, .74); o.rotation_euler = (.05 * i, 0, i); ver(o, cam('t%d' % i, c)); ciz('mangala-tas-%d' % i); bpy.data.objects.remove(o)
