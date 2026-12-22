# Gözlemevi (4. sınıf) dokuları: Dünya (gündüz, gece ışıkları, bulut). Kıyılar Natural Earth (kamu malı; npm world-atlas).
# Kullanım: python3 kaynak/gercek/dunya-doku.py <land.json>  → deneme/oyun4/g/dunya.webp, dunya-gece.webp, bulut.webp (1024x512, eş aralıklı; boylam -180..180)
import sys, json, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib; G = importlib.import_module('fosil-doku').gurultu
W, H = 1024, 512; J = json.load(open(sys.argv[1])); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../deneme/oyun4/g')
P = lambda r, k=3: [((x + 180) / 360 * W * k, (90 - y) / 180 * H * k) for x, y in r]
def ac(r):                                   # ±180 boylamını kesen halkayı aç; kutbu saranı kutba kapat
    o = [list(r[0])]
    for x, y in r[1:]: dx = (x - o[-1][0] + 180) % 360 - 180; o.append([o[-1][0] + dx, y])
    if abs(o[-1][0] - o[0][0]) > 180: kp = -90 if o[0][1] < 0 else 90; o += [[o[-1][0], kp], [o[0][0], kp]]
    return o
def ciz(d, r, f): q = ac(r); [d.polygon(P([(x + k, y) for x, y in q]), fill=f) for k in (-360, 0, 360)]
im = Image.new('L', (W * 3, H * 3)); d = ImageDraw.Draw(im)
for p in J['P']:
    ciz(d, p[0], 255)
    for q in p[1:]: ciz(d, q, 0)
k = np.array(im.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
tr = Image.new('L', (W * 3, H * 3)); dt = ImageDraw.Draw(tr); [dt.polygon(P(p[0]), fill=255) for p in (J['tr']['coordinates'] if J['tr']['type'] == 'MultiPolygon' else [J['tr']['coordinates']])]; tr = np.array(tr.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
lat = np.linspace(90, -90, H)[:, None] * np.ones((1, W)); lon = np.ones((H, 1)) * np.linspace(-180, 180, W)
def sar(n): m = np.linspace(0, 1, W) ** 6; return n * (1 - m) + n[:, ::-1] * m          # sol-sağ dikişi yumuşat
n1, n2, n3 = sar(G(W, H, 90, 6, 1, .55)), sar(G(W, H, 30, 5, 2, .6)), sar(G(W, H, 200, 5, 3))
C = lambda *c: np.array(c, np.float32); mix = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[..., None]
A = np.abs(lat + (n1 - .5) * 16)
yer = mix(np.broadcast_to(C(44, 92, 40), (H, W, 3)), C(92, 128, 58), (A - 6) / 12)          # yağmur ormanı → savan
col = np.exp(-((A - 24) / 8.5) ** 2); yer = mix(yer, C(206, 172, 112), col * 1.35 * np.clip(.55 + n3, 0, 1))
def leke(la, lo, rl, ro, c, g):
    global yer; q = np.exp(-(((lat - la) / rl) ** 2 + ((lon - lo) / ro) ** 2) ** 2); yer = mix(yer, C(*c), q * g)
leke(23, 10, 9, 28, (222, 188, 126), 1); leke(24, 45, 9, 12, (214, 176, 116), .95); leke(-25, 133, 9, 15, (196, 128, 78), .9); leke(41, 90, 8, 22, (190, 160, 112), .8); leke(-3, -62, 11, 13, (36, 84, 38), 1); leke(0, 22, 7, 11, (38, 86, 38), 1); leke(33, -110, 8, 9, (190, 150, 104), .7); leke(22, 80, 8, 8, (132, 140, 70), .7); leke(0, 112, 9, 14, (40, 90, 42), .9)
yer = mix(yer, C(74, 112, 58), np.exp(-((A - 47) / 11) ** 2)); yer = mix(yer, C(66, 88, 62), np.exp(-((A - 62) / 6) ** 2) * .9); yer = mix(yer, C(236, 240, 244), (A - 69) / 5)
leke(72, -40, 12, 17, (244, 247, 250), 1); leke(31, 88, 4, 11, (206, 200, 190), .8); leke(-20, -68, 26, 3, (170, 146, 116), .6); leke(46, 9, 2, 5, (224, 226, 226), .6)
yer = mix(yer, C(250, 252, 255), (np.abs(lat) - 60) / 3 * (lat < 0))
gy, gx = np.gradient(n2 * 9 + n1 * 5); yer = yer * (1 + np.clip(-(gx + gy) * .42, -.3, .35))[..., None]
kiyi = nd.gaussian_filter(k, 5); den = mix(np.broadcast_to(C(10, 40, 92), (H, W, 3)), C(34, 108, 158), kiyi * 1.7); den = mix(den, C(18, 62, 122), n3 * .5); den = mix(den, C(228, 238, 246), (np.abs(lat) - 78) / 4 * (n1 > .3))
o = den + (yer - den) * k[..., None]; Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(f'{OUT}/dunya.webp', quality=86)
# gece ışıkları: büyük kentler + yoğun bölgeler
r = np.random.default_rng(7); g = np.zeros((H, W), np.float32)
K = [(41, 29, 3), (39.9, 32.8, 2), (38.4, 27.1, 1.6), (36.9, 30.7, 1.2), (37, 35.3, 1.2), (41, 39.7, .8), (39.9, 41.3, .7), (37.9, 40.2, .8), (51.5, 0, 3), (48.9, 2.3, 3), (52.5, 13.4, 2), (40.4, -3.7, 2), (41.9, 12.5, 2), (45.5, 9.2, 2), (50.8, 4.4, 2), (55.8, 37.6, 3), (59.9, 30.3, 2), (50.4, 30.5, 1.6), (30, 31.2, 3), (6.5, 3.4, 2), (-26.2, 28, 2), (-33.9, 18.4, 1), (-1.3, 36.8, 1), (25.2, 55.3, 2), (24.7, 46.7, 2), (35.7, 51.4, 2.4), (33.3, 44.4, 1.8), (19, 72.8, 3), (28.6, 77.2, 3), (13, 80.2, 2), (22.6, 88.4, 2.4), (12.97, 77.6, 2), (24.9, 67, 2), (31.5, 74.3, 2), (13.7, 100.5, 2.4), (10.8, 106.7, 2), (-6.2, 106.8, 3), (1.35, 103.8, 2), (14.6, 121, 2), (22.3, 114.2, 3), (31.2, 121.5, 3), (39.9, 116.4, 3), (30.6, 104, 2), (37.6, 127, 3), (35.7, 139.7, 4), (34.7, 135.5, 3), (-33.9, 151.2, 2), (-37.8, 145, 2), (-27.5, 153, 1), (40.7, -74, 4), (41.9, -87.6, 3), (34, -118.2, 3), (37.8, -122.4, 2), (29.8, -95.4, 2), (33.7, -84.4, 2), (25.8, -80.2, 2), (32.8, -96.8, 2), (47.6, -122.3, 1), (43.7, -79.4, 2), (19.4, -99.1, 3), (4.7, -74, 2), (-12, -77, 2), (-23.5, -46.6, 3), (-22.9, -43.2, 3), (-34.6, -58.4, 3), (-33.4, -70.7, 2), (10.5, -66.9, 1)]
yogun = [(49, 9, 6, 12, 520), (40, 32, 3, 7, 90), (24, 79, 8, 7, 420), (33, 114, 6, 7, 420), (36, -84, 6, 9, 420), (42, 13, 4, 4, 120), (36, 138, 2.5, 3, 90), (28, 31, 3, .4, 70), (-22, -47, 4, 4, 100), (7, 5, 3, 6, 60), (52, 40, 5, 14, 120), (-7, 110, 1, 3, 50)]
for la, lo, s in K: g[int((90 - la) / 180 * H) % H, int((lo + 180) / 360 * W) % W] += s * 5
for la, lo, a, b, n in yogun:
    for _ in range(n): y, x = int((90 - r.normal(la, a)) / 180 * H), int((r.normal(lo, b) + 180) / 360 * W); g[y % H, x % W] += r.random() * 2.2 if k[y % H, x % W] > .5 else 0
g = nd.gaussian_filter(g, .7) * 1.6 + nd.gaussian_filter(g, 2) * 1.6; g = np.clip(g, 0, 1) * np.clip(k * 1.3, 0, 1); Image.fromarray((np.stack([g * 255, g * 208, g * 130], -1)).astype(np.uint8)).save(f'{OUT}/dunya-gece.webp', quality=82)
b = sar(G(W, H, 110, 7, 11, .62)); ku = np.exp(-(lat / 7) ** 2) * .16 + np.exp(-((np.abs(lat) - 52) / 13) ** 2) * .18 - np.exp(-((np.abs(lat) - 25) / 9) ** 2) * .16; b2 = nd.map_coordinates(b, [np.clip(np.mgrid[0:H, 0:W][0] + (n2 - .5) * 34, 0, H - 1), (np.mgrid[0:H, 0:W][1] + (n1 - .5) * 90) % W], order=1, mode='wrap')
b2 = np.clip((b2 + ku - .5) * 2.6, 0, 1) ** 1.2; Image.fromarray((b2 * 255).astype(np.uint8)).save(f'{OUT}/bulut.webp', quality=78)
