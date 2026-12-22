#!/usr/bin/env python3
"""Gemini ızgaralarını keser, dış beyaz arka planı şeffaf yapar, 600 px PNG kaydeder.
Kullanım: python3 kaynak/resim-isle.py renkli <izgara-no> <dosya> [<izgara-no> <dosya> ...]
  renkli: kaynak/resim-promptlari/renkli-sira.json sırasına göre deneme/materyaller/resimler-renkli/<ad>.png
  kelime: kelime-sira.json sırasına göre kaynak/gorsel-kelime/<ad>.webp (260 px; Okuma Treni kelime resimleri, derle.py kopyalar)
  oyun3: oyun3-sira.json sırasına göre deneme/oyun3/r/<ad>.webp (320 px; 1 karakterler, 2-5 nesne ızgaraları C1-C4)
"""
import sys, json, os
from PIL import Image, ImageDraw, ImageOps
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOYUT = 600
# ortası boş nesneler: çizginin içinde kalan beyaz boşluk da saydam olur
DELIK = set('kilit kravat yuzuk merdiven bisiklet mama motor anten kiraz defter kayik traktor'.split())

def cizgiler(im, eksen):
    W, H = im.size; px = im.load(); out = []
    n, m = (W, H) if eksen == 'x' else (H, W)
    for i in range(8, n - 8):
        say = sum(1 for j in range(0, m, 2) if 150 < (px[i, j] if eksen == 'x' else px[j, i]) < 238)
        if say > m / 2 * .55: out.append(i)
    g = []
    for v in out:
        if g and v - g[-1][-1] <= 3: g[-1].append(v)
        else: g.append([v])
    return [sum(x) // len(x) for x in g]

def seffaf(rgb):
    gri = rgb.convert('L'); W, H = gri.size
    # zemin rengi: köşe pikseli (beyaz ya da açık düz renk). Ona yakın pikseller kenardan doldurularak şeffaf olur.
    z = rgb.getpixel((2, 2)); px = rgb.load()
    isaret = Image.new('L', (W, H), 0); ip = isaret.load()
    for y in range(H):
        for x in range(W):
            r, g, b = px[x, y][:3]
            if (abs(r - z[0]) + abs(g - z[1]) + abs(b - z[2]) < 40) or min(r, g, b) > 236: ip[x, y] = 255
    for x, y in [(x, 0) for x in range(0, W, 9)] + [(x, H - 1) for x in range(0, W, 9)] + [(0, y) for y in range(0, H, 9)] + [(W - 1, y) for y in range(0, H, 9)]:
        if isaret.getpixel((x, y)) == 255: ImageDraw.floodfill(isaret, (x, y), 128)
    alfa = isaret.point(lambda v: 0 if v == 128 else 255)
    out = rgb.convert('RGBA'); out.putalpha(alfa); return out

def delikler(s):
    W, H = s.size; m = Image.new('L', (W, H), 0); mp, px = m.load(), s.load()
    for y in range(H):
        for x in range(W):
            if px[x, y][3] and min(px[x, y][:3]) > 246: mp[x, y] = 255
    a = s.getchannel('A')
    for y in range(0, H, 3):
        for x in range(0, W, 3):
            if m.getpixel((x, y)) == 255:
                ImageDraw.floodfill(m, (x, y), 128); b = m.point(lambda v: 255 if v == 128 else 0); n = b.histogram()[255]
                if n > 90: a.paste(0, (0, 0), b)
                m.paste(0, (0, 0), b)
    s.putalpha(a); return s

def kes(dosya, adlar, hedef):
    im = Image.open(dosya).convert('RGB'); gri = im.convert('L'); W, H = im.size
    cx, cy = cizgiler(gri, 'x'), cizgiler(gri, 'y')
    # 4×2 beklenir: fazla/eksik çizgi bulunursa eşit bölmeye düş (ör. kürek sapı sütun çizgisi sanılmasın)
    # çerçeveli ızgara: dış çizgiler de bulunursa (5 dikey / 3 yatay) onları sınır al
    if len(cx) == 8 and len(cy) == 4:   # her hücrenin kendi çerçevesi var
        kutu = [(cx[2 * c], cy[2 * q], cx[2 * c + 1], cy[2 * q + 1]) for q in (0, 1) for c in range(4)]; cx = [0] * 5; cy = [0] * 3
    else: kutu = None
    if len(cx) == 5: xs = cx
    else:
        if len(cx) != 3: cx = [round(W * k / 4) for k in (1, 2, 3)]
        xs = [0] + cx + [W]
    if len(cy) == 3: ys = cy
    else:
        if len(cy) != 1: cy = [round(H / 2)]
        ys = [0] + cy + [H]
    for k, ad in enumerate(adlar):
        c, r = k % 4, k // 4
        x0, y0, x1, y1 = kutu[k] if kutu else (xs[c], ys[r], xs[c + 1], ys[r + 1])
        h = im.crop((x0 + 6, y0 + 6, x1 - 6, y1 - 6))
        s = seffaf(h)
        if ad in DELIK: s = delikler(s)
        bb = s.getbbox(); s = s.crop(bb)
        w, hh = s.size; kenar = max(w, hh) + 16
        kare = Image.new('RGBA', (kenar, kenar), (255, 255, 255, 0)); kare.paste(s, ((kenar - w) // 2, (kenar - hh) // 2), s)
        if BOYUT == 600: kare.resize((600, 600), Image.LANCZOS).save(os.path.join(hedef, ad + '.png'), optimize=True)
        else: kare.resize((BOYUT, BOYUT), Image.LANCZOS).save(os.path.join(hedef, ad + '.webp'), 'WEBP', quality=86, method=6)
    return xs, ys

if __name__ == '__main__':
    tur, args = sys.argv[1], sys.argv[2:]
    sira = json.load(open(os.path.join(KOK, 'kaynak/resim-promptlari', tur + '-sira.json')))
    hedef = os.path.join(KOK, 'deneme/oyun3/r' if tur == 'oyun3' else 'kaynak/gorsel-kelime' if tur == 'kelime' else 'deneme/materyaller/resimler-' + tur); os.makedirs(hedef, exist_ok=True)
    if tur == 'oyun3': BOYUT = 320   # oyun nesneleri: 320 px saydam webp
    if tur == 'kelime': BOYUT = 260
    for no, dosya in zip(args[::2], args[1::2]):
        print(no, kes(dosya, sira[int(no) - 1], hedef), sira[int(no) - 1])
