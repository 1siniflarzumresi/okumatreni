from ortak3b import *
# Tam üstten. 1 birim = 90 px; kare tangramın kenarı 4 birim (alan 16). Parça merkezi = ağırlık merkezi. t-<ad>-<açı/45>.png, 512 px = 5,2 birim
q = math.sqrt(2); s = bas(110); isik(1.0); zemin()
P = {'b1': ([(-2, -2 / 3), (2, -2 / 3), (0, 4 / 3)], '#e8330f'), 'b2': ([(-2, -2 / 3), (2, -2 / 3), (0, 4 / 3)], '#0d55d8'), 'o': ([(-q, -q / 3), (q, -q / 3), (0, 2 * q / 3)], '#008a58'),
     'k1': ([(-1, -1 / 3), (1, -1 / 3), (0, 2 / 3)], '#ffab00'), 'k2': ([(-1, -1 / 3), (1, -1 / 3), (0, 2 / 3)], '#d4145a'), 'kare': ([(-q / 2, -q / 2), (q / 2, -q / 2), (q / 2, q / 2), (-q / 2, q / 2)], '#6a24c9'),
     'p': ([(-1.5, -.5), (.5, -.5), (1.5, .5), (-.5, .5)], '#0a94a8'), 'pt': ([(1.5, -.5), (-.5, -.5), (-1.5, .5), (.5, .5)][::-1], '#0a94a8')}
sec = sys.argv[1:] or list(P)
for i, (ad, (pts, c)) in enumerate(P.items()):
    if ad not in sec: continue
    m = ahsap('t' + ad, yon=0, olcek=.8, tohum=i, puru=.36, cila=.45, boya=c, boya_k=.8); o = cokgen(pts, 0, .3, m, .055); n = 2 if ad == 'kare' else 4 if ad in ('p', 'pt') else 8; b = 5.2 if ad[0] == 'b' else 4.2 if ad[0] in 'op' else 3.2
    k = kamera(b, int(b * 90), int(b * 90), 0)
    for a in range(n): o.rotation_euler = (0, 0, math.radians(45 * a)); ciz(f'tan-{ad}-{a}')
    bpy.data.objects.remove(o); bpy.data.objects.remove(k)
