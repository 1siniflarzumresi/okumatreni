from ortak3b import *
# Üstten 20° eğik. 1 kare = 1 birim = 100 px. Tepsi 6×6; çıkış sağda, üstten 3. sıra (y = .5)
EG = 20; is_ = sys.argv[1:] or ['tepsi', 'blok', 'araba']; s = bas(180); isik(1.0)
if 'tepsi' in is_:
    zemin(); c = ahsap('c', ('#b87a46', '#87502a', '#4f2c14'), 0, .8, tohum=6); z_ = ahsap('z', ('#f1d3a2', '#e3b67c', '#c9925a'), 0, .7, tohum=8)
    kutu(0, 0, .08, 6.3, 6.3, .16, z_, .02)
    m = malz('cizgi', '#a8743f', puru=.8, cila=0)
    for i in range(1, 6): kutu(-3 + i, 0, .161, .025, 6, .01, m, .002); kutu(0, -3 + i, .161, 6, .025, .01, m, .002)
    def kenar(x, y, w, d): kutu(x, y, .26, w, d, .52, c, .09)
    kenar(0, 3.28, 7.1, .52); kenar(0, -3.28, 7.1, .52); kenar(-3.28, 0, .52, 6.2); kenar(3.28, 2.0, .52, 2.06); kenar(3.28, -1.5, .52, 3.06)
    kutu(3.33, .5, .075, .98, .98, .15, z_, .01)
    kamera(8.4, 1277, 1155, EG, (0, 0, .2)); ciz('yolac-tepsi')
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and not o.is_shadow_catcher: bpy.data.objects.remove(o)
elif True: zemin()
TON = {'a': ('#eebd78', '#d99a52', '#b06f30'), 'b': ('#c98a52', '#9a5a2c', '#5b3115'), 'c': ('#dfa37a', '#c06f48', '#8a4326')}
if 'blok' in is_:
    for n in (2, 3):
        for yon in 'hv':
            w, d = (n - .08, .92) if yon == 'h' else (.92, n - .08); gw, gh = (n + 1.2, 2.2) if yon == 'h' else (2.2, n + 1.2)
            for t in 'abc':
                o = levha(w, d, .16, 0, .55, ahsap('b' + t, TON[t], 0 if yon == 'h' else 1, .9, tohum=n + ord(t)), .09); k = kamera(gw, int(gw * 160), int(gh * 160), EG, (0, 0, .2)); ciz(f'yolac-{yon}{n}{t}'); bpy.data.objects.remove(o); bpy.data.objects.remove(k)
if 'araba' in is_:
    k_ = malz('k', '#e0261c', puru=.22, cila=1); si = malz('si', '#26211d', puru=.6, cila=0); ca = malz('ca', '#1d3a52', puru=.06, cila=1); kr = malz('kr', '#f4efe4', puru=.3, cila=.6); sa = malz('sa', '#ffd34d', puru=.2, cila=1)
    for x in (-.58, .58):
        for y in (-.4, .4):
            bpy.ops.mesh.primitive_cylinder_add(radius=.2, depth=.14, location=(x, y, .2), rotation=(math.pi / 2, 0, 0), vertices=48); ver(nesne(), si, False); pah(nesne(), .04)
            bpy.ops.mesh.primitive_cylinder_add(radius=.1, depth=.16, location=(x, y, .2), rotation=(math.pi / 2, 0, 0), vertices=32); ver(nesne(), kr, False); pah(nesne(), .02)
    levha(1.86, .76, .3, .14, .5, k_, .1); levha(1.02, .64, .2, .46, .76, k_, .12, x=-.12)
    levha(.18, .5, .06, .5, .72, ca, .04, x=.44); levha(.14, .46, .06, .5, .71, ca, .04, x=-.66); levha(.62, .665, .05, .54, .68, ca, .03, x=-.12); levha(.62, .3, .1, .75, .775, kr, .01, x=-.12)
    for y in (-.24, .24):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.08, location=(.9, y, .36)); ver(nesne(), sa)
    kamera(3.2, 512, 352, EG, (0, 0, .2)); ciz('yolac-araba')
