# Giriş ekranı taslağı: python3 taslak/yap.py  (sablon.html + kökteki logolar → giris.html). Kök index.html'e DOKUNMAZ.
import re, random
s = open('taslak/sablon.html', encoding='utf-8').read(); kok = open('index.html', encoding='utf-8').read()
s = s.replace('__LOGO__', ''.join(re.findall(r'<img class="(?:ib|school|pyp)"[^>]*>', kok)))
s = s.replace("@font-face{font-family:Andika;src:url(../deneme/fontlar/__AND__);font-weight:700}",
  "@font-face{font-family:Andika;src:url(../deneme/fontlar/andika-latin-ext-700-normal.woff2);font-weight:700;unicode-range:U+100-24F,U+1E00-1EFF,U+20A0-20CF}\n@font-face{font-family:Andika;src:url(../deneme/fontlar/andika-latin-700-normal.woff2);font-weight:700}")
random.seed(4); c = ''
for i in range(26):
    x, y = random.randint(20, 1580), random.randint(775, 885)
    c += f'<circle cx="{x}" cy="{y}" r="7" opacity=".9"/><circle cx="{x}" cy="{y}" r="3" fill="#FFC93A"/>'
s = s.replace('__CICEK__', c)
for i, r in enumerate(['sincap', 'elma', 'ordek']): s = s.replace(f'__R{i+1}__', r + '.webp')
open('taslak/giris.html', 'w', encoding='utf-8').write(s)
