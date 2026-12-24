from ortak3b import *
# Şehir: 13° eğik (uzun bina arkasındaki arsayı örtmesin), arsa aralığı 1 birim. Bina .74 taban, kat .22. Ayrıca yandan görünüş (sokaktan bak)
EG = 13; KAT = .22; is_ = sys.argv[1:] or ['bina', 'yan', 'arsa3', 'arsa4', 'arsa5', 'tabela']; s = bas(150); isik(1.0); zemin()
C = ['#ffb300', '#1c7be0', '#ea3d1c', '#12935e', '#7a35cf']; w_ = malz('w', '#fbf4e6', puru=.5, cila=.1); ca = malz('ca', '#24506e', puru=.05, cila=1); ka = malz('ka', '#7a4a24', puru=.5)
F = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../fontlar/ttkb.ttf'))
def bina(n):
    L = []; m = malz('b%d' % n, C[n - 1], puru=.42, cila=.35); H = n * KAT + .06; L.append(kutu(0, 0, H / 2, .74, .74, H, m, .035)); L.append(kutu(0, 0, H + .02, .8, .8, .06, w_, .025)); L.append(kutu(0, 0, H + .052, .62, .62, .02, m, .008))
    for f in range(n):
        z = .05 + f * KAT + .115
        for yon in range(4):
            for i in (-1, 0, 1):
                kap = f == 0 and i == 0; a = yon * math.pi / 2; r = .372; x, y = i * .22, -r; X, Y = x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a)
                for (g, h, dr, mt) in ((.15, .15 if not kap else .18, .012, w_), (.105, .105 if not kap else .15, .026, ka if kap else ca)):
                    o = kutu(X, Y, z - (.02 if kap else 0), g, dr * 2, h, mt, .006); o.rotation_euler = (0, 0, a); L.append(o)
    c = bpy.data.curves.new('r', 'FONT'); c.body = str(n); c.font = F; c.size = .5; c.extrude = .008; c.offset = .012; c.align_x = 'CENTER'; o = bpy.data.objects.new('r', c); bpy.context.collection.objects.link(o); c.materials.append(w_); bpy.context.view_layer.update(); b = [Vector(v) for v in o.bound_box]; o.location = (-(min(v.x for v in b) + max(v.x for v in b)) / 2, -(min(v.y for v in b) + max(v.y for v in b)) / 2, H + .07); L.append(o); return L
def sil(L):
    for o in L: bpy.data.objects.remove(o)
if 'bina' in is_:
    k = kamera(1.9, 320, 472, EG, (0, 0, .5))
    for n in range(1, 6): L = bina(n); ciz(f'bina-{n}'); sil(L)
    sil([k])
if 'yan' in is_:
    k = kamera(1.2, 300, 480, 87, (0, 0, .86))
    for n in range(1, 6): L = bina(n); ciz(f'bina-yan-{n}'); sil(L)
    sil([k])
for n in (3, 4, 5):
    if f'arsa{n}' not in is_: continue
    c = ahsap('c', ('#c98a52', '#9a5a2c', '#5b3115'), 0, .7, tohum=n); yol = malz('yol', '#8a8f98', puru=.85, cila=0); cim = malz('cim', '#5fa83c', puru=.9, cila=0); tas = malz('tas', '#fff6df', puru=.8, cila=0); b = malz('bb', '#f4f1e8', puru=.7, cila=0)
    L = [levha(n + 2.5, n + 2.5, .5, 0, .3, c, .1), levha(n + .5, n + .5, .2, .2, .34, yol, .02)]
    for i in range(n):
        for j in range(n): x, y = i - (n - 1) / 2, j - (n - 1) / 2; L += [levha(.86, .86, .1, .3, .39, cim, .025, x, y), levha(.72, .72, .06, .3, .4, tas, .01, x, y)]
    for i in range(1, n):
        for j in range(n * 3): t = -n / 2 + (j + .5) / 3; L += [kutu(i - n / 2, t, .342, .025, .16, .006, b, .001), kutu(t, i - n / 2, .342, .16, .025, .006, b, .001)]
    U_ = {3: 168, 4: 141, 5: 122}[n]; G = n + 3.4; k = kamera(G, int(G * U_), int(G * U_), EG, (0, 0, .35)); ciz(f'arsa-{n}'); sil(L + [k])
if 'tabela' in is_:
    k = kamera(1.0, 200, 200, EG, (0, 0, .1)); bpy.ops.mesh.primitive_cylinder_add(radius=.33, depth=.16, location=(0, 0, .08), vertices=96); o = nesne(); ver(o, ahsap('t', ('#f8dfb4', '#efcf9b', '#dcb277'), 0, 1, tohum=2), False); pah(o, .05, 5); yumusat(o); ciz('tabela')
