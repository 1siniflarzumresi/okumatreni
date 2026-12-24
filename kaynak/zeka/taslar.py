from ortak3b import *
# Sayı taşları ve tahtalar: 16° eğik. Taş .81 birim (yükseklik .3); tahta kare aralığı 1 birim (sudoku), 1.36 (futoşiki)
EG = 16; is_ = sys.argv[1:] or ['tas', 'su4', 'su6', 'fu4', 'fu5', 'raf', 'ok']; s = bas(150); isik(1.0); zemin()
RNK = ['#d8290c', '#0d55d8', '#008a58', '#d97700', '#6a24c9', '#00808f']
ACIK, KOYU = ('#f3d09a', '#e3b272', '#c48a4a'), ('#a5683a', '#7c4722', '#46250f')
F = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../fontlar/ttkb.ttf'))
def sil(*L):
    for o in L: bpy.data.objects.remove(o)
def rakam(n, z, m, b=.74):
    c = bpy.data.curves.new('r', 'FONT'); c.body = str(n); c.font = F; c.size = b; c.extrude = .012; c.bevel_depth = .006; c.offset = .012; c.align_x = 'CENTER'; o = bpy.data.objects.new('r', c); bpy.context.collection.objects.link(o); c.materials.append(m)
    bpy.context.view_layer.update(); bb = [Vector(v) for v in o.bound_box]; cx = (min(v.x for v in bb) + max(v.x for v in bb)) / 2; cy = (min(v.y for v in bb) + max(v.y for v in bb)) / 2; o.location = (-cx, -cy, z + .008); return o
if 'tas' in is_:
    k = kamera(1.5, 270, 270, EG, (0, 0, .15)); krem = malz('krem', '#fff3d6', puru=.4)
    for t, ton in (('a', ACIK), ('k', KOYU)):
        for n in range(0, 7):
            o = levha(.81, .81, .16, 0, .3, ahsap('t', ton, 0, 1.1, tohum=n + (20 if t == 'k' else 0)), .06); L = [o]
            if n: L.append(rakam(n, .3, krem if t == 'k' else malz('r%d' % n, RNK[n - 1], puru=.3, cila=.6)))
            ciz(f'tas-{t}{n}'); sil(*L)
    sil(k)
def tahta(ad, n, ara, kut=None, px=100):
    B = n * ara; c = ahsap('c', KOYU, 0, .7, tohum=n); z = ahsap('z', ('#e8b878', '#d19a58', '#a86e35'), 0, .8, tohum=n + 3); z2 = ahsap('z2', ('#f5dcae', '#ecc78f', '#d3a468'), 1, .8, tohum=n + 7)
    L = [levha(B + .8, B + .8, .45, 0, .34, c, .1)]; kw, kh = kut or (n, n); boz = .02
    for a in range(n // kw):
        for b in range(n // kh):
            x, y = (-B / 2 + (a + .5) * kw * ara, B / 2 - (b + .5) * kh * ara); p = levha(kw * ara - boz * 2, kh * ara - boz * 2, .16, .2, .4, z if (a + b) % 2 else z2, .012, x, y)
            L.append(p); K = []
            for i in range(kw):
                for j in range(kh): K.append(levha(.87, .87, .18, .31, 1, c, 0, x - kw * ara / 2 + (i + .5) * ara, y - kh * ara / 2 + (j + .5) * ara, 6))
            bpy.ops.object.select_all(action='DESELECT')
            for q in K: q.select_set(True)
            bpy.context.view_layer.objects.active = K[0]; bpy.ops.object.join(); q = nesne(); q.data.materials.clear(); q.data.materials.append(p.data.materials[0]); kes(p, q); p.modifiers.move(1, 0); L.append(q)
    G = B + 2; k = kamera(G, int(G * px * 1.6), int(G * px * 1.6), EG, (0, 0, .3)); ciz(ad); sil(k, *L)
if 'su4' in is_: tahta('tahta-su4', 4, 1, (2, 2), 118)
if 'su6' in is_: tahta('tahta-su6', 6, 1, (3, 2), 88)
if 'fu4' in is_: tahta('tahta-fu4', 4, 1.36, None, 95)
if 'fu5' in is_: tahta('tahta-fu5', 5, 1.36, None, 82)
if 'raf' in is_:   # taş rafı: 2 sütun, 2 ya da 3 satır, aralık 1.15
    for r in (2, 3):
        c = ahsap('c', KOYU, 0, .7, tohum=r + 11); L = [levha(3.0, r * 1.15 + .7, .4, 0, .34, c, .1)]; ic = levha(2.5, r * 1.15 + .2, .28, .2, 1, c, 0); kes(L[0], ic); L[0].modifiers.move(1, 0); L.append(ic)
        k = kamera(4.4, 740, int((r * 1.15 + 2.1) * 168), EG, (0, 0, .3)); ciz(f'raf-2{r}'); sil(k, *L)
if 'ok' in is_:   # futoşiki işareti: açık ağız büyük sayıya bakar. 0 = '<' (ağız sağda)
    al = malz('al', '#e8330f', puru=.25, cila=1); k = kamera(.8, 160, 160, EG, (0, 0, .1))
    p = [(-.17, 0), (.13, .2), (.17, .12), (-.02, 0), (.17, -.12), (.13, -.2)][::-1]; o = cokgen(p, 0, .13, al, .025)
    for i in range(4): o.rotation_euler = (0, 0, i * math.pi / 2); ciz(f'futo-ok-{i}')
