// Ortak oyun yardımcıları: Ladin Kasabası (yerler5-7) ve Kâşif Adası (ada4-6) kullanır. motor.js ve etkilesim.js'ten SONRA yüklenir.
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
// Şekil: ortası 0,0; w × h
const sekilD = (t, w, h, renk, bos) => { const a = bos ? `fill="#fffdf6" fill-opacity=".7" stroke="#8a7a5c" stroke-width="3" stroke-dasharray="9 7"` : `fill="${renk}" stroke="${renkKoyu(renk)}" stroke-width="4" stroke-linejoin="round"`;
  return t === 'daire' ? `<ellipse rx="${w / 2}" ry="${h / 2}" ${a}/>` : t === 'ucgen' ? `<path d="M0 ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z" ${a}/>` : `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" ${a}/>`; };
const agirlik = (n, s, br) => `<g transform="scale(${s || 1})"><path d="M-13 -36 a13 13 0 0 1 26 0" fill="none" stroke="#5c4a1e" stroke-width="7"/><path d="M-26 -34 H26 L36 32 H-36 Z" fill="#e0b13a" stroke="#8a6a14" stroke-width="4" stroke-linejoin="round"/>${yz(n, 0, 8, n > 99 ? 25 : 34, '#4a3608')}${yz(br || 'kg', 0, 28, 17, '#4a3608')}</g>`;
const LEVHA2 = {
  dur: '<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#e63946" stroke="#fff" stroke-width="4"/><polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="none" stroke="#1f2a24" stroke-width="2"/><text x="50" y="62" text-anchor="middle" font-family="Andika" font-size="31" fill="#fff" font-weight="700">DUR</text>',
  yaya: '<rect x="6" y="6" width="88" height="88" rx="8" fill="#1d6fd8" stroke="#1f2a24" stroke-width="2"/><polygon points="50,16 86,82 14,82" fill="#fff"/><circle cx="52" cy="40" r="5" fill="#1f2a24"/><path d="M50 46 L46 62 M50 46 L58 58 M46 62 L40 74 M46 62 L54 74 M48 52 L40 58" stroke="#1f2a24" stroke-width="4" stroke-linecap="round"/><path d="M24 78 H76" stroke="#1f2a24" stroke-width="3" stroke-dasharray="6 4"/>',
  okul: '<polygon points="50,6 96,90 4,90" fill="#fff" stroke="#e63946" stroke-width="9" stroke-linejoin="round"/><circle cx="40" cy="44" r="5" fill="#1f2a24"/><circle cx="60" cy="50" r="4" fill="#1f2a24"/><path d="M40 50 L38 66 L32 78 M38 66 L44 78 M40 54 L50 58 M60 55 L59 68 L55 78 M59 68 L64 78" stroke="#1f2a24" stroke-width="4" stroke-linecap="round" fill="none"/>',
  bisiklet: '<circle cx="50" cy="50" r="44" fill="#1d6fd8" stroke="#1f2a24" stroke-width="2"/><circle cx="32" cy="60" r="12" fill="none" stroke="#fff" stroke-width="4"/><circle cx="68" cy="60" r="12" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 60 L44 40 L60 40 L68 60 M44 40 L52 60 L60 40 M40 34 H50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
  girilmez: '<circle cx="50" cy="50" r="44" fill="#e63946" stroke="#1f2a24" stroke-width="2"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>',
  durak: '<rect x="6" y="6" width="88" height="88" rx="8" fill="#1d6fd8" stroke="#1f2a24" stroke-width="2"/><rect x="24" y="24" width="52" height="44" rx="6" fill="#fff"/><rect x="30" y="30" width="40" height="18" fill="#1d6fd8"/><circle cx="34" cy="72" r="6" fill="#fff"/><circle cx="66" cy="72" r="6" fill="#fff"/>',
  hastane: '<rect x="6" y="6" width="88" height="88" rx="8" fill="#1d6fd8" stroke="#1f2a24" stroke-width="2"/><rect x="22" y="22" width="56" height="56" fill="#fff"/><text x="50" y="67" text-anchor="middle" font-family="Andika" font-size="46" fill="#1d6fd8" font-weight="700">H</text>',
};
const levha2 = (ad, s) => `<g transform="scale(${s / 100}) translate(-50 -50)">${LEVHA2[ad]}</g>`;
const bayrakTR = (x, y, h) => { const G = h; return `<g transform="translate(${x} ${y})"><rect width="${G * 1.5}" height="${G}" fill="#e30a17"/><circle cx="${G * .5}" cy="${G * .5}" r="${G * .25}" fill="#fff"/><circle cx="${G * .5625}" cy="${G * .5}" r="${G * .2}" fill="#e30a17"/><path d="${Array.from({ length: 10 }, (_, i) => { const a = Math.PI + i * Math.PI / 5, r = (i % 2 ? .04775 : .125) * G; return (i ? 'L' : 'M') + (G * .8208 + Math.cos(a) * r).toFixed(2) + ' ' + (G * .5 + Math.sin(a) * r).toFixed(2); }).join(' ')} Z" fill="#fff"/></g>`; };
/* ---------- Cevabı metinde bul: parçalı metin, sırayla sorular; çocuk cevap olan söze dokunur ---------- */
// veri: ['parça|parça|…', [[soru, doğru parça no, ipucu], …]]
function kanitOyun(ctx, k, veri, arka, kar){
  const [ham, S_] = veri, P = ham.split('|'), px = 41, W_ = 955, bul = {}; let s = 0;
  // parçaları satırlara yerleştir
  let x = 0, r = 0; const YR = P.map(p => { const w = olc(p, px) + 14; if (x + w > W_) { x = 0; r++; } const o = [x, r, w]; x += w + 6; return o; }), Y0 = 160;
  sv.innerHTML = arka + pano2(70, 90, 1060, 400) + '<g id="knM"></g><g id="knS"></g>' + kar;
  const RK = ['#ffec99', '#b2f2bb', '#a5d8ff'];
  const ciz = () => { $('knM').innerHTML = P.map((p, i) => { const [x, r, w] = YR[i], y = Y0 + r * 70; return `<g class="knP" data-i="${i}" style="cursor:pointer"><rect x="${120 + x - 5}" y="${y - 45}" width="${w}" height="62" rx="12" fill="${bul[i] !== undefined ? RK[bul[i]] : 'transparent'}"/>${yz(p, 120 + x + 2, y, px, '#1f2a24', 'start')}</g>`; }).join(''); $('knM').querySelectorAll('.knP').forEach(g => g.addEventListener('click', () => sec(+g.dataset.i)));
    $('knS').innerHTML = S_.map(([q], i) => i > s ? '' : `<g transform="translate(70 ${520 + i * 74})"><rect width="880" height="62" rx="20" fill="${i < s ? RK[i] : '#fff'}" stroke="${i < s ? renkKoyu(RK[i]) : '#7048e8'}" stroke-width="4"/>${yz(q, 26, 41, 30, '#1f2a24', 'start')}${i < s ? yz('✓', 846, 43, 34, '#2f9e44') : ''}</g>`).join(''); };
  const sec = i => { if (KILIT || s >= S_.length) return; if (i !== S_[s][1]) { ctx.yanlis(S_[s][2]); return; } bul[i] = s; s++; sOk(); bildirimKapat(); ciz(); if (s >= S_.length) ctx.dogru('Harika! Bütün cevapları metinde buldun.', '', 2600); else { const q = S_[s][0]; zaman(() => setInstr(q), 500); } };
  ciz(); setInstr((k === 0 ? 'Metni kendin oku. Sorunun cevabı metnin içinde. Cevabı bulunca o söze dokun. ' : 'Metni oku. ') + S_[0][0]);
  if (window.__TEST) window.__coz = () => S_.forEach(q => sec(q[1]));
}
/* ---------- Örüntü / ritmik sayma: D sayıları, bos = boş yerlerin sırası; tas(i, v, bosMu) bir basamağın SVG'si ---------- */
function diziOyun(ctx, o){
  const { D, bos } = o, X = o.X, Y = o.Y, dolu = {}, kart_ = shuffle([...bos.map(i => D[i]), ...o.tuzak]);
  sv.innerHTML = o.arka + '<g id="dzS"></g><g id="dzT"></g>' + (o.kar || '');
  const ciz = () => { $('dzS').innerHTML = D.map((v, i) => `<g transform="translate(${X(i)} ${Y(i)})">${o.tas(i, v, bos.includes(i) && !dolu[i])}</g>`).join(''); };
  ciz(); const koy = (i, h) => { if (kart_[i] !== D[h]) { ctx.yanlis(o.ipucu); return false; } dolu[h] = true; sPop(); bildirimKapat(); ciz(); if (bos.every(b => dolu[b])) ctx.dogru(o.soz, o.son, 3200, 'sag'); return true; };
  const G = tasima($('dzT'), kart_.map((v, i) => ({ x: 600 + (i - (kart_.length - 1) / 2) * 158, y: o.ky || 640, svg: `<rect x="-64" y="-42" width="128" height="96" rx="20" fill="${o.renk}" opacity=".4"/><rect x="-64" y="-48" width="128" height="96" rx="20" fill="#fff" stroke="${o.renk}" stroke-width="4"/>${yz(v, 0, 17, 48)}` })), (x, y) => { const b = bos.filter(b => !dolu[b]).map(b => [Math.hypot(x - X(b), y - Y(b)), b]).sort((p, q) => p[0] - q[0])[0]; return b && b[0] < 95 ? b[1] : -1; }, koy);
  if (window.__TEST) window.__coz = () => bos.forEach(b => { const i = kart_.indexOf(D[b]); if (koy(i, b)) G[i].remove(); });
}
