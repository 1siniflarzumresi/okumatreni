from ortak3b import *
# Yandan, 15° yukarıdan. 1 birim = 100 px. Direkler x = -3.7, 0, 3.7; taban üstü z = .5; halka kalınlığı .5, yarıçap .72 + .2·n
EG = 74; is_ = sys.argv[1:] or ['taban', 'direk', 'halka']; R0 = lambda n: .74 + .2 * n
RNK = ['#ffab00', '#e8330f', '#008a58', '#0d55d8', '#6a24c9', '#d4145a']
s = bas(190); isik(1.05)
def direk(x):
    bpy.ops.mesh.primitive_cylinder_add(radius=.17, depth=3.5, location=(x, 0, .5 + 1.75), vertices=64); o = nesne(); ver(o, D, False); pah(o, .1, 6); yumusat(o)
D = ahsap('direk', ('#eebd78', '#d99a52', '#b06f30'), 2, 1.2, tohum=3)
if 'taban' in is_:
    zemin(); c = ahsap('c', ('#c98a52', '#9a5a2c', '#5b3115'), 0, .8, tohum=4); levha(11.6, 3.7, 1.1, 0, .5, c, .14); [direk(x) for x in (-3.7, 0, 3.7)]
    kamera(12, 1920, 928, EG, (0, 0, 1.9)); ciz('hanoi-taban')
    for o in list(bpy.data.objects):
        if o.type == 'MESH': bpy.data.objects.remove(o)
if 'direk' in is_:   # tek direk (halkanın önünde kalan üst bölümü için), taban yok
    direk(0); kamera(1, 200, 800, EG, (0, 0, 2.25)); ciz('hanoi-direk')
    for o in list(bpy.data.objects):
        if o.type == 'MESH': bpy.data.objects.remove(o)
if 'halka' in is_:
    zemin(); kamera(5.6, 896, 448, EG, (0, 0, .25))
    for n, c in enumerate(RNK):
        bpy.ops.mesh.primitive_cylinder_add(radius=R0(n), depth=.5, location=(0, 0, .25), vertices=128); o = nesne()
        bpy.ops.mesh.primitive_cylinder_add(radius=.21, depth=2, location=(0, 0, .25), vertices=64); k = nesne()
        kes(o, k); m = ahsap('h%d' % n, yon=0, olcek=.9, tohum=n, puru=.34, cila=.5, boya=c, boya_k=.86); ver(o, m, False); pah(o, .13, 7); yumusat(o); ciz('hanoi-halka-%d' % n); bpy.data.objects.remove(o); bpy.data.objects.remove(k)
