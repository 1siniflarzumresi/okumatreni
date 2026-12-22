// Ladin Kasabası, Aşağı Mahalle 3: Türkçe, okuduğunu anlama (Hikâye Çadırı). Metinler özgündür; robot metni okumaz, çocuk okur ("Birlikte okuyalım" düğmesi isterse okur).
"use strict";
// Bölge: ağaç altı, dal, masa üstü, masa altı, gök, göl
const HB = { agacAlt: [690, 560], dal: [690, 285], masaUst: [930, 418], masaAlt: [930, 588], gok: [985, 185], gol: [1085, 655] };
const HYER = { agacAlt: 'ağacın altında', dal: 'ağacın dalında', masaUst: 'masanın üstünde', masaAlt: 'masanın altında', gok: 'gökyüzünde', gol: 'gölde' };
const SAHNE_M = [
  ['Öğle vaktiydi. Kedi ağacın altında uyuyordu. Ece topladığı çiçeği masanın üstüne koydu. Kırmızı balonu ise elinden kaçtı, gökyüzüne yükseldi.', [['kedi', 'agacAlt'], ['cicek', 'masaUst'], ['balon', 'gok']], ['kopek', 'kitap']],
  ['Dedem balık tutmaya hazırlanıyordu. Oltasını ağacın altına dayadı. Sepetini masanın altına bıraktı. O sırada yavru ördek göle atladı, su sıçradı.', [['olta', 'agacAlt'], ['sepet', 'masaAlt'], ['ordek', 'gol']], ['tavuk', 'kova']],
  ['Ali ödevini bahçede yapıyordu. Kitabı masanın üstünde açık duruyordu. Topu ise masanın altına yuvarlanmıştı. Ağacın altındaki köpek gözünü toptan ayırmıyordu.', [['kitap', 'masaUst'], ['top', 'masaAlt'], ['kopek', 'agacAlt']], ['kedi', 'kalem']],
  ['Yağmur yeni dinmişti. Elif ıslak şemsiyesini kurusun diye ağacın altına açtı. Rüzgâr çıkınca bir uçurtma gökyüzünde süzüldü. Kurbağa bunlara hiç aldırmadı, gölde yüzmeye devam etti.', [['semsiye', 'agacAlt'], ['ucurtma', 'gok'], ['kurbaga', 'gol']], ['balon', 'balik']],
  ['Annem kahvaltıyı bahçede hazırladı. Sıcak ekmeği masanın üstüne koydu. Kokuyu alan kuzu masanın altına girdi. Küçük kuş ise daldan aşağıya, ekmeğe bakıyordu.', [['ekmek', 'masaUst'], ['kuzu', 'masaAlt'], ['kus', 'dal']], ['simit', 'tavuk']],
];
// Metin parçaları | ile ayrılır; soru: [soru, doğru parça no, ipucu]
const KANIT = [
  ['Cumartesi sabahı|Defne|dedesiyle birlikte|parka|gitti.|Hava rüzgârlıydı.|Bu yüzden|uçurtmasını|yanına aldı.|İlk denemede|uçurtma ağaca takıldı.|Dedesi|uzun bir dalla|onu kurtardı.', [['Defne ne zaman parka gitti?', 0, 'Ne zaman sorusu günü ya da saati ister.'], ['Uçurtmasını neden yanına aldı?', 5, 'Neden sorusu sebebi ister. “Bu yüzden” sözünden önceki cümleye bak.'], ['Uçurtmayı kim kurtardı?', 11, 'Kim sorusu bir kişiyi ister.']]],
  ['Bizim mahallede|küçük bir fırın var.|Fırıncı Hasan Usta|her gün|güneş doğmadan önce|kalkar.|Ekmekleri|taş fırında|pişirir.|Kalan ekmekleri|akşam|sokak kuşlarına verir.', [['Hasan Usta ne zaman kalkar?', 4, 'Kalkma zamanını anlatan sözü bul.'], ['Ekmekleri nerede pişirir?', 7, 'Nerede sorusu bir yer ister.'], ['Kalan ekmekleri ne yapar?', 11, 'Metnin sonuna bak. Ekmekler kime gidiyor?']]],
  ['Selin\'in|en sevdiği oyuncağı|tahta bir trendi.|Bir gün|trenin tekerleği kırıldı.|Selin çok üzüldü.|Ağabeyi|tamir kutusunu|getirdi.|İkisi birlikte|bir düğmeden|yeni tekerlek yaptılar.', [['Selin neden üzüldü?', 4, 'Üzülmeden hemen önce ne oldu?'], ['Tamir kutusunu kim getirdi?', 6, 'Kim sorusu bir kişiyi ister.'], ['Yeni tekerleği neyden yaptılar?', 10, 'Neyden sorusu kullanılan eşyayı ister.']]],
  ['Göçmen kuşlar|sonbaharda|sıcak ülkelere|uçar.|Çünkü|kışın burada|yiyecek bulamazlar.|Leylekler|yolu bulmak için|güneşten ve yıldızlardan|yararlanır.|İlkbaharda|eski yuvalarına dönerler.', [['Göçmen kuşlar nereye uçar?', 2, 'Nereye sorusu bir yer ister.'], ['Neden göç ederler?', 6, '“Çünkü” sözünden sonrasına bak.'], ['Leylekler yolu neyle bulur?', 9, 'Gökyüzünde neler var?']]],
];
const OLAY = [
  ['Kayıp Eldiven', 'Kar yağıyordu. Mert okula giderken eldiveninin tekini düşürdü. Bunu ancak sınıfa girince fark etti. Yolda eldiveni bulan Zehra onu Mert\'e uzattı. Mert sevinçle teşekkür etti. Öğle arasında birlikte kocaman bir kardan adam yaptılar.', ['Mert eldivenini düşürdü.', 'Sınıfta eldiveni bulamadı.', 'Zehra eldiveni ona verdi.', 'Birlikte kardan adam yaptılar.'], ['Kayıp Eldiven', 'Kışlık Giysiler', 'Okul Çantam'], 'Metin yalnız giysileri anlatmıyor. En önemli olay eldivenin kaybolup bulunması.'],
  ['Sabırlı Ada', 'Ada saksıya bir fasulye tohumu ekti. Her gün biraz su verdi. Bir hafta boyunca toprakta hiçbir şey görünmedi. Ada yine de vazgeçmedi, suyunu vermeyi sürdürdü. Sekizinci gün topraktan minik bir filiz çıktı. Ada saksıyı güneş alan pencerenin önüne taşıdı.', ['Ada tohumu saksıya ekti.', 'Her gün su verdi, bekledi.', 'Topraktan filiz çıktı.', 'Saksıyı pencereye taşıdı.'], ['Sabırlı Ada', 'Fasulye Yemeği', 'Yeni Penceremiz'], 'Ada bir hafta bir şey göremedi ama vazgeçmedi. Başlık bunu anlatmalı.'],
  ['Yapraktan Sal', 'Karınca yuvasına kocaman bir ekmek kırıntısı taşıyordu. Birden yağmur başladı, yolun ortasında bir su birikintisi oluştu. Uğur böceği suya geniş bir yaprak bıraktı. Karınca yaprağın üstünde karşıya geçti. Sonra kırıntıyı ikiye böldü, yarısını yeni arkadaşına verdi.', ['Karınca kırıntı taşıyordu.', 'Yağmur yolu suyla doldurdu.', 'Karınca yaprakla karşıya geçti.', 'Kırıntıyı arkadaşıyla paylaştı.'], ['Yapraktan Sal', 'Ekmek Nasıl Yapılır?', 'Güneşli Bir Gün'], 'Karınca suyu neyle geçti? Başlık en önemli olayı anlatmalı.'],
];
YER.hikaye = {
  id: 'hikaye', sayfa: 2, ad: 'Hikâye Çadırı', ders: 'Türkçe', beceri: 'Okuduğunu anlama', ikon: '📖', renk: '#7048e8', harita: { x: 900, y: 372 }, gorevSay: [5, 4, 6],
  hikaye: 'Akşam olunca Baykuş çadırını kurar, herkes hikâye okumaya gelir. Sen de oku, sahneyi kur, cevabı metinde bul.',
  seviyeler: [['Oku, sahneyi kur', 'Metin ne diyorsa resmi öyle yap.'], ['Cevabı metinde bul', 'Kim, ne zaman, nerede, neden?'], ['Olaylar ve başlık', 'Sırala, sonra en uygun başlığı seç.']],
  bina: bina2('oyun2/r/cadir.webp', im2('oyun2/k/kitap.webp', 0, 0, 34)),
  gorev(lvl, k, ctx){
    const gece = sahne2('oyun3/s/kule.webp');
    if (lvl === 0) {
      AKTIF.sm = AKTIF.sm || [SAHNE_M[0], ...shuffle(SAHNE_M.slice(1))]; const [metin, D, Y] = AKTIF.sm[k], L = shuffle([...D.map(q => q[0]), ...Y]), kon = {}, Z = Object.keys(HB), px = 34;
      sv.innerHTML = gece + pano2(36, 84, 500, 420) + cokSatir(metin, 62, 136, px, 456, '#1f2a24', 'start') + pano2(36, 520, 500, 212, .9) + `<clipPath id="hkC"><rect x="560" y="84" width="604" height="648" rx="26"/></clipPath><g clip-path="url(#hkC)"><rect x="560" y="84" width="604" height="648" fill="#bfe6ff"/>${im2(R('bulut'), 830, 150, 130)}<path d="M560 480 Q760 430 1164 470 V740 H560 Z" fill="#a9d68a"/><ellipse cx="1085" cy="672" rx="120" ry="52" fill="#74c0fc" stroke="#4d96cf" stroke-width="5"/>${im2(R('agac'), 690, 370, 360)}${im2(R('masa'), 930, 540, 250)}</g><rect x="560" y="84" width="604" height="648" rx="26" fill="none" stroke="#d9b77c" stroke-width="5"/><g id="hkK"></g><g id="hkL"></g>`;
      const ciz = () => { $('hkK').innerHTML = D.filter(q => kon[q[0]]).map(([ad, z]) => im2(R(ad), HB[z][0], HB[z][1], z === 'agacAlt' ? 120 : 100)).join(''); };
      const koy = (i, h) => { const ad = L[i], q = D.find(q => q[0] === ad), z = Z[h]; if (!q) { ctx.yanlis('Metinde bu yok. Cümleleri bir daha oku.'); return false; } if (q[1] !== z) { ctx.yanlis('Bu, metinde var. Ama nerede olduğunu bir daha oku.'); return false; } kon[ad] = 1; sPop(); bildirimKapat(); ciz(); if (Object.keys(kon).length === D.length) { yildizPatla(860, 400); ctx.dogru('Harika! Sahne metindeki gibi oldu.', '', 2600); } return true; };
      const G = tasima($('hkL'), L.map((ad, i) => ({ x: 92 + i * 97, y: 626, svg: `<rect x="-45" y="-62" width="90" height="124" rx="18" fill="#fff" stroke="#7048e8" stroke-width="3"/>${im2(R(ad), 0, 0, 80)}` })), (x, y) => { const a = Z.map((z, i) => [Math.hypot(x - HB[z][0], y - HB[z][1]), i]).sort((p, q) => p[0] - q[0])[0]; return x > 560 && a[0] < 115 ? a[1] : -1; }, koy);
      setInstr(k === 0 ? 'Önce metni kendin oku. Sonra metinde geçenleri resimdeki yerlerine sürükle. Metinde olmayanlara dokunma.' : 'Metni oku, sahneyi kur.'); eylem('<button class="cta alt" id="hkOku">Birlikte okuyalım</button>'); $('hkOku').onclick = () => speak(metin);
      if (window.__TEST) window.__coz = () => G.forEach((g, i) => { const q = D.find(q => q[0] === L[i]); if (q && koy(i, Z.indexOf(q[1]))) g.remove(); });
      return;
    }
    if (lvl === 1) {
      const [ham, S_] = KANIT[k], P = ham.split('|'), px = 41, W_ = 955, bul = {}; let s = 0;
      // parçaları satırlara yerleştir
      let x = 0, r = 0; const YR = P.map(p => { const w = olc(p, px) + 14; if (x + w > W_) { x = 0; r++; } const o = [x, r, w]; x += w + 6; return o; }), Y0 = 160;
      sv.innerHTML = gece + pano2(70, 90, 1060, 400) + '<g id="knM"></g><g id="knS"></g>' + kis('oyun4/k/baykus-kutuphaneci.webp', 1085, 742, 190);
      const RK = ['#ffec99', '#b2f2bb', '#a5d8ff'];
      const ciz = () => { $('knM').innerHTML = P.map((p, i) => { const [x, r, w] = YR[i], y = Y0 + r * 70; return `<g class="knP" data-i="${i}" style="cursor:pointer"><rect x="${120 + x - 5}" y="${y - 45}" width="${w}" height="62" rx="12" fill="${bul[i] !== undefined ? RK[bul[i]] : 'transparent'}"/>${yz(p, 120 + x + 2, y, px, '#1f2a24', 'start')}</g>`; }).join(''); $('knM').querySelectorAll('.knP').forEach(g => g.addEventListener('click', () => sec(+g.dataset.i)));
        $('knS').innerHTML = S_.map(([q], i) => i > s ? '' : `<g transform="translate(70 ${520 + i * 74})"><rect width="880" height="62" rx="20" fill="${i < s ? RK[i] : '#fff'}" stroke="${i < s ? renkKoyu(RK[i]) : '#7048e8'}" stroke-width="4"/>${yz(q, 26, 41, 30, '#1f2a24', 'start')}${i < s ? yz('✓', 846, 43, 34, '#2f9e44') : ''}</g>`).join(''); };
      const sec = i => { if (KILIT || s >= S_.length) return; if (i !== S_[s][1]) { ctx.yanlis(S_[s][2]); return; } bul[i] = s; s++; sOk(); bildirimKapat(); ciz(); if (s >= S_.length) ctx.dogru('Harika! Bütün cevapları metinde buldun.', '', 2600); else { const q = S_[s][0]; zaman(() => setInstr(q), 500); } };
      ciz(); setInstr((k === 0 ? 'Metni kendin oku. Sorunun cevabı metnin içinde. Cevabı bulunca o söze dokun. ' : 'Metni oku. ') + S_[0][0]);
      if (window.__TEST) window.__coz = () => S_.forEach(q => sec(q[1]));
      return;
    }
    const [ad, metin, L, B, ip] = OLAY[Math.floor(k / 2)];
    const okuma = `<div style="width:min(62vw,760px);font-size:27px;line-height:1.5;text-align:left">${kes(metin)}</div>`;
    const metneBak = () => { let acik = false; eylem('<button class="cta alt" id="hkBak">Metne bak</button>'); $('hkBak').onclick = () => { if (KILIT) return; acik = !acik; if (acik) kart(okuma); else kartKapat(); $('hkBak').textContent = acik ? 'Metni kapat' : 'Metne bak'; }; };
    if (k % 2 === 0) {
      sv.innerHTML = gece + pano2(110, 90, 980, 610) + cokSatir(metin, 165, 172, 44, 870, '#1f2a24', 'start'); setInstr('Hikâyeyi kendin oku. Bitince Okudum düğmesine bas.');
      eylem('<button class="cta" id="hkTamam">Okudum</button><button class="cta alt" id="hkOku">Birlikte okuyalım</button>'); $('hkOku').onclick = () => speak(metin);
      const sirala = () => { try { speechSynthesis.cancel(); } catch(e){} setInstr('Hikâyede önce ne oldu, sonra ne oldu? Kartları sıraya diz.'); siraya({ arka: gece + pano2(20, 100, 1160, 635, .8), kartlar: L, uclar: ['önce', 'sonra'], renk: '#7048e8', h: 96, son: `<b>Olay sırası</b><small style="text-align:left">${L.map((q, i) => `${i + 1}. ${esc(q)}`).join('<br>')}</small>` }, ctx); metneBak(); };
      $('hkTamam').onclick = () => { if (!KILIT) sirala(); }; if (window.__TEST) window.__coz = sirala; return;
    }
    const T = shuffle(B); sv.innerHTML = gece + pano2(60, 110, 480, 600, .9) + `<image href="oyun2/k/kitap.webp" x="620" y="110" width="560" height="600" preserveAspectRatio="none"/><rect x="705" y="210" width="370" height="130" rx="16" fill="#fff7e0" stroke="#8a6a3a" stroke-width="4" stroke-dasharray="14 9"/><g id="bsB">${yz('Başlık?', 890, 288, 38, '#8a6a3a')}</g>${kis('oyun4/k/baykus-kutuphaneci.webp', 890, 640, 230)}<g id="bsT"></g>`;
    const koy = i => { if (T[i] !== B[0]) { ctx.yanlis(ip); return false; } $('bsB').innerHTML = yz(T[i], 890, 290, _olcT(T[i], 46, 340), '#5f3dc4'); yildizPatla(890, 280); kartKapat(); ctx.dogru(`Evet! En uygun başlık: ${T[i]}.`, '', 2800); return true; };
    const G = tasima($('bsT'), T.map((t, i) => ({ x: 300, y: 230 + i * 180, svg: `<rect x="-200" y="-54" width="400" height="118" rx="24" fill="#7048e8" opacity=".35"/><rect x="-200" y="-60" width="400" height="118" rx="24" fill="#fff" stroke="#7048e8" stroke-width="4"/>${yz(t, 0, 12, _olcT(t, 36, 370))}` })), (x, y) => icinde(x, y, [620, 110, 1180, 710]) ? 0 : -1, koy);
    setInstr('Az önce okuduğun hikâyeye bir başlık bulalım. En uygun başlığı kitabın kapağına sürükle.'); metneBak();
    if (window.__TEST) window.__coz = () => { const i = T.indexOf(B[0]); if (koy(i)) G[i].remove(); };
  },
};
