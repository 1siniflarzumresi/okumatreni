// Ladin Kasabası (2. sınıf): motor.js'ten ÖNCE yüklenir. El boyaması harita ve maskot (oyun2/s, oyun2/k).
"use strict";
window.DUNYA = {
  sayfa1: 'Yukarı Mahalle', sayfa2: 'Aşağı Mahalle',
  // Aşağı Mahalle aynı el boyaması haritanın aynalanmışı: x konumu = 1200 - x
  arka: (sayfa) => `<rect x="-3000" y="-400" width="7200" height="1600" fill="#9cc27a"/><g${sayfa === 2 ? ' transform="translate(1200 0) scale(-1 1)"' : ''}><image href="oyun2/s/harita.webp" x="-80" y="0" width="1360" height="760" preserveAspectRatio="xMidYMid slice"/></g>`,
  maskot: () => SAYFA === 2 ? `<image href="oyun2/k/ordek-pitircik.webp" x="1060" y="580" width="140" height="140"/>` : `<image href="oyun2/k/findik-sincap.webp" x="1070" y="515" width="150" height="150"/>`,
};
