# Kazı Alanı (4. sınıf) dokuları: fosil yükseklik haritaları (gri, 0-255) + renk haritaları, taş dokusu.
# Kullanım: python3 kaynak/gercek/fosil-doku.py  → deneme/oyun4/g/f-<ad>.png (yükseklik; 0 = taş zemini, 255 = en yüksek), r-<ad>.webp (renk), tas-<n>.webp
import os, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
W, H = 640, 400
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
OUT = os.path.join(os.path.dirname(__file__), '../../deneme/oyun4/g'); os.makedirs(OUT, exist_ok=True)
def gurultu(w, h, olcek, okt=5, seed=0, kal=.5):
    r = np.random.default_rng(seed); o = np.zeros((h, w), np.float32); a, t = 1., 0.
    for i in range(okt):
        s = max(1.2, olcek / 2 ** i); n = r.random((int(h / s) + 5, int(w / s) + 5)).astype(np.float32)
        z = nd.zoom(n, (s, s), order=3)[:h + 2, :w + 2][:h, :w]; o += a * z; t += a; a *= kal
    o /= t; return (o - o.min()) / (o.max() - o.min())
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
class Ciz:                                  # 3 kat büyük maske çiz, uzaklık dönüşümüyle yuvarlak kabartma çıkar
    def __init__(s): s.h = np.zeros((H, W), np.float32)
    def _m(s, f): im = Image.new('L', (W * 3, H * 3)); f(ImageDraw.Draw(im)); return np.array(im) > 127
    def kat(s, f, kalin, guc=1., birles='max'):  # kalin: kenardan içe kaç px'te tepeye ulaşır
        d = nd.distance_transform_edt(s._m(f)) / 3; d = nd.zoom(d, 1 / 3, order=1)[:H, :W]; t = np.clip(d / kalin, 0, 1); k = np.sqrt(1 - (1 - t) ** 2) * guc
        s.h = np.maximum(s.h, k) if birles == 'max' else np.where(k > 0, s.h + k, s.h) if birles == 'ek' else np.clip(s.h - k, 0, None); return s
    def top(s, kalin, guc, L): s.kat(lambda d: [cizgi(d, q, w) for q, w in L], kalin, guc); return s
P3 = lambda L: [(x * 3, y * 3) for x, y in L]
def cizgi(d, L, w):                        # incelen/kalınlaşan yuvarlak uçlu çizgi
    n = len(L); ws = w if hasattr(w, '__len__') else [w, w]
    for i in range(n - 1):
        for t in np.linspace(0, 1, 6):
            x = L[i][0] + (L[i + 1][0] - L[i][0]) * t; y = L[i][1] + (L[i + 1][1] - L[i][1]) * t; q = (i + t) / (n - 1); r = (ws[0] + (ws[1] - ws[0]) * q) * 1.5
            d.ellipse([x * 3 - r, y * 3 - r, x * 3 + r, y * 3 + r], fill=255)
bez = lambda a, b, c, n=14: [((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]) for t in np.linspace(0, 1, n)]
def ammonit(cx=320, cy=205, Rm=168, w=1.95):
    dx, dy = X - cx, Y - cy; r = np.hypot(dx, dy) + 1e-4; th = np.arctan2(dy, dx) % (2 * np.pi); h = np.zeros((H, W), np.float32); say = np.full((H, W), 9., np.float32)
    for n in range(7):
        dis = Rm * w ** (-(n + th / (2 * np.pi))); ic = dis / w * .97; m = (r <= dis) & (r > ic); u = (r - ic) / (dis - ic + 1e-4); gen = (dis - ic)
        kes = np.clip(1 - np.abs(2 * u - 1) ** 2.3, 0, 1) ** .6; aci = n * 2 * np.pi + th
        kab = np.sin((aci * 19) - 5 * (u - .3) ** 2 * 3); boy = np.clip(gen / 80, .12, 1) ** .75
        v = kes * boy * (.76 + .24 * kab * smooth(.05, .3, u) * smooth(1.02, .8, u)); h = np.where(m, np.maximum(h, v), h); say = np.where(m, n, say)
    agiz = smooth(.0, .05, th) if False else 1
    return h * agiz
def balik():
    c = Ciz(); sp = lambda x: 205 + 16 * np.sin((x - 150) / 150)          # omurga
    c.kat(lambda d: d.polygon(P3([(62, 214), (84, 186), (122, 158), (172, 146), (206, 156), (214, 196), (208, 244), (172, 262), (118, 252), (78, 236)]), fill=255), 26, .72)
    c.kat(lambda d: d.polygon(P3([(170, 150), (206, 158), (212, 200), (206, 242), (176, 258), (190, 205)]), fill=255), 9, .28, 'ek')
    c.kat(lambda d: d.ellipse([112 * 3, 180 * 3, 142 * 3, 210 * 3], fill=255), 8, .62, 'cik')
    c.kat(lambda d: cizgi(d, [(62, 218), (96, 226), (130, 222)], 5), 4, .4, 'cik')
    xs = np.linspace(214, 520, 44); L = [(x, sp(x)) for x in xs]
    c.kat(lambda d: [d.rounded_rectangle([(x - 3) * 3, (y - 8.5 + 4.5 * i / 43) * 3, (x + 3) * 3, (y + 8.5 - 4.5 * i / 43) * 3], 6, fill=255) for i, (x, y) in enumerate(L)], 3.2, .8)
    c.top(5, .5, [(L, [9, 4])]); A, U = [], []
    for i in range(1, 42):                                               # kaburga ve dikenler
        x, y = L[i]; q = i / 43; alt = 74 * (1 - q) ** .75 * (1 if i < 24 else .62) + 8; ust = 58 * (1 - q) ** .6 + 6
        A.append((bez((x, y), (x + 14, y + alt * .6), (x + 26, y + alt)), [4, 1.6])); U.append((bez((x, y), (x + 11, y - ust * .5), (x + 24, y - ust)), [3.6, 1.4]))
    c.top(2.4, .52, A); c.top(2.2, .46, U); y0 = sp(520)
    c.top(2.6, .55, [(bez((522, y0 + a * 7), (556, y0 + a * 40), (596 - 34 * (1 - abs(a)), y0 + a * 96)), [4.2, 2]) for a in np.linspace(-1, 1, 17)])
    c.top(2.2, .44, [(bez((x0, sp(x0) - 60 + i), (x0 + 12, 118 + i * 1.5), (x0 + 34, 92 + i * 4)), [3.6, 1.6]) for i, x0 in enumerate(range(268, 403, 9))] + [(bez((x0, sp(x0) + 46 - i * 2), (x0 + 10, 288), (x0 + 28, 304 - i * 5)), [3.4, 1.6]) for i, x0 in enumerate(range(372, 453, 9))] + [(bez((206, 236), (230, 258 + i * 5), (250 - i * 2, 270 + i * 8)), [3.2, 1.6]) for i in range(9)])
    return c.h
def trilobit(cx=320, cy=202):
    c = Ciz(); a, b = 118, 168; ux, uy = (X - cx) / a, (Y - cy) / b; r = np.hypot(ux, uy); govde = np.clip(1 - r ** 2.6, 0, 1) ** .55
    eks = np.abs(ux) / (.34 * np.clip(1.05 - uy * .5, .3, 2)); orta = np.clip(1 - eks ** 2.2, 0, 1) ** .6; h = govde * .46 + orta * np.clip(1 - np.abs(uy) ** 6, 0, 1) * .42 * (r < .97)
    bas = uy < -.42; seg = np.abs(((uy + .42 + np.abs(ux) ** 1.7 * .16) * 11.5) % 1 - .5) * 2; oluk = smooth(.62, .98, seg); h = np.where(bas, h * 1.08, h - oluk * .17 * (r < .98)); h -= .12 * smooth(.06, .0, np.abs(eks - 1.02)) * (~bas) * (r < 1)
    h -= .16 * smooth(.025, 0, np.abs(uy + .42 + np.abs(ux) ** 1.7 * .12)) * (r < 1); h = np.clip(h, 0, None) * (r < 1.0)
    c.h = h.astype(np.float32)
    for s in (-1, 1):
        c.kat(lambda d: d.ellipse([(cx + s * 62 - 15) * 3, (cy - 112) * 3, (cx + s * 62 + 15) * 3, (cy - 82) * 3], fill=255), 12, .26, 'ek')
        c.kat(lambda d: cizgi(d, bez((cx + s * 96, cy - 96), (cx + s * 132, cy - 30), (cx + s * 122, cy + 70)), [13, 3]), 6, .42)
    c.kat(lambda d: [d.ellipse([(cx - 20 + i * 0) * 3, (cy - 142 + i * 19) * 3, (cx + 20) * 3, (cy - 130 + i * 19) * 3], fill=255) for i in range(3)], 6, .1, 'ek'); return c.h
def egrelti():
    c = Ciz(); g = lambda t: (96 + 470 * t, 292 - 170 * t - 46 * np.sin(t * np.pi)); c.top(5, .62, [([g(t) for t in np.linspace(0, 1, 30)], [10, 2.5])]); D, K = [], []
    for i in range(17):
        t = .1 + i / 19; x, y = g(t); x2, y2 = g(t + .02); a0 = np.arctan2(y2 - y, x2 - x); boy = 128 * np.sin(np.pi * (.2 + .78 * t)) ** .75 + 8
        for s in (-1, 1):
            a = a0 + s * 1.12; eg = lambda u: (x + np.cos(a - s * u * .34) * boy * u, y + np.sin(a - s * u * .34) * boy * u); D.append(([eg(u) for u in np.linspace(0, 1, 12)], [3.4, 1.2])); nk = max(4, int(boy / 7.5))
            for k in range(1, nk):
                u = k / nk; px, py = eg(u); ln = min(11.5, boy * .2) * (1 - u * .72)
                for s2 in (-1, 1): b = a - s * u * .34 + s2 * 1.05; K.append(([(px, py), (px + np.cos(b) * ln * .5, py + np.sin(b) * ln * .5), (px + np.cos(b) * ln, py + np.sin(b) * ln)], [5.4, 2.2]))
    c.top(2.4, .46, D); c.top(3, .36, K)
    return c.h * .8
def tarak(cx=320, cy=196):
    dx, dy = X - cx, Y - (cy + 128); r = np.hypot(dx, dy) + 1e-3; a = np.arctan2(dx, -dy); R0 = 268 * (1 - .13 * np.abs(a) ** 2.2); ac = 1.02; m = (np.abs(a) < ac) & (r < R0); u = r / R0
    kes = np.clip(1 - u ** 5, 0, 1) ** .5 * np.clip(np.sin(np.pi * np.clip(u, .0, 1) ** .8), .12, 1) ** .35 * np.clip(1 - (np.abs(a) / ac) ** 5, 0, 1) ** .5
    kab = np.cos(a * 21) * .5 + .5; buy = np.sin(u ** 1.6 * 46) * .5 + .5; h = np.where(m, kes * (.62 + .3 * kab * smooth(.1, .5, u) + .07 * buy), 0)
    c = Ciz(); c.h = h.astype(np.float32); c.kat(lambda d: d.polygon(P3([(cx - 62, cy + 134), (cx - 54, cy + 88), (cx, cy + 104), (cx + 54, cy + 88), (cx + 62, cy + 134), (cx, cy + 146)]), fill=255), 12, .42); return c.h
def iz(cx=320, cy=212):                    # dinozor ayak izi: çukur (negatif)
    c = Ciz()
    for a, L, w in ((-.62, 150, 46), (0, 178, 52), (.62, 150, 46)): x2, y2 = cx + np.sin(a) * L, cy + 34 - np.cos(a) * L; c.kat(lambda d: cizgi(d, [(cx, cy + 40), ((cx + x2) / 2, (cy + 40 + y2) / 2), (x2, y2)], [w * 1.15, w * .62]), 18, .85); c.kat(lambda d: cizgi(d, [(x2, y2), (x2 + np.sin(a) * 30, y2 - np.cos(a) * 30)], [20, 3]), 9, .7)
    c.kat(lambda d: d.ellipse([(cx - 58) * 3, (cy + 10) * 3, (cx + 58) * 3, (cy + 116) * 3], fill=255), 26, .95); return nd.gaussian_filter(c.h, 2.2)
def kristal(cx=320, cy=200):                 # kristalli taş: her hücre bir kristal ucu (Voronoi, eğik yüzler)
    r = np.random.default_rng(4); P = r.random((230, 2)) * [W, H]; d = np.stack([np.hypot(X - x, (Y - y)) for x, y in P]); k = d.argmin(0); d.sort(0); kose = d[1] - d[0]
    a = r.random(230) * 6.28; e = r.random(230) * .5 + .3; gx, gy = np.cos(a) * e, np.sin(a) * e; px, py = P[k, 0], P[k, 1]; aci = (np.arctan2(Y - py, X - px) + a[k]) % (np.pi / 3) - np.pi / 6; uc = np.hypot(X - px, Y - py) * np.cos(aci)
    h = np.clip(1 - uc / 26, 0, 1) * .7 + (gx[k] * (X - px) + gy[k] * (Y - py)) / 60 + .3; q = np.hypot((X - cx) / 200, (Y - cy) / 135); return np.clip(h * smooth(0, 4, kose), .05, 1) * (q < 1) * smooth(1.02, .9, q) * (.75 + .25 * smooth(.2, .9, q))
def renk(h, ana, koyu, acik, seed, lif=.25):
    n = gurultu(W, H, 26, 5, seed); k = nd.gaussian_filter(h, 5); oy = np.clip((h - k) * 5 + .5, 0, 1); t = np.clip(oy * .75 + n * lif, 0, 1)[..., None]; a, b, c = (np.array(q, np.float32) for q in (koyu, ana, acik))
    return np.clip(np.where(t < .5, a + (b - a) * t * 2, b + (c - b) * (t - .5) * 2), 0, 255).astype(np.uint8)
F = { 'ammonit': (ammonit, (142, 98, 62), (72, 44, 28), (206, 164, 112), .4), 'balik': (balik, (112, 76, 48), (52, 32, 22), (170, 126, 84), .35), 'trilobit': (trilobit, (84, 74, 72), (36, 30, 32), (142, 130, 122), .4), 'egrelti': (egrelti, (62, 52, 44), (28, 24, 22), (104, 88, 70), .4), 'tarak': (tarak, (186, 158, 126), (112, 84, 62), (230, 212, 184), .4), 'kristal': (kristal, (150, 104, 196), (74, 40, 118), (232, 208, 250), .3), 'iz': (iz, (150, 118, 88), (110, 82, 60), (178, 146, 112), .5) }
if __name__ == '__main__':
    for i, (ad, (f, ana, koyu, acik, lif)) in enumerate(F.items()):
        h = np.nan_to_num(f()); h = nd.gaussian_filter(h, .7); n = gurultu(W, H, 7, 3, 60 + i); h = np.where(h > .02, np.clip(h * (.95 + .1 * n), 0, None), 0); h /= h.max()
        Image.fromarray((h * 255).astype(np.uint8)).save(f'{OUT}/f-{ad}.png', optimize=True); Image.fromarray(renk(h, ana, koyu, acik, 80 + i, lif)).save(f'{OUT}/r-{ad}.webp', quality=80)
    # taş: katmanlı kireç taşı; yükseklik (yüzey pürüzü) alfa yerine ayrı dosya
    for k, (a, b, c) in enumerate((((214, 192, 154), (178, 148, 108), (232, 216, 184)), ((168, 160, 150), (122, 114, 108), (200, 194, 184)), ((196, 142, 98), (150, 98, 64), (222, 178, 132)))):
        n1, n2, n3 = gurultu(W, H, 120, 6, 5 + k), gurultu(W, H, 9, 3, 15 + k), gurultu(W, H, 160, 4, 25 + k); s = np.sin((Y + n3 * 90) / 13 + n1 * 5) * .5 + .5; t = np.clip(n1 * .55 + s * .2 + n2 * .28, 0, 1)[..., None]; A, B, C = (np.array(q, np.float32) for q in (a, b, c))
        im = np.where(t < .5, B + (A - B) * t * 2, A + (C - A) * (t - .5) * 2); be = (np.random.default_rng(k).random((H, W)) > .994)[..., None]; im = np.where(nd.binary_dilation(be[..., 0], iterations=1)[..., None], im * .72, im); Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).save(f'{OUT}/tas-{k}.webp', quality=78)
        hh = np.clip(gurultu(W, H, 150, 6, 35 + k, .55) * .8 + n2 * .2, 0, 1); Image.fromarray((hh * 255).astype(np.uint8)).save(f'{OUT}/th-{k}.webp', quality=82)
def balik_canli():                          # iskeletle aynı ölçüde canlı balık (fosil oluşumu benzetimi)
    h = np.array(Image.open(OUT + '/f-balik.png')).astype(np.float32) / 255; k = h > .02
    ust = [(65, 214), (100, 168), (165, 142), (215, 142), (300, 146), (400, 172), (470, 196), (522, 205)]; alt = [(522, 226), (460, 244), (390, 268), (300, 290), (225, 292), (165, 268), (105, 246)]
    from scipy.interpolate import CubicSpline
    xs = np.arange(66, 523); u = CubicSpline(*zip(*ust))(xs); a = CubicSpline(*zip(*sorted([(65, 214)] + alt)))(xs); g = np.zeros((H, W), bool)
    for x, y0, y1 in zip(xs, u, a): g[int(y0):int(y1) + 1, x] = True
    yuz = nd.binary_closing(k & ~g, iterations=9) & ~g; e = nd.distance_transform_edt(g); z = np.sqrt(np.clip(1 - (1 - np.clip(e / 62, 0, 1)) ** 2, 0, 1)); v = (Y - np.interp(X, xs, u)) / np.maximum(1, np.interp(X, xs, a) - np.interp(X, xs, u)); v = np.clip(v, 0, 1)
    sy = Y / 8.5; sx = X / 10.5 + (np.floor(sy) % 2) * .5; fx, fy = sx % 1 - .5, sy % 1; pul = np.hypot(fx * 1.25, fy - .1); pm = smooth(.36, .5, pul) * (X > 226) * (X < 505); gy, gx = np.gradient(z * 46 + (1 - pul) * 2.6 * (X > 226) + gurultu(W, H, 60, 4, 9) * 5); n = np.stack([-gx, -gy, np.full_like(gx, 1.0)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); L = np.array([-.35, -.75, .56]); d = np.clip(n @ (L / np.linalg.norm(L)), 0, 1)
    c = lambda *q: np.array(q, np.float32); q = np.clip(v, 0, 1)[..., None]; r = np.where(q < .38, c(52, 92, 112) + (c(132, 168, 176) - c(52, 92, 112)) * q / .38, c(132, 168, 176) + (c(236, 238, 226) - c(132, 168, 176)) * np.clip((q - .38) / .35, 0, 1)); r = r * (1 - .26 * pm[..., None]) ; o = r * (.34 + .86 * d[..., None]) + (d ** 22)[..., None] * 70
    ki = np.hypot((X - 208) / 1, (Y - 212) / 1.55); o *= (1 - .45 * np.exp(-((ki - 40) / 3.2) ** 2) * (X > 210) * g)[..., None]
    go = np.hypot(X - 127, Y - 193); o = np.where((go < 14)[..., None], c(226, 196, 96) * (.75 + .3 * (Y < 190))[..., None], o); o = np.where((go < 8.5)[..., None], c(14, 16, 20), o); o = np.where((np.hypot(X - 123, Y - 189) < 2.8)[..., None], c(250, 250, 250), o); ag = np.exp(-((Y - (218 + (X - 65) * .12)) / 1.8) ** 2) * (X > 66) * (X < 106); o *= (1 - .6 * ag)[..., None]
    isin = np.where(k, 1.0, .62); yr = c(196, 132, 74) * isin[..., None]; o = np.where(g[..., None], o, yr); al = np.clip(np.maximum(nd.gaussian_filter(g.astype(np.float32), .8), nd.gaussian_filter(yuz.astype(np.float32), .8) * .84 + k * .1 * ~g), 0, 1)
    Image.fromarray(np.dstack([np.clip(o, 0, 255), al * 255]).astype(np.uint8)).save(OUT + '/balik-canli.webp', quality=88)
balik_canli()
