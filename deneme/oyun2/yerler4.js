// Ladin Kasabası — Palamut Ormanı: gizli yüzlük tablo. 10 sıra, her sırada 10 ağaç; numaralar karın altında.
// Seviye 1 yol (tam tablo), Seviye 2 haritanın kopan parçası (kenar yok, yalnız ilişki), Seviye 3 uzak ağaç (rakamlarla kur; sonra tablosuz, yalnız oklar).
// Kural söylenmez; +1 / +10 etiketleri ve işlem cümlesi yalnız doğru cevaptan sonra görünür.
"use strict";
const palamut = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-15 -2 C-15 14 -6 22 0 26 C6 22 15 14 15 -2 Z" fill="#c9853f" stroke="#7a4a1c" stroke-width="2.5"/><path d="M-9 2 C-9 10 -6 14 -3 17" stroke="#e9b679" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-19 -2 C-19 -16 -8 -19 0 -19 C8 -19 19 -16 19 -2 Q0 5 -19 -2 Z" fill="#8a5a2b" stroke="#5e3a17" stroke-width="2.5"/><path d="M0 -19 Q1 -26 5 -28" stroke="#5e3a17" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
const YO = { sag: [0, 1], sol: [0, -1], alt: [1, 0], ust: [-1, 0] }, OK_ACI = { sag: 0, alt: 90, sol: 180, ust: 270 };
YER.orman = {
  id: 'orman', ad: 'Palamut Ormanı', ders: 'Matematik', beceri: 'Yüzlük tabloda sayılar arası ilişki', ikon: '🌰', renk: '#8a5a2b', harita: { x: 165, y: 205 }, gorevSay: [5, 5, 6],
  hikaye: 'Fındık ormanda 10 sıra ağaç saydı. Her sırada 10 ağaç var. Gece kar yağdı ve ağaçların numaraları kapandı. Fındık palamutlarını ancak sen yardım edersen bulur.',
  seviyeler: [['Karlı yol', 'Görünen sayıdan başla, yoldaki ağaçların numaralarını bul.'], ['Haritanın parçası', 'Tablonun yalnız bir parçası var. Boş kareleri tamamla.'], ['Uzak ağaç', 'Satır satır, kare kare ilerle. Palamudun numarasını rakamlarla kur.']],
  bina(){ const cam = (x, y, w) => `<image href="oyun2/k/cam-agaci.webp" x="${x - w / 2}" y="${y - w}" width="${w}" height="${w}"/>`;
    return `${golge(0, 2, 74)}${cam(-40, -4, 104)}${cam(42, -6, 96)}${cam(0, 4, 118)}<g transform="translate(30 -18)"><circle r="31" fill="#fffdf6" stroke="#8a5a2b" stroke-width="4"/>${palamut(0, 0, .95)}</g>`; },
  gorev(lvl, k, ctx){
    const NAV = '#1f2a24', sat = n => Math.floor((n - 1) / 10), sut = n => (n - 1) % 10, no = (r, c) => r * 10 + c + 1;
    const icte = (r, c) => r >= 0 && r < 10 && c >= 0 && c < 10;
    const resim = '<image href="oyun2/s/orman.webp" x="-240" y="0" width="1680" height="760" preserveAspectRatio="xMidYMax slice"/>';   // geniş ekranda iki yana aynalanır
    const arka = `<rect x="-3000" y="-400" width="7200" height="800" fill="#a5d5ea"/><rect x="-3000" y="400" width="7200" height="900" fill="#8fb866"/><g transform="translate(-479 0) scale(-1 1)">${resim}</g><g transform="translate(2879 0) scale(-1 1)">${resim}</g>${resim}`;
    const yazi = (t, x, y, px, renk) => `<text x="${x}" y="${y + px * .36}" text-anchor="middle" class="ttkb" font-size="${px}" fill="${renk || NAV}">${t}</text>`;
    const cam = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".42"><rect x="-3" y="9" width="6" height="8" fill="#9a7a58"/><path d="M0 -18 L11 -3 L6 -3 L15 10 L-15 10 L-6 -3 L-11 -3 Z" fill="#7fb59a"/></g>`;
    const C = lvl === 1 ? 104 : 62; let GX = 66, GY = 96, r0 = 0, c0 = 0;
    const kx = n => GX + (sut(n) - c0 + .5) * C, ky = n => GY + (sat(n) - r0 + .5) * C;
    const tablo = () => `<rect x="${GX - 16}" y="${GY - 16}" width="${10 * C + 32}" height="${10 * C + 32}" rx="18" fill="#b98046" stroke="#7a4a1c" stroke-width="4"/>` + Array.from({ length: 100 }, (_, i) => `<rect x="${kx(i + 1) - C / 2 + 1}" y="${ky(i + 1) - C / 2 + 1}" width="${C - 2}" height="${C - 2}" rx="6" fill="${(sat(i + 1) + sut(i + 1)) % 2 ? '#fff' : '#f3f8fc'}"/>${cam(kx(i + 1), ky(i + 1), C / 48)}`).join('');
    const kare = (n, tur) => { const [f, s] = { mavi: ['#7ccbf2', '#2c86b8'], sari: ['#ffdf5a', '#d9a900'], hedef: ['#ffb84d', '#d9730d'], yesil: ['#bdebc3', '#2e9256'] }[tur];
      return `<rect x="${kx(n) - C / 2 + 1}" y="${ky(n) - C / 2 + 1}" width="${C - 2}" height="${C - 2}" rx="8" fill="${f}" stroke="${s}" stroke-width="${tur === 'hedef' ? 5 : 3}"/>${tur === 'mavi' || tur === 'yesil' ? yazi(n, kx(n), ky(n), C * .52) : ''}`; };
    const findik = (x, y, w) => `<image href="oyun2/k/findik-sincap.webp" x="${x - w / 2}" y="${y - w}" width="${w}" height="${w}"/>`;
    const etiket = (a, b) => { const d = b - a, dik = Math.abs(d) === 10, x = (kx(a) + kx(b)) / 2 + (dik ? C * .48 : 0), y = (ky(a) + ky(b)) / 2 - (dik ? 0 : C * .48), h = Math.max(24, C * .32), w = h * (dik ? 2 : 1.6);
      return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" stroke="#e8590c" stroke-width="2.5"/><text x="${x}" y="${y + h * .3}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="${h * .8}" fill="#c2410c">${d > 0 ? '+' : '−'}${Math.abs(d)}</text>`; };
    const YONSOZ = { sag: 'Sağa gidince sayı 1 artar.', sol: 'Sola gidince sayı 1 azalır.', alt: 'Aşağı inince sayı 10 artar.', ust: 'Yukarı çıkınca sayı 10 azalır.' };

    /* ---------- Seviye 1 ve 2: sayı kartlarını karelere taşı ---------- */
    if (lvl < 2) {
      let L, sq, pal, g = 0;
      do { g++; let r = rint(0, 9), c = rint(0, 9); L = [[r, c]];
        if (lvl === 0) { const d = pick(['alt', 'ust']), y = pick(['sag', 'sol']), m = k === 0 ? ['sag', 'sag', 'alt', 'alt'] : k === 1 ? [d, d, d, y] : pick([[y, d, y, d, d], [d, y, y, d, y], [d, d, y, d, y]]);
          m.forEach(s => { r += YO[s][0]; c += YO[s][1]; L.push([r, c]); });
          const bos = ([a, b], o) => [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([p, q]) => [a + p, b + q]).filter(q => icte(...q) && !L.some(z => String(z) === String(q)) && String(q) !== String(o));
          sq = bos(L[0])[0]; pal = sq && bos(L[L.length - 1], sq)[0];
        } else { const S5 = [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]], [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0]]];
          AKTIF.parca = AKTIF.parca || shuffle(S5); L = AKTIF.parca[k % 5].map(([a, b]) => [r + a, c + b]); sq = pal = [0, 0]; }
      } while (g < 500 && (!L.every(q => icte(...q)) || !sq || !pal));
      if (lvl === 1) { r0 = Math.min(...L.map(q => q[0])); c0 = Math.min(...L.map(q => q[1])); GX = 390 - 1.5 * C; GY = 420 - 1.5 * C; }
      const N = L.map(q => no(...q)), bilinen = lvl === 0 && k < 2 ? N[0] : pick(N), dolu = new Set([bilinen]), hata = {};
      const tuzak = shuffle(N.flatMap(n => [n + 1, n - 1, n + 10, n - 10, n + 11, n - 9])).filter((n, i, a) => n > 0 && n <= 100 && !N.includes(n) && a.indexOf(n) === i).slice(0, 2);
      const kart_ = shuffle([...N.filter(n => n !== bilinen), ...tuzak]), W = 116, H = 88, per = 3;
      const ev = i => { const r = Math.floor(i / per), m = Math.min(per, kart_.length - r * per); return [955 + (i % per - (m - 1) / 2) * (W + 20), 300 + r * (H + 24)]; };
      const parcaKagit = () => `<g transform="rotate(-1.5 390 420)"><path d="M150 214 L190 196 L250 212 L330 194 L420 210 L500 192 L590 210 L628 200 L640 280 L622 350 L642 430 L624 520 L640 620 L560 640 L480 624 L390 644 L300 626 L220 644 L146 628 L158 540 L140 450 L160 360 L142 280 Z" fill="#f6e7c4" stroke="#c9a566" stroke-width="5" stroke-linejoin="round"/></g>`;
      sv.innerHTML = arka + (lvl === 0 ? tablo() + palamut(kx(no(...pal)), ky(no(...pal)), C / 52) : parcaKagit() + `<g transform="translate(1085 742)">${findik(0, 0, 170)}</g>`) + '<g id="orK"></g><g id="orS"></g><g id="orE"></g><g id="orF"></g><g id="orC"></g>';
      if (lvl === 0) $('orF').innerHTML = findik(kx(no(...sq)), ky(no(...sq)) + C * .48, C * 1.15);
      let secili = null, hl = 0;
      const ciz = () => { $('orK').innerHTML = N.map(n => `<g class="orKare" data-n="${n}" style="cursor:pointer">${kare(n, n === bilinen ? 'mavi' : dolu.has(n) ? 'yesil' : n === hl ? 'hedef' : 'sari')}</g>`).join('');
        $('orK').querySelectorAll('.orKare').forEach(g => g.addEventListener('click', () => { if (KILIT || !secili) return; const s = secili; secili = null; isaret(); const n = +g.dataset.n; if (dolu.has(n)) return; git(s, kx(n), ky(n), 240, () => { if (!koy(s, n)) geri(s); }); })); };
      const isaret = () => $('orC').querySelectorAll('.orKart').forEach(g => g.querySelector('.cerceve').setAttribute('opacity', g === secili ? 1 : 0));
      const geri = s => { const [x, y] = ev(+s.dataset.i); git(s, x, y, 240); };
      const hedef = (x, y) => { const a = N.filter(n => !dolu.has(n)).map(n => [Math.hypot(x - kx(n), y - ky(n)), n]).sort((p, q) => p[0] - q[0])[0]; return a && a[0] < C * .85 ? a[1] : 0; };
      const PAL = [['#ffd9dc', '#e59aa2'], ['#d6f2d2', '#8dc489'], ['#d6e7ff', '#8daedd'], ['#eadfff', '#ae97dc'], ['#ffe3c7', '#e0a66c']];
      $('orC').innerHTML = kart_.map((n, i) => { const [x, y] = ev(i), [f, s] = PAL[i % 5]; return `<g class="orKart" data-n="${n}" data-i="${i}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})" style="cursor:grab"><rect class="cerceve" x="${-W / 2 - 8}" y="${-H / 2 - 8}" width="${W + 16}" height="${H + 16}" rx="24" fill="#fff" stroke="#e03131" stroke-width="5" opacity="0"/><rect x="${-W / 2}" y="${-H / 2 + 6}" width="${W}" height="${H}" rx="18" fill="${s}" opacity=".6"/><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="18" fill="${f}" stroke="${s}" stroke-width="4"/>${yazi(n, 0, 0, 52)}</g>`; }).join('');
      function koy(s, n){
        if (+s.dataset.n !== n) { hata[n] = (hata[n] || 0) + 1;
          const ks = [['sag', n - 1, sut(n) > 0], ['sol', n + 1, sut(n) < 9], ['alt', n - 10, n > 10], ['ust', n + 10, n <= 90]].find(([, m, ok]) => ok && dolu.has(m));
          if (!ks) ctx.yanlis('Önce sayısı görünen bir karenin yanındaki kareyi doldur.');
          else { const [y, m] = ks, iki = hata[n] > 1;
            ctx.yanlis(y === 'sag' ? (iki ? `${m} sayısından hemen sonra gelen sayıyı bul.` : `Bu kare ${m} sayısının sağında. Sayı büyür mü, küçülür mü? Kaç?`) : y === 'sol' ? (iki ? `${m} sayısından hemen önce gelen sayıyı bul.` : `Bu kare ${m} sayısının solunda. Sayı büyür mü, küçülür mü? Kaç?`)
              : y === 'alt' ? (iki ? `Kareleri ileriye say: ${[1, 2, 3].map(i => m + i).join(', ')} … Altındaki kareye gelince dur.` : `Bu kare ${m} sayısının altında. Oraya kadar kaç kare geçersin?`) : (iki ? `Kareleri geriye say: ${[1, 2, 3].map(i => m - i).join(', ')} … Üstündeki kareye gelince dur.` : `Bu kare ${m} sayısının üstünde. Oraya kadar kaç kare geri gidersin?`)); }
          return false; }
        dolu.add(n); s.remove(); sPop(); bildirimKapat(); hl = 0; ciz();
        if (dolu.size === N.length) bitti(); else speak(sayiSoz(n)); return true; }
      function bitti(){
        const cift = []; N.forEach(a => [a + 1, a + 10].forEach(b => { if (N.includes(b) && (b - a === 10 || sut(a) < 9)) cift.push([a, b]); }));
        const yol = lvl === 0 ? N.slice(1).map((b, i) => [N[i], b]) : cift, yon = [...new Set(yol.map(([a, b]) => ({ 1: 'sag', '-1': 'sol', 10: 'alt', '-10': 'ust' })[b - a]))];
        ctx.dogru(lvl === 0 ? 'Harika! Fındık palamudunu buldu.' : 'Harika! Haritanın parçası tamam.', `<b>${lvl === 0 ? 'Yol' : 'Komşu sayılar'}</b><small>${yon.map(y => YONSOZ[y]).join('<br>')}</small>`, lvl === 0 ? 4200 : 3600, 'sag');
        if (lvl === 1) { $('orE').innerHTML = cift.map(([a, b]) => etiket(a, b)).join(''); yildizPatla(390, 420); return; }
        const P = [no(...sq), ...N, no(...pal)].map(n => [kx(n), ky(n)]); let i = 0;
        const adim = () => { if (i >= P.length - 1) { yildizPatla(...P[P.length - 1]); return; } const [x0, y0] = P[i], [x1, y1] = P[i + 1];
          tween(300, t => { $('orF').innerHTML = findik(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * C * .5 + C * .48, C * 1.15); }, () => { if (i > 0 && i < N.length) $('orE').innerHTML += etiket(N[i - 1], N[i]); i++; sTik(); zaman(adim, 90); }); };
        zaman(adim, 250); }
      ciz();
      $('orC').querySelectorAll('.orKart').forEach(g => surukle(g, { basla: () => { }, hareket: (x, y) => { const h = hedef(x, y); if (h !== hl) { hl = h; ciz(); } },
        dokun: () => { secili = secili === g ? null : g; sTik(); isaret(); }, birak: (x, y) => { const n = hedef(x, y); hl = 0; ciz(); secili = null; isaret(); if (!n) return false; return koy(g, n); } }));
      setInstr(lvl === 0 ? (k === 0 ? 'Tabloda yalnız mavi karedeki sayı görünüyor. Fındık palamuda giden sarı yoldan yürüyecek. Sayı kartlarını yoldaki karelere sürükle.' : 'Sarı yoldaki karelere doğru sayıları sürükle.')
        : (k === 0 ? 'Rüzgâr haritayı yırttı. Elimizde yüzlük tablonun yalnız bu parçası kaldı. Mavi sayıya bak ve boş kareleri tamamla.' : 'Haritanın bu parçasını tamamla.'));
      if (window.__TEST) window.__coz = () => { const f = () => { const n = N.find(n => !dolu.has(n)); if (!n) return; koy($('orC').querySelector(`.orKart[data-n="${n}"]`), n); f(); }; f(); };
      return;
    }

    /* ---------- Seviye 3: uzak ağaç; sayı onlar ve birler rakamıyla kurulur ---------- */
    const tabloda = k < 3; let a, dr, dc, b, g = 0;
    do { a = rint(1, 99); dr = pick(k === 0 ? [1, 2] : [-3, -2, -1, 1, 2, 3]); dc = pick(k === 0 ? [1, 2] : tabloda ? [-4, -3, -2, 2, 3, 4] : [-2, -1, 1, 2]); b = no(sat(a) + dr, sut(a) + dc); }
    while (g++ < 500 && (!icte(sat(a) + dr, sut(a) + dc) || b > 99 || b < 11));
    const okSVG = (y, x, yy, s) => `<g transform="translate(${x} ${yy})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="14" fill="#fff" stroke="#e8590c" stroke-width="4"/><path d="M${-s * .28} 0 H${s * .2} M${s * .04} ${-s * .2} L${s * .26} 0 L${s * .04} ${s * .2}" transform="rotate(${OK_ACI[y]})" fill="none" stroke="#e8590c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const oklar = shuffle([Array(Math.abs(dr)).fill(dr > 0 ? 'alt' : 'ust'), Array(Math.abs(dc)).fill(dc > 0 ? 'sag' : 'sol')]).flat();
    let sahne = arka;
    if (tabloda) { sahne += tablo() + kare(a, 'mavi') + kare(b, 'sari') + palamut(kx(b), ky(b), C / 54); }
    else { const n = oklar.length, ad = 92, x0 = 350 - (n + 1) * ad / 2; sahne += `<rect x="30" y="230" width="660" height="250" rx="30" fill="#fffdf6" stroke="#c9a566" stroke-width="5"/><g transform="translate(${x0} 360)"><rect x="-44" y="-44" width="88" height="88" rx="14" fill="#7ccbf2" stroke="#2c86b8" stroke-width="4"/>${yazi(a, 0, 0, 50)}</g>` + oklar.map((y, i) => okSVG(y, x0 + (i + 1) * ad, 360, 78)).join('') + `<g transform="translate(${x0 + (n + 1) * ad} 360)"><rect x="-44" y="-44" width="88" height="88" rx="14" fill="#ffdf5a" stroke="#d9a900" stroke-width="4"/>${palamut(0, -2, 1.3)}</g><g transform="translate(130 700)">${findik(0, 0, 190)}</g>`; }
    const YX = [890, 1010], YY = 210, dolu = [null, null], rx = d => [775 + (d % 5) * 88 + 2, 420 + Math.floor(d / 5) * 108];
    sahne += `<rect x="726" y="80" width="450" height="620" rx="30" fill="#fffdf6" opacity=".93" stroke="#c9a566" stroke-width="4"/>${['Onlar', 'Birler'].map((t, i) => `<text x="${YX[i]}" y="126" text-anchor="middle" class="ttkb" font-size="28" fill="${i ? '#1971c2' : '#c2410c'}">${t}</text>`).join('')}<g id="orY"></g><g id="orF"></g><g id="orR"></g>`;
    sv.innerHTML = sahne; if (tabloda) $('orF').innerHTML = findik(kx(a) + (dc > 0 ? -C * .8 : C * .8), ky(a) + C * .48, C * 1.1);
    const yuva = () => { $('orY').innerHTML = YX.map((x, i) => `<g class="orYuva" data-i="${i}" style="cursor:pointer"><rect x="${x - 52}" y="${YY - 66}" width="104" height="128" rx="18" fill="${dolu[i] === null ? '#f4f7ff' : '#fff'}" stroke="${i ? '#1971c2' : '#c2410c'}" stroke-width="5" stroke-dasharray="${dolu[i] === null ? '12 9' : '0'}"/>${dolu[i] === null ? '' : yazi(dolu[i], x, YY - 2, 92)}</g>`).join('');
      $('orY').querySelectorAll('.orYuva').forEach(q => q.addEventListener('click', () => { if (KILIT) return; const i = +q.dataset.i; if (dolu[i] !== null) { dolu[i] = null; sTik(); yuva(); } })); $('orGo') && ($('orGo').disabled = dolu.includes(null)); };
    const rakam = () => { $('orR').innerHTML = Array.from({ length: 10 }, (_, d) => { const [x, y] = rx(d); return `<g class="orRk" data-d="${d}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})" style="cursor:grab"><rect x="-37" y="-41" width="74" height="88" rx="15" fill="#d9a441" opacity=".6"/><rect x="-37" y="-46" width="74" height="88" rx="15" fill="#fff4cf" stroke="#d9a441" stroke-width="4"/>${yazi(d, 0, -2, 54)}</g>`; }).join('');
      $('orR').querySelectorAll('.orRk').forEach(q => surukle(q, { dokun: () => { const i = dolu.indexOf(null); if (i >= 0) { dolu[i] = +q.dataset.d; sPop(); yuva(); } },
        birak: (x, y) => { const i = YX.findIndex(v => Math.abs(x - v) < 60 && Math.abs(y - YY) < 95); if (i < 0) return false; dolu[i] = +q.dataset.d; sPop(); yuva(); zaman(rakam, 20); return true; } })); };
    function bak(){ if (KILIT || dolu.includes(null)) return; const v = dolu[0] * 10 + dolu[1];
      if (v !== b) { const on = dolu[0] !== Math.floor(b / 10); ctx.yanlis(on ? (dr > 0 ? 'Onlar basamağına bak. Kaç satır aşağı indik?' : 'Onlar basamağına bak. Kaç satır yukarı çıktık?') : (dc > 0 ? 'Onlar basamağı doğru. Birler basamağına bak: kaç kare sağa gittik?' : 'Onlar basamağı doğru. Birler basamağına bak: kaç kare sola gittik?')); return; }
      const im = d => d > 0 ? '+' : '−', A = Math.abs(dr), B = Math.abs(dc);
      ctx.dogru(`Evet! Palamut ${sayiSoz(b)} numaralı ağacın altında.`, `${a} ${im(dr)} ${A * 10} ${im(dc)} ${B} = <b>${b}</b><small>${A} satır ${dr > 0 ? 'aşağı: ' + A * 10 + ' artar' : 'yukarı: ' + A * 10 + ' azalır'}.<br>${B} kare ${dc > 0 ? 'sağa: ' + B + ' artar' : 'sola: ' + B + ' azalır'}.</small>`, 4200, 'sag');
      if (!tabloda) { yildizPatla(350, 360); return; }
      const P = [[kx(a), ky(a)]]; let r = sat(a), c = sut(a); for (let i = 0; i < A; i++) { r += Math.sign(dr); P.push([kx(no(r, c)), ky(no(r, c))]); } for (let i = 0; i < B; i++) { c += Math.sign(dc); P.push([kx(no(r, c)), ky(no(r, c))]); } let i = 0;
      const adim = () => { if (i >= P.length - 1) { yildizPatla(...P[P.length - 1]); return; } const [x0, y0] = P[i], [x1, y1] = P[i + 1]; tween(280, t => { $('orF').innerHTML = findik(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * C * .5 + C * .48, C * 1.1); }, () => { i++; sTik(); zaman(adim, 80); }); }; adim(); }
    eylem('<button class="cta" id="orGo" disabled>Tamam</button>'); $('orGo').onclick = bak; yuva(); rakam();
    setInstr(k === 0 ? 'Palamut uzaktaki sarı karede. Mavi sayıdan oraya nasıl gidersin? Palamudun numarasını rakamlarla kur, sonra Tamam düğmesine bas.' : k === 3 ? 'Şimdi tablo yok, yalnız oklar var. Mavi sayıdan başla, okları izle. Hangi sayıya gelirsin?' : tabloda ? 'Palamut hangi numaralı ağacın altında?' : 'Okları izle. Hangi sayıya gelirsin?');
    if (window.__TEST) window.__coz = () => { dolu[0] = Math.floor(b / 10); dolu[1] = b % 10; yuva(); bak(); };
  },
};
