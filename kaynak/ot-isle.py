#!/usr/bin/env python3
"""Okuma Treni yeni oyun görsellerini işler (Oku ve Yap, Sayının Yeri).
Kullanım: python3 kaynak/ot-isle.py <esyalar-izgara> <oda> <cayir> <kuslar-izgara>
Çıktı: kaynak/gorsel-ot/<ad>.webp (eşyalar/kuşlar saydam, kırpılmış; sahneler 1200 px). derle.py bunları gömer."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
import importlib.util
sp = importlib.util.spec_from_file_location('ri', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'resim-isle.py'))
ri = importlib.util.module_from_spec(sp); sp.loader.exec_module(ri)
HED = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gorsel-ot')
ESYA = ['masa', 'kutu', 'sepet', 'kova', 'sandalye', 'kilim', 'raf', 'yatak']
KUS = ['kus1', 'kus2', 'kus3', 'kus4', 'kus5', 'kus6', 'direk', 'tabela']

def izgara(dosya, adlar, boy):
    im = Image.open(dosya).convert('RGB'); gri = im.convert('L'); W, H = im.size
    cx, cy = ri.cizgiler(gri, 'x'), ri.cizgiler(gri, 'y')
    if len(cx) != 3: cx = [round(W * k / 4) for k in (1, 2, 3)]
    if len(cy) != 1: cy = [round(H / 2)]
    xs, ys = [0] + cx + [W], [0] + cy + [H]
    for k, ad in enumerate(adlar):
        c, r = k % 4, k // 4
        h = im.crop((xs[c] + 6, ys[r] + 6, xs[c + 1] - 6, ys[r + 1] - 6))
        s = ri.seffaf(h)
        if ad.startswith('kus'):        # Gemini ayakların altına kısa bir tel çizmiş: pençelerin altını sil
            a = s.getchannel('A'); px = s.load(); w, hh = s.size
            bb = s.getbbox()
            # pençe tabanı: gövdenin en alt satırından sonra ince çizgi kalır; koyu/ince satırları alttan sil
            for y in range(bb[3] - 1, bb[1], -1):
                dolu = sum(1 for x in range(w) if px[x, y][3] > 0)
                if dolu > 30: break
                for x in range(w): px[x, y] = (0, 0, 0, 0)
        if ad == 'sandalye':           # arkalıktaki kapalı beyaz boşluk da saydam olsun
            px = s.load(); w, hh = s.size
            for y in range(hh):
                for x in range(w):
                    r, g, b, a = px[x, y]
                    if a and min(r, g, b) > 238: px[x, y] = (0, 0, 0, 0)
        s = s.crop(s.getbbox())
        f = boy / max(s.size)
        if f < 1: s = s.resize((round(s.size[0] * f), round(s.size[1] * f)), Image.LANCZOS)
        s.save(os.path.join(HED, ad + '.webp'), 'WEBP', quality=84, method=6)
        print(ad, s.size)

def sahne(dosya, ad):
    im = Image.open(dosya).convert('RGB'); im = im.resize((1200, round(1200 * im.size[1] / im.size[0])), Image.LANCZOS)
    im.save(os.path.join(HED, ad + '.webp'), 'WEBP', quality=72, method=6); print(ad, im.size)

if __name__ == '__main__':
    e, o, c, k = sys.argv[1:5]
    izgara(e, ESYA, 320); sahne(o, 'oda'); sahne(c, 'cayir'); izgara(k, KUS, 240)
