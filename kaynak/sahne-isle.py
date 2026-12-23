#!/usr/bin/env python3
"""Aşağı Mahalle, Mercan Adası, Yunus Adası çizimlerini yerine koyar (22-23.12.2026).
python3 kaynak/sahne-isle.py sahne <ad> <dosya> …     ad: asagi-<yer> → oyun2/s, yeni-<yer> | mercan | yunus → oyun3/s (1600, haritalar 2000 px webp)
python3 kaynak/sahne-isle.py bina <asagi|mercan|yunus> <dosya>   ızgarayı eşit böler, zemini saydam yapar → oyun2/k ya da oyun3/r bina-<yer>.webp (360 px)
"""
import sys, os, types
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); K = os.path.join(D, '..', 'deneme')

src = open(os.path.join(D, 'resim-isle.py')).read().split("if __name__")[0]; R = types.ModuleType('ri'); R.__file__ = os.path.join(D, 'resim-isle.py'); exec(compile(src, 'resim-isle.py', 'exec'), R.__dict__)
IZGARA = {'asagi': (3, 3, 'oyun2/k', 'atolye limonata kurye dondurma hikaye saglik trafik mevsim bayram'),
          'mercan': (4, 2, 'oyun3/r', 'kopru kaleislem hazine burc olcum hal defter kulube'),
          'yunus': (4, 2, 'oyun3/r', 'canli sera duyu elektrik okul3 kroki guven muze')}
DELIK = set('bayram limonata hal kopru elektrik guven'.split())   # direk aralarından arkası görünenler
t, a = sys.argv[1], sys.argv[2:]
if t == 'sahne':
    for ad, f in zip(a[::2], a[1::2]):
        h = os.path.join(K, 'oyun2/s' if ad.startswith('asagi') else 'oyun3/s', ad + '.webp'); im = Image.open(f).convert('RGB')
        g = 2000 if ad in ('mercan', 'yunus') else 1600; im.resize((g, round(g * im.height / im.width)), Image.LANCZOS).save(h, 'WEBP', quality=84, method=6); print(ad, os.path.getsize(h) // 1024, 'KB')
else:
    s, r, kl, adlar = IZGARA[a[0]]; im = Image.open(a[1]).convert('RGB'); w, h = im.width / s, im.height / r
    for i, ad in enumerate(adlar.split()):
        x, y = i % s * w, i // s * h; p = max(6, round(w * .014)); c = im.crop((round(x + p), round(y + p), round(x + w - p), round(y + h - p)))
        g = R.seffaf(c); g = R.delikler(g) if ad in DELIK else g; g = g.crop(g.getbbox())
        k = max(g.size); q = Image.new('RGBA', (k, k)); q.paste(g, ((k - g.width) // 2, k - g.height)); q.resize((360, 360), Image.LANCZOS).save(os.path.join(K, kl, f'bina-{ad}.webp'), 'WEBP', quality=86, method=6)
    print(a[0], 'tamam')
