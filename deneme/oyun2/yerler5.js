// Ladin Kasabası, Aşağı Mahalle 1: ortak yardımcılar + Matematik (Oyuncak Atölyesi, Limonata Bahçesi, Kurye Yolu, Dondurma Kulübesi).
// Yerler elle oynanır: sürükle ya da dokun-dokun; seçenek düğmesi yok. etkilesim.js'ten SONRA yüklenir.
"use strict";
/* ---------- yardımcılar ---------- */
const H2 = ad => `oyun2/h/${ad}.webp`;
// el boyaması sahne; geniş ekranda iki yana aynalanır
// kirp > 1: resmin kendi çerçevesi (kâğıt kenarı) görünmesin diye büyütülüp kırpılır
const sahne2 = (src, kirp) => { const z = kirp || 1, im = `<svg x="-240" y="0" width="1680" height="760" viewBox="0 0 1680 760"><image href="${src}" x="${-840 * (z - 1)}" y="${-380 * (z - 1)}" width="${1680 * z}" height="${760 * z}" preserveAspectRatio="xMidYMid slice"/></svg>`; return `<rect x="-3000" y="-400" width="7200" height="1600" fill="#cfe3d0"/><g transform="translate(-479 0) scale(-1 1)">${im}</g><g transform="translate(2879 0) scale(-1 1)">${im}</g>${im}`; };
const pano2 = (x, y, w, h, o) => `<rect x="${x}" y="${y + 7}" width="${w}" height="${h}" rx="26" fill="#000" opacity=".12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="#fffdf6" fill-opacity="${o || .95}" stroke="#d9b77c" stroke-width="4"/>`;
const yz = (t, x, y, px, renk, yer) => `<text x="${x}" y="${y}" text-anchor="${yer || 'middle'}" class="ttkb" font-size="${px}" fill="${renk || '#1f2a24'}">${_kes(t)}</text>`;
const satirla = (t, px, w) => { const o = ['']; String(t).split(' ').forEach(k => { const d = (o[o.length - 1] + ' ' + k).trim(); if (olc(d, px) > w && o[o.length - 1]) o.push(k); else o[o.length - 1] = d; }); return o; };
const cokSatir = (t, x, y, px, w, renk, yer) => satirla(t, px, w).map((s, i) => yz(s, x, y + i * px * 1.4, px, renk, yer)).join('');
const im2 = (src, x, y, w) => `<image href="${src}" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}"/>`;
const kis = (src, x, y, w) => `<g class="karakter">${golge(x, y + 2, w * .3)}<image href="${src}" x="${x - w / 2}" y="${y - w}" width="${w}" height="${w}"/></g>`;
const bina2 = (src, rozet) => () => `${golge(0, 2, 70)}<image href="${src}" x="-68" y="-130" width="136" height="136"/>${rozet ? `<g transform="translate(46 -18)"><circle r="25" fill="#fffdf6" stroke="#8a5a2b" stroke-width="3"/>${rozet}</g>` : ''}`;
const renkKoyu = c => '#' + c.slice(1).match(/../g).map(h => Math.round(parseInt(h, 16) * .72).toString(16).padStart(2, '0')).join('');
// Öğeleri hedeflere taşı. ogeler: [{ x, y, svg }]; hedefBul(x, y) → hedef no ya da -1; birak(i, h, g) → true (öğe tahtadan kalkar) / false (yerine döner)
// tek = true: öğeye bir kez dokunmak da birak(i, 0) sayılır (tek hedef varsa)
function tasima(kat, ogeler, hedefBul, birak, tek){
  let sec = null; const G = [];
  const isaret = g => { sec = g; G.forEach(q => q.classList.toggle('secili', q === g)); };
  const dene = (g, h) => { isaret(null); const ok = birak(+g.dataset.i, h, g); if (ok) g.remove(); return ok; };
  ogeler.forEach((o, i) => { const g = S(kat, `<g class="tutT" data-i="${i}" data-x="${o.x}" data-y="${o.y}" transform="translate(${o.x} ${o.y})" style="cursor:grab">${o.svg}</g>`); G.push(g);
    surukle(g, { dokun: () => { if (tek) { dene(g, 0); return; } sTik(); isaret(sec === g ? null : g); }, birak: (x, y) => { const h = hedefBul(x, y); if (h < 0) { isaret(null); return false; } return dene(g, h); } }); });
  sv.onclick = e => { if (!kat.isConnected || KILIT || !sec || e.target.closest('.tutT')) return; const p = nokta(e), h = hedefBul(p.x, p.y); if (h >= 0) dene(sec, h); };
  return G;
}
const kutuda = L => (x, y) => L.findIndex(b => icinde(x, y, b));

/* ===================== OYUNCAK ATÖLYESİ: cisimler, şekiller, simetri ===================== */
const K_ = 'stroke="#3b2f2a" stroke-width="3" stroke-linejoin="round"';
const kupC = (a, b, c, ek) => `<g><path d="M-32 -18 L8 -18 L30 -40 L-10 -40 Z" fill="${b}" ${K_}/><path d="M8 -18 L30 -40 L30 0 L8 22 Z" fill="${c}" ${K_}/><rect x="-32" y="-18" width="40" height="40" fill="${a}" ${K_}/>${ek || ''}</g>`;
const prizC = (a, b, c, w, h, ek) => `<g><path d="M${-w} ${-h} L${w - 18} ${-h} L${w} ${-h - 18} L${-w + 18} ${-h - 18} Z" fill="${b}" ${K_}/><path d="M${w - 18} ${-h} L${w} ${-h - 18} L${w} ${h - 18} L${w - 18} ${h} Z" fill="${c}" ${K_}/><rect x="${-w}" y="${-h}" width="${2 * w - 18}" height="${2 * h}" fill="${a}" ${K_}/>${ek || ''}</g>`;
const silC = (a, b, w, h, ek) => `<g><path d="M${-w} ${-h} V${h} A${w} ${w * .32} 0 0 0 ${w} ${h} V${-h}" fill="${a}" ${K_}/><ellipse cy="${-h}" rx="${w}" ry="${w * .32}" fill="${b}" ${K_}/>${ek || ''}</g>`;
const CISIM = {
  'Küp': [['zar', kupC('#fff', '#f1f3f5', '#dee2e6', '<g fill="#e03131"><circle cx="-12" cy="2" r="5"/><circle cx="-23" cy="-9" r="4"/><circle cx="-1" cy="13" r="4"/></g><circle cx="10" cy="-29" r="4" fill="#1f2a24"/>')], ['hediye', kupC('#ff8fa3', '#ffb3c1', '#e5677d', '<path d="M-12 -18 V22 M-12 -18 L10 -40" stroke="#ffd43b" stroke-width="7"/><path d="M0 -31 q-14 -16 -16 -2 q4 8 16 2 q14 -16 16 -2 q-4 8 -16 2" fill="#ffd43b" stroke="#b8860b" stroke-width="2"/>')], ['tahta blok', kupC('#e3b47c', '#f1cfa0', '#b98046', yz('A', -12, 14, 34, '#7a3e00'))]],
  'Dikdörtgen prizma': [['ayakkabı kutusu', prizC('#74c0fc', '#a5d8ff', '#4d96cf', 44, 18, '<rect x="-44" y="-18" width="70" height="9" fill="#1971c2"/>')], ['süt kutusu', prizC('#fff', '#d0ebff', '#a5d8ff', 24, 34, '<rect x="-24" y="-4" width="30" height="22" fill="#4dabf7"/>')], ['kitap', prizC('#51cf66', '#fff', '#e9ecef', 36, 25, '<path d="M-24 -10 H8 M-24 2 H0" stroke="#fff" stroke-width="5"/>')]],
  'Silindir': [['konserve', silC('#e8590c', '#dee2e6', 25, 30, '<rect x="-25" y="-8" width="50" height="22" fill="#fff4e6"/><circle cy="4" r="8" fill="#e03131"/>')], ['davul', silC('#e03131', '#fff4e6', 38, 18, '<path d="M-36 -12 L-18 24 L0 -8 L18 24 L36 -12" fill="none" stroke="#ffd43b" stroke-width="4"/>')], ['bardak', silC('#96f2d7', '#e6fcf5', 22, 30, '')]],
  'Koni': [['dondurma külahı', `<g><path d="M-22 -8 L22 -8 L0 42 Z" fill="#e3b47c" ${K_}/><path d="M-12 -8 L8 24 M12 -8 L-8 24" stroke="#b98046" stroke-width="2.5"/><ellipse cy="-8" rx="22" ry="7" fill="#c98f52" ${K_}/></g>`], ['parti şapkası', `<g><path d="M0 -44 L28 30 A28 9 0 0 1 -28 30 Z" fill="#cc5de8" ${K_}/><circle cy="-44" r="8" fill="#ffd43b" ${K_}/><circle cx="-6" cy="4" r="5" fill="#fff"/><circle cx="10" cy="20" r="5" fill="#fff"/></g>`], ['trafik konisi', `<g><path d="M-6 -40 H6 L24 28 H-24 Z" fill="#fd7e14" ${K_}/><path d="M-13 -8 H13 L17 8 H-17 Z" fill="#fff"/><rect x="-34" y="28" width="68" height="10" rx="3" fill="#e8590c" ${K_}/></g>`]],
  'Küre': [['top', im2(R('top'), 0, -2, 86)], ['portakal', im2(R('mandalina'), 0, -2, 86)], ['bilye', `<g><circle r="30" fill="#4dabf7" ${K_}/><path d="M-20 -14 Q0 -4 18 -20 M-26 8 Q0 20 26 4" stroke="#1864ab" stroke-width="6" fill="none"/><ellipse cx="-10" cy="-14" rx="8" ry="5" fill="#fff" opacity=".8"/></g>`]],
};
const CIS_IPUCU = { 'Küp': 'Bu cismin bütün yüzleri birbirine eş kare.', 'Dikdörtgen prizma': 'Bu cismin yüzleri dikdörtgen. Her yönden aynı boyda mı?', 'Silindir': 'Bu cismin altı ve üstü daire. Yan yatırınca yuvarlanır.', 'Koni': 'Bu cismin bir ucu sivri, altı daire.', 'Küre': 'Bu cismin köşesi ve düz yüzü yok. Her yöne yuvarlanır.' };
// Şekil: ortası 0,0; w × h
const sekilD = (t, w, h, renk, bos) => { const a = bos ? `fill="#fffdf6" fill-opacity=".7" stroke="#8a7a5c" stroke-width="3" stroke-dasharray="9 7"` : `fill="${renk}" stroke="${renkKoyu(renk)}" stroke-width="4" stroke-linejoin="round"`;
  return t === 'daire' ? `<ellipse rx="${w / 2}" ry="${h / 2}" ${a}/>` : t === 'ucgen' ? `<path d="M0 ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z" ${a}/>` : `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" ${a}/>`; };
const SEKAD = { daire: 'daire', ucgen: 'üçgen', kare: 'kare', dik: 'dikdörtgen' };
// [tür, x, y, w, h, dönme, renk] — çizim sırası arkadan öne
const YAPBOZ = [
  ['Ev', [['kare', 0, 70, 180, 180, 0, '#ffd43b'], ['ucgen', 0, -80, 240, 120, 0, '#e8590c'], ['dik', -40, 105, 50, 110, 0, '#a0683c'], ['daire', 46, 50, 54, 54, 0, '#74c0fc'], ['dik', 130, -20, 0, 0, 0, '#fff']]],
  ['Yelkenli', [['dik', 0, 110, 240, 60, 0, '#1971c2'], ['dik', 0, -20, 16, 200, 0, '#8a5a2b'], ['ucgen', 66, -20, 110, 160, 0, '#f2546b'], ['ucgen', -54, 0, 80, 120, 0, '#ffd43b'], ['daire', -150, -110, 70, 70, 0, '#ffa94d']]],
  ['Robot', [['kare', 0, 40, 130, 130, 0, '#74c0fc'], ['dik', 0, -76, 110, 80, 0, '#ced4da'], ['daire', -26, -80, 30, 30, 0, '#1f2a24'], ['daire', 26, -80, 30, 30, 0, '#1f2a24'], ['dik', -36, 145, 40, 76, 0, '#5c7cfa'], ['dik', 36, 145, 40, 76, 0, '#5c7cfa'], ['kare', 0, 40, 50, 50, 45, '#ffd43b']]],
  ['Roket', [['dik', 0, 20, 90, 200, 0, '#dee2e6'], ['ucgen', 0, -125, 90, 90, 0, '#e03131'], ['daire', 0, -20, 50, 50, 0, '#4dabf7'], ['ucgen', -75, 85, 60, 70, 0, '#e03131'], ['ucgen', 75, 85, 60, 70, 0, '#e03131'], ['ucgen', 0, 158, 60, 76, 180, '#ffa94d']]],
  ['Balık', [['daire', -20, 0, 220, 140, 0, '#ffa94d'], ['ucgen', 125, 0, 120, 90, -90, '#e8590c'], ['daire', -84, -16, 26, 26, 0, '#1f2a24'], ['ucgen', -10, -88, 76, 46, 0, '#e8590c'], ['kare', -4, 4, 44, 44, 45, '#ffe066']]],
];
YER.atolye = {
  id: 'atolye', sayfa: 2, ad: 'Oyuncak Atölyesi', ders: 'Matematik', beceri: 'Cisimler, şekiller ve simetri', ikon: '🧩', renk: '#e8590c', harita: { x: 730, y: 300 }, gorevSay: [3, 5, 4],
  hikaye: 'Kunduz Usta oyuncak yapıyor ama atölyesi çok dağınık. Cisimleri raflara ayır, şekillerle oyuncak kur, kelebeğin öbür kanadını boya.',
  seviyeler: [['Rafları düzenle', 'Eşyaları cisimlerine göre ayır.'], ['Şekillerle kur', 'Parçaları döndürerek yerlerine koy.'], ['Aynadaki yarı', 'Desenin öbür yarısını tamamla.']],
  bina: bina2('oyun4/k/bina-karadeniz.webp', '<path d="M0 -14 L13 9 H-13 Z" fill="#f2546b" stroke="#a02a3f" stroke-width="2"/>'),
  gorev(lvl, k, ctx){
    const arka = sahne2('oyun4/s/karadeniz.webp'), usta = kis('oyun4/k/kunduz-muhendis.webp', 1110, 745, 190);
    if (lvl === 0) {
      const T = k === 0 ? ['Küp', 'Silindir', 'Küre'] : k === 1 ? ['Dikdörtgen prizma', 'Koni', 'Küp'] : shuffle(Object.keys(CISIM)).slice(0, 3);
      const L = shuffle(T.flatMap(t => shuffle(CISIM[t]).slice(0, 2).map(([ad, c]) => ({ t: ad, k: t, r: `<g transform="scale(1.12)">${c}</g>` }))));
      setInstr(k === 0 ? 'Kunduz Usta eşyaları rafa kaldıracak. Her eşyayı, benzediği cismin kutusuna sürükle.' : 'Eşyaları cisimlerine göre kutulara ayır.');
      kutulara({ arka: arka + pano2(130, 105, 940, 395, .8), kar: usta, kartlar: L, kutular: T.map((t, i) => ({ id: t, ad: t, renk: ['#1971c2', '#e8590c', '#2f9e44'][i] })), w: 200, h: 158, ipucu: c => CIS_IPUCU[c.k], son: `<b>Cisimler</b><small>${T.map(t => t + ': ' + { 'Küp': 'yüzleri eş kare', 'Dikdörtgen prizma': 'yüzleri dikdörtgen', 'Silindir': 'altı ve üstü daire', 'Koni': 'bir ucu sivri', 'Küre': 'her yöne yuvarlanır' }[t]).join('<br>')}</small>` }, ctx); return;
    }
    if (lvl === 1) {
      AKTIF.yb = AKTIF.yb || shuffle(YAPBOZ.slice(1)); const [ad, P0] = k === 0 ? YAPBOZ[0] : AKTIF.yb[k - 1], P = P0.filter(p => p[3] > 0), OX = 340, OY = 400, Z = 1.12, dolu = P.map(() => false);
      sv.innerHTML = arka + pano2(90, 90, 500, 620) + yz(ad, 340, 142, 34, '#7a3e00') + pano2(640, 90, 490, 620, .9) + '<g id="ybY"></g><g id="ybP"></g>';
      const yuva = () => { $('ybY').innerHTML = P.map(([t, x, y, w, h, d, c], i) => `<g transform="translate(${OX + x * Z} ${OY + y * Z}) rotate(${d}) scale(${Z})">${sekilD(t, w, h, c, !dolu[i])}</g>`).join(''); };
      yuva();
      // tepsi: iki sütun; parçalar döndürülmüş gelir
      const L = shuffle(P.map((p, i) => i)), kat = $('ybP'), ol = L.map((pi, j) => { const [t, , , w, h, , c] = P[pi], s = Math.min(1, 150 / Math.max(w, h)), don = t === 'daire' ? 0 : pick(t === 'kare' ? [15, -20, 30] : [90, -90, 180, 40]); const r = Math.floor(j / 3), m = Math.min(3, L.length - r * 3); return { x: 885 + (j % 3 - (m - 1) / 2) * 155, y: 200 + r * 190, svg: `<circle r="66" fill="transparent"/><g transform="rotate(${don}) scale(${(s * .82).toFixed(3)})">${sekilD(t, w, h, c)}</g>` }; });
      const bul = (x, y) => { const a = P.map((p, i) => [Math.hypot(x - OX - p[1] * Z, y - OY - p[2] * Z), i]).filter(q => !dolu[q[1]]).sort((p, q) => p[0] - q[0]); const y1 = a.filter(q => q[0] < Math.max(60, Math.min(P[q[1]][3], P[q[1]][4]) * Z * .75)); return y1.length ? y1[0][1] : -1; };
      const uyar = (pi, h) => P[pi][0] === P[h][0] && P[pi][3] === P[h][3] && P[pi][4] === P[h][4];
      const koy = (i, h) => { const pi = L[i]; let hh = uyar(pi, h) ? h : -1; if (hh < 0) { // iç içe yuvalarda aynı yerdeki öteki yuva
          const d = P.map((p, q) => q).filter(q => !dolu[q] && uyar(pi, q) && Math.hypot(P[q][1] - P[h][1], P[q][2] - P[h][2]) < 70); if (d.length) hh = d[0]; }
        if (hh < 0) { const ay = P[pi][0] === P[h][0]; ctx.yanlis(ay ? `Şekil doğru, ikisi de ${SEKAD[P[h][0]]}. Ama boyu uymuyor.` : `Burada ${SEKAD[P[h][0]]} var. Senin parçan ${SEKAD[P[pi][0]]}. Kenarlarını say.`); return false; }
        dolu[hh] = true; P[hh] = [...P[hh].slice(0, 6), P[pi][6]]; sPop(); bildirimKapat(); yuva();
        if (dolu.every(Boolean)) { yildizPatla(OX, OY); const say = {}; P.forEach(p => say[p[0]] = (say[p[0]] || 0) + 1); ctx.dogru(`Harika! ${ad} hazır.`, `<b>${ad}</b><small>${Object.entries(say).map(([t, n]) => `${n} ${SEKAD[t]}`).join(', ')}<br>Şekli döndürünce adı değişmez.</small>`, 3200, 'sag'); }
        return true; };
      const G = tasima(kat, ol, bul, koy);
      setInstr(k === 0 ? 'Oyuncağın parçaları tepside dönmüş duruyor. Her parçayı kendi yerine sürükle. Parça yerine gelince kendisi döner.' : `Şimdi parçalarla ${ad.toLocaleLowerCase('tr')} yapalım.`);
      if (window.__TEST) window.__coz = () => G.forEach((g, i) => { if (koy(i, L[i])) g.remove(); });
      return;
    }
    // simetri: 4 sütun × 6 satır yarım desen
    const dik = k !== 3, U = 8, V = 6, C = 74, X0 = dik ? 304 : 304, Y0 = 190, RK = ['#f2546b', '#3a86ff', '#ffc93c'], ikiR = k > 0; let renk = 0;
    const yarim = (c, r) => dik ? c < U / 2 : r < V / 2, es = (c, r) => dik ? [U - 1 - c, r] : [c, V - 1 - r], D = {}, B = {};
    let c = dik ? U / 2 - 1 : rint(2, 5), r = dik ? rint(1, 4) : V / 2 - 1; const n = 6 + k;
    for (let t = 0; Object.keys(D).length < n && t < 400; t++) { D[c + ',' + r] = ikiR ? (Object.keys(D).length % 3 ? 0 : 1) : 0; const [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (c + dx >= 0 && c + dx < U && r + dy >= 0 && r + dy < V && yarim(c + dx, r + dy)) { c += dx; r += dy; } }
    const eksen = dik ? `<path d="M${X0 + U * C / 2} ${Y0 - 34} V${Y0 + V * C + 20}" stroke="#1971c2" stroke-width="7" stroke-dasharray="16 10" stroke-linecap="round"/>` : `<path d="M${X0 - 34} ${Y0 + V * C / 2} H${X0 + U * C + 34}" stroke="#1971c2" stroke-width="7" stroke-dasharray="16 10" stroke-linecap="round"/>`;
    sv.innerHTML = arka + pano2(X0 - 50, 130, U * C + 100, 550) + '<g id="syK"></g>' + `<g pointer-events="none">${eksen}</g>` + '<g id="syR"></g>' + usta; let isik = null;
    const ciz = () => { $('syK').innerHTML = Array.from({ length: U * V }, (_, i) => { const c = i % U, r = Math.floor(i / U), a = c + ',' + r, v = yarim(c, r) ? D[a] : B[a]; return `<rect class="syH" data-c="${c}" data-r="${r}" x="${X0 + c * C + 2}" y="${Y0 + r * C + 2}" width="${C - 4}" height="${C - 4}" rx="10" fill="${v === undefined ? '#fff' : RK[v]}" stroke="${isik === a ? '#e03131' : yarim(c, r) ? '#c9b58c' : '#e3d6b8'}" stroke-width="${isik === a ? 7 : 2.5}" style="cursor:${yarim(c, r) ? 'default' : 'pointer'}"/>`; }).join('');
      if (ikiR) $('syR').innerHTML = [0, 1].map(i => `<g class="syBoya" data-i="${i}" transform="translate(150 ${330 + i * 130})" style="cursor:pointer"><circle r="${renk === i ? 52 : 44}" fill="#fff" stroke="${renk === i ? '#1f2a24' : '#d9b77c'}" stroke-width="5"/><circle r="34" fill="${RK[i]}"/></g>`).join(''); };
    ciz(); let boya = null;
    const hucre = e => { const p = nokta(e), c = Math.floor((p.x - X0) / C), r = Math.floor((p.y - Y0) / C); return c < 0 || r < 0 || c >= U || r >= V || yarim(c, r) ? null : c + ',' + r; };
    sv.onpointerdown = e => { if (!$('syK') || KILIT) return; const b = e.target.closest('.syBoya'); if (b) { renk = +b.dataset.i; sTik(); ciz(); return; } const h = hucre(e); if (!h) return; isik = null; boya = B[h] === renk ? 'sil' : 'koy'; if (boya === 'sil') delete B[h]; else B[h] = renk; sTik(); ciz(); };
    sv.onpointermove = e => { if (!boya || !$('syK') || KILIT) return; const h = hucre(e); if (!h) return; if (boya === 'koy' ? B[h] !== renk : B[h] !== undefined) { if (boya === 'sil') delete B[h]; else B[h] = renk; sTik(); ciz(); } };
    sv.onpointerup = sv.onpointercancel = sv.onpointerleave = () => { boya = null; };
    const bak = () => { if (KILIT) return; const H = {}; Object.entries(D).forEach(([a, v]) => { const [c, r] = a.split(',').map(Number); H[es(c, r).join(',')] = v; });
      const eksik = Object.keys(H).find(a => B[a] === undefined), fazla = Object.keys(B).find(a => H[a] === undefined), yan = Object.keys(H).find(a => B[a] !== undefined && B[a] !== H[a]);
      if (!eksik && !fazla && !yan) { yildizPatla(600, 400); ctx.dogru('Harika! İki yarı birbirinin aynısı.', `<b>Simetri</b><small>Mavi çizgiden katlarsak iki yarı üst üste gelir.</small>`, 3000, 'sag'); return; }
      isik = fazla || yan || eksik; ciz(); ctx.yanlis(fazla ? 'Kırmızı çerçeveli kare fazla. Mavi çizgiye uzaklığını say.' : yan ? 'Kırmızı çerçeveli karenin rengine bak. Aynadaki eşi hangi renk?' : 'Eksik kare var. Kırmızı çerçeveye bak.'); };
    eylem('<button class="cta" id="syGo">Tamam</button>'); $('syGo').onclick = bak;
    setInstr(k === 0 ? 'Mavi çizgi bir ayna. Desenin öbür yarısını aynadaki gibi boya. Kareye dokununca boyanır, bir daha dokununca silinir.' : k === 3 ? 'Bu kez ayna yatay duruyor. Alt yarıyı tamamla.' : 'İki renk var. Önce rengi seç, sonra aynadaki yarıyı boya.');
    if (window.__TEST) window.__coz = () => { Object.entries(D).forEach(([a, v]) => { const [c, r] = a.split(',').map(Number); B[es(c, r).join(',')] = v; }); ciz(); bak(); };
  },
};

/* ===================== LİMONATA BAHÇESİ: sıvı ölçme, tartma, ölçü birimi ===================== */
const BIRIM = [['kalemin uzunluğu', 'cm', 'kalem'], ['ağacın boyu', 'm', 'agac'], ['patateslerin ağırlığı', 'kg', 'patates'], ['makasın uzunluğu', 'cm', 'makas'], ['otobüsün uzunluğu', 'm', 'otobus'], ['köpeğin ağırlığı', 'kg', 'kopek'], ['kaşığın uzunluğu', 'cm', 'kasik'], ['köprünün uzunluğu', 'm', 'kopru'],
  ['kuzunun ağırlığı', 'kg', 'kuzu'], ['anahtarın uzunluğu', 'cm', 'anahtar'], ['geminin uzunluğu', 'm', 'gemi'], ['valizin ağırlığı', 'kg', 'valiz'], ['tarağın uzunluğu', 'cm', 'tarak'], ['evin yüksekliği', 'm', 'ev'], ['unun ağırlığı', 'kg', 'un']];
// Kap: [ad, en, boy, kaç bardak]
const KAPLAR = [[['uzun şişe', 96, 270, 4], ['geniş kâse', 270, 130, 6]], [['ince vazo', 84, 290, 3], ['tencere', 230, 170, 7]], [['uzun sürahi', 130, 280, 6], ['geniş kova', 220, 200, 8]], [['uzun şişe', 104, 290, 5], ['alçak tencere', 260, 110, 5]]];
const agirlik = (n, s) => `<g transform="scale(${s || 1})"><path d="M-13 -36 a13 13 0 0 1 26 0" fill="none" stroke="#5c4a1e" stroke-width="7"/><path d="M-26 -34 H26 L36 32 H-36 Z" fill="#e0b13a" stroke="#8a6a14" stroke-width="4" stroke-linejoin="round"/>${yz(n, 0, 8, 34, '#4a3608')}${yz('kg', 0, 28, 17, '#4a3608')}</g>`;
YER.limonata = {
  id: 'limonata', sayfa: 2, ad: 'Limonata Bahçesi', ders: 'Matematik', beceri: 'Sıvı ölçme, tartma ve ölçü birimleri', ikon: '🍋', renk: '#d9a400', harita: { x: 545, y: 286 }, gorevSay: [4, 4, 3],
  hikaye: 'Tilki Teyze bahçede limonata satıyor. Hangi kap daha çok alır? Limon çuvalı kaç kilogram? Ölçmeden bilemeyiz, birlikte ölçelim.',
  seviyeler: [['Bardakla doldur', 'Hangi kap daha çok alıyor?'], ['Terazi', 'Ağırlıkları koy, dengeyi bul.'], ['Hangi birim?', 'Santimetre, metre ya da kilogram.']],
  bina: bina2('oyun4/k/bina-antalya.webp', im2(R('limon'), 0, 0, 38)),
  gorev(lvl, k, ctx){
    const arka = sahne2('oyun3/s/bahce.webp'), teyze = kis('oyun2/k/tilki-teyze.webp', 1120, 745, 190);
    if (lvl === 0) {
      const K = shuffle(KAPLAR[k]), kx = [300, 700], TY = 600, konan = [0, 0];
      sv.innerHTML = arka + pano2(80, 90, 1000, 640, .82) + `<rect x="110" y="${TY}" width="800" height="18" rx="8" fill="#b98046" stroke="#7a4a1c" stroke-width="3"/><g id="lmK"></g><g id="lmB"></g>` + kis('oyun2/k/tilki-teyze.webp', 1150, 745, 170);
      const kap = (i) => { const [ad, w, h, n] = K[i], x = kx[i], y = TY - h, d = konan[i] / n, wy = TY - 8 - (h - 26) * d; return `<g class="lmKap" data-i="${i}" style="cursor:pointer"><rect x="${x - w / 2 - 14}" y="${y - 40}" width="${w + 28}" height="${h + 50}" fill="transparent"/>${d ? `<path d="M${x - w / 2 + 7} ${wy} H${x + w / 2 - 7} V${TY - 18} q0 11 -11 11 H${x - w / 2 + 18} q-11 0 -11 -11 Z" fill="#ffe066"/><ellipse cx="${x}" cy="${wy}" rx="${w / 2 - 7}" ry="7" fill="#fff3bf"/>` : ''}<path d="M${x - w / 2} ${y} V${TY - 18} q0 18 18 18 H${x + w / 2 - 18} q18 0 18 -18 V${y}" fill="#e7f5ff" fill-opacity=".35" stroke="#4d8fbf" stroke-width="7" stroke-linecap="round"/>${yz(ad, x, TY + 50, 31, '#5b4a2a')}
        ${Array.from({ length: konan[i] }, (_, j) => im2(R('bardak'), x - (konan[i] - 1) * 17 + j * 34, TY + 86, 40)).join('')}</g>`; };
      let bitti = false;
      const ciz = () => { $('lmK').innerHTML = kap(0) + kap(1); $('lmK').querySelectorAll('.lmKap').forEach(g => g.addEventListener('click', () => { if (KILIT) return; const i = +g.dataset.i; if (bitti) sec(i); else dok(i); })); };
      const dok = i => { if (konan[i] >= K[i][3]) { ctxBilgi('Bu kap doldu. Öbür kabı doldur.'); return false; } konan[i]++; tone(420 + konan[i] * 40, .16, 'sine', .1); ciz();
        if (konan.every((n, j) => n === K[j][3])) { bitti = true; $('lmB').innerHTML = `<g class="lmEsit" style="cursor:pointer" transform="translate(500 330)"><rect x="-62" y="-32" width="124" height="64" rx="32" fill="#7048e8" stroke="#fff" stroke-width="4"/>${yz('Eşit', 0, 11, 30, '#fff')}</g>`; $('lmB').firstChild.addEventListener('click', () => { if (!KILIT) sec(2); }); zaman(() => setInstr('İki kap da doldu. Hangi kap daha çok limonata aldı? O kaba dokun. Eşitse Eşit yazısına dokun.'), 300); } return false; };
      const ctxBilgi = t => { speak(t); const f = $('bildirim'); f.innerHTML = kes(t); f.className = 'kotu'; clearTimeout(FB.t); FB.t = setTimeout(() => { f.className = ''; }, 2200); };
      const sec = i => { const [a, b] = [K[0][3], K[1][3]], d = a === b ? 2 : a > b ? 0 : 1; if (i !== d) { ctx.yanlis('Kabın boyuna aldanma. Altındaki bardakları say.'); return; }
        ctx.dogru(d === 2 ? 'Evet! İkisi de aynı miktarda aldı.' : `Evet! ${BUYUK(K[d][0])} daha çok aldı.`, `<b>${a} bardak ${a > b ? '&gt;' : a < b ? '&lt;' : '='} ${b} bardak</b><small>Uzun kap her zaman daha çok almaz. Ölçünce anlarız.</small>`, 3200, 'sag'); };
      ciz(); const bul = (x, y) => kx.findIndex((c, i) => Math.abs(x - c) < K[i][1] / 2 + 60 && y > 150 && y < TY + 40);
      const kat = S(sv, '<g></g>'), bar = [{ x: 990, y: 420, svg: `<circle r="62" fill="#fff" opacity=".7"/>${im2(R('bardak'), 0, 0, 104)}` }];
      tasima(kat, bar, bul, (i, h) => { if (!bitti) dok(h); return false; });
      setInstr(k === 0 ? 'Sence hangi kap daha çok limonata alır? Önce tahmin et. Sonra bardağı kaplara sürükle ya da kaba dokun. Her dokunuşta bir bardak dökülür. İkisini de doldur.' : 'Tahmin et, sonra iki kabı da bardakla doldur.');
      if (window.__TEST) window.__coz = () => { [0, 1].forEach(i => { while (konan[i] < K[i][3]) dok(i); }); setInstr('…'); sec(K[0][3] === K[1][3] ? 2 : K[0][3] > K[1][3] ? 0 : 1); };
      return;
    }
    if (lvl === 1) {
      const M = [rint(3, 6), rint(6, 9), rint(9, 13), rint(13, 18)][k], [ad, res] = [['Limon çuvalı', 'limon'], ['Şeker çuvalı', 'un'], ['Köpek', 'kopek'], ['Karpuz kasası', 'kutu']][k], AG = [1, 2, 5, 10], konan = []; let tam = false;
      sv.innerHTML = arka + pano2(110, 80, 860, 650, .82) + '<g id="tzT"></g><g id="tzA"></g>' + teyze;
      const ciz = () => { const t = konan.reduce((a, b) => a + b, 0), e = Math.max(-1, Math.min(1, (t - M) / 6)) * 13, r = e * Math.PI / 180, L = 250, bx = 540, by = 250, lx = bx - L * Math.cos(r), ly = by - L * Math.sin(r), rx = bx + L * Math.cos(r), ry = by + L * Math.sin(r);
        const kefe = (x, y) => `<path d="M${x} ${y} L${x - 100} ${y + 150} M${x} ${y} L${x + 100} ${y + 150}" stroke="#8a6a14" stroke-width="4"/><path d="M${x - 118} ${y + 150} H${x + 118} Q${x + 90} ${y + 186} ${x} ${y + 186} Q${x - 90} ${y + 186} ${x - 118} ${y + 150} Z" fill="#e8c35a" stroke="#8a6a14" stroke-width="4"/>`;
        $('tzT').innerHTML = `<path d="M${bx - 14} ${by} L${bx - 22} 560 H${bx + 22} L${bx + 14} ${by} Z" fill="#b98046" stroke="#6b431b" stroke-width="4"/><rect x="${bx - 90}" y="556" width="180" height="22" rx="10" fill="#8a5a2b"/>${kefe(lx, ly)}${kefe(rx, ry)}<path d="M${lx} ${ly} L${rx} ${ry}" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/><circle cx="${bx}" cy="${by}" r="16" fill="${t === M ? '#12b886' : '#e0b13a'}" stroke="#6b431b" stroke-width="4"/>
          ${im2(R(res), lx, ly + 92, 118)}${yz(ad, lx, ly + 222, 25, '#5b4a2a')}` + konan.map((w, i) => { const n = konan.length, sira = Math.floor(i / 4), m = Math.min(4, n - sira * 4); return `<g class="tzK" data-i="${i}" style="cursor:pointer" transform="translate(${rx + (i % 4 - (m - 1) / 2) * 54} ${ry + 128 - sira * 58})">${agirlik(w, .72)}</g>`; }).join('');
        $('tzT').querySelectorAll('.tzK').forEach(g => g.addEventListener('click', ev => { ev.stopPropagation(); if (KILIT || tam) return; konan.splice(+g.dataset.i, 1); sTik(); ciz(); }));
        if (t === M && !tam) { tam = true; sOk(); sor(); } };
      const sor = () => { const h = String(M); setInstr('Terazi dengede! Kefedeki ağırlıkları topla. Bu yük kaç kilogram?');
        rakamKur([{ t: h, ok: true }, { t: '0' }], () => ctx.dogru(`Evet! ${BUYUK(sayiSoz(M))} kilogram.`, `${[...konan].sort((a, b) => b - a).join(' + ')} = <b>${M} kg</b>`, 2800, 'sag'), () => ctx.yanlis('Kefedeki ağırlıkların üstünde yazan sayıları topla. En büyükten başla.')); };
      ciz(); const kat = $('tzA'), koy = w => { if (tam) return; if (konan.length >= 8) { ctx.yanlis('Kefede çok ağırlık var. Küçüklerin yerine büyük ağırlık koy.'); return; } konan.push(w); sPop(); ciz(); const t = konan.reduce((a, b) => a + b, 0); if (t > M) { speak('Ağırlıklar fazla geldi. Birini geri al.'); } };
      const Gk = tasima(kat, AG.map((w, i) => ({ x: 300 + i * 160, y: 655, svg: agirlik(w, 1) })), (x, y) => icinde(x, y, [560, 180, 940, 580]) ? 0 : -1, i => { koy(AG[i]); return false; }, true);
      setInstr(k === 0 ? 'Yük bir kefede. Öbür kefeye ağırlıkları sürükle, terazi dengede dursun. Fazla gelirse kefedeki ağırlığa dokun, geri alınır.' : 'Ağırlıkları kefeye koy, dengeyi bul.');
      if (window.__TEST) window.__coz = () => { let t = M; [10, 5, 2, 1].forEach(w => { while (t >= w) { koy(w); t -= w; } }); setInstr('…'); $('eylem').querySelector('.sec3[data-i="0"]').click(); };
      return;
    }
    const L = (AKTIF.br = AKTIF.br || shuffle(BIRIM)).slice(k * 5, k * 5 + 5);
    setInstr(k === 0 ? 'Neyi hangi birimle ölçeriz? Kartları doğru birimin kutusuna sürükle. Kısa uzunluklar için santimetre, büyük uzunluklar için metre, ağırlık için kilogram kullanırız.' : 'Kartları doğru ölçü birimine sürükle.');
    kutulara({ arka: arka + pano2(170, 105, 860, 400, .75), kar: teyze, kartlar: L.map(([t, b, r]) => ({ t, k: b, r: R(r) })), kutular: [{ id: 'cm', ad: 'santimetre (cm)', renk: '#1971c2' }, { id: 'm', ad: 'metre (m)', renk: '#2f9e44' }, { id: 'kg', ad: 'kilogram (kg)', renk: '#e8590c' }], w: 240, h: 158,
      ipucu: (c, b) => c.k === 'kg' ? 'Burada uzunluk değil, ağırlık soruluyor.' : b === 'kg' ? 'Burada ağırlık değil, uzunluk soruluyor.' : c.k === 'm' ? 'Bu çok uzun. Cetvel yetmez, metre gerekir.' : 'Bu elimize sığacak kadar kısa. Cetvelle ölçeriz.', son: '<b>Ölçü birimleri</b><small>Kısa uzunluk: cm. Büyük uzunluk: m. Ağırlık: kg.</small>' }, ctx);
  },
};

/* ===================== KURYE YOLU: yön, mesafe, en kısa yol ===================== */
const KY = { sag: [1, 0, 0, 'sağa'], asagi: [0, 1, 90, 'aşağı'], sol: [-1, 0, 180, 'sola'], yukari: [0, -1, 270, 'yukarı'] };
const okK = (y, s, renk) => `<g><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .2}" fill="#fff" stroke="${renk || '#1971c2'}" stroke-width="4"/><path d="M${-s * .28} 0 H${s * .2} M${s * .02} ${-s * .2} L${s * .26} 0 L${s * .02} ${s * .2}" transform="rotate(${KY[y][2]})" fill="none" stroke="${renk || '#1971c2'}" stroke-width="${s * .11}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const KBINA = [['okul', H2('okul')], ['ev', R('ev')], ['kale', R('kale')], ['çadır', R('cadir')], ['fırın', 'oyun2/k/bina-firin.webp'], ['postane', 'oyun2/k/bina-postane.webp'], ['pastane', 'oyun2/k/bina-pastane.webp'], ['kütüphane', 'oyun2/k/bina-kutuphane.webp']];
YER.kurye = {
  id: 'kurye', sayfa: 2, ad: 'Kurye Yolu', ders: 'Matematik', beceri: 'Yön, mesafe ve en kısa yol', ikon: '🚲', renk: '#1971c2', harita: { x: 128, y: 446 }, gorevSay: [4, 4, 4],
  hikaye: 'Kurye Ördek mahalleye paket taşıyor. Tarifi izle, yolu oklarla kur. Az adımla giden kurye en hızlı kurye olur.',
  seviyeler: [['Tarifi izle', 'Kaç kare, hangi yöne?'], ['Yolu kur', 'Ok kartlarını diz, Ördek yürüsün.'], ['En kısa yol', 'Kart sayısı sınırlı.']],
  bina: bina2('oyun4/k/bina-safranbolu.webp', `<g transform="scale(.42)">${okK('sag', 70)}</g>`),
  gorev(lvl, k, ctx){
    const U = 7, V = 5, C = 92, X0 = 62, Y0 = 186, kx = c => X0 + (c + .5) * C, ky = r => Y0 + (r + .5) * C;
    const ordek = (x, y) => `<image href="oyun2/k/ordek-pitircik.webp" x="${x - 40}" y="${y - 48}" width="80" height="80"/>`;
    const zemin = `<rect x="-3000" y="-400" width="7200" height="1600" fill="#b7dba0"/>` + sahne2('oyun2/s/orman.webp') + `<rect x="${X0 - 18}" y="${Y0 - 18}" width="${U * C + 36}" height="${V * C + 36}" rx="24" fill="#d9c39a" stroke="#a5804a" stroke-width="5"/>` + Array.from({ length: U * V }, (_, i) => `<rect x="${X0 + i % U * C + 2}" y="${Y0 + Math.floor(i / U) * C + 2}" width="${C - 4}" height="${C - 4}" rx="10" fill="${(i % U + Math.floor(i / U)) % 2 ? '#f6edd8' : '#efe2c4'}"/>`).join('');
    const bin = (b, c, r, ad) => `<g>${im2(b[1], kx(c), ky(r) - 7, 74)}${ad ? `<rect x="${kx(c) - 42}" y="${ky(r) + 22}" width="84" height="21" rx="7" fill="#fff" opacity=".92"/>${yz(b[0], kx(c), ky(r) + 38, 17)}` : ''}</g>`;
    if (lvl === 0) {
      let s, ad, hed, B, g = 0;
      do { s = [rint(0, U - 1), rint(0, V - 1)]; ad = []; let [c, r] = s; const n = k < 2 ? 2 : 3; let on = null; for (let i = 0; i < n; i++) { const y = pick(Object.keys(KY).filter(q => !on || (KY[q][0] === 0) !== (KY[on][0] === 0))), m = rint(k ? 2 : 1, 4); c += KY[y][0] * m; r += KY[y][1] * m; ad.push([y, m]); on = y; if (c < 0 || r < 0 || c >= U || r >= V) { ad = null; break; } } hed = [c, r]; } while (g++ < 900 && (!ad || String(hed) === String(s)));
      const yol = new Set(); { let [c, r] = s; yol.add(c + ',' + r); ad.forEach(([y, m]) => { for (let i = 0; i < m; i++) { c += KY[y][0]; r += KY[y][1]; yol.add(c + ',' + r); } }); }
      const bos = shuffle(Array.from({ length: U * V }, (_, i) => [i % U, Math.floor(i / U)]).filter(q => !yol.has(q.join(',')))).sort((a, b) => (Math.abs(a[0] - hed[0]) + Math.abs(a[1] - hed[1])) - (Math.abs(b[0] - hed[0]) + Math.abs(b[1] - hed[1])));
      const yer = [hed, bos[0], bos[1], ...shuffle(bos.slice(3)).slice(0, 2)]; B = shuffle(KBINA).slice(0, 5);
      sv.innerHTML = zemin + yer.map((q, i) => bin(B[i], ...q, true)).join('') + pano2(760, 110, 390, 560) + yz('Tarif', 955, 168, 36, '#1864ab') + ad.map(([y, m], i) => `<g transform="translate(825 ${240 + i * 112})">${okK(y, 74)}</g>${yz(`${m} kare ${KY[y][3]}`, 885, 252 + i * 112, 32, '#1f2a24', 'start')}`).join('') + yz('Ördek nereye varır?', 955, 625, 29, '#7a3e00') + '<g id="kuO"></g>';
      let kon = [...s]; const kat = $('kuO');
      const gor = (h) => { const i = yer.findIndex(q => q[0] === h[0] && q[1] === h[1]); if (i < 0) { ctx.yanlis('Ördeği bir binanın üstüne bırak.'); return false; } if (i > 0) { ctx.yanlis('Tarifi baştan izle. Ördeğin durduğu kareyi sayma, bir sonraki kareden başla.'); return false; }
        kat.innerHTML = `<g id="kuY"></g>${ordek(kx(s[0]), ky(s[1]))}`; const P = []; let [c, r] = s; ad.forEach(([y, m]) => { for (let i = 0; i < m; i++) { c += KY[y][0]; r += KY[y][1]; P.push([c, r]); } });
        ctx.dogru(`Evet! Ördek buraya vardı: ${B[0][0]}.`, `<b>${BUYUK(B[0][0])}</b><small>${ad.map(([y, m]) => `${m} kare ${KY[y][3]}`).join(', ')}</small>`, 1000 + P.length * 330, 'sag'); yuru(s, P, kat, true); return true; };
      function yuru(b, P, kat){ let i = 0, [c, r] = b; const iz = []; const ad_ = () => { if (i >= P.length) { yildizPatla(kx(c), ky(r)); return; } const [c1, r1] = P[i], x0 = kx(c), y0 = ky(r); tween(250, t => { kat.innerHTML = iz.map(q => `<circle cx="${kx(q[0])}" cy="${ky(q[1])}" r="10" fill="#1971c2" opacity=".6"/>`).join('') + ordek(x0 + (kx(c1) - x0) * t, y0 + (ky(r1) - y0) * t - Math.sin(t * Math.PI) * 12); }, () => { iz.push([c, r]); c = c1; r = r1; i++; sTik(); zaman(ad_, 50); }); }; ad_(); }
      tasima(kat, [{ x: kx(s[0]), y: ky(s[1]), svg: `<circle r="42" fill="#ffd43b" opacity=".55"/>${ordek(0, 0)}` }], (x, y) => { const c = Math.floor((x - X0) / C), r = Math.floor((y - Y0) / C); return c < 0 || r < 0 || c >= U || r >= V ? -1 : r * U + c; }, (i, h) => { gor([h % U, Math.floor(h / U)]); return false; });
      setInstr(k === 0 ? 'Kurye Ördek tarife göre gidecek. Kareleri say, Ördeği vardığı binaya sürükle.' : 'Tarifi izle. Ördeği vardığı binaya sürükle.');
      if (window.__TEST) window.__coz = () => gor(hed);
      return;
    }
    // engelli yol
    let s, h, E, enk, g = 0;
    const bfs = (s, h, E) => { const D = { [s]: 0 }, q = [s]; while (q.length) { const [c, r] = q.shift(); if (c === h[0] && r === h[1]) return D[[c, r]]; Object.values(KY).forEach(([a, b]) => { const n = [c + a, r + b]; if (n[0] >= 0 && n[1] >= 0 && n[0] < U && n[1] < V && !E.has(String(n)) && D[n] === undefined) { D[n] = D[[c, r]] + 1; q.push(n); } }); } return -1; };
    const [mn, mx] = lvl === 1 ? [[2, 3], [3, 4], [4, 5], [5, 6]][k] : [[4, 5], [5, 6], [6, 7], [6, 8]][k];
    do { s = [rint(0, U - 1), rint(0, V - 1)]; h = [rint(0, U - 1), rint(0, V - 1)]; E = new Set(shuffle(Array.from({ length: U * V }, (_, i) => String([i % U, Math.floor(i / U)]))).filter(q => q !== String(s) && q !== String(h)).slice(0, lvl === 1 ? 4 + k : 8 + k)); enk = bfs(s, h, E); } while (g++ < 3000 && (enk < mn || enk > mx || (lvl === 2 && g < 2000 && enk <= Math.abs(s[0] - h[0]) + Math.abs(s[1] - h[1]))));
    const N = lvl === 1 ? enk + 2 : enk, B = pick(KBINA), dizi = [], es = Math.min(76, 350 / Math.ceil(N / 2) - 10), engel = [...E].map((q, i) => { const [c, r] = q.split(',').map(Number); return i % 3 ? `<image href="oyun2/k/cam-agaci.webp" x="${kx(c) - 40}" y="${ky(r) - 44}" width="80" height="80"/>` : `<image href="oyun2/k/bina-ayna.webp" x="${kx(c) - 44}" y="${ky(r) - 44}" width="88" height="88"/>`; }).join('');
    sv.innerHTML = zemin + engel + bin(B, ...h, true) + '<g id="kuO"></g>' + pano2(760, 90, 390, 620) + yz(lvl === 2 ? `Yalnız ${N} kart` : 'Yol kartları', 955, 140, 32, '#1864ab') + '<g id="kuS"></g><g id="kuK"></g>';
    const sx = i => { const m = Math.ceil(N / 2), r = i < m ? 0 : 1, u = r ? N - m : m; return [955 + ((r ? i - m : i) - (u - 1) / 2) * (es + 10), 210 + r * (es + 16)]; };
    const ciz = (yan) => { $('kuS').innerHTML = Array.from({ length: N }, (_, i) => { const [x, y] = sx(i); return `<g class="kuY" data-i="${i}" transform="translate(${x} ${y})" style="cursor:pointer"><rect x="${-es / 2}" y="${-es / 2}" width="${es}" height="${es}" rx="${es * .2}" fill="#f1f3f5" stroke="#adb5bd" stroke-width="3" stroke-dasharray="8 6"/>${dizi[i] ? okK(dizi[i], es, i === yan ? '#e03131' : '#1971c2') : ''}</g>`; }).join('');
      $('kuS').querySelectorAll('.kuY').forEach(q => q.addEventListener('click', () => { if (KILIT || mesgul) return; const i = +q.dataset.i; if (i < dizi.length) { dizi.splice(i, 1); sTik(); ciz(); } })); };
    let mesgul = false; const kat = $('kuO'); kat.innerHTML = ordek(kx(s[0]), ky(s[1])); ciz();
    const ekle = y => { if (mesgul) return; if (dizi.length >= N) { ctx.yanlis('Kart yeri kalmadı. Bir karta dokunursan geri alınır.'); return; } dizi.push(y); sPop(); ciz(); };
    const YL = ['yukari', 'sol', 'sag', 'asagi'], YK = [[955, 440], [855, 530], [1055, 530], [955, 620]];
    tasima($('kuK'), YL.map((y, i) => ({ x: YK[i][0], y: YK[i][1], svg: okK(y, 84, '#e8590c') })), (x, y) => icinde(x, y, [770, 150, 1140, 210 + 2 * es]) ? 0 : -1, i => { ekle(YL[i]); return false; }, true);
    const yurut = () => { if (KILIT || mesgul || !dizi.length) return; mesgul = true; let [c, r] = s, i = 0;
      const son = t => { mesgul = false; ctx.yanlis(t); zaman(() => { kat.innerHTML = ordek(kx(s[0]), ky(s[1])); ciz(); }, 1300); };
      const adim = () => { if (c === h[0] && r === h[1]) { mesgul = false; yildizPatla(kx(c), ky(r)); ctx.dogru('Paket teslim edildi!', `<b>${i} adım</b><small>${i === enk ? 'Bu en kısa yol!' : `En kısa yol ${enk} adım. Bir dahaki sefere dene.`}</small>`, 2800, 'sag'); return; }
        if (i >= dizi.length) return son('Ördek hedefe varamadı. Eksik kaç adım var?'); const [a, b] = KY[dizi[i]], n = [c + a, r + b], x0 = kx(c), y0 = ky(r);
        if (n[0] < 0 || n[1] < 0 || n[0] >= U || n[1] >= V || E.has(String(n))) { ciz(i); return son('Yol kapalı! Kırmızı karta bak, onu değiştir.'); }
        tween(280, t => { kat.innerHTML = ordek(x0 + a * C * t, y0 + b * C * t - Math.sin(t * Math.PI) * 12); }, () => { [c, r] = n; i++; sTik(); zaman(adim, 60); }); }; adim(); };
    eylem('<button class="cta" id="kuGo">Yürü</button><button class="cta alt" id="kuSil">Hepsini sil</button>'); $('kuGo').onclick = yurut; $('kuSil').onclick = () => { if (KILIT || mesgul) return; dizi.length = 0; sTik(); ciz(); };
    setInstr(k === 0 ? (lvl === 1 ? 'Paketi binaya götürelim. Turuncu ok kartlarına dokun, kartlar sıraya dizilsin. Sonra Yürü düğmesine bas. Ağaçlardan ve gölden geçilmez.' : `Bu kez yalnız ${N} kartın var. En kısa yolu bul.`) : lvl === 1 ? 'Yolu ok kartlarıyla kur.' : `En kısa yolu bul. ${N} kartın var.`);
    if (window.__TEST) window.__coz = () => { const D = {}, q = [[...s]]; D[s] = []; while (q.length) { const p = q.shift(); if (String(p) === String(h)) break; Object.entries(KY).forEach(([y, [a, b]]) => { const n = [p[0] + a, p[1] + b]; if (n[0] >= 0 && n[1] >= 0 && n[0] < U && n[1] < V && !E.has(String(n)) && !D[n]) { D[n] = [...D[p], y]; q.push(n); } }); } dizi.length = 0; dizi.push(...D[h]); ciz(); yurut(); };
  },
};

/* ===================== DONDURMA KULÜBESİ: grafik kurma, grafik okuma, örüntü ===================== */
const TAT = [['çilekli', '#ff8fa3'], ['limonlu', '#ffe066'], ['çikolatalı', '#8d5a3a'], ['naneli', '#8ce99a']];
const kulah = (c, s, n) => `<g transform="scale(${s})"><path d="M-20 0 L20 0 L0 48 Z" fill="#e3b47c" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M-11 0 L7 30 M11 0 L-7 30" stroke="#b98046" stroke-width="2"/>${Array.from({ length: n || 1 }, (_, i) => `<circle cy="${-13 - i * 27}" r="21" fill="${c}" stroke="${renkKoyu(c)}" stroke-width="3"/><ellipse cx="-7" cy="${-20 - i * 27}" rx="6" ry="4" fill="#fff" opacity=".6"/>`).join('')}</g>`;
YER.dondurma = {
  id: 'dondurma', sayfa: 2, ad: 'Dondurma Kulübesi', ders: 'Matematik', beceri: 'Grafik kurma, okuma ve örüntü', ikon: '🍦', renk: '#e64980', harita: { x: 962, y: 572 }, gorevSay: [3, 5, 5],
  hikaye: 'Sahildeki kulübede bugün çok dondurma satıldı. En çok hangisi sevildi? Grafiği birlikte kuralım, sonra sıradaki külahı bulalım.',
  seviyeler: [['Grafiği kur', 'Satılan dondurmaları sütunlara diz.'], ['Grafiği oku', 'Kaç tane, kaç fazla?'], ['Sıradaki külah', 'Örüntünün kuralını bul.']],
  bina: bina2('oyun3/r/bina-koy.webp', `<g transform="translate(0 -4) scale(.55)">${kulah('#ff8fa3', 1)}</g>`),
  gorev(lvl, k, ctx){
    const arka = sahne2('oyun3/s/koy.webp', 1.1), marti = kis('oyun4/k/marti-kaptan.webp', 1125, 745, 180);
    const eksen = (x, y, w, h, n, by, sayi) => `<path d="M${x} ${y} V${y + h} H${x + w}" fill="none" stroke="#5b4a2a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + h - (i + 1) * by} H${x + w}" stroke="#d9c9a3" stroke-width="2.5"/>${sayi ? yz(i + 1, x - 22, y + h - (i + 1) * by + 9, 25, '#5b4a2a') : ''}`).join('');
    if (lvl === 0) {
      const T = shuffle(TAT).slice(0, k ? 4 : 3); let say, g = 0; do { say = T.map(() => rint(1, k ? 4 : 5)); } while (g++ < 200 && (say.filter(v => v === Math.max(...say)).length > 1 || say.reduce((a, b) => a + b, 0) > 11 || say.filter(v => v === Math.min(...say)).length > 1));
      const L = shuffle(T.flatMap((t, i) => Array(say[i]).fill(i))), GX = 580, GY = 150, GW = 520, GH = 440, by = 80, sw = GW / T.length, kon = T.map(() => 0); let bitti = false;
      sv.innerHTML = arka + pano2(60, 90, 420, 620, .9) + yz('Satılanlar', 270, 142, 32, '#a61e4d') + pano2(510, 90, 630, 620, .95) + eksen(GX, GY, GW, GH, 5, by) + T.map(([ad, c], i) => `<g>${yz(ad, GX + (i + .5) * sw, GY + GH + 38, 26)}<g transform="translate(${GX + (i + .5) * sw} ${GY + GH + 66})"><rect x="-26" y="-14" width="52" height="24" rx="12" fill="${c}" stroke="${renkKoyu(c)}" stroke-width="3"/></g></g>`).join('') + '<g id="dnS"></g><g id="dnK"></g>';
      const ciz = (v) => { $('dnS').innerHTML = T.map(([, c], i) => `<g class="dnC" data-i="${i}" style="cursor:pointer"><rect x="${GX + i * sw + 6}" y="${GY}" width="${sw - 12}" height="${GH}" fill="${v === i ? '#fff3bf' : 'transparent'}"/>${Array.from({ length: kon[i] }, (_, j) => `<g transform="translate(${GX + (i + .5) * sw} ${GY + GH - j * by - 40})"><rect x="${-sw * .34}" y="-37" width="${sw * .68}" height="74" rx="10" fill="${c}" opacity=".4"/><g transform="translate(0 -4)">${kulah(c, .78)}</g></g>`).join('')}</g>`).join('');
        $('dnS').querySelectorAll('.dnC').forEach(q => q.addEventListener('click', () => { if (bitti && !KILIT) sec(+q.dataset.i); })); };
      const koy = (i, h) => { if (L[i] !== h) { ctx.yanlis(`Bu dondurma ${T[L[i]][0]}. Sütunun altındaki renge bak.`); return false; } kon[h]++; sPop(); bildirimKapat(); ciz();
        if (kon.reduce((a, b) => a + b, 0) === L.length) { bitti = true; zaman(() => setInstr(soru === 'cok' ? 'Grafik hazır! En çok satılan hangisi? O sütuna dokun.' : 'Grafik hazır! En az satılan hangisi? O sütuna dokun.'), 200); } return true; };
      const soru = k === 1 ? 'az' : 'cok', dg = say.indexOf(soru === 'cok' ? Math.max(...say) : Math.min(...say));
      const sec = i => { if (i !== dg) { ctx.yanlis('Sütunların boyunu karşılaştır.'); return; } ciz(i); ctx.dogru(`Evet! ${soru === 'cok' ? 'En çok' : 'En az'} ${T[i][0]} dondurma satıldı.`, `<b>${BUYUK(T[i][0])}: ${say[i]}</b><small>${T.map((t, j) => `${t[0]} ${say[j]}`).join(', ')}</small>`, 3000, 'sag'); };
      ciz(); const G = tasima($('dnK'), L.map((t, i) => ({ x: 150 + (i % 3) * 120, y: 222 + Math.floor(i / 3) * 124, svg: `<circle r="50" fill="transparent"/>${kulah(T[t][1], 1)}` })), (x, y) => icinde(x, y, [GX, GY - 40, GX + GW, GY + GH + 90]) ? Math.floor((x - GX) / sw) : -1, koy);
      setInstr(k === 0 ? 'Bugün satılan dondurmalar solda. Her birini grafikte kendi sütununa sürükle. Alttan yukarıya dizilirler.' : 'Dondurmaları sütunlarına diz.');
      if (window.__TEST) window.__coz = () => { G.forEach((q, i) => { if (koy(i, L[i])) q.remove(); }); setInstr('…'); sec(dg); };
      return;
    }
    if (lvl === 1) {
      const gun = ['Cumartesi', 'Pazar'], cift = k >= 3, T = TAT, say = T.map(() => rint(2, 9)), sy2 = T.map(() => rint(2, 9)); let g = 0; const by = 42, GX = 210, GY = 170, GW = 700, GH = 9 * by + 20, sw = GW / 4;
      while (new Set(say).size < 4 && g++ < 200) T.forEach((_, i) => say[i] = rint(2, 9));
      let [a, b] = shuffle([0, 1, 2, 3]).slice(0, 2); if (say[a] < say[b]) [a, b] = [b, a];
      let soru, cev, kart_, ip, vur = [a, b];
      if (k === 0) { soru = `Kaç tane ${T[a][0]} dondurma satıldı?`; cev = say[a]; kart_ = `<b>${say[a]}</b>`; ip = 'Sütunun tepesinden soldaki sayıya bak.'; vur = [a]; }
      else if (k === 1) { soru = `${BUYUK(T[a][0])} dondurma, ${T[b][0]} dondurmadan kaç tane fazla satıldı?`; cev = say[a] - say[b]; kart_ = `${say[a]} − ${say[b]} = <b>${cev}</b>`; ip = 'İki sütunun boyunu karşılaştır. Uzun olan kaç basamak yukarıda?'; }
      else if (k === 2) { soru = `${BUYUK(T[a][0])} ve ${T[b][0]} dondurma toplam kaç tane satıldı?`; cev = say[a] + say[b]; kart_ = `${say[a]} + ${say[b]} = <b>${cev}</b>`; ip = 'İki sütunun sayılarını oku, sonra topla.'; }
      else if (k === 3) { while (sy2[a] === say[a]) sy2[a] = rint(2, 9); const f = Math.abs(say[a] - sy2[a]), c = say[a] > sy2[a]; soru = `${BUYUK(T[a][0])} dondurma ${c ? 'cumartesi' : 'pazar'} günü kaç tane fazla satıldı?`; cev = f; kart_ = `${Math.max(say[a], sy2[a])} − ${Math.min(say[a], sy2[a])} = <b>${f}</b>`; ip = 'Aynı dondurmanın iki sütununa bak: biri cumartesi, biri pazar.'; vur = [a]; }
      else { soru = `Pazar günü ${T[a][0]} ve ${T[b][0]} dondurma toplam kaç tane satıldı?`; cev = sy2[a] + sy2[b]; kart_ = `${sy2[a]} + ${sy2[b]} = <b>${cev}</b>`; ip = 'Yalnız çizgili sütunlara bak. Onlar pazar günü.'; }
      const sut = (i, v, x, w, ciz_) => `<rect x="${x}" y="${GY + GH - v * by}" width="${w}" height="${v * by}" rx="8" fill="${T[i][1]}" stroke="${renkKoyu(T[i][1])}" stroke-width="4"/>${ciz_ ? `<rect x="${x}" y="${GY + GH - v * by}" width="${w}" height="${v * by}" rx="8" fill="url(#dnCz)"/>` : ''}`;
      sv.innerHTML = arka + `<defs><pattern id="dnCz" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="14" fill="#fff" opacity=".65"/></pattern></defs>` + pano2(120, 60, 840, 660) + yz(cift ? 'Hafta sonu satılan dondurmalar' : 'Satılan dondurmalar', 540, 112, 32, '#a61e4d') + (cift ? `<g transform="translate(330 142)"><rect x="-14" y="-14" width="28" height="22" rx="5" fill="#adb5bd"/>${yz(gun[0], 24, 5, 23, '#1f2a24', 'start')}<g transform="translate(260 0)"><rect x="-14" y="-14" width="28" height="22" rx="5" fill="#adb5bd"/><rect x="-14" y="-14" width="28" height="22" rx="5" fill="url(#dnCz)"/>${yz(gun[1], 24, 5, 23, '#1f2a24', 'start')}</g></g>` : '') + eksen(GX, GY, GW, GH, 9, by, true) + T.map((t, i) => (cift ? sut(i, say[i], GX + i * sw + 20, 62) + sut(i, sy2[i], GX + i * sw + 90, 62, true) : sut(i, say[i], GX + i * sw + 40, sw - 80)) + yz(t[0], GX + (i + .5) * sw, GY + GH + 38, 26)).join('') + '<g id="dnV"></g>' + marti;
      setInstr(soru); let hata = 0;
      rakamKur([{ t: String(cev), ok: true }, { t: '0' }], () => ctx.dogru(`Evet! ${BUYUK(sayiSoz(cev))}.`, kart_, 2600, 'sag'), () => { ctx.yanlis(ip); if (++hata > 1) $('dnV').innerHTML = vur.map(i => `<rect x="${GX + i * sw + 10}" y="${GY - 6}" width="${sw - 20}" height="${GH + 56}" rx="14" fill="none" stroke="#e03131" stroke-width="6" stroke-dasharray="14 9"/>`).join(''); });
      if (window.__TEST) window.__coz = () => $('eylem').querySelector('.sec3[data-i="0"]').click();
      return;
    }
    if (k < 2) {
      const d = k === 0 ? 1 : 2, a = k === 0 ? 1 : pick([1, 2]), D = [0, 1, 2, 3].map(i => a + i * d), c = pick(TAT)[1]; let n = 0; const X = i => 210 + i * 200, Y = 590;
      sv.innerHTML = arka + pano2(80, 90, 960, 620, .88) + D.slice(0, 3).map((m, i) => `<g transform="translate(${X(i)} ${Y})">${kulah(c, 1.5, m)}</g>`).join('') + `<rect x="${X(3) - 78}" y="130" width="156" height="555" rx="24" fill="#fff3bf" fill-opacity=".7" stroke="#f08c00" stroke-width="5" stroke-dasharray="14 10"/><g id="orU"></g><g id="orT"></g>`;
      const ciz = () => { $('orU').innerHTML = `<g transform="translate(${X(3)} ${Y})" style="cursor:pointer">${n ? kulah(c, Math.min(1.5, 440 / (n * 27 + 20)), n) : '<path d="M-30 0 L30 0 L0 72 Z" fill="#e3b47c" stroke="#8a5a2b" stroke-width="4"/>'}</g>`; $('orU').firstChild.addEventListener('click', () => { if (KILIT || !n) return; n--; sTik(); ciz(); }); };
      ciz(); const ekle = () => { if (n >= 10) return; n++; sPop(); ciz(); };
      tasima($('orT'), [{ x: 965, y: 330, svg: `<circle r="58" fill="#fff" opacity=".8"/><circle r="34" fill="${c}" stroke="${renkKoyu(c)}" stroke-width="4"/><ellipse cx="-11" cy="-12" rx="9" ry="6" fill="#fff" opacity=".6"/>` }], (x, y) => icinde(x, y, [X(3) - 90, 110, X(3) + 90, 690]) ? 0 : -1, () => { ekle(); return false; }, true);
      const bak = () => { if (KILIT) return; if (n !== D[3]) { ctx.yanlis(n < D[3] ? 'Daha top gerekli. Külahlarda her adımda kaç top artıyor?' : 'Fazla oldu. Külahlarda her adımda kaç top artıyor?'); return; } ctx.dogru(`Harika! Her adımda ${sayiSoz(d)} top artıyor.`, `${D.slice(0, 3).join(', ')}, <b>${D[3]}</b><small>Kural: her adımda ${d} artar.</small>`, 3000, 'sag'); };
      eylem('<button class="cta" id="orBak">Tamam</button>'); $('orBak').onclick = bak;
      setInstr(k === 0 ? 'Külahlardaki toplar bir kurala göre artıyor. Dördüncü külahta kaç top olmalı? Dondurma topunu külaha sürükle. Fazla olursa külaha dokun.' : 'Dördüncü külaha kaç top koymalısın?');
      if (window.__TEST) window.__coz = () => { n = D[3]; ciz(); bak(); };
      return;
    }
    const kural = k === 2 ? pick([2, 5]) : k === 3 ? pick([3, 4, 10]) : -pick([2, 5, 10]), a = kural > 0 ? rint(1, kural === 10 ? 30 : 12) : rint(6, 9) * Math.abs(kural) , D = Array.from({ length: 6 }, (_, i) => a + i * kural), bos = k === 2 ? [4, 5] : k === 3 ? [2, 5] : [1, 4], dolu = {};
    const X = i => 160 + i * 176, Y = 330, kart_ = shuffle([...bos.map(i => D[i]), ...shuffle([D[bos[0]] + 1, D[bos[1]] - 1, D[bos[0]] - (Math.abs(kural) > 2 ? 2 : 3), D[bos[1]] + (Math.abs(kural) > 2 ? 2 : 3)]).filter((v, i, q) => v >= 0 && !D.includes(v) && q.indexOf(v) === i).slice(0, 3)]);
    sv.innerHTML = arka + pano2(50, 130, 1100, 350) + '<g id="orS"></g><g id="orT"></g>';
    const ciz = () => { $('orS').innerHTML = D.map((v, i) => { const b = bos.includes(i) && !dolu[i]; return `${i < 5 ? `<path d="M${X(i) + 62} ${Y - 40} h44 m-13 -11 l13 11 l-13 11" stroke="#c9b58c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<g transform="translate(${X(i)} ${Y})"><path d="M-46 0 L46 0 L0 110 Z" fill="#e3b47c" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/><circle cy="-36" r="56" fill="${b ? '#fff' : TAT[i % 4 === 2 ? 0 : i % 4][1]}" stroke="${b ? '#f08c00' : '#8a5a2b'}" stroke-width="5" ${b ? 'stroke-dasharray="12 9"' : ''}/>${b ? yz('?', 0, -16, 52, '#f08c00') : `<circle cy="-36" r="38" fill="#fff" opacity=".85"/>${yz(v, 0, -18, 44)}`}</g>`; }).join(''); };
    ciz(); const koy = (i, h) => { if (kart_[i] !== D[h]) { ctx.yanlis(`Yan yana iki sayıya bak. ${kural > 0 ? 'Sayılar her adımda kaç artıyor?' : 'Sayılar her adımda kaç azalıyor?'}`); return false; } dolu[h] = true; sPop(); bildirimKapat(); ciz(); if (bos.every(b => dolu[b])) ctx.dogru(`Harika! Kural: her adımda ${sayiSoz(Math.abs(kural))} ${kural > 0 ? 'artıyor' : 'azalıyor'}.`, `<b>${D.join(', ')}</b><small>Her adımda ${Math.abs(kural)} ${kural > 0 ? 'artar' : 'azalır'}.</small>`, 3200, 'sag'); return true; };
    const G = tasima($('orT'), kart_.map((v, i) => ({ x: 600 + (i - (kart_.length - 1) / 2) * 150, y: 600, svg: `<rect x="-58" y="-46" width="116" height="100" rx="20" fill="#e64980" opacity=".4"/><rect x="-58" y="-52" width="116" height="100" rx="20" fill="#fff0f6" stroke="#e64980" stroke-width="4"/>${yz(v, 0, 16, 52)}` })), (x, y) => bos.findIndex(b => !dolu[b] && Math.abs(x - X(b)) < 80 && y > 190 && y < 480) < 0 ? -1 : bos.find(b => !dolu[b] && Math.abs(x - X(b)) < 80), koy);
    setInstr(k === 2 ? 'Şimdi külahlarda sayılar var. Kuralı bul, soru işaretlerinin yerine doğru sayıyı sürükle.' : 'Kuralı bul, eksik sayıları yerine koy.');
    if (window.__TEST) window.__coz = () => bos.forEach(b => { const i = kart_.indexOf(D[b]); if (koy(i, b)) G[i].remove(); });
  },
};
