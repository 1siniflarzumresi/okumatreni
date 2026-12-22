// Balon Yolculuğu (4. sınıf): motor.js'ten ÖNCE yüklenir. Türkiye haritası (stilize), balon rotası, maskot Leylek.
"use strict";
window.DUNYA = {
  ad: 'Balon Yolculuğu', kapak: 'oyun4/kapak/', kayit: 'by4_ilerleme',
  giris: 'Balonumuz Türkiye\'nin üstünde uçuyor. Bir durağa dokun, orada seni bir görev bekliyor.',
  yakinda: [],
  // El boyaması Türkiye haritası (oyun4/s/harita.webp, 2000x1116 → x = -80 + px·0,68). Kullanılmayan yuvarlakların üstünde süs.
  // 2. sayfa Keşif Vadisi: benzetim oyunları (kaynak/gercek/harita-doku.py).
  sayfalar: ['Türkiye Turu', 'Keşif Vadisi'], sayfaX: [330, 1010],
  arka: n => n === 2 ? `<rect x="-3000" y="-400" width="7200" height="1600" fill="#2c6c94"/><rect x="-3000" y="-400" width="7200" height="620" fill="#8d9a72"/><image href="oyun4/g/vadi.webp" x="-200" y="-70" width="1600" height="900"/>` : `<rect x="-3000" y="-400" width="7200" height="1600" fill="#4f86a8"/><image href="oyun4/s/harita.webp" x="-80" y="0" width="1360" height="759"/><image href="oyun4/k/cam-agaci.webp" x="232" y="151" width="72" height="72"/><image href="oyun4/k/tepe.webp" x="980" y="143" width="72" height="72"/><image href="oyun4/k/zeytin-agaci.webp" x="1109" y="325" width="72" height="72"/><image href="oyun4/k/yel-degirmeni.webp" x="812" y="455" width="72" height="72"/><image href="oyun4/k/deniz-feneri.webp" x="569" y="469" width="72" height="72"/>`,
  maskot: () => `<g transform="translate(1110 640)"><image href="oyun4/k/leylek-kaptan.webp" x="-80" y="-150" width="160" height="160" onerror="this.onerror=null;this.setAttribute('href','oyun2/r/leylek.webp')"/><g transform="translate(-230 -110)"><rect x="-160" y="-40" width="320" height="74" rx="18" fill="#fff" stroke="#e8590c" stroke-width="3"/><path d="M120 30 L170 64 L140 30 Z" fill="#fff" stroke="#e8590c" stroke-width="3"/><path d="M118 31 L144 31" stroke="#fff" stroke-width="5"/><text y="-6" text-anchor="middle" class="ttkb" font-size="22">Balona hoş geldin!</text><text y="24" text-anchor="middle" class="ttkb" font-size="22">Bir durağa dokun.</text></g></g>`,
};
