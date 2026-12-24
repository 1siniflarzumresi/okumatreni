from ortak3b import *
# Sayı taşları ve tahtalar: 16° eğik. Taş .81 birim (yükseklik .3); tahta kare aralığı 1 birim (sudoku), 1.36 (futoşiki)
EG = 16; is_ = sys.argv[1:] or ['tas', 'su4', 'su6', 'fu4', 'fu5', 'raf', 'rafy', 'ok']; s = bas(150); isik(1.0); zemin()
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
            if n: L.append(rakam(n, .3, krem if t == 'k' else malz('r%d' % n, '#12308f', puru=.3, cila=.6)))
            ciz(f'tas-{t}{n}'); sil(*L)
    sil(k)
# Tahta: her bölge (sudoku kutusu) ayrı renkte bir plaka; plakalar arasında ARA kadar koyu çerçeve görünür. Boş yuvanın tabanı krem: hazır koyu taşla karışmaz.
ARA = .2; BOYA = ['#2f86d8', '#f0a800', '#2ca765', '#e8562f', '#8a4fd0', '#12a3b5']
def tahta(ad, n, ara, kut=None, px=100, boya=BOYA):
    c = ahsap('c', KOYU, 0, .7, tohum=n); krem = malz('yuva', '#fff6df', puru=.75, cila=0); kw, kh = kut or (n, n); nx, ny = n // kw, n // kh; g = ARA if kut else 0
    B, H = n * ara + (nx - 1) * g, n * ara + (ny - 1) * g; G = n * ara + (2.6 if kut else 2); L = [levha(B + .7, H + .7, .45, 0, .34, c, .1)]
    for b in range(ny):
        for a in range(nx):
            x, y = (a - (nx - 1) / 2) * (kw * ara + g), -(b - (ny - 1) / 2) * (kh * ara + g); m = ahsap(f'z{a}{b}', ('#f5dcae', '#ecc78f', '#d3a468'), 0, .8, tohum=n + a + b * 3, boya=boya[(b * nx + a) % len(boya)], boya_k=.72)
            p = levha(kw * ara + .04, kh * ara + .04, .2, .2, .46, m, .025, x, y); L.append(p); K = []
            for i in range(kw):
                for j in range(kh): u, v = x + (i - (kw - 1) / 2) * ara, y + (j - (kh - 1) / 2) * ara; K.append(levha(.86, .86, .18, .3, 1, m, 0, u, v, 6)); L.append(levha(.85, .85, .17, .2, .36, krem, 0, u, v, 8))
            bpy.ops.object.select_all(action='DESELECT')
            for q in K: q.select_set(True)
            bpy.context.view_layer.objects.active = K[0]
            if len(K) > 1: bpy.ops.object.join()
            q = nesne(); q.data.materials.clear(); q.data.materials.append(m); kes(p, q); p.modifiers.move(1, 0); L.append(q)
    k = kamera(G, int(G * px * 1.6), int(G * px * 1.6), EG, (0, 0, .3)); ciz(ad); sil(k, *L)
if 'su4' in is_: tahta('tahta-su4', 4, 1, (2, 2), 118)
if 'su6' in is_: tahta('tahta-su6', 6, 1, (3, 2), 88)
if 'fu4' in is_: tahta('tahta-fu4', 4, 1.36, None, 95, ['#2f86d8'])
if 'fu5' in is_: tahta('tahta-fu5', 5, 1.36, None, 82, ['#2f86d8'])
if 'raf' in is_:   # taş rafı: 2 sütun, 2 ya da 3 satır, aralık 1.15
    for r in (2, 3):
        c = ahsap('c', KOYU, 0, .7, tohum=r + 11); L = [levha(3.0, r * 1.15 + .7, .4, 0, .34, c, .1)]; ic = levha(2.5, r * 1.15 + .2, .28, .2, 1, c, 0); kes(L[0], ic); L[0].modifiers.move(1, 0); L.append(ic)
        k = kamera(4.4, 740, int((r * 1.15 + 2.1) * 168), EG, (0, 0, .3)); ciz(f'raf-2{r}'); sil(k, *L)
if 'rafy' in is_:   # dik ekran tepsisi: tek sıra (altılıda 3 × 2)
    for n in (3, 4, 5, 6):
        c_, r = (3, 2) if n == 6 else (n, 1); c = ahsap('c', KOYU, 0, .7, tohum=n + 21); L = [levha(c_ * 1.15 + .7, r * 1.15 + .7, .4, 0, .34, c, .1)]; ic = levha(c_ * 1.15 + .2, r * 1.15 + .2, .28, .2, 1, c, 0); kes(L[0], ic); L[0].modifiers.move(1, 0); L.append(ic)
        k = kamera(c_ * 1.15 + 2.1, int((c_ * 1.15 + 2.1) * 168), int((r * 1.15 + 2.1) * 168), EG, (0, 0, .3)); ciz(f'raf-y{n}'); sil(k, *L)
if 'ok' in is_:   # futoşiki işareti: açık ağız büyük sayıya bakar. 0 = '<' (ağız sağda)
    al = malz('al', '#e8330f', puru=.25, cila=1); k = kamera(.8, 160, 160, EG, (0, 0, .1))
    p = [(-.17, 0), (.13, .2), (.17, .12), (-.02, 0), (.17, -.12), (.13, -.2)][::-1]; o = cokgen(p, 0, .13, al, .025)
    for i in range(4): o.rotation_euler = (0, 0, i * math.pi / 2); ciz(f'futo-ok-{i}')
