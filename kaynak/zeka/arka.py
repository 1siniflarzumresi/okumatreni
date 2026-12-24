from ortak3b import *
# Oyun zeminleri (kullanıcının çizimi gelene kadar): 1920×1080 = oyun alanı x -360…1560, y -160…920
is_ = sys.argv[1:]; Z = {'mangala': ('tahta', '#3f7a58'), 'tangram': ('tahta', '#f1ead9'), 'yolac': ('tahta', '#5f8fae'), 'sudoku': ('tahta', '#7fae8f'), 'futosiki': ('tahta', '#c98f72'), 'apartman': ('tahta', '#a9cfe0'), 'hanoi': ('tahta', '#e2b565'), 'kendoku': ('masa', '#c08a52')}
for ad, (tur, c) in Z.items():
    if is_ and ad not in is_: continue
    s = bas(90); isik(.9); s.render.film_transparent = False; i = 0
    m = [ahsap(f'p{q}', ('#e9c592', '#dcb07a', '#c9965c'), 0, .45, tohum=q * 3 + len(ad), puru=.6, cila=.08, boya=c, boya_k=.0 if tur == 'masa' else .8) for q in range(5)]; g = 1.75
    for r in range(-4, 5):
        x = -22 + (r * 5.3) % 6
        while x < 12: w = 6 + (r * 7 + int(x)) % 4; kutu(x + w / 2, r * g, 0, w - .04, g - .05, .3, m[(i * 2 + r) % 5], .035); x += w; i += 1
    if ad == 'kendoku':
        kg = malz('kg', '#fffdf4', puru=.9, cila=0); a = levha(6.9, 7.1, .06, .16, .175, kg, 0, -2.55, 0); b = levha(6.9, 7.1, .06, .15, .16, kg, 0, -2.5, -.03); b.rotation_euler = (0, 0, -.03)
        # kurşun kalem ve silgi
        sr = malz('sr', '#f2b01e', puru=.3, cila=1); od = malz('od', '#e9c08a', puru=.6); gr = malz('gr', '#2b2b2e', puru=.4); mt = malz('mt', '#cfd4da', puru=.25, Metallic=1.0); pe = malz('pe', '#e8798f', puru=.7, cila=0)
        E = bpy.data.objects.new('k', None); bpy.context.collection.objects.link(E)
        def sil_(r1, r2, x0, x1, mm, v=6):
            bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r1, radius2=r2, depth=x1 - x0, location=((x0 + x1) / 2, 0, .33), rotation=(0, math.pi / 2, 0)); o = nesne(); ver(o, mm, False); o.parent = E
        sil_(.17, .17, 0, 4.2, sr); sil_(.17, .05, 4.2, 4.75, od, 32); sil_(.05, .004, 4.75, 4.95, gr, 32); sil_(.175, .175, -.45, 0, mt, 48); sil_(.17, .15, -.85, -.45, pe, 48); E.location = (2.2, -4.35, 0); E.rotation_euler = (0, 0, .1)
    kamera(19.2, 1600, 900, 0, (0, 0, 0)); ciz('arka-' + ad)
