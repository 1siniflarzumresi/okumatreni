# Zekâ oyunlarının el boyaması arka planları ve bölüm girişi (ham: kaynak/zeka/arka/*.webp, prompt: resim-promptlari/zeka.md)
#   python3 kaynak/zeka/arka.py            → deneme/zeka/g/arka-*.webp, deneme/zeka/kapak/giris.webp
#   python3 kaynak/zeka/arka.py sudoku x.jpg   yeni gelen çizimi ham klasöre koyar ve işler
import glob, os, sys
from PIL import Image
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); H = f'{K}/kaynak/zeka/arka'
if len(sys.argv) == 3: Image.open(sys.argv[2]).convert('RGB').save(f'{H}/{sys.argv[1]}.webp', 'WEBP', quality=90, method=6)
for f in sorted(glob.glob(H + '/*.webp')):
    ad = os.path.basename(f)[:-5]
    if len(sys.argv) > 1 and ad != sys.argv[1]: continue
    c = f'{K}/deneme/zeka/' + ('kapak/giris.webp' if ad == 'giris' else f'g/arka-{ad}.webp')
    Image.open(f).convert('RGB').resize((1600, 900), Image.LANCZOS).save(c, 'WEBP', quality=80, method=6); print(ad, os.path.getsize(c) // 1024, 'KB')
