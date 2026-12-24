# Ham çizimleri sitenin kullandığı webp'lere çevirir: python3 kaynak/zeka/cevir.py [ham klasörü]
import sys, glob, os
import numpy as np
from PIL import Image
K = os.path.dirname(os.path.abspath(__file__)); H = sys.argv[1] if len(sys.argv) > 1 else K + '/ham'; C = K + '/../../deneme/zeka/g'; os.makedirs(C, exist_ok=True); t = 0
for f in sorted(glob.glob(H + '/*.png')):
    ad = os.path.basename(f)[:-4]; m = Image.open(f)
    if ad == 'mangala-tahta': m = m.resize((1920, 800), Image.LANCZOS)
    if not ad.startswith('arka-'):   # gölge resmin kenarında kesilmesin: kenara doğru söner
        m = m.convert('RGBA'); w, h = m.size; k = max(4, int(min(w, h) * .05)); a = np.asarray(m).copy(); g = lambda n: np.clip(np.minimum(np.arange(n) + .5, n - np.arange(n) - .5) / k, 0, 1); koyu = a[..., :3].max(-1) < 40; f_ = np.minimum.outer(g(h), g(w)); a[..., 3] = np.where(koyu, a[..., 3] * f_, a[..., 3]).astype('uint8'); m = Image.fromarray(a)
    m.convert('RGB' if ad.startswith('arka-') else 'RGBA').save(f'{C}/{ad}.webp', 'WEBP', quality=80 if ad.startswith('arka-') else 86, method=6); t += os.path.getsize(f'{C}/{ad}.webp')
print(len(glob.glob(H + '/*.png')), 'resim', t // 1024, 'KB')
