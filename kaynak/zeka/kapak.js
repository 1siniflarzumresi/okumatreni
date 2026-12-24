// Zekâ oyunlarının kart resimleri, bölüm girişi ve kâğıt kartı: node kaynak/zeka/kapak.js [oyun,oyun…]  → deneme/zeka/kapak/*.webp
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const KOK = path.resolve(__dirname, '../..'), G = fs.mkdtempSync(path.join(os.tmpdir(), 'zk-'));
(async () => { const b = await chromium.launch(), hep = ['mangala', 'hanoi', 'yolac', 'tangram', 'sudoku', 'futosiki', 'kendoku', 'apartman'], Q = (process.argv[2] ? process.argv[2].split(',') : [...hep, 'kagit']).slice();
  await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length) { const id = Q.shift(), p = await (await b.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.2, reducedMotion: 'reduce' })).newPage(); await p.route('http://x/**', r => { const q = path.join(KOK, decodeURIComponent(new URL(r.request().url()).pathname)); return fs.existsSync(q) ? r.fulfill({ path: q }) : r.fulfill({ status: 404, body: '' }); });
    await p.addInitScript(() => { let a = 77777; Math.random = () => { a = (a * 16807) % 2147483647; return (a - 1) / 2147483646; }; });
    if (id === 'kagit') { await p.goto('http://x/deneme/akil-zeka-kagit.html?oyun=kendoku&seviye=2'); await p.waitForTimeout(500); await p.addStyleTag({ content: '.ust,.ayar{display:none!important}' }); const r = await p.evaluate(() => { const r = document.querySelector('.sorular').getBoundingClientRect(); return { x: r.x - 14, y: r.y - 130 + scrollY, width: 700, height: 525 }; }); await p.screenshot({ path: `${G}/kagit.png`, clip: r }); }
    else { await p.goto('http://x/deneme/akil-zeka.html'); await p.waitForTimeout(300); await p.addStyleTag({ content: '#secim,#bildirim,#sonuc,#kart,.ustc,.yonc,#eylem{display:none!important}.sahne{flex:none!important;height:760px!important;width:1200px}' }); await p.evaluate(i => ac(i), id); await p.waitForTimeout(900); await p.screenshot({ path: `${G}/${id}.png`, clip: { x: 0, y: 0, width: 1200, height: 760 } }); }
    await p.context().close(); } })); await b.close();
  console.log(execFileSync('python3', ['-c', `
import sys, glob, os
from PIL import Image
d = sys.argv[2] + '/deneme/zeka/kapak'; os.makedirs(d, exist_ok=True)
for f in glob.glob(sys.argv[1] + '/*.png'):
    ad = os.path.basename(f)[:-4]; m = Image.open(f).convert('RGB'); m.resize((560, 420) if ad == 'kagit' else (640, 405), Image.LANCZOS).save(f'{d}/{ad}.webp', 'WEBP', quality=84, method=6)
print(len(glob.glob(sys.argv[1] + '/*.png')), 'kart')`, G, KOK]).toString().trim()); fs.rmSync(G, { recursive: true }); })();
