// Kâşif Adası (3. sınıf): motor.js'ten ÖNCE yüklenir. Harita arka planı, maskot ve yapım aşamasındaki yerler.
"use strict";
window.DUNYA = {
  ad: 'Kâşif Adası', kapak: 'oyun3/kapak/', kayit: 'ka3_ilerleme',
  giris: 'Kâşif Adası\'na hoş geldin. Adada keşfedilecek çok yer var. Bir yere dokun.',
  yakinda: [],
  // Harita: el boyaması ada görseli (oyun3/s/harita.webp, 1376x768). Yer konumları görseldeki boş alanlara göre.
  // 2. Mercan Adası, 3. Yunus Adası: kendi haritaları (2000x1125 çizim; Mercan x = -501 + px·0,958, y = -105 + py·0,958; Yunus x = -183 + px·0,76, y = -40 + py·0,76)
  sayfalar: ['Kâşif Adası', 'Mercan Adası', 'Yunus Adası'], sayfaX: [370, 1020],
  arka: n => `<defs><linearGradient id="hrK"><stop offset="0" stop-color="#f0deb8" stop-opacity="0"/><stop offset="1" stop-color="#f0deb8"/></linearGradient></defs><rect x="-3000" y="-400" width="7200" height="1600" fill="${n === 1 ? '#5fb3b5' : '#f0deb8'}"/>` + (n === 2 ? `<image href="oyun3/s/mercan.webp" x="-501" y="-105" width="1916" height="1078"/><rect x="1345" y="-110" width="71" height="1090" fill="url(#hrK)"/><rect x="431" y="-110" width="71" height="1090" transform="scale(-1 1)" fill="url(#hrK)"/><image href="oyun3/r/bina-kulube.webp" x="258" y="122" width="96" height="96"/>` : n === 3 ? `<image href="oyun3/s/yunus.webp" x="-183" y="-40" width="1520" height="855"/><rect x="1267" y="-110" width="71" height="1090" fill="url(#hrK)"/><rect x="113" y="-110" width="71" height="1090" transform="scale(-1 1)" fill="url(#hrK)"/>`
    : `<image href="oyun3/s/harita.webp" x="-80" y="0" width="1360" height="760" preserveAspectRatio="xMidYMid slice"/>`),
  maskot: () => SAYFA === 1 ? `<image href="oyun3/r/kaptan-papagan.webp" x="-10" y="560" width="190" height="190"/>` : SAYFA === 2 ? `<image href="oyun3/r/kaptan-ordek.webp" x="0" y="580" width="170" height="170"/>` : `<image href="oyun4/k/marti-kaptan.webp" x="0" y="580" width="170" height="170"/>`,
};
