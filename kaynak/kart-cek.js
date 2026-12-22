// Oyun kartlarının resimleri: her oyunu açar, sahnesini çeker, en anlatan parçasını keser → kart/<oyun>.webp
// Kullanım: node kaynak/kart-cek.js [oyun ...]   (önce python3 kaynak/derle.py)
// Kart: [adım, x, y, genişlik, ek]  adım = kaç kez çözülünce çekilir; x, y = parçanın ortası, genişlik (sahneye oran); ek = {L: harf, v: ekran, t: bekleme, s: tohum}
// Sahne rastgele kurulur; beğenmezsen başka tohum dene: node kaynak/kart-cek.js sira:7 (tohum 7), beğenince KART'a s olarak yaz.
// GIZLI: yazısı öğretilmemiş olabilen kartların harfsiz sürümü de çekilir (<oyun>-0.webp); hangisinin çıkacağına oyunlar-sablon.html (KHARF) karar verir.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const KOK = path.join(__dirname, '..'), GEC = fs.mkdtempSync(path.join(require('os').tmpdir(), 'kart-')), ORAN = 1.75;
const KART = {
  sepet: [0, .5, .52, .82, {L: 'A'}], hece: [2, .5, .5, .85, {L: 'E', s: 3}], kelime: [1, .5, .5, .85, {L: 'T', s: 2}], resfebe: [0, .5, .2, .68, {L: 'O', s: 2}],
  hafiza: [2, .5, .5, .8, {L: 'A'}], iz: [2, .5, .5, .8, {L: 'A'}], okuyap: [0, .5, .62, .98, {L: 'Z'}], cumle: [0, .5, .42, .72, {L: 'T'}], balon: [3, .5, .45, .7, {L: 'T', t: 2400, s: 4}],
  goster: [3, .5, .5, .8], tablo: [0, .3, .5, .5], dogru: [0, .25, .5, .5, {s: 2}], kac: [0, .5, .5, .98], tren: [2, .32, .4, .62], sira: [1, .38, .5, .74], cokaz: [0, .5, .5, .98, {s: 4}],
  ritim: [2, .36, .42, .56], oruntu: [2, .5, .5, .98], tahmin: [1, .3, .6, .6], sayiyeri: [0, .5, .55, .98], gizli: [0, .5, .5, .98], kule: [0, .5, .8, .98, {v: [440, 760]}],
  ciftlik: [0, .5, .7, .98, {v: [440, 760]}], havuz: [1, .5, .5, .8], islem: [0, .5, .5, .98, {s: 4}], terazi: [2, .5, .5, .9], ev: [1, .5, .5, .85], market: [1, .62, .5, .98, {s: 2}],
  yon: [3, .5, .5, .98, {s: 6}], ikiz: [0, .5, .5, .98], olc: [2, .5, .4, .7], agir: [3, .5, .45, .8], sekil: [0, .5, .55, .98], veri: [3, .68, .5, .98, {s: 2}]
};
const GIZLI = ['hece', 'kelime', 'resfebe', 'cumle', 'balon'];
(async () => {
  const b = await chromium.launch(), Q = (process.argv[2] ? process.argv.slice(2).map(a => { const [g, t] = a.split(':'); if (t) KART[g][4] = {...KART[g][4], s: +t}; return g; }) : Object.keys(KART)).flatMap(g => GIZLI.includes(g) ? [[g, 0], [g, 1]] : [[g, 0]]);
  const cek = async ([g, gizli]) => {
    const [n, x, y, w, ek = {}] = KART[g], [W, H] = ek.v || [1000, 700];
    const p = await b.newPage({viewport: {width: W, height: H}, deviceScaleFactor: ek.v ? 2 : 1.5}); p.on('pageerror', e => console.log(g, 'HATA', e.message));
    await p.addInitScript(s => { let a = s; Math.random = () => { a = (a * 16807) % 2147483647; return (a - 1) / 2147483646; }; }, ek.s ? ek.s * 7919 : 4242);
    await p.goto('file://' + path.join(KOK, 'oyunlar.html')); await p.waitForTimeout(300);
    await p.addStyleTag({content: '#fb,.novoice,.fshint,#krev{display:none!important}' + (gizli ? '#sb .kb,#sb .kbh,#sb svg text{visibility:hidden!important}' : '')});
    await p.evaluate(([g, L]) => openGame(g, L), [g, ek.L]); await p.waitForTimeout(250); await p.evaluate(() => { const l = document.querySelector('.lvl'); if (l) l.click(); }); await p.waitForTimeout(900);
    for (let i = 0; i < n; i++) { await p.evaluate(() => { const c = RUN && RUN.c; if (c && c.coz) c.coz(); }); await p.waitForTimeout(ek.t || 1400); }
    const r = await p.evaluate(() => { const e = document.querySelector('.kulewrap svg') || document.querySelector('#sb svg'); const r = e.getBoundingClientRect(); return [r.x + 5, r.y + 5, r.width - 10, r.height - 10]; });
    let gw = r[2] * w, gh = gw / ORAN; if (gh > r[3]) { gh = r[3]; gw = gh * ORAN; }
    const cx = Math.max(r[0], Math.min(r[0] + r[2] - gw, r[0] + r[2] * x - gw / 2)), cy = Math.max(r[1], Math.min(r[1] + r[3] - gh, r[1] + r[3] * y - gh / 2));
    await p.screenshot({path: path.join(GEC, g + (gizli ? '-0' : '') + '.png'), clip: {x: cx, y: cy, width: gw, height: gh}}); await p.close(); };
  await Promise.all(Array.from({length: 6}, async () => { while (Q.length) await cek(Q.shift()); })); await b.close();
  fs.mkdirSync(path.join(KOK, 'kart'), {recursive: true});
  console.log(execFileSync('python3', ['-c', `
import sys, glob, os
from PIL import Image
for f in glob.glob(sys.argv[1] + '/*.png'): Image.open(f).convert('RGB').resize((560, 320), Image.LANCZOS).save(os.path.join(sys.argv[2], os.path.basename(f)[:-4] + '.webp'), 'WEBP', quality=84, method=6)
print(len(glob.glob(sys.argv[2] + '/*.webp')), 'kart resmi')`, GEC, path.join(KOK, 'kart')]).toString().trim());
  fs.rmSync(GEC, {recursive: true});
})();
