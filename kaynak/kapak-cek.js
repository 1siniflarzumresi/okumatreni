// 2-4. sınıf oyun kartlarının resimleri: yerin kendi oyununu açar, sahnesini çeker → deneme/oyun<sınıf>/kapak/<yer>.webp (560x320)
// node kaynak/kapak-cek.js [sınıf[:yer,yer…] …]     Sahne ya da görsel değişince o yeri yeniden çek.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const KOK = path.resolve(__dirname, '../deneme'), GEC = fs.mkdtempSync(path.join(os.tmpdir(), 'kapak-')), W = 1000, H = 742;
// yer: [seviye (0-2), rastgelelik tohumu]
const AYAR = { atolye: [1, 5], bayram: [2, 5], kurye: [2, 5], limonata: [1, 5], burc: [2, 5], canli: [2, 5], degirmen: [1, 5], lab: [2, 5], maden: [2, 5], sera: [1, 5], okul3: [1, 5], elektrik: [1, 5], duyu: [2, 5], isikses: [2, 5], kagit: [1, 5], dedektif: [2, 5], konya: [2, 5] };   // SEV=1 node … bütün istenenleri o seviyeden çeker (deneme için)
(async () => {
  const b = await chromium.launch(), Q = [];
  const ac = async s => { const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1.2, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', e => console.log(s, 'HATA', e.message));
    await p.route('http://x/**', r => { const q = path.join(KOK, '..', decodeURIComponent(new URL(r.request().url()).pathname)); return fs.existsSync(q) ? r.fulfill({ path: q }) : r.fulfill({ status: 404, body: '' }); });
    await p.goto(`http://x/deneme/oyunlar-${s}.html`); await p.waitForTimeout(250); return p; };
  const is = process.argv.length > 2 ? process.argv.slice(2).map(a => a.split(':')) : [['2'], ['3'], ['4']];
  for (const [s, y] of is) { const p = await ac(s); const ids = y ? y.split(',') : await p.evaluate(() => Object.keys(YER)); ids.forEach(i => Q.push([s, i])); await p.context().close(); }
  await Promise.all(Array.from({ length: 5 }, async () => { while (Q.length) { const [s, id] = Q.shift(), p = await ac(s), [l, t] = (process.env.SEV ? [+process.env.SEV, 5] : AYAR[id]) || [0, 5];
    await p.addStyleTag({ content: '#bildirim,#kart,#cevir{display:none!important}' });
    await p.evaluate(([id, l, t]) => { let a = t * 7919; Math.random = () => { a = (a * 16807) % 2147483647; return (a - 1) / 2147483646; }; ac(); seviyeBasla(id, l); }, [id, l, t]);
    await p.waitForTimeout(1300); const r = await p.evaluate(() => { const r = document.querySelector('.sahne').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    let gw = r[2], gh = gw / 1.75; if (gh > r[3]) { gh = r[3]; gw = gh * 1.75; }
    await p.screenshot({ path: path.join(GEC, `${s}-${id}.png`), clip: { x: r[0] + (r[2] - gw) / 2, y: r[1] + (r[3] - gh) / 2, width: gw, height: gh } }); await p.context().close(); } }));
  await b.close();
  console.log(execFileSync('python3', ['-c', `
import sys, glob, os
from PIL import Image
for f in glob.glob(sys.argv[1] + '/*.png'):
    s, ad = os.path.basename(f)[:-4].split('-', 1); d = os.path.join(sys.argv[2], 'oyun' + s, 'kapak'); os.makedirs(d, exist_ok=True)
    m = Image.open(f).convert('RGB'); m.resize((560, 320), Image.LANCZOS).save(os.path.join(d, ad + '.webp'), 'WEBP', quality=82, method=6)
print(len(glob.glob(sys.argv[1] + '/*.png')), 'kapak')`, GEC, KOK]).toString().trim());
  fs.rmSync(GEC, { recursive: true });
})();
