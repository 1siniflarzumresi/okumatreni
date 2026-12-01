// Balon Yolculuğu — Sosyal Bilgiler durakları: Ankara Zaman Şeridi, Erzurum Harita Odası
"use strict";
/* ===================== 9) ANKARA ZAMAN ŞERİDİ: kronoloji, hak-sorumluluk, ihtiyaç-istek ===================== */
const ZAMAN = [[['Mustafa Kemal Samsun\'a çıktı.', '1919'], ['Türkiye Büyük Millet Meclisi açıldı.', '1920'], ['Büyük Taarruz ile zafer kazanıldı.', '1922'], ['Cumhuriyet ilan edildi.', '1923']],
  [['Atatürk Selanik\'te doğdu.', '1881'], ['Askerî okulu bitirdi.', '1905'], ['Samsun\'a çıkıp Millî Mücadele\'yi başlattı.', '1919'], ['Cumhuriyet\'in ilk cumhurbaşkanı oldu.', '1923']],
  [['Elif doğdu.', '2017'], ['Elif yürümeye başladı.', '2018'], ['Elif okula başladı.', '2023'], ['Elif 4. sınıfa geçti.', '2026']],
  [['Dedem doğdu.', '1960'], ['Annem doğdu.', '1988'], ['Ben doğdum.', '2017'], ['Kardeşim doğdu.', '2021']],
  [['İnsanlar mektupla haberleşiyordu.', 'çok eskiden'], ['Telgraf kullanılmaya başlandı.', 'eskiden'], ['Evlere telefon geldi.', 'yakın geçmişte'], ['Akıllı telefonlarla görüntülü konuşuyoruz.', 'bugün']],
  [['İnsanlar at arabasıyla yolculuk ediyordu.', 'çok eskiden'], ['Buharlı trenler çalışmaya başladı.', 'eskiden'], ['Otomobiller yaygınlaştı.', 'yakın geçmişte'], ['Hızlı trenle şehirler arası yolculuk yapıyoruz.', 'bugün']]];
const HAK = [['Okula gidip eğitim almak', 'Hak'], ['Ödevlerini zamanında yapmak', 'Sorumluluk'], ['Oyun oynamak ve dinlenmek', 'Hak'], ['Sınıf eşyalarını özenle kullanmak', 'Sorumluluk'],
  ['Hastalanınca sağlık hizmeti almak', 'Hak'], ['Trafik kurallarına uymak', 'Sorumluluk'], ['Düşüncelerini söyleyebilmek', 'Hak'], ['Başkalarının haklarına saygı göstermek', 'Sorumluluk'], ['Bir adı ve kimliği olmak', 'Hak'], ['Çöplerini çöp kutusuna atmak', 'Sorumluluk']];
const ISTEK = [['Montu küçülen Kaan için kışlık mont', 'İhtiyaç'], ['Arkadaşında gördüğü pahalı oyuncak', 'İstek'], ['Sıcak bir günde içme suyu', 'İhtiyaç'], ['Ayakkabısı yeni olan Ece için markalı ayakkabı', 'İstek'],
  ['Defteri biten Mert için yeni defter', 'İhtiyaç'], ['Yeni çıkan bilgisayar oyunu', 'İstek'], ['Hastalanan Zeynep için doktorun yazdığı ilaç', 'İhtiyaç'], ['Odasında üç topu olan Emir için dördüncü top', 'İstek']];
YER.ankara = {
  id: 'ankara', ad: 'Ankara Zaman Şeridi', ders: 'Sosyal Bilgiler', beceri: 'Kronoloji, haklar ve sorumluluklar, ihtiyaç ve istek', ikon: '🏛️', renk: '#c92a2a', harita: { x: 445, y: 350 },
  hikaye: 'Tarihçi Ankara Keçisi müzede bir zaman şeridi hazırlıyor. Olayları oluş sırasına diz, hakları ve sorumlulukları ayır, ihtiyaçları isteklerden ayırt et.',
  seviyeler: [['Zaman şeridi', 'Olayları sırala.'], ['Hak mı, sorumluluk mu?', 'Haklarımız ve görevlerimiz.'], ['İhtiyaç mı, istek mi?', 'Bilinçli seçim.']],
  bina(){ return yakinBina('ankara', '🏛️', '#c92a2a'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('ankara', '#f8f0e3', '#d9c7a7'), kar = KAR('keci-tarihci', 180, 1110, 700);
    if (lvl === 0) { const olay = (AKTIF.a1 || (AKTIF.a1 = shuffle(ZAMAN)))[k], kar2 = shuffle(olay.map((o, i) => ({ t: o[0], i })));
      sv.innerHTML = arka + `<line x1="120" y1="660" x2="1000" y2="660" stroke="#c92a2a" stroke-width="8" stroke-linecap="round"/><path d="M1000 640 L1040 660 L1000 680 Z" fill="#c92a2a"/><text x="120" y="700" class="ttkb" font-size="22" fill="#7a1f1f">geçmiş</text><text x="1000" y="700" text-anchor="end" class="ttkb" font-size="22" fill="#7a1f1f">bugün</text>` +
        kar2.map((o, j) => `<g class="ol" data-i="${o.i}" data-nx="-430" data-ny="0" transform="translate(560 ${170 + j * 115})" style="cursor:pointer"><rect x="-470" y="-44" width="940" height="88" rx="18" fill="#fffdf6" stroke="#c92a2a" stroke-width="4"/><text x="-400" y="12" class="ttkb" font-size="${sigdir(o.t, 34, 820)}">${kes(o.t)}</text></g>`).join('') + kar;
      setInstr(k === 0 ? 'Tarihçi Keçi olay kartlarını karıştırdı. Olaylara oluş sırasıyla dokun: önce en eski olan.' : 'Olaylara en eskiden en yeniye doğru dokun.');
      siraDokun('.ol', (sec, sifirla) => { if (sec.every((v, j) => v === j)) ctx.dogru('Evet! Zaman şeridi doğru.', `<b>Zaman şeridi</b><small style="text-align:left">${olay.map(([t, y]) => `${esc(y)}: ${kes(t)}`).join('<br>')}</small>`, 3800, 'sag'); else { ctx.yanlis('Sıra doğru değil. Hangisi daha önce olmuş olmalı? Bir olay olmadan öbürü olabilir mi, düşün.'); zaman(sifirla, 900); } });
      if (window.__TEST) window.__coz = () => [0, 1, 2, 3].forEach(i => sv.querySelector(`.ol[data-i="${i}"]`).dispatchEvent(new Event('click'))); }
    else if (lvl === 1) { const [t, c] = (AKTIF.a2 || (AKTIF.a2 = shuffle(HAK).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, t, null, `${t}. Bu bir hak mı, yoksa sorumluluk mu?`, ['Hak', 'Sorumluluk'], c, `<b>${c}</b><small>${c === 'Hak' ? 'Hak: sahip olduğumuz, bize tanınan şeylerdir.' : 'Sorumluluk: yerine getirmemiz gereken görevlerdir.'}</small>`, c === 'Hak' ? 'Bu, bize tanınan bir şey mi, yoksa bizim yapmamız gereken bir görev mi?' : 'Bu, bizim yapmamız gereken bir görev değil mi?', 250); }
    else { const [t, c] = (AKTIF.a3 || (AKTIF.a3 = shuffle(ISTEK).slice(0, N_GOREV)))[k];
      tekSoru(ctx, arka, kar, t, null, `${t}. Bu bir ihtiyaç mı, yoksa istek mi?`, ['İhtiyaç', 'İstek'], c, `<b>${c}</b><small>${c === 'İhtiyaç' ? 'İhtiyaç: yaşamak ve sağlıklı olmak için gereklidir.' : 'İstek: olmasa da yaşamımızı sürdürebiliriz.'}</small>`, 'Bu olmadan sağlıklı yaşayabilir miyiz? Gerçekten gerekli mi?', 250); }
  },
};

/* ===================== 10) ERZURUM HARİTA ODASI: ana ve ara yönler, yeryüzü şekilleri, afetler ===================== */
const YON = [['Kuzey', 0, -1], ['Kuzeydoğu', 1, -1], ['Doğu', 1, 0], ['Güneydoğu', 1, 1], ['Güney', 0, 1], ['Güneybatı', -1, 1], ['Batı', -1, 0], ['Kuzeybatı', -1, -1]];
const YER_AD = [['cami', 'cami'], ['ev', 'ev'], ['kopru', 'köprü'], ['dag', 'dağ'], ['agac', 'ağaç'], ['cadir', 'çadır'], ['garaj', 'garaj'], ['cicek', 'çiçek bahçesi']];
const SEKIL = [['Kartal haritada alçak, düz ve geniş bir yer işaretledi. Burada buğday tarlaları var.', 'Ova'], ['Kartal yüksekte olduğu hâlde düz ve geniş bir yer işaretledi. Akarsular yer yer yarmış.', 'Plato'],
  ['Kartal iki yamaç arasında, akarsuyun açtığı uzun bir çukur işaretledi.', 'Vadi'], ['Kartal üç tarafı denizle çevrili bir kara parçası işaretledi.', 'Yarımada'],
  ['Kartal denizin karanın içine doğru sokulduğu bir yer işaretledi.', 'Körfez'], ['Kartal dört tarafı suyla çevrili bir kara parçası işaretledi.', 'Ada']];
const AFET = [['Derste deprem başladı.', 'Sıranın yanına çök, başını koru, tutun.', ['Pencereye koş.', 'Merdivenlerden aşağı koş.']], ['Köyünüze sel uyarısı geldi.', 'Ailece yüksek ve güvenli bir yere çıkın.', ['Dereyi izlemeye gidin.', 'Bodrum katına inin.']],
  ['Binada yangın çıktı, koridorda duman var.', 'Eğilerek ve ağzını kapatarak çıkışa yürü.', ['Asansöre bin.', 'Dolaba saklan.']], ['Deprem bitti, sarsıntı durdu.', 'Sakin bir şekilde toplanma alanına git.', ['Hemen eve dönüp eşya al.', 'Binanın içinde bekle.']],
  ['Ailen afet çantası hazırlıyor.', 'Su, el feneri ve ilk yardım malzemesi koy.', ['Oyun konsolu koy.', 'Ağır kitaplar koy.']], ['Karla kaplı dağda çığ uyarı levhası var.', 'Levhaya uyup güvenli yoldan git.', ['Yamaçta yüksek sesle oyna.', 'Yalnız başına tırman.']]];
YER.erzurum = {
  id: 'erzurum', ad: 'Erzurum Harita Odası', ders: 'Sosyal Bilgiler', beceri: 'Yönler, yeryüzü şekilleri, afetler', ikon: '🧭', renk: '#5c7cfa', harita: { x: 1084, y: 225 },
  hikaye: 'Haritacı Kartal kaledeki harita odasında çalışıyor. Pusulayla yön bul, haritadaki yeryüzü şekillerini tanı, afetlerde doğru davranışı seç.',
  seviyeler: [['Yön bul', 'Ana ve ara yönler.'], ['Yeryüzü şekli', 'Ova, plato, vadi, yarımada, körfez, ada.'], ['Afete hazırım', 'Doğru davranış.']],
  bina(){ return yakinBina('erzurum', '🧭', '#5c7cfa'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('erzurum', '#edf2ff', '#b0a48a'), kar = KAR('kartal-haritaci', 180, 1110, 700);
    if (lvl === 0) { const yer = AKTIF.y1 || (AKTIF.y1 = shuffle(YER_AD)), sorul = (AKTIF.y1s || (AKTIF.y1s = shuffle(YON.map((_, i) => i)).slice(0, N_GOREV)))[k], [yAd] = YON[sorul], [rs, ad] = yer[sorul], ara = yAd.length > 5;
      const P = (dx, dy) => [500 + dx * 170, 400 + dy * 150];
      sv.innerHTML = arka + `<rect x="300" y="215" width="400" height="370" rx="20" fill="#f8f1dd" stroke="#8a6d3b" stroke-width="5" opacity=".97"/><g transform="translate(500 400)">${RS('kale', 120)}</g>` +
        YON.map(([, dx, dy], i) => { const [x, y] = P(dx, dy); return `<g transform="translate(${x} ${y})"><circle r="52" fill="#fff" stroke="#8a6d3b" stroke-width="3"/>${RS(yer[i][0], 84)}</g>`; }).join('') +
        `<g transform="translate(880 250)"><circle r="90" fill="#fffdf6" stroke="#5c7cfa" stroke-width="4"/>${YON.map(([n, dx, dy]) => { const a = Math.atan2(dy, dx), r = n.length > 5 ? 62 : 70; return `<text x="${Math.cos(a) * r}" y="${Math.sin(a) * r + 8}" text-anchor="middle" class="ttkb" font-size="${n.length > 5 ? 15 : 22}" fill="${n === 'Kuzey' ? '#c92a2a' : '#1d4e89'}">${n.length > 5 ? n.replace('Kuzey', 'K').replace('Güney', 'G').replace('doğu', 'D').replace('batı', 'B') : n[0]}</text>`; }).join('')}<path d="M0 -40 L10 0 L0 40 L-10 0 Z" fill="#c92a2a"/></g>` + kar;
      setInstr(k === 0 ? `Haritanın ortasında kale var. Pusulada K kuzey, D doğu, G güney, B batı. Kalenin ${yAd.toLocaleLowerCase('tr')} yönünde ne var?` : `Kalenin ${yAd.toLocaleLowerCase('tr')} yönünde ne var?`);
      const yan = shuffle(YON.map((_, i) => i).filter(i => i !== sorul)).slice(0, 2).map(i => yer[i][1]);
      secT([{ t: ad, ok: true }, ...yan.map(t => ({ t }))], () => ctx.dogru(`Evet! ${BUYUK(ad)}.`, `<b>${esc(yAd)}</b>: ${esc(ad)}<small>${ara ? 'Ara yönler iki ana yönün arasındadır.' : 'Ana yönler: kuzey, güney, doğu, batı.'}</small>`, 2800, 'sag'),
        () => ctx.yanlis(ara ? `${yAd} iki ana yönün arasındadır. Önce ${yAd.startsWith('Kuzey') ? 'kuzeyi' : 'güneyi'} bul, sonra ${yAd.endsWith('doğu') ? 'doğuya' : 'batıya'} doğru bak.` : 'Pusulaya bak. Kuzey yukarıda.'));
      if (window.__TEST) window.__coz = () => secTiklat(ad); }
    else if (lvl === 1) { const [d, s] = (AKTIF.y2 || (AKTIF.y2 = shuffle(SEKIL)))[k], yan = shuffle(SEKIL.filter(x => x[1] !== s)).slice(0, 3).map(x => x[1]);
      tekSoru(ctx, arka, kar, d, null, `${d} Bu yeryüzü şekli hangisidir?`, [s, ...yan], s, `<b>${s}</b>`, 'Yükseklik mi, düzlük mü, su ile çevrili mi? Tanıma dikkatle bak.', 220); }
    else { const [d, dg, yan] = (AKTIF.y3 || (AKTIF.y3 = shuffle(AFET)))[k];
      tekSoru(ctx, arka, kar, d, null, `${d} Ne yapmalısın?`, [dg, ...yan], dg, `<b>${esc(dg)}</b><small>Afetlerde sakin kalıp güvenli davranışı seçmek hayat kurtarır.</small>`, 'Bu davranış seni ve çevreni güvende tutar mı?', 230); }
  },
};
