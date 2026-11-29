// Ladin Kasabası el boyaması görselleri: yerlerden SONRA yüklenir. Karakterler (oyun2/k), binalar ve harita konumları.
"use strict";
function resK(ad, w){ return `<g class="karakter">${golge(0, 2, w * .3)}<image href="oyun2/k/${ad}.webp" x="${-w / 2}" y="${-w}" width="${w}" height="${w}"/></g>`; }
// motor.js karakterleri (ruh hâli parametresi resimde yok)
ayiUsta = () => resK('ayi-usta', 240);
baykus = () => resK('baykus-bilge', 200);
guvercin = () => resK('postaci-guvercin', 190);
kaplumbaga = () => resK('saatci-tikir', 190);
sincap = () => resK('findik-sincap', 150);
// harita: el boyaması haritadaki boş alanlar
const KONUM = { teleferik: [300, 372], firin: [470, 300], tabelaci: [655, 286], kutuphane: [905, 318], fidanlik: [128, 440], pazar: [515, 505],
  saat: [790, 410], postane: [1072, 446], ayna: [238, 572], terzi: [985, 588], pastane: [690, 640] };
Object.entries(KONUM).forEach(([id, [x, y]]) => { if (!YER[id]) return; YER[id].harita = { x, y };
  YER[id].bina = () => `${golge(0, 2, 70)}<image href="oyun2/k/bina-${id}.webp" x="-68" y="-130" width="136" height="136"/>`; });
