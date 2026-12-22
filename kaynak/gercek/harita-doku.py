# 4. sınıf haritasının 2. sayfası (Keşif Vadisi): kuş bakışı kabartma arazi. python3 kaynak/gercek/harita-doku.py → deneme/oyun4/g/vadi.webp
import os, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from importlib import import_module
import io, contextlib
G = import_module('fosil-doku').gurultu
W, H = 1600, 900; Y, X = np.mgrid[0:H, 0:W].astype(np.float32); C = lambda *c: np.array(c, np.float32); mix = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[..., None]
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
n = G(W, H, 300, 7, 21, .52); r = 1 - np.abs(G(W, H, 260, 6, 5, .5) * 2 - 1); ince = G(W, H, 40, 5, 8, .6)
dag = np.exp(-((Y + 40) / 260) ** 2) + .55 * np.exp(-(((X - 1500) / 330) ** 2 + ((Y - 250) / 260) ** 2)); h = .3 + (n - .5) * .5 + dag * (.22 + .75 * r ** 1.6)
kiyi = H - 150 + (G(W, H, 420, 5, 31)[H // 2] - .5) * 230 + 60 * np.cos(np.arange(W) / W * 6); h = np.where(Y > kiyi, .1 - (Y - kiyi) / 900, np.maximum(h * sm(0, 210, kiyi - Y) + .13, .13))
rx = 760 + 150 * np.sin(Y / 118) + 60 * np.sin(Y / 47 + 1) + (G(W, H, 200, 3, 77)[:, 5:6] - .5) * 90; gen = 7 + Y / 60; d = np.abs(X - rx) / gen; irm = (d < 1) & (Y > 150); h = np.where(Y < kiyi, h * sm(.4, 9, d) ** .35 * (Y > 150) + h * (Y <= 150), h)
z = h * 330 + ince * 9; gy, gx = np.gradient(z); N = np.stack([-gx, -gy, np.full_like(z, 2.0)], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True); L = np.array([-.6, -.55, .6]); q = np.clip(N @ (L / np.linalg.norm(L)), 0, 1); eg = 1 - N[..., 2]
c = mix(np.broadcast_to(C(142, 178, 88), (H, W, 3)), C(112, 156, 74), n * 1.6 - .4); c = mix(c, C(196, 178, 112), sm(.55, .75, G(W, H, 240, 4, 55)) * .75); c = mix(c, C(146, 126, 100), sm(.6, .78, h)); c = mix(c, C(128, 116, 104), sm(.12, .3, eg) * sm(.4, .6, h)); c = mix(c, C(246, 249, 252), sm(.86, 1.0, h + ince * .1)); c = mix(c, C(232, 212, 158), sm(26, 6, kiyi - Y) * (Y < kiyi))
# orman: küçük ağaç tepeleri
rng = np.random.default_rng(3); or_ = G(W, H, 170, 4, 91); ag = np.zeros((H, W), np.float32); go = np.zeros((H, W), np.float32)
for _ in range(9000):
    x, y = rng.integers(4, W - 8), rng.integers(120, H - 60)
    if or_[y, x] > .53 and .16 < h[y, x] < .62 and d[y, x] > 2.2 and kiyi[x] - y > 34: a = 3 + rng.random() * 3.2; s = slice(max(0, int(y - a)), int(y + a + 1)), slice(max(0, int(x - a)), int(x + a + 1)); e = np.clip(1 - np.hypot(X[s] - x, Y[s] - y) / a, 0, 1); ag[s] = np.maximum(ag[s], e * (.7 + .5 * rng.random())); s2 = slice(s[0].start + 3, s[0].stop + 3), slice(s[1].start + 3, s[1].stop + 3); go[s2] = np.maximum(go[s2], (e > .1) * .5)
o = c * (.42 + .82 * q[..., None]); o *= (1 - go * .7)[..., None]; ay, ax = np.gradient(ag * 7); iy = np.clip(.72 - (ax + ay) * .35, .3, 1.35); o = np.where((ag > .08)[..., None], C(58, 108, 52) * iy[..., None], o)
su = (Y > kiyi) | irm; de = np.clip((Y - kiyi) / 130, 0, 1); sc = mix(np.broadcast_to(C(92, 184, 204), (H, W, 3)), C(26, 104, 158), de); sc = np.where(irm[..., None] & (Y < kiyi)[..., None], C(78, 158, 196), sc); dl = G(W, H, 26, 3, 17); sc = sc * (.93 + .14 * dl[..., None]); kp = np.exp(-((Y - kiyi - 5) / 3.2) ** 2) + .5 * np.exp(-((Y - kiyi - 17) / 2.6) ** 2); sc = mix(sc, C(250, 253, 255), kp * .85); o = np.where(su[..., None], sc, o)
Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../deneme/oyun4/g/vadi.webp'), quality=82)
