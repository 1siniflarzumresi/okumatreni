#!/usr/bin/env python3
"""Üretilen sesleri yazıya çevirip aslıyla karşılaştırır (konuşma tanıma: sherpa-onnx + Whisper turbo, çevrimdışı).
Kurulum: pip install sherpa-onnx numpy; github.com/k2-fsa/sherpa-onnx sürümleri "asr-models" → sherpa-onnx-whisper-turbo.tar.bz2
Kullanım: SES_MODEL=<model klasörü> python kaynak/ses-kontrol.py   → uymayanları yazar; bakılanlar kaynak/ses/kontrol.json (git dışı)"""
import json, os, re, sys, subprocess, difflib, importlib.util, numpy as np, sherpa_onnx, multiprocessing as mp
K = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('u', os.path.join(K, 'ses-uret.py')); u = importlib.util.module_from_spec(s); s.loader.exec_module(u)
KAY = os.path.join(K, 'ses', 'kontrol.json'); D = os.environ['SES_MODEL'].rstrip('/') + '/'
R = None
def kur():
    global R
    R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=D + 'turbo-encoder.int8.onnx', decoder=D + 'turbo-decoder.int8.onnx', tokens=D + 'turbo-tokens.txt', language='tr', task='transcribe', num_threads=2)
def sade(t):
    t = t.replace('İ', 'i').replace('I', 'ı').lower(); t = re.sub(r'(\d)\.(?=\d{3})', r'\1', t)
    return re.sub(r'[^a-zçğıöşü]', '', re.sub(r'\d+', lambda m: u.sayi(int(m[0])) if int(m[0]) <= 100 else m[0], t.replace('tl', 'lira')))
def dinle(t):
    f = os.path.join(u.C, u.anahtar(t) + '.mp3')
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-']), np.int16).astype(np.float32) / 32768
    s = R.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(4800, np.float32), x, np.zeros(32000, np.float32)])); R.decode_stream(s)
    y = s.result.text.strip(); a = sade(u.okunus(t)); b = sade(y)
    if len(b) > len(a) * 1.6 and b.startswith(a): b = a   # model kısa sözde aynı kelimeyi tekrar yazabiliyor, ses bozuk değil
    return t, y, round(difflib.SequenceMatcher(None, a, b).ratio(), 2), round(len(x) / 16000 / max(4, len(a)), 3), os.path.getmtime(f)
if __name__ == '__main__':
    E = {e[0]: e for e in json.load(open(KAY, encoding='utf-8'))} if os.path.exists(KAY) else {}
    L = [t for t in json.load(open(u.SOZ, encoding='utf-8')) if os.path.exists(f := os.path.join(u.C, u.anahtar(t) + '.mp3')) and (t not in E or E[t][4] != os.path.getmtime(f))]
    with mp.Pool(2, kur) as p:
        for r in p.imap_unordered(dinle, L): E[r[0]] = r; json.dump(list(E.values()), open(KAY, 'w', encoding='utf-8'), ensure_ascii=False)
    B = [E[t] for t in L]; print(len(L), 'ses dinlendi,', sum(b[2] == 1 for b in B), 'birebir')
    for b in sorted(B, key=lambda b: b[2]):
        if b[2] < 1 or not .045 < b[3] < .16: print(b[2], b[3], '|', b[0], '→', b[1])
