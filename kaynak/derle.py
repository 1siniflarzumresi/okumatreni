"""oyunlar.html'i üretir: python3 kaynak/derle.py  (deponun kök klasöründen ya da kaynak/ içinden çalışır)"""
import hashlib, json, pathlib, re
K = pathlib.Path(__file__).resolve().parent
s = (K / 'oyunlar-sablon.html').read_text(encoding='utf-8')
A = json.loads((K / 'veri' / 'gorseller.json').read_text(encoding='utf-8'))
W = json.loads((K / 'veri' / 'haftalar.json').read_text(encoding='utf-8'))
s = s.replace('__SAHNE__', ''.join((K / n).read_text(encoding='utf-8') for n in ('oyunlar-sahne.js', 'oyunlar-sahne2.js', 'oyunlar-sahne3.js') if (K / n).exists()))
s = s.replace('__YON__', (K / 'calisma-kagitlari' / 'yon.js').read_text(encoding='utf-8').split('module.exports =', 1)[1].strip().rstrip(';'))   # harf yazma yönleri (öğretmen onaylı)
s = s.replace('__WEEKS__', json.dumps(W, ensure_ascii=False))
s = s.replace('__FONT__', A['font'])
s = s.replace('__GORUNUM__', (K / 'gorunum.css').read_text(encoding='utf-8'))
# Andika (OFL): Ladin Ormanı ile aynı yazı; dosyalar deneme/fontlar/ içinde
s = s.replace('__ANDIKA__', '\n'.join(l.replace('url(fontlar/', 'url(deneme/fontlar/') for l in (K.parent / 'deneme' / 'ortak.css').read_text(encoding='utf-8').splitlines() if l.startswith('@font-face') and 'Andika' in l))
# Oku ve Yap / Sayının Yeri görselleri: kaynak/gorsel-ot (el boyaması) + oyun nesneleri deneme/oyun2/r
import base64, struct
def webp_boyut(b):
    if b[12:16] == b'VP8X': return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
    if b[12:16] == b'VP8L': v = int.from_bytes(b[21:25], 'little'); return (v & 0x3FFF) + 1, ((v >> 14) & 0x3FFF) + 1
    return int.from_bytes(b[26:28], 'little') & 0x3FFF, int.from_bytes(b[28:30], 'little') & 0x3FFF
OTN = ('limon nar kek simit lokum mum saat elma armut top kitap kedi muz uzum cilek ceviz havuc bardak fincan sapka canta').split()
OT = {}
for f in sorted((K / 'gorsel-ot').glob('*.webp')) + [K.parent / 'deneme' / 'oyun2' / 'r' / (n + '.webp') for n in OTN] + [K.parent / 'deneme' / 'oyun2' / 'k' / 'findik-sincap.webp']:
    b = f.read_bytes(); w, h = webp_boyut(b)
    OT[f.stem] = ['data:image/webp;base64,' + base64.b64encode(b).decode(), w, h]
s = s.replace('__OTIMG__', json.dumps(OT))
# Sahneli oyunların resimleri ayrı dosya: deneme/oyun2/r → oyun-resim/ (gerekince yüklenir)
import re, shutil
SL = str.maketrans('çğıöşü', 'cgiosu')
RES = {w.translate(SL) for w in re.search(r'const SS = \{\}; `([^`]+)`', s).group(1).split()}
RD = K.parent / 'oyun-resim'; RD.mkdir(exist_ok=True)
KEL = {f.stem for f in (K / 'gorsel-kelime').glob('*.webp')}   # kelime resimleri (resim-isle.py kelime)
s = s.replace('__KELIME__', ' '.join(sorted(KEL)))
# kart resmi değişince adresi de değişir; tarayıcı eskisini göstermez
KART = K.parent / 'kart'; sur = lambda *f: hashlib.md5(b''.join(x.read_bytes() for x in f)).hexdigest()[:6]
s = re.sub(r'src="(kart/[\w-]+\.webp)"', lambda m: f'src="{m[1]}?v={sur(K.parent / m[1])}"', s).replace('__KARTV__', sur(*sorted(KART.glob('*-0.webp')), *sorted(KART / f.name.replace('-0.', '.') for f in KART.glob('*-0.webp'))))
s = s.replace('__SESLER__', ' '.join(sorted(f.stem for f in (K.parent / 'ses').glob('*.mp3'))))   # maskotun hazır ses kayıtları (ses-uret.py)
for f in RD.glob('*.webp'):
    if f.stem not in RES | KEL | {'tilki-teyze'}: f.unlink()
for n in sorted(RES) + ['tilki-teyze']:
    shutil.copyfile(K.parent / 'deneme' / 'oyun2' / ('k' if n == 'tilki-teyze' else 'r') / (n + '.webp'), RD / (n + '.webp'))
for n in sorted(KEL): shutil.copyfile(K / 'gorsel-kelime' / (n + '.webp'), RD / (n + '.webp'))
head, body = s.split('</style>', 1)
out = ('<!doctype html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
       '<style>body{margin:0}</style>\n' + head + '</style>\n</head>\n<body>\n' + body + '\n</body>\n</html>')
(K.parent / 'oyunlar.html').write_text(out, encoding='utf-8')
print('oyunlar.html yazıldı:', round(len(out) / 1024), 'KB')
