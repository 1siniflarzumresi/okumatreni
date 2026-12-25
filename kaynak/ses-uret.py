#!/usr/bin/env python3
"""Maskotun sesi: kaynak/ses/sozler.json içindeki sözleri ElevenLabs'te seslendirir → ses/<anahtar>.mp3
Kullanım: python3 kaynak/ses-uret.py [en-çok-karakter]   (var olan dosya yeniden üretilmez; kota bitince durur, sonra kaldığı yerden sürer)
          python3 kaynak/ses-uret.py --yeniden "söz" ...  (sözün sesini siler, yeni tohumla üretir)
          python3 kaynak/ses-uret.py --durum
Anahtar oturum ortamında ağ sırrı olarak kayıtlı (api.elevenlabs.io), dosyada yazmaz.
sozler.json: söylenme sıklığına göre dizili sözler. okunus.json: {söz: farklı okunuş ya da [okunuş, tohum]} — yanlış okunan sözler buradan düzeltilir.
Tek harf ve heceler listede YOK: onları cihazın sesi okur (kullanıcı kararı bekliyor)."""
import json, os, re, sys, subprocess, urllib.request, urllib.error, concurrent.futures as cf
K = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(K, '..', 'ses')
SES, MODEL = 'TX3LPaxmHKxFdv7VOQHJ', 'eleven_multilingual_v2'   # 5. ses, "resmin-3" ayarı (kullanıcı seçti, 22.12.2026)
SOZ = os.path.join(K, 'ses', 'sozler.json'); OKU = os.path.join(K, 'ses', 'okunus.json')
B = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']; O = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan']
def sayi(n): return 'yüz' if n == 100 else B[n] if n < 10 else (O[n // 10] + (' ' + B[n % 10] if n % 10 else ''))
SIRA = {'bir': 'birinci', 'iki': 'ikinci', 'üç': 'üçüncü', 'dört': 'dördüncü', 'beş': 'beşinci', 'altı': 'altıncı', 'yedi': 'yedinci', 'sekiz': 'sekizinci', 'dokuz': 'dokuzuncu', 'on': 'onuncu', 'yirmi': 'yirminci'}
def sira(n): w = sayi(n).split(' '); return ' '.join(w[:-1] + [SIRA.get(w[-1], w[-1])])
def anahtar(t):   # oyunlar-sablon.html sesK() ile aynı
    h = 2166136261
    for c in t: h = ((h ^ ord(c)) * 16777619) & 0xFFFFFFFF
    s = ''
    while h: h, r = divmod(h, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
    return s or '0'
def okunus(t):
    t = re.sub(r'\bTL\b', 'lira', t).replace('−', 'eksi').replace('+', 'artı').replace('=', 'eşittir')
    t = re.sub(r'(\d+)\.(?=\s+[a-zçğıöşü])', lambda m: sira(int(m[1])) if int(m[1]) <= 20 else m[0], t)   # "5. katta" = beşinci katta
    t = re.sub(r'\d+', lambda m: sayi(int(m[0])) if int(m[0]) <= 100 else m[0], t)
    return t if re.search(r'[.!?…]$', t) else t + '.'
class Kota(Exception): pass
def uret(t, oz):
    f = os.path.join(C, anahtar(t) + '.mp3'); o = oz.get(t); o, th = o if isinstance(o, list) else (o, 7); o = o or okunus(t)
    g = {'text': o, 'model_id': MODEL, 'seed': th, 'voice_settings': {'stability': .5, 'similarity_boost': .75, 'speed': .88}}
    if len(o) < 22: g['previous_text'] = 'Çocuklar, şimdi Türkçe konuşuyoruz.'
    q = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{SES}?output_format=mp3_44100_64', json.dumps(g).encode(), {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=60) as r: d = r.read()
    except urllib.error.HTTPError as e:
        m = e.read().decode(errors='replace')
        if 'quota' in m: raise Kota(m[:300])
        return t, 0, f'{e.code} {m[:200]}'
    # baştaki ve sondaki sessizlik kesilir, bütün sözler aynı yükseklikte
    s = 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04'
    p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'pipe:0', '-af', f'{s},areverse,{s.replace("0.04", "0.12")},areverse,loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '56k', f], input=d, capture_output=True)
    return t, len(o), p.stderr.decode()[:200]
if __name__ == '__main__':
    a = sys.argv[1:]; L = json.load(open(SOZ, encoding='utf-8')); oz = json.load(open(OKU, encoding='utf-8')) if os.path.exists(OKU) else {}
    H = {}
    for t in L: assert H.setdefault(anahtar(t), t) == t, ('çakışma', t)
    if a[:1] == ['--yeniden']:
        for t in a[1:]:
            v = oz.get(t); v = v if isinstance(v, list) else [v, 7]; oz[t] = [v[0], v[1] + 1]
            if os.path.exists(f := os.path.join(C, anahtar(t) + '.mp3')): os.remove(f)
        json.dump(oz, open(OKU, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); L = a[1:]; a = []
    W = [t for t in L if not os.path.exists(os.path.join(C, anahtar(t) + '.mp3'))]
    print(len(L), 'söz,', len(L) - len(W), 'hazır, kalan', len(W), 'söz', sum(len(okunus(t)) for t in W), 'karakter')
    if a == ['--durum']: sys.exit()
    lim = int(a[0]) if a else 10**9; S = []; n = 0
    for t in W:
        n += len(okunus(t))
        if n > lim: break
        S.append(t)
    top = k = 0
    with cf.ThreadPoolExecutor(2) as x:   # ücretsiz planda aynı anda en çok 2 istek
        F = [x.submit(uret, t, oz) for t in S]
        for f in F:
            try: t, c, h = f.result(); top += c; k += c > 0; h and print('SORUN', t, h)
            except Kota as e: print('KOTA BİTTİ:', e); [y.cancel() for y in F]; break
            except cf.CancelledError: break
    print(k, 'ses üretildi,', top, 'karakter')
