// 2-4. sınıf oyunlarının bütün seviyelerini otomatik oynatır: node kaynak/test/oyunlar.js [2,3,4] [yer,yer…]   (~1 dk; ikinci değer yalnız o yerleri oynatır)
// Çıktı: sınıf · ders · yer · seviyeler; bitmeyen seviye BİTMEDİ, şık düğmesiyle cevaplanan [şık n/m] yazar.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(), out = [], errs = [];
 const ac = async (s) => { const c = await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', e => errs.push(s + ': ' + e.message)); p.on('console', m => m.type() === 'error' && !/gstatic|firebase/.test(m.text() + m.location().url) && errs.push(s + ': ' + m.text()));
  await p.route('http://x/**', r => { const q = path.join(path.resolve(__dirname, '../..'), decodeURIComponent(new URL(r.request().url()).pathname)); return fs.existsSync(q) ? r.fulfill({ path: q }) : r.fulfill({ status: 404, body: '' }); });
  await p.addInitScript(() => { window.__TEST = true; speechSynthesis.speak = () => {}; const o = window.setTimeout; window.setTimeout = (f, ms, ...a) => o(f, (ms || 0) / 12, ...a); });
  await p.goto(`http://x/deneme/oyunlar-${s}.html`); await p.waitForTimeout(300); await p.click('#gir'); await p.waitForTimeout(200); return p; };
 const is = []; for (const s of (process.argv[2] || '2,3,4').split(',').map(Number)) { const p = await ac(s); const ids = await p.evaluate(() => Object.values(YER).map(Y => [Y.id, Y.ad, Y.ders, Y.seviyeler.map(x => x[0])])); await p.context().close(); ids.forEach(y => is.push([s, y])); }
 const sec = process.argv[3] && process.argv[3].split(','), kuyruk = is.filter(q => !sec || sec.includes(q[1][0])); await Promise.all(Array.from({ length: 4 }, async () => { while (kuyruk.length) { const [s, [id, ad, ders, sv]] = kuyruk.shift(), p = await ac(s), r = [];
   for (let l = 0; l < 3; l++) { await p.evaluate(([i, l]) => seviyeBasla(i, l), [id, l]); let n = 0, sik = 0, son = false;
     for (let t = 0; t < 400; t++) { const q = await p.evaluate(() => { if (!document.getElementById('sonuc').hidden) return 'son'; if (!window.__coz) return ''; const v = [...document.querySelectorAll('#eylem .sec3')].some(e => e.offsetParent); const f = window.__coz; window.__coz = null; f(); return v ? 'sik' : 'el'; }); if (q === 'son') { son = true; break; } if (q) { n++; if (q === 'sik') sik++; } await p.waitForTimeout(25); }
     r.push(`${sv[l]}${son ? '' : ' BİTMEDİ'}${sik ? ` [şık ${sik}/${n}]` : ''}`); }
   out.push([s, ders, ad, r.join(' | ')]); await p.context().close(); } }));
 out.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1])); out.forEach(o => console.log(o.join(' · '))); console.log(out.length, 'yer;', errs.length ? [...new Set(errs)].join('\n') : 'hata yok'); await b.close(); })();
