// Balon Yolculuğu — elle yapılan seviyeler: seçenek düğmesi yerine sürükle-bırak (kutulara, sıraya, eşleştir, yuvaya).
// Duraklardan SONRA yüklenir; ilgili seviyenin gorev'ini değiştirir, ötekiler olduğu gibi kalır.
"use strict";
const elle = (id, sayi, f) => { const Y = YER[id]; if (!Y) return; const eski = Y.gorev; Y.gorevSay = sayi; Y.gorev = function(lvl, k, ctx){ return f(lvl, k, ctx) === false ? eski.call(Y, lvl, k, ctx) : undefined; }; };
const havuz = (anahtar, l) => AKTIF[anahtar] || (AKTIF[anahtar] = shuffle(l));
const dilim = (anahtar, l, n, k) => { const h = havuz(anahtar, l); return Array.from({ length: n }, (_, i) => h[(k * n + i) % h.length]); };
const tirnak = (c, s) => { const i = c.toLocaleLowerCase('tr').indexOf(s.toLocaleLowerCase('tr')); return i < 0 ? c : `${c.slice(0, i)}“${c.slice(i, i + s.length)}”${c.slice(i + s.length)}`; };

/* Pamukkale: hâl değişimi ve besinler kutulara */
const HAL_EK = [['Kışın çatıdan sarkan buz sarkıtları güneşte damladı.', 'Erime'], ['Bahçedeki su birikintisi akşama kadar kayboldu.', 'Buharlaşma'], ['Sabah çimenlerin üstünde çiğ taneleri vardı.', 'Yoğuşma'], ['Buz kalıbına konan su sabaha donmuştu.', 'Donma']];
const BESIN_EK = [['yogurt', 'Protein'], ['cilek', 'Vitamin'], ['simit', 'Karbonhidrat'], ['elma', 'Vitamin']];
elle('pamukkale', [3, 2, 3], (lvl, k, ctx) => {
  const arka = SAHNE('pamukkale', '#e3fafc', '#c5e8ee'), kar = KAR('van-kedisi-bilimci', 150, 1140, 470);
  const RENK = { Erime: '#f08c00', Donma: '#1971c2', Buharlaşma: '#e8590c', Yoğuşma: '#0c8599', Karbonhidrat: '#e8a33d', Protein: '#c92a2a', Yağ: '#b08a00', Vitamin: '#2f9e44' };
  if (lvl === 0) { const l = dilim('h1', [...HAL, ...HAL_EK], 4, k);
    setInstr(k === 0 ? 'Van Kedisi gözlemlerini karıştırdı. Her gözlem kartını hangi hâl değişimiyse o kutuya sürükle.' : 'Gözlem kartlarını doğru kutuya sürükle.');
    kutulara({ arka, kar, kartlar: l.map(([t, h]) => ({ t, k: h })), kutular: ['Erime', 'Donma', 'Buharlaşma', 'Yoğuşma'].map(h => ({ id: h, ad: h, renk: RENK[h] })), w: 320, h: 96,
      ipucu: (c, b) => `Bu kart ${b.toLocaleLowerCase('tr')} değil. Madde önce hangi hâldeydi, sonra hangi hâle geçti?`, son: '<b>Hâl değişimleri</b><small>Isı alan madde erir ya da buharlaşır; ısı veren madde donar ya da yoğuşur.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dilim('h2', AYIR, 4, k);
    setInstr(k === 0 ? 'Van Kedisi karışımları ayıracak. Her karışım kartını, onu ayırmanın yolunu gösteren kutuya sürükle.' : 'Karışımları ayırma yollarına göre kutulara sürükle.');
    kutulara({ arka, kar, kartlar: l.map(([t, y]) => ({ t, k: y })), kutular: [['Mıknatısla', '#c92a2a'], ['Eleme', '#e8590c'], ['Süzme', '#1971c2'], ['Elle ayıklama', '#2f9e44']].map(([h, r]) => ({ id: h, ad: h, renk: r })), w: 300, h: 86,
      ipucu: (c, b) => b === 'Mıknatısla' ? 'Mıknatıs yalnız demir, nikel, kobalt içerenleri çeker. Bu karışımda var mı?' : b === 'Eleme' ? 'Elek iri ve ince katı taneleri ayırır. Bu karışımda öyle taneler var mı?' : b === 'Süzme' ? 'Süzme, sıvının içindeki katıyı ayırır. Karışımda sıvı var mı?' : 'Elle ayıklamak için parçalar az, iri ve kolay görülür olmalı.',
      son: `<b>Karışımları ayırma</b><small style="text-align:left">${l.map(x => `${esc(x[0])}: ${esc(x[2])}`).join('<br>')}</small>` }, ctx); return; }
  if (lvl === 2) { const l = dilim('h3', [...BESIN, ...BESIN_EK], 4, k);
    setInstr(k === 0 ? 'Besinleri en çok hangi besin içeriği bakımından zenginse o sepete sürükle.' : 'Besinleri doğru sepete sürükle.');
    kutulara({ arka, kar, kartlar: l.map(([b, ic]) => ({ t: BESIN_AD[b] || b, k: ic, r: R(b) })), kutular: ['Karbonhidrat', 'Protein', 'Yağ', 'Vitamin'].map(h => ({ id: h, ad: h, renk: RENK[h] })),
      ipucu: c => `${BUYUK(c.t)} vücudumuza en çok ne kazandırır: enerji mi, büyüme mi, koruma mı?`, son: '<b>Besin içerikleri</b><small>Karbonhidrat ve yağ enerji verir, protein büyütür, vitamin korur.</small>' }, ctx); return; }
  return false;
});

/* Karadeniz: mıknatıs çeker / çekmez kutulara */
const MIKNA_EK = [['demir vida', true], ['kâğıt', false]];
const DEVRE_KUR = [{ pil: 0, ampul: 1, kablo: 1, dugme: 'kapali' }, { pil: 1, ampul: 0, kablo: 1, dugme: 'kapali' }, { pil: 1, ampul: 1, kablo: 0, dugme: 'kapali' }, { pil: 1, ampul: 1, kablo: 1, dugme: 'acik' }, { pil: 0, ampul: 1, kablo: 0, dugme: 'kapali' }, { pil: 1, ampul: 0, kablo: 1, dugme: 'acik' }];
function devreKur(k, ctx, arka, kar){
  const o = { ...(AKTIF.dk || (AKTIF.dk = shuffle(DEVRE_KUR)))[k] }, tepsi = shuffle(['pil', 'ampul', 'kablo', 'ip']), ad = { pil: 'pil', ampul: 'ampul', kablo: 'kablo', ip: 'pamuk ip' };
  const YUVA = { pil: [340, 420], ampul: [560, 310], kablo: [620, 530] }, ty = i => 200 + i * 120;
  const tamam = () => o.pil && o.ampul && o.kablo && o.dugme === 'kapali';
  const ciz = () => { const yan = tamam(), tel = o.kablo ? 'M340 530 L340 310 L780 310 L780 530 Z' : 'M340 530 L340 310 L780 310 L780 530 L680 530 M560 530 L340 530';
    let s = arka + `<rect x="230" y="230" width="660" height="380" rx="24" fill="#fffdf6" opacity=".95" stroke="#7a4a26" stroke-width="4"/><path d="${tel}" fill="none" stroke="#c92a2a" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<g transform="translate(340 420)">${o.pil ? `<rect x="-45" y="-70" width="90" height="140" fill="#fffdf6"/>${NES('pil', 130)}` : '<rect x="-34" y="-60" width="68" height="120" rx="12" fill="#fff" stroke="#adb5bd" stroke-width="4" stroke-dasharray="10 7"/><text y="10" text-anchor="middle" font-size="34" fill="#adb5bd">?</text>'}</g>` +
      `<g transform="translate(560 310)">${yan ? '<circle r="90" fill="#ffe066" opacity=".45"/>' : ''}${o.ampul ? `<rect x="-50" y="-60" width="100" height="100" fill="#fffdf6"/>${NES(yan ? 'ampul-yanik' : 'ampul-sonuk', 130, 0, -10)}` : '<circle r="50" fill="#fff" stroke="#adb5bd" stroke-width="4" stroke-dasharray="10 7"/><text y="12" text-anchor="middle" font-size="34" fill="#adb5bd">?</text>'}</g>` +
      (o.kablo ? '' : '<g transform="translate(620 530)"><rect x="-62" y="-34" width="124" height="68" rx="14" fill="#fff" stroke="#adb5bd" stroke-width="4" stroke-dasharray="10 7"/><text y="12" text-anchor="middle" font-size="34" fill="#adb5bd">?</text></g>') +
      `<g id="dugme" transform="translate(780 420)" style="cursor:pointer"><rect x="-44" y="-74" width="88" height="148" fill="#fffdf6"/><rect x="-24" y="-12" width="48" height="24" rx="6" fill="#adb5bd"/><circle cy="-56" r="8" fill="#343a40"/><circle cy="56" r="8" fill="#343a40"/><line x1="0" y1="56" x2="${o.dugme === 'kapali' ? 0 : 50}" y2="${o.dugme === 'kapali' ? -56 : -30}" stroke="#343a40" stroke-width="9" stroke-linecap="round"/><text x="0" y="122" text-anchor="middle" class="ttkb" font-size="24" fill="#495057">${o.dugme === 'kapali' ? 'kapalı' : 'açık'}</text></g>` +
      `<rect x="40" y="148" width="150" height="510" rx="20" fill="#fff8e1" stroke="#b08a00" stroke-width="3" opacity=".95"/>` + kar;
    tepsi.forEach((p, i) => { if (!p) return; s += `<g class="parca" data-p="${p}" data-x="115" data-y="${ty(i)}" transform="translate(115 ${ty(i)})"><circle r="44" fill="#fff" stroke="#b08a00" stroke-width="3"/>${p === 'ip' ? RS('ip', 72) : NES(p === 'ampul' ? 'ampul-sonuk' : p, 76)}<text y="64" text-anchor="middle" class="ttkb" font-size="20">${ad[p]}</text></g>`; });
    sv.innerHTML = s;
    sv.querySelectorAll('.parca').forEach(g => surukle(g, { birak: (x, y) => { const p = g.dataset.p, hedef = Object.keys(YUVA).find(n => !o[n] && Math.hypot(x - YUVA[n][0], y - YUVA[n][1]) < 85);
      if (!hedef) return false;
      if (p !== hedef) { ctx.yanlis(p === 'ip' && hedef === 'kablo' ? 'Pamuk ip elektriği iletmez. Akım geçmesi için iletken bir kablo gerekir.' : `Buraya ${ad[p]} değil, ${ad[hedef]} gelmeli.`); return false; }
      o[hedef] = 1; tepsi[tepsi.indexOf(p)] = null; sPop(); bildirimKapat(); ciz(); kontrol(); return true; } }));
    $('dugme').addEventListener('click', () => { if (KILIT) return; o.dugme = o.dugme === 'kapali' ? 'acik' : 'kapali'; sTik(); ciz(); kontrol(); }); };
  const kontrol = () => { if (tamam()) ctx.dogru('Ampul yandı! Devre tamam.', '<b>Devre tamam</b><small>Pil, kablo, ampul ve kapalı düğme bir halka oluşturunca elektrik akar.</small>', 2800, 'sag'); };
  ciz();
  setInstr(k === 0 ? 'Kunduz devreyi kuruyor ama ampul yanmıyor. Eksik parçayı soldaki tepsiden yerine sürükle. Düğme açıksa düğmeye dokunup kapat.' : 'Ampulü yak: eksik parçayı yerine sürükle, düğme açıksa kapat.');
  if (window.__TEST) window.__coz = () => { o.pil = o.ampul = o.kablo = 1; o.dugme = 'kapali'; ciz(); kontrol(); };
}
elle('karadeniz', [6, 3, 2], (lvl, k, ctx) => {
  if (lvl === 0) { devreKur(k, ctx, SAHNE('karadeniz', '#e6fcf5', '#8fcf9f'), KAR('kunduz-muhendis', 150, 1140, 470)); return; }
  if (lvl === 2) { const l = dilim('k3', KIRLI, 3, k);
    setInstr(k === 0 ? 'Kunduz ışık ve ses kirliliğine çözüm arıyor. Her sorunu, onu çözen davranışa sürükleyip bağla.' : 'Sorunları çözümleriyle eşleştir.');
    eslestir({ arka: SAHNE('karadeniz', '#e6fcf5', '#8fcf9f'), kar: KAR('kunduz-muhendis', 150, 1140, 470), ciftler: l.map(([s, c]) => [s, c]), renk: '#2f9e44', ipucu: 'Bu çözüm o sorunu gerçekten azaltır mı? Işık mı, ses mi?', son: '<b>Işık ve ses kirliliği</b><small>Gereksiz ışığı kapatır, gürültüyü kaynağında azaltırız.</small>' }, ctx); return; }
  if (lvl !== 1) return false;
  const arka = SAHNE('karadeniz', '#e6fcf5', '#8fcf9f'), kar = KAR('kunduz-muhendis', 150, 1140, 470), l = dilim('m2', [...MIKNA, ...MIKNA_EK], 4, k);
  setInstr(k === 0 ? 'Kunduz mıknatısla deney yapıyor. Her nesneyi mıknatısın çektiği ya da çekmediği kutuya sürükle.' : 'Nesneleri doğru kutuya sürükle.');
  kutulara({ arka, kar, kartlar: l.map(([t, c]) => ({ t, k: c ? 'c' : 'y' })), kutular: [{ id: 'c', ad: 'Mıknatıs çeker', renk: '#c92a2a' }, { id: 'y', ad: 'Mıknatıs çekmez', renk: '#495057' }], w: 260, h: 80,
    ipucu: c => `${BUYUK(c.t)} neden yapılmış? Mıknatıs yalnız demir, nikel ve kobalt içerenleri çeker.`, son: '<b>Mıknatıs</b><small>Demir, nikel ve kobalt içeren maddeleri çeker.</small>' }, ctx);
});

/* Ankara: zaman şeridi sıraya; hak / sorumluluk ve ihtiyaç / istek kutulara */
const HAK_EK = [['Temiz bir çevrede yaşamak', 'Hak'], ['Sırasını bekleyip kurala uymak', 'Sorumluluk']];
elle('ankara', [4, 3, 2], (lvl, k, ctx) => {
  const arka = SAHNE('ankara', '#f8f0e3', '#d9c7a7'), kar = KAR('keci-tarihci', 150, 1140, 470);
  if (lvl === 0) { const olay = havuz('a1', ZAMAN)[k];
    setInstr(k === 0 ? 'Tarihçi Keçi olay kartlarını karıştırdı. Kartları zaman şeridine sürükle: en eski olay 1 numaralı yere.' : 'Olay kartlarını en eskiden en yeniye doğru zaman şeridine diz.');
    siraya({ arka, kar, kartlar: olay.map(o => o[0]), uclar: ['geçmiş', 'bugün'], renk: '#c92a2a', son: `<b>Zaman şeridi</b><small style="text-align:left">${olay.map(([t, y]) => `${esc(y)}: ${kes(t)}`).join('<br>')}</small>` }, ctx); return; }
  if (lvl === 1) { const l = dilim('a2', [...HAK, ...HAK_EK], 4, k);
    setInstr(k === 0 ? 'Kartları ayır: bize tanınan şeyler Hak kutusuna, bizim yapmamız gerekenler Sorumluluk kutusuna.' : 'Kartları Hak ve Sorumluluk kutularına ayır.');
    kutulara({ arka, kar, kartlar: l.map(([t, c]) => ({ t, k: c })), kutular: [{ id: 'Hak', ad: 'Hak', renk: '#1971c2' }, { id: 'Sorumluluk', ad: 'Sorumluluk', renk: '#e8590c' }], w: 330, h: 86,
      ipucu: c => c.k === 'Hak' ? 'Bu, bize tanınan bir şey; yapmak zorunda olduğumuz bir görev değil.' : 'Bu, bizim yerine getirmemiz gereken bir görev.', son: '<b>Hak ve sorumluluk</b><small>Haklarımızı kullanırken sorumluluklarımızı da yerine getiririz.</small>' }, ctx); return; }
  const l = dilim('a3', ISTEK, 4, k);
  setInstr(k === 0 ? 'Ailenin alışveriş listesini ayır: gerçekten gerekli olanları İhtiyaç sepetine, olmasa da olanları İstek sepetine sürükle.' : 'Kartları İhtiyaç ve İstek sepetlerine ayır.');
  kutulara({ arka, kar, kartlar: l.map(([t, c]) => ({ t, k: c })), kutular: [{ id: 'İhtiyaç', ad: 'İhtiyaç', renk: '#2f9e44' }, { id: 'İstek', ad: 'İstek', renk: '#9c36b5' }], w: 360, h: 92,
    ipucu: c => c.k === 'İhtiyaç' ? 'Bu olmadan sağlıklı yaşamak ya da okula gitmek zorlaşır.' : 'Bu olmasa da yaşamımızı sürdürebiliriz.', son: '<b>İhtiyaç ve istek</b><small>Önce ihtiyaçlar karşılanır, sonra bütçe kalırsa istekler.</small>' }, ctx);
});

/* Efes: anlam türü kutulara, atasözü eşleştir */
elle('efes', [3, 2, 2], (lvl, k, ctx) => {
  const arka = SAHNE('efes', '#fff3d6', '#e6d3ab'), kar = KAR('baykus-kutuphaneci', 150, 1140, 470);
  if (lvl === 0) { const l = dilim('e1', ANLAM, 4, k);
    setInstr(k === 0 ? 'Baykuş eski kitaplardan cümle kartları çıkardı. Tırnak içindeki sözcük hangi anlamda kullanılmışsa kartı o kutuya sürükle.' : 'Cümle kartlarını Gerçek, Mecaz ve Terim kutularına ayır.');
    kutulara({ arka, kar, kartlar: l.map(([c, s, t]) => ({ t: tirnak(c, s), k: t })), kutular: [{ id: 'Gerçek', ad: 'Gerçek', renk: '#1971c2' }, { id: 'Mecaz', ad: 'Mecaz', renk: '#9c36b5' }, { id: 'Terim', ad: 'Terim', renk: '#2f9e44' }], w: 340, h: 96,
      ipucu: (c, b) => c.k === 'Terim' ? 'Bu sözcük bir derste özel anlamıyla kullanılmış.' : c.k === 'Mecaz' ? 'Sözcük burada kendi anlamında değil.' : 'Sözcük burada kendi anlamında kullanılmış.', son: '<b>Gerçek, mecaz, terim</b><small>Terim anlam bir bilim ya da ders alanına özgüdür.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dilim('e2', ATA, 3, k);
    setInstr(k === 0 ? 'Her durumu anlatan atasözüne sürükleyip bağla.' : 'Durumları atasözleriyle eşleştir.');
    eslestir({ arka, kar, ciftler: l.map(([d, a]) => [d, a]), renk: '#7048e8', ipucu: 'Durumda ne oldu? Atasözünün öğüdü bu durumla örtüşüyor mu?', son: '<b>Atasözleri</b><small>Atasözleri uzun deneyimlerden çıkan öğütlerdir.</small>' }, ctx); return; }
  const l = dilim('e3', DEYIM, 4, k);
  setInstr(k === 0 ? 'Baykuş deyim kartlarını karıştırdı. Her cümlede bir deyim saklı. Cümleyi, deyimin anlamına sürükleyip bağla.' : 'Cümleleri deyimlerin anlamlarıyla eşleştir.');
  eslestir({ arka, kar, ciftler: l.map(([c, d, an]) => [c, BUYUK(an)]), renk: '#e8590c', ipucu: 'Deyimi cümlede bul. Sözcüklerin tek tek anlamına değil, birlikte ne anlattığına bak.', son: `<b>Deyimler</b><small style="text-align:left">${l.map(([, d, an]) => `${esc(d)}: ${esc(an)}`).join('<br>')}</small>` }, ctx);
});

/* Safranbolu: olayları sıraya diz */
elle('safranbolu', [2, 3, 4], (lvl, k, ctx) => {
  const arka = SAHNE('safranbolu', '#f8ecd7', '#c9a46e'), kar = KAR('kirpi-matbaaci', 150, 1140, 470);
  if (lvl === 0) { const l = dilim('s1', NOKTA, 4, k);
    setInstr(k === 0 ? 'Matbaada cümlelerin son işaretleri dökülmüş. Her cümleyi, sonuna gelmesi gereken işaretin kasasına sürükle.' : 'Cümleleri son işaretlerine göre kasalara ayır.');
    kutulara({ arka, kar, kartlar: l.map(([c, i]) => ({ t: c + ' …', k: i })), kutular: [['.', 'Nokta', '#1971c2'], ['?', 'Soru işareti', '#e8590c'], ['!', 'Ünlem', '#c92a2a']].map(([id, a, r]) => ({ id, ad: `${id}  ${a}`, renk: r })), w: 320, h: 80,
      ipucu: c => c.k === '?' ? 'Bu cümle bir şey soruyor mu?' : c.k === '!' ? 'Bu cümlede güçlü bir duygu, şaşkınlık ya da uyarı var mı?' : 'Bu cümle bir bilgi veriyor.', son: `<b>Son işaretler</b><small style="text-align:left">${l.map(([c, i]) => esc(c + i)).join('<br>')}</small>` }, ctx); return; }
  if (lvl === 1) { const l = dilim('s2', YAZIM, 2, k), kart = shuffle(l.flatMap(([d, y]) => [{ t: d, k: 'd' }, { t: y, k: 'y' }]));
    setInstr(k === 0 ? 'Dizgici Kirpi aynı cümleyi iki kez dizmiş; biri hatalı. Doğru yazılmış cümleleri Baskıya hazır kasasına, hatalıları Düzeltilecek kasasına sürükle.' : 'Cümleleri Baskıya hazır ve Düzeltilecek kasalarına ayır.');
    kutulara({ arka, kar, kartlar: kart, kutular: [{ id: 'd', ad: 'Baskıya hazır', renk: '#2f9e44' }, { id: 'y', ad: 'Düzeltilecek', renk: '#c92a2a' }], w: 340, h: 84,
      ipucu: c => c.k === 'y' ? 'Bu cümlede bir yazım yanlışı var. Büyük harfe, kesmeye, de/da, ki, mi yazımına bak.' : 'Bu cümle doğru yazılmış. Öbür eşine bak.', son: `<b>Doğru yazım</b><small style="text-align:left">${l.map(([d, , ac]) => `${esc(d)} ${esc(ac)}`).join('<br>')}</small>` }, ctx); return; }
  const olay = havuz('s3', SIRA)[k];
  setInstr(k === 0 ? 'Gazetedeki haberin cümleleri karışmış. Cümle kartlarını oluş sırasına göre numaralı yerlere sürükle.' : 'Cümleleri oluş sırasına göre diz.');
  siraya({ arka, kar, kartlar: olay, uclar: ['önce', 'sonra'], renk: '#c2255c', son: '<b>Doğru sıra</b><small>Bir olay olmadan öbürü olamıyorsa önce o gelir.</small>' }, ctx);
});

/* Erzurum: yeryüzü şekilleri eşleştir; yön: kartalı doğru yöne sürükle */
elle('erzurum', [6, 2, 2], (lvl, k, ctx) => {
  const arka = SAHNE('erzurum', '#edf2ff', '#b0a48a'), kar = KAR('kartal-haritaci', 150, 1140, 470);
  if (lvl === 2) { const l = dilim('y3', AFET, 3, k);
    setInstr(k === 0 ? 'Kartal afet tatbikatı hazırlıyor. Her durumu, o durumda yapılacak doğru davranışa sürükleyip bağla.' : 'Durumları doğru davranışlarla eşleştir.');
    eslestir({ arka, kar, ciftler: l.map(([d, c]) => [d, c]), renk: '#c92a2a', ipucu: 'Bu davranış o durumda seni korur mu? Bir daha düşün.', son: '<b>Afette doğru davranış</b><small>Sakin ol, kendini koru, güvenli yere git.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dilim('y2', SEKIL, 3, k);
    setInstr(k === 0 ? 'Kartal haritaya not düştü. Her yeryüzü şeklinin adını, tarifine sürükleyip bağla.' : 'Yeryüzü şekillerini tarifleriyle eşleştir.');
    eslestir({ arka, kar, ciftler: l.map(([d, s]) => [s, d.replace(/^Kartal (haritada )?/, '').replace(/ işaretledi\.?/, '.')]), renk: '#5c7cfa', ipucu: 'Yükseklik mi, düzlük mü, su ile çevrili mi? Tarife dikkat et.', son: '<b>Yeryüzü şekilleri</b>' }, ctx); return; }
  if (lvl === 0) {
    const yer = AKTIF.y1 || (AKTIF.y1 = shuffle(YER_AD)), sor = (AKTIF.y1s || (AKTIF.y1s = shuffle(YON.map((_, i) => i))))[k], [yAd] = YON[sor];
    const P = (dx, dy) => [500 + dx * 170, 400 + dy * 150];
    const ciz = () => { sv.innerHTML = arka + `<rect x="300" y="215" width="400" height="370" rx="20" fill="#f8f1dd" stroke="#8a6d3b" stroke-width="5" opacity=".97"/><g transform="translate(500 400)">${RS('kale', 110)}</g>` +
      YON.map(([, dx, dy], i) => { const [x, y] = P(dx, dy); return `<g transform="translate(${x} ${y})"><circle r="52" fill="#fff" stroke="#8a6d3b" stroke-width="3"/>${RS(yer[i][0], 80)}</g>`; }).join('') +
      `<g transform="translate(880 250)"><circle r="90" fill="#fffdf6" stroke="#5c7cfa" stroke-width="4"/>${YON.map(([n, dx, dy]) => { const a = Math.atan2(dy, dx), r = n.length > 5 ? 62 : 70; return `<text x="${Math.cos(a) * r}" y="${Math.sin(a) * r + 8}" text-anchor="middle" class="ttkb" font-size="${n.length > 5 ? 15 : 22}" fill="${n === 'Kuzey' ? '#c92a2a' : '#1d4e89'}">${n.length > 5 ? n.replace('Kuzey', 'K').replace('Güney', 'G').replace('doğu', 'D').replace('batı', 'B') : n[0]}</text>`; }).join('')}<path d="M0 -40 L10 0 L0 40 L-10 0 Z" fill="#c92a2a"/></g>
      <g id="kartal" data-x="170" data-y="420" transform="translate(170 420)"><circle r="40" fill="#ffe066" opacity=".8"/>${NES('kartal-haritaci', 110, 0, -8, 'oyun2/r/kus.webp')}</g>`;
      surukle($('kartal'), { birak: (x, y) => { const i = YON.findIndex(([, dx, dy]) => { const [px, py] = P(dx, dy); return Math.hypot(x - px, y - py) < 70; }); if (i < 0) return false;
        if (i === sor) { konum($('kartal'), ...P(YON[i][1], YON[i][2])); ctx.dogru(`Evet! Kalenin ${yAd.toLocaleLowerCase('tr')} yönünde ${yer[i][1]} var.`, `<b>${esc(yAd)}</b>: ${esc(yer[i][1])}<small>${yAd.length > 5 ? 'Ara yönler iki ana yönün arasındadır.' : 'Ana yönler: kuzey, güney, doğu, batı.'}</small>`, 2600, 'sag'); return true; }
        ctx.yanlis(`Orası ${YON[i][0].toLocaleLowerCase('tr')}. Pusulaya bak: ${yAd.toLocaleLowerCase('tr')} nerede?`); return false; } }); };
    ciz();
    setInstr(k === 0 ? `Kale haritanın ortasında. Pusulada K kuzey, D doğu, G güney, B batı. Kartalı kalenin ${yAd.toLocaleLowerCase('tr')} yönüne sürükle.` : `Kartalı kalenin ${yAd.toLocaleLowerCase('tr')} yönüne sürükle.`);
    if (window.__TEST) window.__coz = () => { const [x, y] = P(YON[sor][1], YON[sor][2]); konum($('kartal'), x, y); ctx.dogru('test'); };
    return; }
  return false;
});
YER.karadeniz.seviyeler[0] = ['Devreyi kur', 'Eksik parçayı tak, ampulü yak.'];
YER.karadeniz.hikaye = 'Mühendis Kunduz çay bahçelerinin yanındaki atölyede çalışıyor. Devreyi tamamlayıp ampulü yak; mıknatısı dene; ışık ve ses kirliliğine çözüm bul.';

/* Antalya Bahçesi Seviye 2: üç kesri küçükten büyüğe diz */
elle('antalya', [6, 3, 6], (lvl, k, ctx) => {
  if (lvl !== 1) return false;
  const arka = SAHNE('antalya', '#c5f0ff', '#b8dc8a'), car = KAR('caretta-bahcivan', 170, 1110, 700);
  let F, g = 0;
  do { if (k === 0) { const b = pick([5, 6, 8, 9, 10]); F = shuffle(Array.from({ length: b - 1 }, (_, i) => i + 1)).slice(0, 3).map(a => [a, b]); }
    else if (k === 1) { const a = rint(1, 2); F = shuffle([3, 4, 5, 6, 8, 10].filter(b => b > a)).slice(0, 3).map(b => [a, b]); }
    else { const a = rint(1, 3), b = pick([4, 5, 6, 8]), c = pick([3, 4, 5, 6, 8, 10]), d = rint(a + 1, b - 1); F = [[a, b], [a, c], [d, b]]; }
    F.sort((x, y) => x[0] / x[1] - y[0] / y[1]); }
  while (g++ < 200 && (F.some(f => f[0] >= f[1]) || F.some((f, i) => i && f[0] / f[1] - F[i - 1][0] / F[i - 1][1] < .07)));
  const kart = ([a, b]) => ({ r: `${kzS(a, b, -82, -4, 40, '#7a3e00')}<g transform="translate(-44 -28)">${Array.from({ length: b }, (_, i) => `<rect x="${i * 150 / b}" width="${150 / b}" height="56" fill="${i < a ? '#f08c00' : '#fffdf6'}" stroke="#7a4a26" stroke-width="2.5"/>`).join('')}</g>` });
  setInstr(k === 0 ? 'Üç pasta aynı büyüklükte ve aynı sayıda parçaya bölündü. Turuncu parçalar yenen kısım. Kartları, yenen miktara göre en azdan en çoğa doğru yuvalara diz.'
    : k === 1 ? 'Bu kez herkes aynı sayıda parça yedi ama pastalar farklı sayıda parçaya bölündü. Kartları en azdan en çoğa diz.' : 'Kesirleri en küçükten en büyüğe diz. Önce paydası ya da payı aynı olanları karşılaştır.');
  siraya({ arka, kar: car, kartlar: F.map(kart), uclar: ['en az', 'en çok'], renk: '#f08c00', h: 120,
    son: `${F.map(([a, b]) => kzH(a, b)).join(' &lt; ')}<small>${k === 0 ? 'Paydalar eşitse payı büyük olan büyüktür.' : k === 1 ? 'Paylar eşitse paydası küçük olan büyüktür: parçalar daha büyüktür.' : 'Aynı paydalılarda paya, aynı paylılarda paydaya bak.'}</small>` }, ctx);
});
