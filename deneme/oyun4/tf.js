// Balon Yolculuğu — Türkçe ve Fen durakları: Efes Kütüphanesi, Safranbolu Matbaası, Pamukkale Laboratuvarı, Karadeniz Atölyesi
"use strict";
const tekSoru = (ctx, arka, kar, cumle, vurgu, soz, secenek, dogru, kart, ipucu, y = 190) => {
  sv.innerHTML = arka + serit(cumle, vurgu, y) + kar; setInstr(soz);
  secT(secenek.map(t => ({ t, ok: t === dogru })), () => ctx.dogru(`Evet! ${dogru}.`, kart, 3000, 'sag'), o => ctx.yanlis(typeof ipucu === 'function' ? ipucu(o.t) : ipucu));
  if (window.__TEST) window.__coz = () => secTiklat(dogru); };

/* ===================== 5) EFES KÜTÜPHANESİ: gerçek / mecaz / terim anlam, atasözü, deyim ===================== */
const ANLAM = [['Annem sıcak çorbayı masaya koydu.', 'sıcak', 'Gerçek', 'Çorbanın ısısı yüksek.'], ['Komşumuz bizi sıcak bir gülümsemeyle karşıladı.', 'sıcak', 'Mecaz', '"İçten, samimi" demek.'],
  ['Çantam kitaplarla doluydu, çok ağırdı.', 'ağır', 'Gerçek', 'Çantanın kütlesi fazla.'], ['Arkadaşına ağır sözler söylememelisin.', 'ağır', 'Mecaz', '"Kırıcı" demek.'],
  ['Matematik dersinde açının kollarını çizdik.', 'açı', 'Terim', 'Matematikte kullanılan özel anlam.'], ['Bu konuya farklı bir açıdan bakmalıyız.', 'açı', 'Mecaz', '"Bakış yolu" demek.'],
  ['Fen dersinde maddenin hâllerini öğrendik.', 'madde', 'Terim', 'Fende kullanılan özel anlam.'], ['Bıçağın ucu çok keskin.', 'keskin', 'Gerçek', 'Bıçak iyi keser.'],
  ['Elif\'in keskin bir zekâsı var.', 'keskin', 'Mecaz', '"Çok güçlü, hızlı" demek.'], ['Sayı doğrusunda 5 ile 10 arasındaki çentikleri saydık.', 'sayı doğrusu', 'Terim', 'Matematikte kullanılan özel anlam.'],
  ['Kışın göl buz tuttu.', 'buz', 'Gerçek', 'Su donup katılaştı.'], ['Yabancının bakışları buz gibiydi.', 'buz', 'Mecaz', '"Soğuk, sevgisiz" demek.']];
const ATA = [['Kaan her gün kumbarasına biraz para attı; yıl sonunda bisiklet alacak kadar biriktirdi.', 'Damlaya damlaya göl olur.'], ['Ödevini akşama bırakan Elif, gece geç saate kadar çalışmak zorunda kaldı.', 'Bugünün işini yarına bırakma.'],
  ['Sınıf el ele verdi; okul bahçesi bir günde tertemiz oldu.', 'Bir elin nesi var, iki elin sesi var.'], ['Mert küçükken öğrendiği dürüstlüğü büyüyünce de hiç bırakmadı.', 'Ağaç yaşken eğilir.'],
  ['Deprem olunca komşular birbirine yardım etti, yiyeceklerini paylaştı.', 'Komşu komşunun külüne muhtaçtır.'], ['Defne her sabah biraz ders çalışınca sınavda zorlanmadı.', 'Erken kalkan yol alır.'],
  ['Emir parasını gereksiz şeylere harcamadı, ihtiyaç olunca kullandı.', 'Ayağını yorganına göre uzat.'], ['Zeynep güzel sözlerle küsen arkadaşlarını barıştırdı.', 'Tatlı dil yılanı deliğinden çıkarır.']];
const DEYIM = [['Öğretmen konuşurken bütün sınıf ona kulak verdi.', 'kulak vermek', 'dikkatle dinlemek'], ['Yarınki geziyi düşündükçe içi içine sığmıyordu.', 'içi içine sığmamak', 'çok heyecanlanmak'],
  ['Kara bulutlar toplandı, yağmurun eli kulağında.', 'eli kulağında olmak', 'çok yakında olacak olmak'], ['Mahalleli el ele verip parkı temizledi.', 'el ele vermek', 'birlikte çalışmak'],
  ['Annem markete giderken kardeşime göz kulak olmamı istedi.', 'göz kulak olmak', 'korumak, gözetmek'], ['Sahneye çıkınca heyecandan dili tutuldu.', 'dili tutulmak', 'şaşırıp konuşamamak'],
  ['Kardeşim sebze yemeğine burun kıvırdı.', 'burun kıvırmak', 'beğenmemek'], ['Babam gazeteye şöyle bir göz attı.', 'göz atmak', 'kısaca bakmak']];
YER.efes = {
  id: 'efes', ad: 'Efes Kütüphanesi', ders: 'Türkçe', beceri: 'Gerçek, mecaz, terim anlam; atasözü; deyim', ikon: '📜', renk: '#7048e8', harita: { x: 150, y: 400 },
  hikaye: 'Kütüphaneci Baykuş eski kitaplardan cümleler okuyor. Sözcüğün hangi anlamda kullanıldığını bul, duruma uygun atasözünü ve deyimin anlamını seç.',
  seviyeler: [['Anlamı bul', 'Gerçek, mecaz, terim.'], ['Atasözü seç', 'Durumu anlatan atasözü.'], ['Deyimin anlamı', 'Cümleden anlamı çıkar.']],
  bina(){ return yakinBina('efes', '📜', '#7048e8'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('efes', '#fff3d6', '#e6d3ab'), kar = KAR('baykus-kutuphaneci', 180, 1110, 700);
    if (lvl === 0) { const [c, s, t, ac] = (AKTIF.e1 || (AKTIF.e1 = shuffle(ANLAM).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, c, s, `${c} Bu cümlede “${s}” sözcüğü hangi anlamda kullanılmış?`, ['Gerçek', 'Mecaz', 'Terim'], t, `<b>${esc(s)}</b>: ${t.toLocaleLowerCase('tr')} anlam<small>${esc(ac)}</small>`,
        o => o === 'Terim' ? 'Terim anlam bir bilim ya da ders alanına özgüdür. Burada öyle mi?' : t === 'Terim' ? 'Bu sözcük bir derste özel anlamıyla kullanılmış.' : t === 'Mecaz' ? 'Sözcük burada kendi anlamında değil. Gerçekten dokunulabilir ya da ölçülebilir mi?' : 'Sözcük burada kendi anlamında kullanılmış.'); }
    else if (lvl === 1) { const [d, a] = (AKTIF.e2 || (AKTIF.e2 = shuffle(ATA).slice(0, N_GOREV)))[k], yan = shuffle(ATA.filter(x => x[1] !== a)).slice(0, 2).map(x => x[1]);
      tekSoru(ctx, arka, kar, d, null, `${d} Bu durumu en iyi hangi atasözü anlatır?`, [a, ...yan], a, `<b>${esc(a)}</b>`, 'Durumda ne oldu? Atasözünün öğüdü bu durumla örtüşüyor mu?', 200); }
    else { const [c, dy, an] = (AKTIF.e3 || (AKTIF.e3 = shuffle(DEYIM).slice(0, N_GOREV)))[k], yan = shuffle(DEYIM.filter(x => x[1] !== dy)).slice(0, 2).map(x => x[2]);
      tekSoru(ctx, arka, kar, c, dy.split(' ')[0], `${c} Bu cümledeki “${dy}” deyimi hangi anlamda kullanılmış?`, [an, ...yan], an, `<b>${esc(dy)}</b><small>${esc(an)}</small>`, 'Cümlenin geri kalanına bak. Kişi ne yapıyor, ne hissediyor?'); }
  },
};

/* ===================== 6) SAFRANBOLU MATBAASI: noktalama, yazım, olay sıralama ===================== */
const NOKTA = [['Kitabını getirdin mi', '?', 'Soru soran cümlenin sonuna soru işareti konur.'], ['Eyvah, süt taştı', '!', 'Şaşkınlık ve korku bildiren cümlenin sonuna ünlem konur.'],
  ['Pazardan elma, armut ve kiraz aldık', '.', 'Bildiren cümlenin sonuna nokta konur.'], ['Ne güzel bir gün', '!', 'Sevinç bildiren cümlenin sonuna ünlem konur.'],
  ['Okul saat kaçta başlıyor', '?', 'Soru soran cümlenin sonuna soru işareti konur.'], ['Atatürk 1881 yılında Selanik\'te doğdu', '.', 'Bildiren cümlenin sonuna nokta konur.'],
  ['Dikkat et, yer kaygan', '!', 'Uyarı bildiren cümlenin sonuna ünlem konur.'], ['Hangi kitabı okumak istersin', '?', 'Soru soran cümlenin sonuna soru işareti konur.']];
const IS = { '.': 'Nokta', '?': 'Soru işareti', '!': 'Ünlem işareti' };
const YAZIM = [['Yazın Antalya\'ya gideceğiz.', 'Yazın antalya\'ya gideceğiz.', 'Şehir adları büyük harfle başlar.'], ['Ben de seninle geleceğim.', 'Bende seninle geleceğim.', '"de" bağlacı ayrı yazılır.'],
  ['Bu kitabı okudun mu?', 'Bu kitabı okudunmu?', 'Soru eki "mi" ayrı yazılır.'], ['Evdeki kedi uyuyor.', 'Evde ki kedi uyuyor.', '"-ki" eki bitişik yazılır.'],
  ['Kitap masada duruyor.', 'Kitap masa da duruyor.', 'Yer bildiren "-da" eki bitişik yazılır.'], ['Mustafa Kemal Samsun\'a çıktı.', 'Mustafa kemal Samsun\'a çıktı.', 'Kişi adları büyük harfle başlar.'],
  ['Duydum ki yarın tatilmiş.', 'Duydumki yarın tatilmiş.', '"ki" bağlacı ayrı yazılır.'], ['Ali\'nin kalemi kırıldı.', 'Alinin kalemi kırıldı.', 'Özel adlara gelen ekler kesme işaretiyle ayrılır.']];
const SIRA = [['Defne tohumları saksıya ekti.', 'Tohumları her gün suladı.', 'Bir hafta sonra küçük filizler çıktı.', 'Filizler büyüyüp çiçek açtı.'],
  ['Kaan sabah erkenden uyandı.', 'Kahvaltısını yapıp çantasını hazırladı.', 'Servise binip okula gitti.', 'Derste öğretmenini dinledi.'],
  ['Elif kütüphaneden bir kitap seçti.', 'Kitabı evde okudu.', 'Okuduklarını defterine yazdı.', 'Kitabı süresi dolmadan geri götürdü.'],
  ['Ayşe Nine hamuru yoğurdu.', 'Hamuru biraz bekletti.', 'Hamurdan simitler yaptı.', 'Simitleri fırında pişirdi.'],
  ['Mert uçurtmasının parçalarını topladı.', 'Çıtaları ipe bağladı.', 'Kâğıdı çıtalara yapıştırdı.', 'Uçurtmayı rüzgârlı bir günde uçurdu.'],
  ['Zeynep yere düşmüş bir cüzdan buldu.', 'İçindeki kimlik kartına baktı.', 'Cüzdanı karakola götürdü.', 'Cüzdanın sahibi ona teşekkür etti.']];
YER.safranbolu = {
  id: 'safranbolu', ad: 'Safranbolu Matbaası', ders: 'Türkçe', beceri: 'Noktalama, yazım, olay sıralama', ikon: '🖨️', renk: '#c2255c', harita: { x: 470, y: 205 },
  hikaye: 'Matbaacı Kirpi yarınki gazeteyi basacak. Eksik işaretleri koy, doğru yazılmış cümleyi seç, karışan olayları sıraya diz.',
  seviyeler: [['İşareti koy', 'Nokta, soru, ünlem.'], ['Doğru yazım', 'Büyük harf, de/da, ki, mi.'], ['Olayları sırala', 'Önce ne oldu?']],
  bina(){ return yakinBina('safranbolu', '🖨️', '#c2255c'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('safranbolu', '#f8ecd7', '#c9a46e'), kar = KAR('kirpi-matbaaci', 170, 1110, 700);
    if (lvl === 0) { const [c, i, ac] = (AKTIF.s1 || (AKTIF.s1 = shuffle(NOKTA).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, c + ' ▢', null, `Gazetedeki cümlenin sonundaki işaret silinmiş: ${c}. Sonuna hangi işaret gelmeli?`, ['.', '?', '!'].map(x => `${x}  ${IS[x]}`), `${i}  ${IS[i]}`, `${esc(c)}<b>${i}</b><small>${esc(ac)}</small>`,
        () => i === '?' ? 'Bu cümle bir şey soruyor mu?' : i === '!' ? 'Bu cümlede güçlü bir duygu ya da uyarı var mı?' : 'Bu cümle bir bilgi veriyor.'); }
    else if (lvl === 1) { const [d, y, ac] = (AKTIF.s2 || (AKTIF.s2 = shuffle(YAZIM).slice(0, N_GOREV)))[k], l = shuffle([{ t: d, ok: true }, { t: y }]);
      sv.innerHTML = arka + l.map((o, i) => `<g class="yz" data-i="${i}" transform="translate(600 ${300 + i * 180})" style="cursor:pointer"><rect x="-460" y="-60" width="920" height="120" rx="20" fill="#fffdf6" stroke="#c2255c" stroke-width="4"/><text y="14" text-anchor="middle" class="ttkb" font-size="${sigdir(o.t, 42, 880)}">${kes(o.t)}</text></g>`).join('') + kar;
      setInstr(k === 0 ? 'İki cümleden biri doğru yazılmış. Doğru yazılmış cümleye dokun.' : 'Doğru yazılmış cümleye dokun.');
      sv.querySelectorAll('.yz').forEach(g => g.addEventListener('click', () => { if (KILIT) return; if (l[+g.dataset.i].ok) ctx.dogru('Evet! Doğru yazım.', `${kes(d)}<small>${esc(ac)}</small>`, 3000, 'sag'); else { salla(g); ctx.yanlis('Büyük harflere, bitişik ve ayrı yazılan eklere, kesme işaretine dikkat et.'); } }));
      if (window.__TEST) window.__coz = () => sv.querySelector(`.yz[data-i="${l.findIndex(o => o.ok)}"]`).dispatchEvent(new Event('click')); }
    else { const olay = (AKTIF.s3 || (AKTIF.s3 = shuffle(SIRA)))[k], kar2 = shuffle(olay.map((t, i) => ({ t, i })));
      sv.innerHTML = arka + kar2.map((o, j) => `<g class="ol" data-i="${o.i}" data-nx="-430" data-ny="0" transform="translate(560 ${190 + j * 120})" style="cursor:pointer"><rect x="-470" y="-46" width="940" height="92" rx="18" fill="#fffdf6" stroke="#c2255c" stroke-width="4"/><text x="-400" y="12" class="ttkb" font-size="${sigdir(o.t, 34, 820)}">${esc(o.t)}</text></g>`).join('') + kar;
      setInstr(k === 0 ? 'Gazetedeki haberin cümleleri karışmış. Olaylara oluş sırasıyla dokun: önce ilk olan.' : 'Olaylara oluş sırasıyla dokun.');
      siraDokun('.ol', (sec, sifirla) => { if (sec.every((v, j) => v === j)) ctx.dogru('Evet! Olaylar doğru sırada.', `<b>Doğru sıra</b><small style="text-align:left">${olay.map((t, j) => `${j + 1}. ${esc(t)}`).join('<br>')}</small>`, 3600, 'sag'); else { ctx.yanlis('Sıra doğru değil. Hangisi önce olmalı? Bir olay olmadan öbürü olabilir mi, düşün.'); zaman(sifirla, 900); } });
      if (window.__TEST) window.__coz = () => [0, 1, 2, 3].forEach(i => sv.querySelector(`.ol[data-i="${i}"]`).dispatchEvent(new Event('click'))); }
  },
};

/* ===================== 7) PAMUKKALE LABORATUVARI: hâl değişimi, karışım ayırma, besin içerikleri ===================== */
const HAL = [['Dondurucuya konan meyve suyu buz oldu.', 'Donma', 'Sıvı ısı vererek katı hâle geçti.'], ['Güneşte bırakılan buz eridi.', 'Erime', 'Katı ısı alarak sıvı hâle geçti.'],
  ['Islak çamaşırlar güneşte kurudu.', 'Buharlaşma', 'Sıvı ısı alarak gaz hâline geçti.'], ['Soğuk su şişesinin dışında su damlaları belirdi.', 'Yoğuşma', 'Havadaki su buharı ısı vererek sıvı oldu.'],
  ['Tavadaki tereyağı ısınınca sıvılaştı.', 'Erime', 'Katı ısı alarak sıvı hâle geçti.'], ['Kaynayan çaydanlıktan buhar yükseldi.', 'Buharlaşma', 'Sıvı ısı alarak gaz hâline geçti.'],
  ['Kışın göletin yüzeyi buz tuttu.', 'Donma', 'Sıvı ısı vererek katı hâle geçti.'], ['Banyonun aynası sıcak duştan sonra buğulandı.', 'Yoğuşma', 'Su buharı soğuk yüzeyde sıvıya döndü.']];
const AYIR = [['demir tozu ile kum', 'Mıknatısla', 'Mıknatıs demir tozunu çeker, kum kalır.'], ['çakıl ile kum', 'Eleme', 'İnce kum elekten geçer, iri çakıl kalır.'], ['çamurlu su', 'Süzme', 'Su süzgeç kâğıdından geçer, toprak kâğıtta kalır.'],
  ['toplu iğne ile boncuk', 'Mıknatısla', 'Mıknatıs iğneleri çeker.'], ['un ile ceviz kırıntısı', 'Eleme', 'İnce un geçer, iri parçalar kalır.'], ['kum ile su', 'Süzme', 'Su süzgeçten geçer, kum kalır.'], ['pirinç içindeki birkaç taş', 'Elle ayıklama', 'Az sayıda, iri ve göze görünen taneler elle ayrılır.']];
const BESIN = [['ekmek', 'Karbonhidrat'], ['patates', 'Karbonhidrat'], ['yumurta', 'Protein'], ['et', 'Protein'], ['zeytin', 'Yağ'], ['ceviz', 'Yağ'], ['limon', 'Vitamin'], ['mandalina', 'Vitamin'], ['sut', 'Protein'], ['muz', 'Karbonhidrat']];
const BESIN_AD = { sut: 'süt' };
YER.pamukkale = {
  id: 'pamukkale', ad: 'Pamukkale Laboratuvarı', ders: 'Fen Bilimleri', beceri: 'Hâl değişimi, karışım ayırma, besinler', ikon: '🧪', renk: '#1098ad', harita: { x: 310, y: 470 },
  hikaye: 'Bilim insanı Van Kedisi travertenlerin yanındaki laboratuvarda deney yapıyor. Hâl değişimlerini adlandır, karışımları ayır, besinleri içeriğine göre sınıflandır.',
  seviyeler: [['Hâl değişimi', 'Erime, donma, buharlaşma, yoğuşma.'], ['Karışımı ayır', 'Eleme, süzme, mıknatıs.'], ['Besin dedektifi', 'Besin içerikleri.']],
  bina(){ return yakinBina('pamukkale', '🧪', '#1098ad'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('pamukkale', '#e3fafc', '#c5e8ee'), kar = KAR('van-kedisi-bilimci', 180, 1110, 700);
    if (lvl === 0) { const [c, h, ac] = (AKTIF.p1 || (AKTIF.p1 = shuffle(HAL).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, c, null, `${c} Burada hangi hâl değişimi oldu?`, ['Erime', 'Donma', 'Buharlaşma', 'Yoğuşma'], h, `<b>${h}</b><small>${esc(ac)}</small>`, 'Madde önce hangi hâldeydi, sonra hangi hâle geçti? Isı mı aldı, ısı mı verdi?'); }
    else if (lvl === 1) { const [ka, y, ac] = (AKTIF.p2 || (AKTIF.p2 = shuffle(AYIR).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, `Karışım: ${ka}`, null, `Van Kedisi bu karışımı ayırmak istiyor: ${ka}. Hangi yöntemi kullanmalı?`, ['Mıknatısla', 'Eleme', 'Süzme', 'Elle ayıklama'], y, `<b>${y}</b><small>${esc(ac)}</small>`,
        o => o === 'Mıknatısla' ? 'Mıknatıs yalnız demir gibi maddeleri çeker. Bu karışımda var mı?' : o === 'Eleme' ? 'Eleme iri ve ince taneleri ayırır.' : o === 'Süzme' ? 'Süzme bir sıvının içindeki katıyı ayırır.' : 'Elle ayıklama az sayıdaki iri taneler içindir.'); }
    else { const [b, ic] = (AKTIF.p3 || (AKTIF.p3 = shuffle(BESIN).slice(0, N_GOREV)))[k], ad = BESIN_AD[b] || b;
      sv.innerHTML = arka + `<g transform="translate(560 330)"><circle r="150" fill="#fffdf6" stroke="#1098ad" stroke-width="6" opacity=".95"/>${RS(b, 210, 0, -6)}</g>` + etiket(ad, 560, 540, 36, '#1098ad') + kar;
      setInstr(`${BUYUK(ad)} en çok hangi besin içeriği bakımından zengindir?`);
      secT(['Karbonhidrat', 'Protein', 'Yağ', 'Vitamin'].map(t => ({ t, ok: t === ic })), () => ctx.dogru(`Evet! ${BUYUK(ad)}: ${ic.toLocaleLowerCase('tr')}.`, `<b>${esc(ad)}</b>: ${ic.toLocaleLowerCase('tr')}<small>${{ Karbonhidrat: 'Enerji verir.', Protein: 'Büyümemizi ve gelişmemizi sağlar.', Yağ: 'Enerji verir, vücudu ısıtır.', Vitamin: 'Hastalıklara karşı korur.' }[ic]}</small>`, 2800, 'sag'),
        () => ctx.yanlis('Bu besin vücudumuza en çok ne kazandırır: enerji mi, büyüme mi, koruma mı?'));
      if (window.__TEST) window.__coz = () => secTiklat(ic); }
  },
};

/* ===================== 8) KARADENİZ ATÖLYESİ: basit elektrik devresi, mıknatıs, ışık ve ses kirliliği ===================== */
const DEVRE = [[{ pil: 1, ampul: 1, dugme: 'kapali', kopuk: 0 }, true, 'Devre tamam ve düğme kapalı: elektrik akar.'], [{ pil: 1, ampul: 1, dugme: 'acik', kopuk: 0 }, false, 'Düğme açık: devre tamamlanmamış.'],
  [{ pil: 1, ampul: 1, dugme: 'kapali', kopuk: 1 }, false, 'Kablo kopuk: elektrik akamaz.'], [{ pil: 0, ampul: 1, dugme: 'kapali', kopuk: 0 }, false, 'Pil yok: elektrik kaynağı olmadan ampul yanmaz.'],
  [{ pil: 1, ampul: 1, dugme: 'yok', kopuk: 0 }, true, 'Pil, kablo ve ampul tam bir devre oluşturuyor.'], [{ pil: 1, ampul: 1, dugme: 'acik', kopuk: 1 }, false, 'Hem düğme açık hem kablo kopuk.']];
const devreSVG = (o, yanik) => { const kab = '#c92a2a', tel = o.kopuk ? 'M-220 110 L-220 -110 L220 -110 L220 110 L60 110 M20 110 L-220 110' : 'M-220 110 L-220 -110 L220 -110 L220 110 Z';
  const pilK = `<rect x="-26" y="-50" width="52" height="100" rx="10" fill="#f59f00" stroke="#7a4a26" stroke-width="3"/><rect x="-10" y="-62" width="20" height="14" fill="#7a4a26"/>`;
  const ampK = `<circle r="46" fill="${yanik ? '#ffe066' : '#f1f3f5'}" stroke="#495057" stroke-width="4"/><rect x="-18" y="40" width="36" height="22" fill="#868e96"/>`;
  return `<g transform="translate(560 420)"><rect x="-330" y="-190" width="660" height="380" rx="24" fill="#fffdf6" opacity=".95" stroke="#7a4a26" stroke-width="4"/>
    <path d="${tel}" fill="none" stroke="${kab}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <g transform="translate(-220 0)">${o.pil ? `<rect x="-40" y="-70" width="80" height="140" fill="#fffdf6"/>${yedekli(pilK, 'pil', 130)}` : `<rect x="-26" y="-50" width="52" height="100" rx="10" fill="#fffdf6" stroke="#adb5bd" stroke-width="3" stroke-dasharray="8 6"/>`}</g>
    <g transform="translate(0 -110)">${yanik ? '<circle r="80" fill="#ffe066" opacity=".4"/>' : ''}<rect x="-50" y="-60" width="100" height="100" fill="#fffdf6"/>${yedekli(ampK, yanik ? 'ampul-yanik' : 'ampul-sonuk', 130, 0, -10)}</g>
    ${o.dugme !== 'yok' ? `<g transform="translate(220 0)"><rect x="-30" y="-60" width="60" height="120" fill="#fffdf6"/><rect x="-24" y="-12" width="48" height="24" rx="6" fill="#adb5bd"/><circle cy="-50" r="7" fill="#343a40"/><circle cy="50" r="7" fill="#343a40"/><line x1="0" y1="50" x2="${o.dugme === 'kapali' ? 0 : 44}" y2="${o.dugme === 'kapali' ? -50 : -24}" stroke="#343a40" stroke-width="8" stroke-linecap="round"/></g>` : ''}
    ${o.kopuk ? '<g transform="translate(40 110)"><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#c92a2a" stroke-width="5"/></g>' : ''}</g>`; };
const MIKNA = [['demir çivi', true], ['ataş', true], ['makas', true], ['nikel para', true], ['plastik cetvel', false], ['tahta kaşık', false], ['alüminyum folyo', false], ['cam bilye', false], ['silgi', false], ['demir anahtar', true]];
const KIRLI = [['Gece sokak lambaları yukarıya, gökyüzüne doğru ışık saçıyor.', 'Lambaların ışığını yalnız yere yönlendirmek', ['Daha çok lamba takmak', 'Lambaları gün boyu açık bırakmak']],
  ['Kunduz atölyede çalışırken matkap çok yüksek ses çıkarıyor.', 'Kulak koruyucu takmak ve kapıyı kapatmak', ['Müziği de açmak', 'Pencereleri ardına kadar açmak']],
  ['Komşunun televizyonu gece yarısı çok yüksek sesle açık.', 'Kibarca sesi kısmasını rica etmek', ['Kendi televizyonunu daha yüksek açmak', 'Kapıyı yumrukla çalmak']],
  ['Boş sınıfta bütün lambalar yanık kalmış.', 'Çıkarken lambaları kapatmak', ['Perdeleri kapatmak', 'Bir lamba daha yakmak']],
  ['Okulun yanındaki yolda araçlar sürekli korna çalıyor.', 'Yolun kenarına ağaç dikmek ve korna uyarı levhası koymak', ['Okulun camlarını açık tutmak', 'Daha çok araç geçmesini sağlamak']],
  ['Evde gündüz bile bütün ışıklar açık.', 'Güneş ışığından yararlanıp gereksiz ışıkları kapatmak', ['Daha güçlü ampuller takmak', 'Perdeleri hep kapalı tutmak']]];
YER.karadeniz = {
  id: 'karadeniz', ad: 'Karadeniz Atölyesi', ders: 'Fen Bilimleri', beceri: 'Elektrik devresi, mıknatıs, ışık ve ses kirliliği', ikon: '💡', renk: '#2f9e44', harita: { x: 840, y: 250 },
  hikaye: 'Mühendis Kunduz çay bahçelerinin yanındaki atölyede çalışıyor. Devreye bak, ampul yanar mı bul; mıknatısı dene; ışık ve ses kirliliğine çözüm seç.',
  seviyeler: [['Ampul yanar mı?', 'Basit elektrik devresi.'], ['Mıknatıs çeker mi?', 'Mıknatısın çektiği maddeler.'], ['Çözüm bul', 'Işık ve ses kirliliği.']],
  bina(){ return yakinBina('karadeniz', '💡', '#2f9e44'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('karadeniz', '#e6fcf5', '#8fcf9f'), kar = KAR('kunduz-muhendis', 180, 1110, 700);
    if (lvl === 0) { const [o, y, ac] = (AKTIF.d1 || (AKTIF.d1 = shuffle(DEVRE)))[k];
      sv.innerHTML = arka + devreSVG(o, false) + kar;
      setInstr(k === 0 ? 'Kunduz bir devre kurdu. Pile, kablolara ve düğmeye bak. Ampul yanar mı?' : 'Bu devrede ampul yanar mı?');
      secT([{ t: 'Yanar', ok: y }, { t: 'Yanmaz', ok: !y }], () => { sv.innerHTML = arka + devreSVG(o, y) + kar; ctx.dogru(y ? 'Evet! Ampul yanar.' : 'Evet! Ampul yanmaz.', `<b>${y ? 'Yanar' : 'Yanmaz'}</b><small>${esc(ac)}</small>`, 3000, 'sag'); },
        () => ctx.yanlis(y ? 'Pil var mı, kablolar bağlı mı, düğme kapalı mı? Hepsine bak.' : 'Devrede bir eksik ya da açıklık var. Pil, kablo ve düğmeyi kontrol et.'));
      if (window.__TEST) window.__coz = () => secTiklat(y ? 'Yanar' : 'Yanmaz'); }
    else if (lvl === 1) { const [n, c] = (AKTIF.d2 || (AKTIF.d2 = shuffle(MIKNA).slice(0, N_GOREV)))[k];
      sv.innerHTML = arka + `<g transform="translate(420 380)">${NES('miknatis', 200, 0, 0, 'oyun3/r/miknatis.webp')}</g>` + etiket(n, 720, 380, 40, '#2f9e44') + kar;
      setInstr(`Kunduz mıknatısı ${n} yanına yaklaştırdı. Mıknatıs çeker mi?`);
      secT([{ t: 'Çeker', ok: c }, { t: 'Çekmez', ok: !c }], () => ctx.dogru(c ? `Evet! Mıknatıs ${n} çeker.` : `Evet! Mıknatıs ${n} çekmez.`, `<b>${esc(n)}</b>: ${c ? 'çeker' : 'çekmez'}<small>Mıknatıs demir, nikel ve kobalt içeren maddeleri çeker.</small>`, 2800, 'sag'),
        () => ctx.yanlis('Bu nesne neden yapılmış? Mıknatıs yalnız demir, nikel ve kobalt içerenleri çeker.'));
      if (window.__TEST) window.__coz = () => secTiklat(c ? 'Çeker' : 'Çekmez'); }
    else { const [d, dg, yan] = (AKTIF.d3 || (AKTIF.d3 = shuffle(KIRLI)))[k];
      tekSoru(ctx, arka, kar, d, null, `${d} En uygun çözüm hangisi?`, [dg, ...yan], dg, `<b>${esc(dg)}</b><small>Işık ve ses kirliliği canlıların sağlığını ve dinlenmesini bozar.</small>`, 'Bu çözüm kirliliği azaltıyor mu, yoksa artırıyor mu?', 200); }
  },
};
