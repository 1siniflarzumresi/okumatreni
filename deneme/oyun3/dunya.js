// Kâşif Adası (3. sınıf): motor.js'ten ÖNCE yüklenir. Harita arka planı, maskot ve yapım aşamasındaki yerler.
"use strict";
window.DUNYA = {
  ad: 'Kâşif Adası', kapak: 'oyun3/kapak/', kayit: 'ka3_ilerleme',
  giris: 'Kâşif Adası\'na hoş geldin. Adada keşfedilecek çok yer var. Bir yere dokun.',
  yakinda: [],
  // Harita: el boyaması ada görseli (oyun3/s/harita.webp, 1376x768). Yer konumları görseldeki boş alanlara göre.
  // 2. ve 3. sayfa şimdilik aynı haritanın aynalanmış / renklendirilmiş hâli (geçici; kendi çizimleri gelecek)
  sayfalar: ['Kâşif Adası', 'Mercan Adası', 'Yunus Adası'], sayfaX: [370, 1020],
  arka: (n) => `<rect x="-3000" y="-400" width="7200" height="1600" fill="${n === 3 ? '#6aa9cf' : '#5fb3b5'}"/><g${n === 2 ? ' transform="translate(1200 0) scale(-1 1)"' : n === 3 ? ' style="filter:hue-rotate(22deg) saturate(1.05)"' : ''}><image href="oyun3/s/harita.webp" x="-80" y="0" width="1360" height="760" preserveAspectRatio="xMidYMid slice"/></g>`,
  maskot: () => SAYFA === 1 ? `<image href="oyun3/r/kaptan-papagan.webp" x="-10" y="560" width="190" height="190"/>` : SAYFA === 2 ? `<image href="oyun3/r/kaptan-ordek.webp" x="0" y="580" width="170" height="170"/>` : `<image href="oyun4/k/marti-kaptan.webp" x="0" y="580" width="170" height="170"/>`,
};
