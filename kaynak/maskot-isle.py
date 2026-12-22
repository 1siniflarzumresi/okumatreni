# Maskot ızgarasını keser: python3 kaynak/maskot-isle.py <dosya> <sütun> <satır> ad1,ad2,… [ortak]
# Çıktı: oyun-resim dışında, elle korunan kök klasör maskot/<ad>.webp (saydam). "ortak": bütün hücreler aynı çerçeveyle kırpılır (ağız kareleri).
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
KOK = Path(__file__).resolve().parent.parent
def saydam(im):
    a = np.asarray(im.convert('RGB')).astype(float)
    mn = a.min(2); zemin = (mn > 232) & (a.max(2) - mn < 14)
    lab, _ = nd.label(zemin)
    kenar = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    dis = np.isin(lab, list(kenar))
    n, k = nd.label(~dis); boy = nd.sum(~dis, n, range(1, k + 1))
    ana = n == (1 + int(np.argmax(boy)))          # yalnız karakter; kırıntı atılır
    ana = nd.binary_fill_holes(ana) & ~(dis)
    # kolla gövde arasında kapalı kalan zemin (gözün akı değil: gözler üst yarıda)
    for j in set(np.unique(lab)) - kenar - {0}:
        r = lab == j
        if r.sum() > 25 and np.nonzero(r)[0].mean() > .58 * r.shape[0]: ana &= ~r
    # kenar yumuşatma: beyazla karışmış 2 px'lik şeritte saydamlık renkten çıkarılır
    acik = (mn > 150) & (a.max(2) - mn < 45) & ~nd.binary_erosion(ana, iterations=7)   # yapraklar arasındaki beyaz benek
    ic = nd.binary_erosion(ana, iterations=2) & ~nd.binary_dilation(acik); serit = nd.binary_dilation(ana, iterations=1) & ~ic
    idx = nd.distance_transform_edt(~ic, return_distances=False, return_indices=True)
    temel = a[idx[0], idx[1]]
    al = ic.astype(float)
    pay = ((255 - a) * (255 - temel)).sum(2) / np.maximum(((255 - temel) ** 2).sum(2), 1)
    al[serit] = np.clip(pay, 0, 1)[serit]
    renk = np.where(ic[..., None], a, temel)
    return Image.fromarray(np.dstack([renk, al * 255]).clip(0, 255).astype('uint8'), 'RGBA')
def main():
    f, S, R, adlar = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(',')
    im = Image.open(f).convert('RGB'); W, H = im.size; p = round(W / S * .012) + 2
    out = KOK / 'maskot'; out.mkdir(exist_ok=True); P = []
    for i, ad in enumerate(adlar):
        x, y = i % S, i // S
        P.append(saydam(im.crop((round(W*x/S)+p, round(H*y/R)+p, round(W*(x+1)/S)-p, round(H*(y+1)/R)-p))))
    kutu = [c.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox() for c in P]
    if 'ortak' in sys.argv:
        b = np.array(kutu); kutu = [(b[:,0].min(), b[:,1].min(), b[:,2].max(), b[:,3].max())] * len(P)
    for ad, c, b in zip(adlar, P, kutu):
        c = c.crop(tuple(int(v) for v in b)); c.thumbnail((720, 720), Image.LANCZOS)
        c.save(out / f'{ad}.webp', quality=88, method=6); print(ad, c.size, (out / f'{ad}.webp').stat().st_size // 1024, 'KB')
main()
