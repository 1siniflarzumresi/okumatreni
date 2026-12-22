# Keşif Üssü simgeleri: Kazı (taşta ammonit), Gözlemevi (Dünya küresi). python3 kaynak/gercek/ikon.py → deneme/oyun4/g/i-*.webp
import os, numpy as np
from PIL import Image
g = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../deneme/oyun4/g/')
def kaz():
    h = np.array(Image.open(g + 'f-ammonit.png')).astype(float) / 255; r = np.array(Image.open(g + 'r-ammonit.webp').convert('RGB')).astype(float); t = np.array(Image.open(g + 'tas-0.webp').convert('RGB')).astype(float); th = np.array(Image.open(g + 'th-0.webp').convert('L')).astype(float) / 255
    Y, X = np.mgrid[0:400, 0:640]; a = np.arctan2(Y - 205, X - 325); R = 192 + 12 * np.sin(a * 3 + 1) + 8 * np.sin(a * 7) + 4 * np.sin(a * 13 + 2); d = np.hypot(X - 325, Y - 205); m = np.clip((R - d) / 1.5, 0, 1)
    z = np.where(h > .02, h * 26, th * 8) + np.sqrt(np.clip(1 - (d / R) ** 6, 0, 1)) * 40; gy, gx = np.gradient(z); n = np.stack([-gx, -gy, np.full_like(z, 1.1)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); L = np.array([-.55, -.6, .58]); q = np.clip(n @ (L / np.linalg.norm(L)), 0, 1)
    o = np.where((h > .02)[..., None], r, t) * (.35 + q[..., None]); im = Image.fromarray(np.dstack([np.clip(o, 0, 255), m * 255]).astype(np.uint8)).crop((115, 0, 535, 400)); im.thumbnail((300, 300)); im.save(g + 'i-kazi.webp', quality=84)
def dun():
    n = 300; t = np.array(Image.open(g + 'dunya.webp').convert('RGB')).astype(float); b = np.array(Image.open(g + 'bulut.webp').convert('L')).astype(float) / 255; Y, X = np.mgrid[0:n, 0:n]; x = (X - n / 2) / (n * .47); y = (Y - n / 2) / (n * .47); r = x * x + y * y; z = np.sqrt(np.clip(1 - r, 0, 1)); p = np.radians(28); la = np.arcsin(np.clip(-y * np.cos(p) + z * np.sin(p), -1, 1)); lo = np.arctan2(x, z * np.cos(p) + y * np.sin(p)) + np.radians(33)
    u = (((lo + np.pi) / (2 * np.pi)) % 1 * 1023).astype(int); v = ((np.pi / 2 - la) / np.pi * 511).astype(int); c = t[v, u]; k = b[v, u][..., None] * .7; c = c * (1 - k) + 255 * k; q = np.clip(-x * .6 - y * .5 + z * .68, 0, 1)[..., None]; o = c * (.12 + 1.15 * q) + np.array([60, 120, 220]) * (1 - z[..., None]) ** 3 * .8
    Image.fromarray(np.dstack([np.clip(o, 0, 255), np.clip((1 - np.sqrt(r)) * n * .47, 0, 1) * 255]).astype(np.uint8)).save(g + 'i-dunya.webp', quality=86)
kaz(); dun()
