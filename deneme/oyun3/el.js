// Kâşif Adası — elle yapılan seviyeler: seçenek düğmesi yerine sürükle-bırak (kutulara, eşleştir).
// Yerlerden SONRA yüklenir; ilgili seviyenin gorev'ini değiştirir, ötekiler olduğu gibi kalır.
"use strict";
const elle = (id, sayi, f) => { const Y = YER[id]; if (!Y) return; const eski = Y.gorev; Y.gorevSay = sayi; Y.gorev = function(lvl, k, ctx){ return f(lvl, k, ctx) === false ? eski.call(Y, lvl, k, ctx) : undefined; }; };
const havuz = (anahtar, l) => AKTIF[anahtar] || (AKTIF[anahtar] = shuffle(l));
const dilim = (anahtar, l, n, k) => { const h = havuz(anahtar, l); return Array.from({ length: n }, (_, i) => h[(k * n + i) % h.length]); };
const tirnak = (c, s) => { const i = c.toLocaleLowerCase('tr').indexOf(s.toLocaleLowerCase('tr')); return i < 0 ? c : `${c.slice(0, i)}“${c.slice(i, i + s.length)}”${c.slice(i + s.length)}`; };
const dengeli = (anahtar, l, alan, n) => AKTIF[anahtar] || (AKTIF[anahtar] = (() => { const g = {}; shuffle(l).forEach(x => (g[x[alan]] = g[x[alan]] || []).push(x)); const o = []; let i = 0; while (o.length < n && Object.values(g).some(a => a.length)) { const a = Object.values(g)[i++ % Object.keys(g).length]; if (a.length) o.push(a.pop()); } return o; })());

/* Laboratuvar: maddeleri kavanozlara, karışımları araçlara */
elle('lab', [2, 6, 2], (lvl, k, ctx) => {
  const HR = { katı: '#c06b00', sıvı: '#1971c2', gaz: '#7048e8' };
  if (lvl === 0) { const l = dengeli('l1', MADDE.filter(m => m[2]), 1, 12).slice(k * 6, k * 6 + 6);
    setInstr(k === 0 ? 'Bilge Baykuş maddeleri karıştırdı. Her maddeyi katı, sıvı ya da gaz kavanozuna sürükle.' : 'Maddeleri doğru kavanoza sürükle.');
    kutulara({ arka: labArka(), kartlar: l.map(([ad, h, r]) => ({ t: { 'tencereden yükselen su buharı': 'su buharı', 'balonun içindeki hava': 'balondaki hava', 'bisiklet lastiğindeki hava': 'lastikteki hava', 'şişedeki su': 'su' }[ad] || ad, k: h, r: R(r) })), kutular: ['katı', 'sıvı', 'gaz'].map(h => ({ id: h, ad: BUYUK(h), renk: HR[h] })),
      ipucu: c => c.k === 'gaz' ? 'Bu madde gözle zor görülür ve her yere yayılır.' : c.k === 'sıvı' ? 'Bu madde akar ve kabın şeklini alır.' : 'Bu maddenin kendi şekli var, akmaz.', son: `<b>Katı, sıvı, gaz</b><small>${NEDEN.katı}<br>${NEDEN.sıvı}<br>${NEDEN.gaz}</small>` }, ctx); return; }
  if (lvl === 2) { const l = dilim('l3', KARISIM, 4, k);
    setInstr(k === 0 ? 'Karışım kartlarını, onları ayıran araca sürükle.' : 'Her karışımı ayıran araca sürükle.');
    kutulara({ arka: labArka(), kartlar: l.map(x => ({ t: x[0], k: x[1] })), kutular: ARAC.map((a, i) => ({ id: a, ad: BUYUK(a), renk: ['#c92a2a', '#e8590c', '#1971c2', '#2f9e44'][i] })), w: 300, h: 86,
      ipucu: (c, b) => b === 'mıknatıs' ? 'Mıknatıs yalnız demir gibi bazı metalleri çeker. Bu karışımda var mı?' : b === 'elek' ? 'Elek iri ve ince taneleri ayırır. Tanelerin boyu farklı mı?' : b === 'süzgeç kâğıdı' ? 'Süzgeç kâğıdı sıvının içindeki katıyı ayırır. Karışımda sıvı var mı?' : 'Elle ayıklamak için parçalar büyük ve kolay seçilir olmalı.',
      son: '<b>Karışımları ayırma</b><small>Mıknatıs demiri çeker, elek boyuna göre ayırır, süzgeç kâğıdı sıvıdaki katıyı tutar.</small>' }, ctx); return; }
  return false;
});

/* Deniz Feneri: gerçek / mecaz kutulara, deyim eşleştir */
elle('fener', [3, 3, 3], (lvl, k, ctx) => {
  if (lvl === 0) { const sozler = havuz('f1', [...new Set(ESSESLI.map(x => x[0]))]), iki = [sozler[(k * 2) % sozler.length], sozler[(k * 2 + 1) % sozler.length]];
    const l = ESSESLI.filter(x => iki.includes(x[0])), renk = ['#c92a2a', '#e8590c', '#1971c2', '#2f9e44'];
    setInstr(k === 0 ? 'Kaptan Papağan mesajları karıştırdı. Bu sözcüklerin yazılışı aynı, anlamı farklı. Her cümleyi, tırnak içindeki sözcüğün o cümledeki anlamına sürükle.' : 'Her cümleyi, sözcüğün o cümledeki anlamına sürükle.');
    kutulara({ arka: fenerArka(), kartlar: l.map(([w, c, an]) => ({ t: tirnak(c, w), k: w + '|' + an })), kutular: shuffle(l.map(([w, , an], i) => ({ id: w + '|' + an, ad: `${w}: ${an}`, renk: renk[i % 4] }))), w: 330, h: 86,
      ipucu: (c, b) => `Bu cümlede “${c.k.split('|')[0]}” o anlamda değil. Cümledeki öbür sözcüklere bak.`, son: '<b>Eş sesli sözcükler</b><small>Yazılışı aynı, anlamı farklı sözcüklerin anlamını cümle gösterir.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dilim('f2', MECAZ, 4, k);
    setInstr(k === 0 ? 'Kaptan Papağan mesajları karıştırdı. Tırnak içindeki sözcük kendi anlamındaysa Gerçek kutusuna, başka bir anlam kazanmışsa Mecaz kutusuna sürükle.' : 'Cümle kartlarını Gerçek ve Mecaz kutularına ayır.');
    kutulara({ arka: fenerArka(), kartlar: l.map(([c, s, t]) => ({ t: tirnak(c, s), k: t })), kutular: [{ id: 'gerçek', ad: 'Gerçek anlam', renk: '#1971c2' }, { id: 'mecaz', ad: 'Mecaz anlam', renk: '#9c36b5' }], w: 340, h: 96,
      ipucu: c => c.k === 'mecaz' ? 'Sözcük burada kendi anlamında değil. Gerçekten dokunulabilir ya da ölçülebilir mi?' : 'Sözcük burada kendi anlamında kullanılmış.', son: '<b>Gerçek ve mecaz</b><small>Sözcük kendi anlamından uzaklaşınca mecaz anlam kazanır.</small>' }, ctx); return; }
  if (lvl === 2) { const l = dilim('f3', DEYIM, 3, k);
    setInstr(k === 0 ? 'Her deyimi, anlattığı duruma sürükleyip bağla.' : 'Deyimleri durumlarla eşleştir.');
    eslestir({ arka: fenerArka(), ciftler: l.map(([d, dy]) => [BUYUK(dy), d]), renk: '#c92a2a', ipucu: 'Deyimin anlamını düşün. Bu durumla uyuyor mu?', son: `<b>Deyimler</b><small style="text-align:left">${l.map(([, dy, an]) => `${esc(dy)}: ${esc(an)}`).join('<br>')}</small>` }, ctx); return; }
  return false;
});

/* Maden Ocağı: ürünleri madenlere, fosil / fosil değil */
elle('maden', [2, 2, 6], (lvl, k, ctx) => {
  if (lvl === 0) { const l = dilim('m1', MADEN_U, 4, k), M = [...new Set(MADEN_U.map(x => x[2]))];
    setInstr(k === 0 ? 'Madenci Karabaş ürünleri karıştırdı. Her ürünü yapıldığı madenin vagonuna sürükle.' : 'Ürünleri doğru madene sürükle.');
    kutulara({ arka: madenArka(), kartlar: l.map(([r, u, m]) => ({ t: u, k: m, r: R(r) })), kutular: M.map((m, i) => ({ id: m, ad: m, renk: ['#b35c1e', '#495057', '#343a40', '#1f1a17', '#868e96', '#1971c2'][i % 6] })), w: 190,
      ipucu: c => 'Ürünün özelliğini düşün: elektrik mi iletiyor, sağlam mı, hafif mi, iz mi bırakıyor, yakıt mı?', son: `<b>Madenler</b><small style="text-align:left">${l.map(x => esc(x[3])).join('<br>')}</small>` }, ctx); return; }
  if (lvl === 1) { const l = dengeli('m2', FOSIL, 1, 6).slice(k * 3, k * 3 + 3);
    setInstr(k === 0 ? 'Fosil, çok uzun zaman önce yaşamış canlıların taşlaşmış kalıntısı ya da izidir. Kartları Fosil ve Fosil değil kutularına ayır.' : 'Kartları Fosil ve Fosil değil kutularına ayır.');
    kutulara({ arka: madenArka(), kartlar: l.map(([t, f]) => ({ t, k: f ? 'f' : 'd' })), kutular: [{ id: 'f', ad: 'Fosil', renk: '#8a5a1a' }, { id: 'd', ad: 'Fosil değil', renk: '#495057' }], w: 340, h: 96,
      ipucu: c => c.k === 'f' ? 'Bu iz çok eski bir canlıdan kalmış ve taşlaşmış.' : 'Fosil olması için canlı kalıntısının çok uzun yıllar içinde taşlaşması gerekir.', son: '<b>Fosil</b><small>Canlı kalıntısı ya da izi milyonlarca yılda taşlaşır.</small>' }, ctx); return; }
  return false;
});

/* Rüzgâr Değirmeni: hareket türü, itme / çekme, kuvvetin etkisi kutulara */
elle('degirmen', [2, 2, 2], (lvl, k, ctx) => {
  const zur = `<g transform="translate(1130 520)">${resO('degirmenci-zurafa', 150, 0, -70)}</g>`;
  if (lvl === 0) { const l = dengeli('d1', HAREKET, 1, 6).slice(k * 3, k * 3 + 3);
    setInstr(k === 0 ? 'Değirmenci Zürafa çevresindeki hareketleri yazdı. Her kartı, o varlığın hareket türünün kutusuna sürükle.' : 'Kartları hareket türlerine göre ayır.');
    kutulara({ arka: degArka(), kar: zur, kartlar: l.map(([t, c]) => ({ t: BUYUK(t), k: c })), kutular: ['Dönme', 'Sallanma', 'İleri-geri', 'Düz (doğrusal)'].map((t, i) => ({ id: t, ad: t, renk: ['#1971c2', '#e8590c', '#9c36b5', '#2f9e44'][i] })), w: 320, h: 84,
      ipucu: () => 'Bir merkezin çevresinde mi dönüyor, iki yana mı sallanıyor, ileri geri mi gidiyor, yoksa düz mü ilerliyor?', son: '<b>Hareket türleri</b><small>Dönme, sallanma, ileri-geri ve düz (doğrusal) hareket.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dilim('d2', ITCEK, 4, k);
    setInstr(k === 0 ? 'Kuvvet cismi bizden uzaklaştırıyorsa itme, bize doğru getiriyorsa çekmedir. Kartları İtme ve Çekme kutularına ayır.' : 'Kartları İtme ve Çekme kutularına ayır.');
    kutulara({ arka: degArka(), kar: zur, kartlar: l.map(([t, c]) => ({ t, k: c })), kutular: [{ id: 'İtme', ad: 'İtme', renk: '#e03131' }, { id: 'Çekme', ad: 'Çekme', renk: '#1971c2' }], w: 330, h: 90,
      ipucu: c => c.k === 'İtme' ? 'Cisim bizden uzaklaşıyor mu?' : 'Cisim bize doğru geliyor mu?', son: '<b>İtme ve çekme</b><small>İtme cismi uzaklaştırır, çekme yaklaştırır.</small>' }, ctx); return; }
  if (lvl === 2) { const l = dilim('d3', ETKI, 4, k);
    setInstr(k === 0 ? 'Her olayda kuvvet neyi değiştirdi? Olay kartlarını doğru kutuya sürükle.' : 'Olay kartlarını kuvvetin etkisine göre ayır.');
    kutulara({ arka: degArka(), kar: zur, kartlar: l.map(([t, c]) => ({ t, k: c })), kutular: ['Hareket ettirme', 'Durdurma', 'Yön değiştirme', 'Şekil değiştirme'].map((t, i) => ({ id: t, ad: t, renk: ['#2f9e44', '#c92a2a', '#1971c2', '#9c36b5'][i] })), w: 340, h: 100,
      ipucu: () => 'Olaydan önce ve sonra cisme bak. Ne değişti: hareketi mi, yönü mü, şekli mi?', son: '<b>Kuvvetin etkileri</b><small>Kuvvet cisimleri hareket ettirir, durdurur, yönünü ya da şeklini değiştirir.</small>' }, ctx); return; }
  return false;
});

/* Kitap Koyu: son işaret ve virgül / kesme kutulara */
elle('koy', [2, 2, 6], (lvl, k, ctx) => {
  if (lvl === 0) { const l = dengeli('y1', SON, 1, 9).slice(k * 4, k * 4 + 4 + (k ? 1 : 0));
    setInstr(k === 0 ? 'Şişelerden çıkan cümlelerin son işareti silinmiş. Her cümleyi, sonuna gelmesi gereken işaretin kutusuna sürükle.' : 'Cümleleri son işaretlerine göre ayır.');
    kutulara({ arka: koyArka(), kartlar: l.map(([c, i]) => ({ t: c + ' …', k: i })), kutular: ['.', '?', '!'].map((x, i) => ({ id: x, ad: `${x}  ${ISARET[x]}`, renk: ['#1971c2', '#e8590c', '#c92a2a'][i] })), w: 320, h: 80,
      ipucu: c => c.k === '?' ? 'Bu cümle bir şey soruyor mu?' : c.k === '!' ? 'Bu cümlede güçlü bir duygu ya da uyarı var mı?' : 'Bu cümle bir bilgi veriyor.', son: '<b>Son işaretler</b><small>Bildiren cümle nokta, soru soran cümle soru işareti, güçlü duygu ünlem alır.</small>' }, ctx); return; }
  if (lvl === 1) { const l = dengeli('y2', ARA, 2, 10).slice(k * 5, k * 5 + 5);
    setInstr(k === 0 ? 'Kutunun yerine hangi işaret gelmeli? Virgül sıralanan sözcükleri ayırır. Kesme işareti özel adlara gelen ekleri ayırır. Kartları doğru kutuya sürükle.' : 'Kartları Virgül ve Kesme işareti kutularına ayır.');
    kutulara({ arka: koyArka(), kartlar: l.map(([a, b, t]) => ({ t: a + ' ▢' + b, k: t })), kutular: [{ id: 'v', ad: 'Virgül', renk: '#1971c2' }, { id: 'k', ad: 'Kesme işareti', renk: '#e8590c' }], w: 330, h: 80,
      ipucu: c => c.k === 'k' ? 'Kutudan önceki sözcük bir özel ad mı? Arkasından ek mi geliyor?' : 'Burada sözcükler sıralanıyor mu? Ya da cümle evet, hayır ile mi başlıyor?', son: '<b>Virgül ve kesme</b><small>Virgül sıralanan sözcükleri ayırır; kesme işareti özel addan sonra gelen eki ayırır.</small>' }, ctx); return; }
  return false;
});

/* Meyve Bahçesi: turtaları Eş parçalar / Eş değil sepetlerine */
elle('bahce', [2, 6, 6], (lvl, k, ctx) => {
  if (lvl !== 0) return false;
  const ayi = `<g transform="translate(1110 560) scale(.7)">${resO('bahcivan-ayi', 260, 0, -110)}</g>`;
  const l = Array.from({ length: 4 }, (_, i) => { const n = pick([2, 3, 4]), es = i % 2 === 0, bicim = pick(['daire', 'dikd']);
    const oran = es ? Array(n).fill(1) : (() => { let o; do { o = Array.from({ length: n }, () => rint(1, 4)); } while (Math.max(...o) < 2 * Math.min(...o)); return o; })();
    return { t: '', k: es ? 'e' : 'd', r: `<g transform="scale(${bicim === 'daire' ? .44 : .34})">${turta(bicim, oran, new Set(oran.map((_, j) => j)))}</g>` }; });
  setInstr(k === 0 ? 'Bahçıvan Ayı turtaları dilimledi. Parçaları aynı büyüklükte olan turtaları Eş parçalar sepetine, olmayanları Eş değil sepetine sürükle.' : 'Turtaları Eş parçalar ve Eş değil sepetlerine ayır.');
  kutulara({ arka: bahceArka(), kar: ayi, kartlar: shuffle(l), kutular: [{ id: 'e', ad: 'Eş parçalar', renk: '#2f9e44' }, { id: 'd', ad: 'Eş değil', renk: '#c92a2a' }], w: 210, h: 180,
    ipucu: c => c.k === 'e' ? 'Bu turtanın parçalarını dikkatle karşılaştır. Hepsi aynı büyüklükte.' : 'Bu turtada bazı parçalar daha büyük.', son: '<b>Eş parçalar</b><small>Bütün eş parçalara bölünürse her parça aynı büyüklükte olur.</small>' }, ctx);
});

/* Gözlem Kulesi: saatleri yazılı saatlere, süreleri süre kutularına */
elle('kule', [3, 6, 3], (lvl, k, ctx) => {
  if (lvl === 0) {
    const T = []; let g = 0;
    while (T.length < 3 && g++ < 300) { const h = rint(1, 12), m = k === 0 ? pick([0, 30]) : k === 1 ? pick([0, 15, 30, 45]) : rint(0, 11) * 5, t = h * 60 + m;
      if (k === 2 && T.length && Math.random() < .6) { const h0 = Math.floor(T[0] / 60); if (!T.some(x => dijital(x) === dijital(h0 * 60 + m))) { T.push(h0 * 60 + m); continue; } }
      if (!T.some(x => dijital(x) === dijital(t) || (k === 0 && Math.floor(x / 60) === h))) T.push(t); }
    setInstr(k === 0 ? 'Saatçi Tıkır üç saati karıştırdı. Her saati, gösterdiği saatin yazılı olduğu kutuya sürükle. Kısa kırmızı akrep saati, uzun mavi yelkovan dakikayı gösterir.' : 'Her saati doğru kutuya sürükle. Yelkovanın gösterdiği her rakam 5 dakikadır.');
    kutulara({ arka: kuleArka(), kartlar: T.map(t => ({ t: '', k: dijital(t), r: `<g transform="scale(.52)">${saatC(t, 150)}</g>` })), kutular: shuffle(T).map((t, i) => ({ id: dijital(t), ad: dijital(t), renk: ['#4c6ef5', '#e8590c', '#2f9e44'][i] })), w: 200, h: 200,
      ipucu: () => 'Önce kısa kırmızı akrebe bak: hangi rakamda ya da hangi iki rakamın arasında? Sonra uzun mavi yelkovanı 5, 10, 15 diye say.', son: `<b>Saatler</b><small>${T.map(dijital).join(' · ')}</small>` }, ctx); return; }
  if (lvl === 2) {
    const D = []; let g = 0;
    while (D.length < 3 && g++ < 300) { const d = k === 0 ? pick([15, 30, 45, 60]) : k === 1 ? pick([30, 45, 60, 75, 90, 105, 120]) : rint(4, 20) * 5; if (!D.includes(d)) D.push(d); }
    const B = D.map(() => rint(1, 9) * 60 + rint(0, 11) * 5);
    const cift = (b, e) => `<g transform="translate(-82 0) scale(.44)">${saatC(b, 150)}</g><text x="0" y="12" text-anchor="middle" font-size="36" fill="#e8590c" class="ttkb">→</text><g transform="translate(82 0) scale(.44)">${saatC(e, 150)}</g>`;
    setInstr(k === 0 ? 'Üç gözlem yapıldı. Her kartta soldaki saat gözlemin başladığı, sağdaki bittiği saat. Her kartı, gözlemin sürdüğü sürenin kutusuna sürükle.' : 'Her gözlem kartını süresinin kutusuna sürükle.');
    kutulara({ arka: kuleArka(), kartlar: D.map((d, i) => ({ t: '', k: String(d), r: cift(B[i], B[i] + d) })), kutular: shuffle(D).map((d, i) => ({ id: String(d), ad: sureSoz(d), renk: ['#4c6ef5', '#e8590c', '#2f9e44'][i] })), w: 330, h: 180,
      ipucu: () => 'Başlangıçtan bitişe kadar önce kaç tam saat geçtiğini, sonra yelkovanın kaç dakika ilerlediğini say. Yelkovanın tam turu 1 saattir.', son: `<b>Süreler</b><small>${D.map((d, i) => `${dijital(B[i])} → ${dijital(B[i] + d)}: ${sureSoz(d)}`).join('<br>')}</small>` }, ctx); return; }
  return false;
});

/* Kitap Koyu Seviye 3: doğru yazılmış / düzeltilecek */
const YAZIM_EK = [['Okulda yeni bir kitaplık var.', 'Okul da yeni bir kitaplık var.', 'Yer bildiren “-da” eki bitişik yazılır.'], ['O da bizimle parka gelsin.', 'Oda bizimle parka gelsin.', '“da” bağlacı ayrı yazılır.'],
  ['Bu kalem senin mi?', 'Bu kalem seninmi?', 'Soru eki “mi” ayrı yazılır.'], ['Bahçedeki çiçekler açtı.', 'Bahçede ki çiçekler açtı.', '“-ki” eki bitişik yazılır.']];
elle('koy', [2, 2, 3], (lvl, k, ctx) => {
  if (lvl !== 2) return false;
  const l = dilim('y3e', [...YAZIM, ...YAZIM_EK], 4, k), kart = l.map(([d, y, ac], i) => i % 2 ? { t: y, k: 'y', ac } : { t: d, k: 'd', ac });
  setInstr(k === 0 ? 'Mektupları basmadan önce okuyalım. Doğru yazılmış cümleleri Doğru kutusuna, yazım yanlışı olanları Düzeltilecek kutusuna sürükle.' : 'Cümleleri Doğru ve Düzeltilecek kutularına ayır.');
  kutulara({ arka: koyArka(), kartlar: shuffle(kart), kutular: [{ id: 'd', ad: 'Doğru', renk: '#2f9e44' }, { id: 'y', ad: 'Düzeltilecek', renk: '#c92a2a' }], w: 400, h: 84,
    ipucu: c => c.k === 'y' ? `Bu cümlede bir yazım yanlışı var. ${c.ac}` : 'Bu cümle doğru yazılmış. Bitişik ve ayrı yazılan sözcüklere bir daha bak.', son: `<b>Doğru yazım</b><small style="text-align:left">${l.map(([d, , ac]) => `${esc(d)} (${esc(ac)})`).join('<br>')}</small>` }, ctx);
});

/* Maden Ocağı Seviye 3: numaralı taşları katmanlara, ilk oluşan 1 */
elle('maden', [2, 2, 3], (lvl, k, ctx) => {
  if (lvl !== 2) return false;
  const F = [['balık', '<path d="M-40 0 Q0 -26 40 0 Q0 26 -40 0 Z M40 0 L62 -18 L62 18 Z" fill="#ced4da" stroke="#343a40" stroke-width="3"/>'], ['yaprak', resO('fosil-yaprak', 90)], ['deniz kabuğu', resO('fosil-kabuk', 90)], ['ayak izi', '<g fill="#6b5a4a" stroke="#3b2f2a" stroke-width="2"><ellipse cy="16" rx="22" ry="17"/><path d="M-14 6 Q-34 -22 -30 -34 Q-20 -30 -6 0 Z M-6 0 Q-4 -40 0 -46 Q6 -40 6 0 Z M6 0 Q20 -30 30 -34 Q34 -22 14 6 Z"/></g>']];
  const n = k === 0 ? 3 : 4, sira = shuffle(F).slice(0, n), renk = ['#e3b47c', '#d9a066', '#b5835a', '#8d6748'].slice(4 - n), hh = n === 3 ? 132 : 108, y0 = n === 3 ? 210 : 196, ry = i => y0 + i * (hh + 6);
  const yer = Array(n).fill(null), tas = shuffle(Array.from({ length: n }, (_, i) => i + 1)), tx = 1040, ty = j => 210 + j * 112;
  const dog = i => n - i;   // en alttaki katman (i = n - 1) 1. oluştu
  const ciz = () => {
    sv.innerHTML = madenArka() + sira.map(([ad, ic], i) => `<g transform="translate(500 ${ry(i)})"><rect x="-360" y="${-hh / 2}" width="720" height="${hh}" fill="${renk[i]}" stroke="#3b2f2a" stroke-width="3"/><g transform="translate(${-260 + i * 80} 0) scale(${n === 3 ? 1.1 : .95})">${ic}</g><text x="236" y="10" text-anchor="end" class="ttkb" font-size="26" fill="#3b2f2a">${esc(ad)}</text>
      <circle cx="300" r="42" fill="#fff" opacity=".55" stroke="#3b2f2a" stroke-width="3" stroke-dasharray="8 6"/>${yer[i] ? `<circle cx="300" r="40" fill="#ffd43b" stroke="#3b2f2a" stroke-width="4"/><text x="300" y="14" text-anchor="middle" class="ttkb" font-size="40">${yer[i]}</text>` : ''}</g>`).join('') +
      tas.map((t, j) => yer.includes(t) ? '' : `<g class="tasT" data-t="${t}" data-x="${tx}" data-y="${ty(j)}" transform="translate(${tx} ${ty(j)})" style="cursor:grab"><circle r="40" fill="#ffd43b" stroke="#3b2f2a" stroke-width="4"/><text y="14" text-anchor="middle" class="ttkb" font-size="40">${t}</text></g>`).join('');
    sv.querySelectorAll('.tasT').forEach(g => surukle(g, { birak: (x, y) => { const i = sira.findIndex((_, i) => icinde(x, y, [140, ry(i) - hh / 2, 900, ry(i) + hh / 2])); if (i < 0 || yer[i]) return false; return koy(+g.dataset.t, i); } }));
  };
  function koy(t, i){
    if (dog(i) !== t) { ctx.yanlis(t === 1 ? 'Katmanlar üst üste birikir. İlk oluşan katmanın üstüne ötekiler gelmiş olmalı. En alttaki hangisi?' : `Önce ${t - 1} numaralı katmanı düşün. ${t} numaralı katman onun hemen üstünde oluşur.`); zaman(ciz, 30); return false; }
    yer[i] = t; sPop(); bildirimKapat(); ciz();
    if (yer.every(Boolean)) ctx.dogru(`Evet! ${BUYUK(sira[n - 1][0])} fosili en eski, ${sira[0][0]} fosili en yeni.`, `<b>Katmanlar</b><small>Alttaki katman önce oluşur. En alttaki fosil en eski, en üstteki en yenidir.</small>`, 3000, 'sag');
    return true; }
  ciz();
  setInstr(k === 0 ? 'Toprak katmanları zamanla üst üste birikir. Numaralı taşları katmanlara sürükle: 1 ilk oluşan katmana, 2 ondan sonra oluşana, 3 en son oluşana.' : `Numaralı taşları katmanlara sürükle: 1 ilk oluşan katman, ${n} en son oluşan.`);
  if (window.__TEST) window.__coz = () => sira.forEach((_, i) => { if (!yer[i]) koy(dog(i), i); });
});
