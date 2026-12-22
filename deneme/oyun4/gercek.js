// Gerçekçi benzetimler için ortak araçlar (4. sınıf): sahnenin arkasında tuval (canvas), dokunma alanı, kabartma yüzey, parçacık, gerçek sesler.
// Tuval SVG'nin ARKASINDA durur: benzetim tuvalde, düğme/kart/yazı SVG'de. Koordinatlar aynı: 1200 × 760.
"use strict";
const GIMG = {}, gimg = yol => GIMG[yol] || (GIMG[yol] = new Promise((ok, ol) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ol(new Error('görsel yok: ' + yol)); i.src = yol; }));
const G_ = ad => `oyun4/g/${ad}`;
// ciz(x, t, dt): her karede çağrılır; sahne (sv) temizlenince tuval kendiliğinden kalkar
function tuval(ciz, kapan){
  const im = S(sv, '<g class="tv-im"></g>'), c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; sv.before(c); const x = c.getContext('2d'); let t0 = 0, son = 0;
  const dng = now => { if (!im.isConnected) { c.remove(); if (kapan) kapan(); return; } requestAnimationFrame(dng); if (!t0) t0 = son = now; const r = c.parentNode.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const m = sv.getScreenCTM(); if (!m) return; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.setTransform(m.a * d, 0, 0, m.d * d, (m.e - r.left) * d, (m.f - r.top) * d); ciz(x, (now - t0) / 1000, Math.min(.05, (now - son) / 1000)); son = now; };
  requestAnimationFrame(dng); return c; }
// dokunma alanı: SVG'de en altta saydam dikdörtgen. o = { bas, cek, birak, gez } → (x, y)
function dokunAlani(o){ const r = document.createElementNS(NS, 'rect'); Object.entries({ x: -3000, y: -400, width: 7200, height: 1600, fill: 'transparent' }).forEach(([k, v]) => r.setAttribute(k, v)); r.style.cursor = o.imlec || 'crosshair'; sv.prepend(r); let bas = false;
  r.addEventListener('pointerdown', e => { if (KILIT) return; e.preventDefault(); bas = true; try { r.setPointerCapture(e.pointerId); } catch(_){} const p = nokta(e); if (o.bas) o.bas(p.x, p.y); });
  r.addEventListener('pointermove', e => { const p = nokta(e); if (o.gez) o.gez(p.x, p.y); if (bas && !KILIT && o.cek) (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(q => { const z = nokta(q); o.cek(z.x, z.y); }); });
  const b = e => { if (!bas) return; bas = false; const p = nokta(e); if (o.birak) o.birak(p.x, p.y); }; r.addEventListener('pointerup', b); r.addEventListener('pointercancel', b); return r; }
// gerçek ses: süzgeçten geçmiş gürültü (çekiç, fırça, kum, su)
let GURULTU = null;
function hisirti(sure, f, vol = .2, q = 1, tur = 'bandpass', gecik = 0){ if (!SES) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (!GURULTU) { GURULTU = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = GURULTU.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(), t = AC.currentTime + gecik; s.buffer = GURULTU; b.type = tur; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + sure); s.connect(b).connect(g).connect(AC.destination); s.start(t, Math.random() * .6); s.stop(t + sure + .02); } catch(e){} }
// süren gürültü (matkap, konser): ayar(ses 0-1, kesim Hz); tuval kapanınca dur() çağrılır
function sesDongu(f = 160, tit = 0){ let s, g, b, l; try { hisirti(.01, 500, .001); if (!AC || !GURULTU) return { ayar(){}, dur(){} }; s = AC.createBufferSource(); s.buffer = GURULTU; s.loop = true; b = AC.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 3000; g = AC.createGain(); g.gain.value = 0; s.connect(b).connect(g).connect(AC.destination); if (tit) { l = AC.createOscillator(); l.type = 'square'; l.frequency.value = tit; const q = AC.createGain(); q.gain.value = .5; const m = AC.createGain(); m.gain.value = .5; l.connect(q).connect(m.gain); b.disconnect(); b.connect(m).connect(g); l.start(); } s.start(); } catch(e){ return { ayar(){}, dur(){} }; } return { ayar(v, k){ const t = AC.currentTime; g.gain.setTargetAtTime(SES ? v : 0, t, .12); b.frequency.setTargetAtTime(k, t, .12); }, dur(){ try { s.stop(); l && l.stop(); } catch(e){} } }; }
const sCekic = ince => { hisirti(.07, ince ? 5200 : 3000, .5, 2); hisirti(.16, 420, .5, .8); tone(ince ? 2900 : 1750, .09, 'triangle', .07); };
const sFirca = () => hisirti(.12, 3600, .07, .7);
const sKir = () => { hisirti(.5, 700, .7, .5); hisirti(.35, 2600, .4, .8, 'bandpass', .04); tone(90, .4, 'sine', .3); };
// yumuşak gölgeli dikdörtgen / taş zemin
const doku = (x, img, a, b, w, h, kat = 1, koyu = 0) => { x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); const p = x.createPattern(img, 'repeat'); x.translate(a, b); x.scale(kat, kat); x.fillStyle = p; x.fillRect(0, 0, w / kat, h / kat); x.restore(); if (koyu) { x.fillStyle = `rgba(20,14,8,${koyu})`; x.fillRect(a, b, w, h); } };
const metal = (x, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#6b7280'); g.addColorStop(.25, '#eef2f7'); g.addColorStop(.5, '#aab3bf'); g.addColorStop(1, '#4b5563'); return g; };
const ahsap = (x, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#8a5a2b'); g.addColorStop(.3, '#d9a066'); g.addColorStop(.6, '#b77c42'); g.addColorStop(1, '#6b431b'); return g; };

/* ---------- Parçacıklar: taş kıymığı, toz, damla ---------- */
class Parca { constructor(){ this.L = []; }
  sac(x, y, n, o = {}){ for (let i = 0; i < n; i++) { const a = (o.yon ?? -Math.PI / 2) + (Math.random() - .5) * (o.acik ?? 2.4), v = (o.hiz ?? 260) * (.35 + Math.random()); this.L.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: (o.r ?? 5) * (.4 + Math.random()), a: Math.random() * 6, w: (Math.random() - .5) * 14, o: 1, s: (o.sure ?? .9) * (.6 + Math.random() * .7), c: Array.isArray(o.renk) ? pick(o.renk) : o.renk || '#b59b74', toz: o.toz, g: o.g ?? 900, k: Array.from({ length: 5 }, () => .6 + Math.random() * .6) }); } if (this.L.length > 420) this.L.splice(0, this.L.length - 420); }
  ciz(x, dt){ this.L = this.L.filter(p => { p.o -= dt / p.s; if (p.o <= 0) return false; p.vy += p.g * dt; if (p.toz) { p.vx *= .93; p.vy *= .93; p.r += dt * 16; } p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; x.globalAlpha = p.toz ? p.o * .28 : Math.min(1, p.o * 2); x.fillStyle = p.c; x.beginPath(); if (p.toz) x.arc(p.x, p.y, p.r, 0, 7); else p.k.forEach((k, i) => { const a = p.a + i * 1.257; x[i ? 'lineTo' : 'moveTo'](p.x + Math.cos(a) * p.r * k, p.y + Math.sin(a) * p.r * k); }); x.fill(); return true; }); x.globalAlpha = 1; } }

/* ---------- Kabartma: taşın içinde fosil. İki yükseklik alanı (taş H, fosil/zemin F) ışıkla boyanır ---------- */
const KW = 640, KH = 400;
const oku = (img, w = KW, h = KH) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
class Kabartma {
  // o: { fosil, tasNo, kalin (taş kalınlığı), ters (iz: çukur), yuk (fosil yüksekliği), kirp: maske(x, y) → 0..1 }
  static async kur(o){ const t = o.tasNo || 0, [f, r, ta, th] = await Promise.all([gimg(G_(`f-${o.fosil}.png`)), gimg(G_(`r-${o.fosil}.webp`)), gimg(G_(`tas-${t}.webp`)), gimg(G_(`th-${t}.webp`))]); return new Kabartma(o, oku(f), oku(r), oku(ta), oku(th)); }
  constructor(o, f, r, ta, th){ const n = KW * KH; this.o = o; this.r = r; this.ta = ta; this.F = new Float32Array(n); this.H = new Float32Array(n); this.m = new Uint8Array(n); this.taze = new Uint8Array(n); this.nMaske = 0; const yuk = o.yuk ?? 24, s = o.ters ? -1 : 1;
    for (let i = 0; i < n; i++) { const v = f[i * 4] / 255, z = th[i * 4] / 255; this.m[i] = v > .02 ? 1 : 0; this.nMaske += this.m[i]; this.F[i] = this.m[i] ? s * v * yuk : z * 3; this.H[i] = o.kalin ? Math.max(o.kalin + z * 12, this.F[i] + 5 + z * 3) : this.F[i]; }
    this.c = document.createElement('canvas'); this.c.width = KW; this.c.height = KH; this.x = this.c.getContext('2d'); this.im = this.x.createImageData(KW, KH); if (o.kirp) { this.a = new Uint8Array(n); for (let y = 0; y < KH; y++) for (let q = 0; q < KW; q++) this.a[y * KW + q] = Math.round(255 * o.kirp(q, y)); } this.boya(0, 0, KW, KH); }
  boya(x0, y0, x1, y1){ x0 = Math.max(0, x0 | 0); y0 = Math.max(0, y0 | 0); x1 = Math.min(KW, Math.ceil(x1)); y1 = Math.min(KH, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return; const { H, F, m, r, ta, taze, im: { data: D }, a } = this, hx = (i, x, y) => H[i];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * KW + x, z = H[i], l = x > 0 ? H[i - 1] : z, R_ = x < KW - 1 ? H[i + 1] : z, u = y > 0 ? H[i - KW] : z, b = y < KH - 1 ? H[i + KW] : z; let nx = (l - R_) * .5, ny = (u - b) * .5; const bo = Math.sqrt(nx * nx + ny * ny + 1.2); let d = (nx * -.52 + ny * -.56 + 1.095 * .64) / bo; if (d < 0) d = 0;
      let g = 1; for (const k of [4, 9, 16]) { const q = x >= k && y >= k ? H[i - k * KW - k] : z, f = q - z - k * .85; if (f > 0) g -= Math.min(.24, f * .03); }
      const acik = z - F[i] < .5, j = i * 4, sp = Math.pow(d, 14) * (acik && m[i] ? 34 : 8), p = (.3 + 1.02 * d) * g; let c0, c1, c2;
      if (acik && m[i]) { c0 = r[j]; c1 = r[j + 1]; c2 = r[j + 2]; } else { c0 = ta[j]; c1 = ta[j + 1]; c2 = ta[j + 2]; if (taze[i]) { c0 = c0 * .9 + 24; c1 = c1 * .9 + 22; c2 = c2 * .9 + 18; } if (m[i]) { const q = z - F[i]; if (q < 7) { const e = (1 - q / 7) * .8; c0 += (r[j] - c0) * e; c1 += (r[j + 1] - c1) * e; c2 += (r[j + 2] - c2) * e; } } }
      D[j] = c0 * p + sp; D[j + 1] = c1 * p + sp; D[j + 2] = c2 * p + sp; D[j + 3] = a ? a[i] : 255; }
    this.x.putImageData(this.im, 0, 0, x0, y0, x1 - x0, y1 - y0); }
  // keski: (px,py) çevresinde düzensiz, düz yüzlü bir parça kopar. Fosilin üstünde ince tortu bırakır. Döner: { kopan, ince, carpti }
  vur(px, py, R0, derin, tortu = 2.8){ const { H, F, m, taze } = this; px |= 0; py |= 0; let z0 = 0, n = 0, enF = -99, fos = 0; for (let y = py - 5; y <= py + 5; y++) for (let x = px - 5; x <= px + 5; x++) if (x >= 0 && y >= 0 && x < KW && y < KH) { const i = y * KW + x; z0 += H[i]; n++; enF = Math.max(enF, F[i]); fos += m[i]; } if (!n) return { kopan: 0 }; z0 /= n;
    const S_ = Array.from({ length: 6 }, () => { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * R0; return [px + Math.cos(a) * d, py + Math.sin(a) * d, (Math.random() - .5) * .3, (Math.random() - .5) * .3, Math.random() * derin * .4]; }), dis = Array.from({ length: 9 }, () => .72 + Math.random() * .4); let kop = 0; const E = R0 * 1.2;
    for (let y = Math.max(0, py - E | 0); y < Math.min(KH, py + E); y++) for (let x = Math.max(0, px - E | 0); x < Math.min(KW, px + E); x++) { const dx = x - px, dy = y - py, a = ((Math.atan2(dy, dx) + 6.2832) / 6.2832 * 9) % 9, k = a | 0, u = a - k, rr = R0 * (dis[k] * (1 - u) + dis[(k + 1) % 9] * u), d = Math.hypot(dx, dy) / rr; if (d > 1) continue; let bs = 1e9, s = S_[0]; for (const q of S_) { const e = (x - q[0]) ** 2 + (y - q[1]) ** 2; if (e < bs) { bs = e; s = q; } }
      const i = y * KW + x, h = Math.max(F[i] + (m[i] ? tortu : 0), z0 - derin * (1 - d ** 3 * .75) + s[4] + (x - s[0]) * s[2] + (y - s[1]) * s[3]); if (h < H[i]) { kop += H[i] - h; H[i] = h; taze[i] = 1; } }
    this.boya(px - E - 2, py - E - 2, px + E + 18, py + E + 18); return { kopan: kop, ince: fos > 0 && z0 - enF < 7, carpti: fos > 20 && z0 - enF < 3.6 }; }
  // fırça: yalnız ince tortuyu alır. Döner: { toz, sert }
  firca(px, py, R0){ const { H, F, m } = this; px |= 0; py |= 0; let toz = 0, sert = 0; for (let y = Math.max(0, py - R0 | 0); y < Math.min(KH, py + R0); y++) for (let x = Math.max(0, px - R0 | 0); x < Math.min(KW, px + R0); x++) { const d = Math.hypot(x - px, y - py) / R0; if (d > 1) continue; const i = y * KW + x, q = H[i] - F[i]; if (q <= 0) continue; if (q > 4.4) { sert += m[i]; continue; } const e = Math.min(q, (1 - d * d) * (.8 + ((x * 7 + y * 13) % 5) * .34)); H[i] -= e; if (H[i] - F[i] < .5) H[i] = F[i]; toz += e; }
    this.boya(px - R0 - 2, py - R0 - 2, px + R0 + 18, py + R0 + 18); return { toz, sert }; }
  oran(){ let a = 0; const { H, F, m } = this; for (let i = 0; i < H.length; i++) if (m[i] && H[i] - F[i] < .5) a++; return a / this.nMaske; }
  eri(k){ const { H, F } = this; for (let i = 0; i < H.length; i++) { const q = H[i] - F[i]; if (q > 0) H[i] = q < .4 ? F[i] : H[i] - q * k; } this.boya(0, 0, KW, KH); }
}
