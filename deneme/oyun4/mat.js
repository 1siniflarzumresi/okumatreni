// Balon Yolculuğu — Matematik durakları: İstanbul Rıhtımı, Kapadokya Balonları, Antalya Bahçesi, Konya Çarşısı
"use strict";
const yakinBina = (id, ikon, renk) => `${golge(0, 2, 60)}<g class="yb"><circle cy="-58" r="52" fill="#fff" stroke="${renk}" stroke-width="5"/><text y="-40" text-anchor="middle" font-size="52">${ikon}</text></g><image href="oyun4/k/bina-${id}.webp" x="-60" y="-116" width="120" height="120" onload="const y=this.parentNode.querySelector('.yb');if(y)y.remove()" onerror="this.remove()"/>`;

/* ===================== 1) İSTANBUL RIHTIMI: büyük sayılar, yuvarlama, sıralama ===================== */
const BASAMAK = ['On binler', 'Binler', 'Yüzler', 'Onlar', 'Birler'];
const gemiS = (yuk, renk = '#1d4e89') => `<g>${NES('gemi-kargo', 230, 0, -30, 'oyun3/r/gemi-yan.webp')}<path d="M-100 -10 L100 -10 L84 34 L-84 34 Z" fill="${renk}" opacity="0" /><g transform="translate(0 -96)"><rect x="-74" y="-26" width="148" height="48" rx="10" fill="#fffdf6" stroke="${renk}" stroke-width="3"/><text y="12" text-anchor="middle" class="ttkb" font-size="32" fill="#1f2a24">${fN(yuk)}</text></g></g>`;
YER.istanbul = {
  id: 'istanbul', ad: 'İstanbul Rıhtımı', ders: 'Matematik', beceri: 'Büyük sayılar, yuvarlama, sıralama', ikon: '⚓', renk: '#1d4e89', harita: { x: 85, y: 163 },
  hikaye: 'Martı Kaptan rıhtımda gemileri karşılıyor. Yük fişlerindeki sayıları kur, gemileri en yakın iskeleye yanaştır, yükleri büyükten küçüğe sırala.',
  seviyeler: [['Sayıyı kur', 'Okunuşu verilen sayıyı basamaklara yaz.'], ['En yakın iskele', 'Onluğa, yüzlüğe yuvarla.'], ['Yükleri sırala', 'Büyükten küçüğe, küçükten büyüğe.']],
  bina(){ return yakinBina('istanbul', '⚓', '#1d4e89'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('istanbul', '#bfe3ff', '#3b82c4'), kaptan = KAR('marti-kaptan', 170, 1110, 700);
    if (lvl === 0) {
      const bes = k >= 2, n = bes ? rint(10000, 99999) : rint(1000, 9999), dig = String(n).padStart(5, '0').split('').map(Number), d = [0, 0, 0, 0, 0];
      const ciz = () => { sv.innerHTML = arka + serit(sayiYazi(n), null, 150, 1000) + BASAMAK.map((b, i) => { const x = 230 + i * 180, pasif = !bes && i === 0;
        return `<g transform="translate(${x} 420)" opacity="${pasif ? .35 : 1}"><rect x="-78" y="-150" width="156" height="300" rx="18" fill="#fffdf6" stroke="#1d4e89" stroke-width="4" opacity=".96"/><text y="-112" text-anchor="middle" class="ttkb" font-size="24" fill="#1d4e89">${b}</text>
          <g class="ok4" data-i="${i}" data-y="1" style="cursor:pointer"><path d="M-36 -60 L0 -96 L36 -60 Z" fill="#12b886"/><rect x="-50" y="-100" width="100" height="44" fill="transparent"/></g>
          <text y="34" text-anchor="middle" class="ttkb" font-size="84" fill="#1f2a24">${d[i]}</text>
          <g class="ok4" data-i="${i}" data-y="-1" style="cursor:pointer"><path d="M-36 76 L0 112 L36 76 Z" fill="#e8590c"/><rect x="-50" y="70" width="100" height="44" fill="transparent"/></g></g>`; }).join('') + kaptan;
        sv.querySelectorAll('.ok4').forEach(g => g.addEventListener('click', () => { if (KILIT) return; const i = +g.dataset.i; if (!bes && i === 0) return; d[i] = (d[i] + (+g.dataset.y) + 10) % 10; sTik(); ciz(); })); };
      ciz();
      setInstr(k === 0 ? `Yük fişinde sayının okunuşu yazıyor: ${sayiYazi(n)}. Okları kullanarak her basamağa doğru rakamı yaz. Bitince Tamam düğmesine bas.` : `Okunuşu verilen sayıyı basamaklara yaz: ${sayiYazi(n)}.`);
      eylem('<button class="cta" id="iGo">Tamam</button>');
      $('iGo').onclick = () => { if (KILIT) return; const yan = d.findIndex((v, i) => v !== dig[i]);
        if (yan < 0) ctx.dogru(`Evet! ${sayiYazi(n)}.`, `<b>${fN(n)}</b><small>${dig.map((v, i) => v ? `${v} ${['on binlik', 'binlik', 'yüzlük', 'onluk', 'birlik'][i]}` : '').filter(Boolean).join(', ')}</small>`, 2600, 'sag');
        else ctx.yanlis(`${BASAMAK[yan]} basamağına bak. Okunuşu yeniden dinle.`); };
      if (window.__TEST) window.__coz = () => { dig.forEach((v, i) => d[i] = v); ciz(); $('iGo').click(); };
    } else if (lvl === 1) {
      const adim = k < 3 ? 10 : 100, alt = (k < 3 ? rint(12, 98) * 10 : rint(11, 98) * 100), yarim = k === 2 || k === 5, v = alt + (yarim ? adim / 2 : (() => { let x; do { x = rint(1, adim - 1); } while (x === adim / 2 || (adim === 100 && x % 10 === 0 && false)); return x; })()), ust = alt + adim, dog = v - alt >= adim / 2 ? ust : alt;
      const X = t => 200 + (t - alt) / adim * 800;
      sv.innerHTML = arka + `<line x1="160" y1="520" x2="1040" y2="520" stroke="#fffdf6" stroke-width="10" stroke-linecap="round"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${200 + i * 80}" y1="${i % 5 ? 506 : 494}" x2="${200 + i * 80}" y2="${i % 5 ? 534 : 546}" stroke="#fffdf6" stroke-width="${i % 5 ? 4 : 7}"/>`).join('')}
        ${[alt, ust].map((t, i) => `<g class="iskele" data-v="${t}" transform="translate(${X(t)} 600)" style="cursor:pointer"><rect x="-90" y="-30" width="180" height="70" rx="14" fill="#8a5a2b" stroke="#5b3c1e" stroke-width="4"/><text y="16" text-anchor="middle" class="ttkb" font-size="36" fill="#fff">${fN(t)}</text></g>`).join('')}
        <g transform="translate(${X(v)} 470) scale(.8)">${gemiS(v)}</g>` + kaptan;
      setInstr(k === 0 ? `Gemi en yakın iskeleye yanaşacak. Geminin yükü ${fN(v)}. Hangi iskele daha yakın? Tam ortadaysa büyük iskeleye yanaşır. İskeleye dokun.` : `Gemi ${fN(v)} yükle geliyor. En yakın iskeleye dokun.`);
      sv.querySelectorAll('.iskele').forEach(g => g.addEventListener('click', () => { if (KILIT) return;
        if (+g.dataset.v === dog) ctx.dogru(`Evet! ${fN(v)} sayısı en yakın ${adim === 10 ? 'onluğa' : 'yüzlüğe'} yuvarlanınca ${fN(dog)} olur.`, `${fN(v)} → <b>${fN(dog)}</b><small>${v - alt === adim / 2 ? 'Tam ortada: büyük olana yuvarlanır.' : `${fN(dog)} iskelesine daha yakın.`}</small>`, 2800, 'sag');
        else { salla(g); ctx.yanlis(v - alt === adim / 2 ? 'Gemi tam ortada. Tam ortadaysa büyük iskeleye yanaşır.' : 'Geminin hangi iskeleye daha yakın olduğuna bak. Çentikleri say.'); } }));
      if (window.__TEST) window.__coz = () => sv.querySelector(`.iskele[data-v="${dog}"]`).dispatchEvent(new Event('click'));
    } else {
      const bas = rint(2, 8) * 10000 + rint(1, 9) * 1000, L = [...new Set(Array.from({ length: 12 }, () => bas + rint(0, 9) * 100 + rint(0, 99)))].slice(0, 4), buyuk = k % 2 === 0, dogru = [...L].sort((a, b) => buyuk ? b - a : a - b);
      sv.innerHTML = arka + L.map((v, i) => `<g class="gm" data-i="${i}" data-ny="-150" transform="translate(${190 + i * 260} ${470 + (i % 2) * 40}) scale(.85)" style="cursor:pointer">${gemiS(v)}</g>`).join('') + kaptan;
      setInstr(`Gemiler yükleri ${buyuk ? 'en büyükten en küçüğe' : 'en küçükten en büyüğe'} doğru boşaltacak. Gemilere bu sırayla dokun.`);
      siraDokun('.gm', (sec, sifirla) => { const ok = sec.every((i, j) => L[i] === dogru[j]);
        if (ok) ctx.dogru('Evet! Doğru sırayla dizdin.', `${dogru.map(fN).join(buyuk ? ' &gt; ' : ' &lt; ')}<small>Önce en büyük basamaktan karşılaştırdık.</small>`, 3000, 'sag');
        else { ctx.yanlis('Sıra doğru değil. Basamakları soldan başlayarak karşılaştır: önce on binler, sonra binler, sonra yüzler.'); zaman(sifirla, 900); } });
      if (window.__TEST) window.__coz = () => dogru.forEach(v => sv.querySelector(`.gm[data-i="${L.indexOf(v)}"]`).dispatchEvent(new Event('click')));
    }
  },
};

/* ===================== 2) KAPADOKYA BALONLARI: bölme (kalanlı), kısa yoldan çarpma, problem ===================== */
const balonS = (n, renk) => `<g>${NES('sicak-hava-balonu', 150, 0, -80, 'oyun2/r/balon.webp')}<g opacity="0">${'.'}</g><rect x="-34" y="-6" width="68" height="40" rx="6" fill="#b07a3a" stroke="#7a4a26" stroke-width="3"/>${Array.from({ length: n }, (_, i) => `<circle cx="${-24 + (i % 5) * 12}" cy="${2 + Math.floor(i / 5) * 12}" r="5" fill="${renk || '#e8590c'}"/>`).join('')}</g>`;
YER.kapadokya = {
  id: 'kapadokya', ad: 'Kapadokya Balonları', ders: 'Matematik', beceri: 'Bölme, kısa yoldan çarpma, problem', ikon: '🎈', renk: '#e8590c', harita: { x: 660, y: 440 },
  hikaye: 'Balon Ustası Tilki sabah uçuşlarını hazırlıyor. Yolcuları balonlara eşit bindir, artanları beklet, kısa yoldan çarparak hesap yap.',
  seviyeler: [['Eşit bindir', 'Bölme ve kalan.'], ['Kısa yoldan çarp', '10, 100 ve 5 ile çarpma.'], ['Uçuş planı', 'İki adımlı problem.']],
  bina(){ return yakinBina('kapadokya', '🎈', '#e8590c'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('kapadokya', '#ffd8b8', '#e9b98a'), tilki = KAR('tilki-balonci', 170, 1110, 700);
    if (lvl === 0) {
      const b = rint(3, 5), q = rint(3, 6), r = k % 3 === 0 ? 0 : rint(1, b - 1), N = b * q + r; let ic = Array(b).fill(0), kalan = N;
      const ciz = () => { sv.innerHTML = arka + Array.from({ length: b }, (_, i) => `<g transform="translate(${220 + i * (680 / (b - 1))} ${300 + (i % 2) * 30})">${balonS(ic[i])}</g>`).join('') +
        `<g transform="translate(560 620)"><rect x="-300" y="-60" width="600" height="110" rx="18" fill="#fffdf6" stroke="#e8590c" stroke-width="4" opacity=".96"/><text x="-280" y="-30" class="ttkb" font-size="22" fill="#7a3e00">Bekleyen yolcular: ${kalan}</text>${Array.from({ length: kalan }, (_, i) => `<circle cx="${-270 + (i % 26) * 21}" cy="${2 + Math.floor(i / 26) * 22}" r="8" fill="#e8590c"/>`).join('')}</g>` + tilki; };
      ciz();
      setInstr(k === 0 ? `${N} yolcu ${b} balona eşit binecek. Herkese birer bindir düğmesine her basışta her balona bir yolcu biner. Artan yolcu beklesin.` : `${N} yolcuyu ${b} balona eşit bindir.`);
      const sor = () => { setInstr('Bir balonda kaç yolcu var? Rakam kartlarıyla yaz.');
        secT([{ t: String(q), ok: true }, { t: String(q + 1) }], () => { sPop(); setInstr('Kaç yolcu bekliyor? Rakam kartlarıyla yaz.');
          secT([{ t: String(r), ok: true }, { t: String(r + 1) }], () => ctx.dogru(`Evet! Her balonda ${q} yolcu var, ${r} yolcu bekliyor.`, `${N} ÷ ${b} = <b>${q}</b>${r ? `, kalan <b>${r}</b>` : ''}<small>${b} × ${q}${r ? ` + ${r}` : ''} = ${N}</small>`, 3000, 'sag'),
            () => ctx.yanlis('Aşağıdaki bekleyen yolcuları say.')); },
          () => ctx.yanlis('Bir balonun sepetindeki yolcuları say.')); };
      eylem('<button class="cta" id="kVer">Herkese birer bindir</button>');
      $('kVer').onclick = () => { if (KILIT || kalan < b) return; ic = ic.map(v => v + 1); kalan -= b; sPop(); ciz(); if (kalan < b) sor(); };
      if (window.__TEST) window.__coz = () => { while (kalan >= b) $('kVer').click(); zaman(() => { secTiklat(String(q)); zaman(() => secTiklat(String(r)), 30); }, 30); };
    } else if (lvl === 1) {
      const tip = (AKTIF.k2 || (AKTIF.k2 = shuffle([10, 100, 5, 10, 5, 100])))[k];
      const a = tip === 5 ? rint(6, 24) * 2 : rint(12, 48), d = a * tip, soru = tip === 100 ? `Bir balon şirketi ${a} günde her gün 100 yolcu uçuruyor. Toplam kaç yolcu uçtu?` : tip === 10 ? `Her balonda ${a} yolcu var. 10 balon havalandı. Kaç yolcu uçuyor?` : `Bir balon bileti ${a} lira. 5 bilet kaç lira?`;
      sv.innerHTML = arka + serit(soru, null, 170) + Array.from({ length: Math.min(10, tip === 5 ? 5 : 10) }, (_, i) => `<g transform="translate(${180 + i * 90} ${420 + (i % 2) * 24}) scale(.55)">${balonS(0)}</g>`).join('') + tilki;
      setInstr(`${soru} Kısa yoldan çarp.`);
      const ipucu = tip === 10 ? 'Bir sayıyı 10 ile çarparken sağına bir sıfır eklenir.' : tip === 100 ? 'Bir sayıyı 100 ile çarparken sağına iki sıfır eklenir.' : '5 ile çarpmak, 10 ile çarpıp ikiye bölmek demektir.';
      secT(farkli(d, d * 10, tip === 5 ? a * 10 : d / 10, d + a).slice(0, 3).map(v => ({ t: fN(v), ok: v === d })), () => ctx.dogru(`Evet! ${fN(d)}.`, `${a} × ${tip} = <b>${fN(d)}</b><small>${ipucu}</small>`, 2800, 'sag'), () => ctx.yanlis(ipucu));
      if (window.__TEST) window.__coz = () => secTiklat(fN(d));
    } else {
      const s = (AKTIF.k3 || (AKTIF.k3 = shuffle([0, 1, 2, 3, 0, 1])))[k]; let soru, d, ac;
      if (s === 0) { const b = rint(3, 6), f = rint(2, 4), y = rint(6, 9); soru = `Tilki'nin ${b} balonu var. Her balon günde ${f} sefer yapıyor, her seferde ${y} yolcu taşıyor. Bir günde kaç yolcu uçar?`; d = b * f * y; ac = `${b} × ${f} × ${y} = ${d}`; }
      else if (s === 1) { const N = rint(60, 140), b = rint(4, 8), q = Math.floor(N / b); soru = `${N} yolcu, her birine ${b} kişi binebilen balonlara binecek. Herkes uçabilsin diye en az kaç balon gerekir?`; d = q + (N % b ? 1 : 0); ac = `${N} ÷ ${b} = ${q}${N % b ? `, kalan ${N % b}: bir balon daha gerekir` : ''}`; }
      else if (s === 2) { const f = rint(150, 450), n = rint(3, 6), ind = rint(2, 9) * 10; soru = `Bir balon bileti ${f} lira. Bir aile ${n} bilet aldı ve toplamda ${ind} lira indirim kazandı. Aile kaç lira ödedi?`; d = f * n - ind; ac = `${f} × ${n} − ${ind} = ${d}`; }
      else { const t = rint(120, 300), g = rint(3, 6), k2 = rint(10, 40); soru = `Balon festivaline her gün ${t} kişi geliyor. ${g} günde gelenlerden ${k2} kişi uçamadı. Kaç kişi uçtu?`; d = t * g - k2; ac = `${t} × ${g} − ${k2} = ${d}`; }
      sv.innerHTML = arka + serit(soru, null, 200) + `<g transform="translate(300 520) scale(.8)">${balonS(6)}</g><g transform="translate(560 560) scale(.7)">${balonS(4)}</g>` + tilki;
      setInstr(soru);
      secT(farkli(d, d + 10, d - 1 > 0 ? d - 1 : d + 2, d + 1).slice(0, 3).map(v => ({ t: fN(v), ok: v === d })), () => ctx.dogru(`Evet! ${fN(d)}.`, `<b>${fN(d)}</b><small>${ac}</small>`, 3000, 'sag'), () => ctx.yanlis('Problemi yeniden oku. Önce neyi bulmalısın, sonra hangi işlemi yapmalısın?'));
      if (window.__TEST) window.__coz = () => secTiklat(fN(d));
    }
  },
};

/* ===================== 3) ANTALYA BAHÇESİ: bir çokluğun kesri, karşılaştırma, toplama-çıkarma ===================== */
const portakal = (x, y, r = 26, sec) => `<g transform="translate(${x} ${y})">${NES('portakal', r * 2.4, 0, 0, 'oyun2/r/mandalina.webp')}${sec ? `<circle r="${r + 6}" fill="none" stroke="#12b886" stroke-width="5"/>` : ''}</g>`;
const serit2 = (a, b, x, y, w, renk) => `<g transform="translate(${x} ${y})">${Array.from({ length: b }, (_, i) => `<rect x="${i * w / b}" y="0" width="${w / b}" height="56" fill="${i < a ? renk : '#fffdf6'}" stroke="#7a4a26" stroke-width="3"/>`).join('')}</g>`;
YER.antalya = {
  id: 'antalya', ad: 'Antalya Bahçesi', ders: 'Matematik', beceri: 'Kesirler: çokluğun kesri, karşılaştırma, işlem', ikon: '🍊', renk: '#f08c00', harita: { x: 345, y: 605 },
  hikaye: 'Bahçıvan Caretta portakal topluyor. Portakalları eş gruplara ayır, kesir kadarını sepete koy, kesirleri karşılaştır.',
  seviyeler: [['Kesir kadarını topla', 'Bir çokluğun kesri.'], ['Hangisi büyük?', 'Kesirleri karşılaştır.'], ['Sepet hesabı', 'Paydaları eşit kesirlerle toplama, çıkarma.']],
  bina(){ return yakinBina('antalya', '🍊', '#f08c00'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('antalya', '#c5f0ff', '#b8dc8a'), car = KAR('caretta-bahcivan', 170, 1110, 700);
    if (lvl === 0) {
      const d = pick([2, 3, 4, 5, 6]), g = rint(2, 4), a = rint(1, d - 1), N = d * g, sec = new Set();
      const ciz = () => { sv.innerHTML = arka + kzS(a, d, 140, 300, 72, '#c0392b') + Array.from({ length: d }, (_, r) => `<rect x="250" y="${190 + r * (420 / d)}" width="${g * 90 + 30}" height="${420 / d - 10}" rx="16" fill="#fffdf6" opacity=".75" stroke="#f08c00" stroke-width="3"/>` + Array.from({ length: g }, (_, c) => { const i = r * g + c; return `<g class="pk" data-i="${i}" style="cursor:pointer">${portakal(310 + c * 90, 190 + r * (420 / d) + (420 / d - 10) / 2, Math.min(28, 420 / d / 3), sec.has(i))}</g>`; }).join('')).join('') +
        `<g transform="translate(860 560)">${NES('portakal-sepeti', 200, 0, 0, 'oyun2/r/sepet.webp')}<text y="130" text-anchor="middle" class="ttkb" font-size="30" fill="#7a3e00">Sepet: ${sec.size}</text></g>` + car;
        sv.querySelectorAll('.pk').forEach(p => p.addEventListener('click', () => { if (KILIT) return; const i = +p.dataset.i; if (sec.has(i)) sec.delete(i); else sec.add(i); sPop(); ciz(); })); };
      ciz();
      setInstr(k === 0 ? `Portakallar ${d} eş gruba ayrıldı. Portakalların ${kesirSoz(a, d)} kadarını sepete koy. Portakala dokununca seçilir. Bitince Tamam düğmesine bas.` : `Portakalların ${kesirSoz(a, d)} kadarını seç.`);
      eylem('<button class="cta" id="aGo">Tamam</button>');
      $('aGo').onclick = () => { if (KILIT) return; if (sec.size === a * g) ctx.dogru(`Evet! ${N} portakalın ${kesirSoz(a, d)} kadarı ${a * g} portakal.`, `${N} portakal, ${d} eş grup<small>Her grupta ${g}; ${a} grup = <b>${a * g}</b></small>`, 3000, 'sag'); else ctx.yanlis(`Portakallar ${d} gruba ayrılmış. Bunun ${a} grubunu seçmelisin; her grupta ${g} portakal var.`); };
      if (window.__TEST) window.__coz = () => { sec.clear(); for (let i = 0; i < a * g; i++) sec.add(i); $('aGo').click(); };
    } else if (lvl === 1) {
      const ayni = k % 2 === 0, b = pick([4, 5, 6, 8]), [a1, a2] = ayni ? (() => { let x, y; do { x = rint(1, b - 1); y = rint(1, b - 1); } while (x === y); return [x, y]; })() : [rint(1, 3), rint(1, 3)], [b1, b2] = ayni ? [b, b] : (() => { let x, y; do { x = pick([3, 4, 5, 6, 8]); y = pick([3, 4, 5, 6, 8]); } while (x === y || a1 >= Math.min(x, y)); return [x, y]; })();
      const n2 = ayni ? a2 : a1, v1 = a1 / b1, v2 = n2 / b2, dog = Math.abs(v1 - v2) < 1e-9 ? 'Eşit' : v1 > v2 ? 'Defne' : 'Mert';
      sv.innerHTML = arka + `<g transform="translate(140 260)">${etiket('Defne', 330, -30)}${serit2(a1, b1, 0, 20, 660, '#f08c00')}${kzS(a1, b1, 730, 50, 48)}</g><g transform="translate(140 480)">${etiket('Mert', 330, -30)}${serit2(n2, b2, 0, 20, 660, '#12b886')}${kzS(n2, b2, 730, 50, 48)}</g>` + car;
      setInstr(`İki pasta aynı büyüklükte. Defne kendi pastasının ${kesirSoz(a1, b1)} kadarını, Mert ${kesirSoz(n2, b2)} kadarını yedi. Hangisi daha çok yedi?`);
      secT([{ t: 'Defne', ok: dog === 'Defne' }, { t: 'Mert', ok: dog === 'Mert' }, { t: 'Eşit', ok: dog === 'Eşit' }], () => ctx.dogru(dog === 'Eşit' ? 'Evet! İkisi eşit yedi.' : `Evet! ${dog} daha çok yedi.`, `${kzH(a1, b1)} ${v1 > v2 ? '&gt;' : v1 < v2 ? '&lt;' : '='} ${kzH(n2, b2)}<small>${ayni ? 'Paydalar eşitse payı büyük olan büyüktür.' : 'Paylar eşitse paydası küçük olan büyüktür: parçalar daha büyüktür.'}</small>`, 3000, 'sag'),
        () => ctx.yanlis(ayni ? 'İki pasta da aynı sayıda parçaya bölünmüş. Kim daha çok parça yedi?' : 'İkisi de aynı sayıda parça yedi. Hangi pastanın parçaları daha büyük?'));
      if (window.__TEST) window.__coz = () => secTiklat(dog);
    } else {
      const b = pick([5, 6, 8, 9, 10]), top = k % 2 === 0, a1 = top ? rint(1, b - 2) : rint(2, b - 1), a2 = top ? rint(1, b - 1 - a1) : rint(1, a1 - 1), d = top ? a1 + a2 : a1 - a2;
      const soru = top ? `Ece sepetteki portakalların ${kesirSoz(a1, b)} kadarını, Ali ${kesirSoz(a2, b)} kadarını topladı. İkisi birlikte ne kadarını topladı?` : `Sepetin ${kesirSoz(a1, b)} kadarı portakal doluydu. Caretta ${kesirSoz(a2, b)} kadarını pazara götürdü. Sepette ne kadarı kaldı?`;
      sv.innerHTML = arka + serit(soru, null, 170) + serit2(a1, b, 200, 330, 600, '#f08c00') + (top ? serit2(a1 + a2, b, 200, 420, 600, '#ffd8a8') + serit2(a1, b, 200, 420, 600, '#f08c00') : serit2(d, b, 200, 420, 600, '#f08c00')) + car;
      setInstr(soru);
      const yan = top ? [[d, 2 * b], [d + 1, b], [d - 1, b]] : [[a1 + a2, b], [d + 1, b], [d, 2 * b]];
      const l = [{ t: `${d}/${b}`, h: kzH(d, b), ok: true }, ...yan.filter(([p, q]) => q > 0 && !(p === d && q === b) && p > 0).slice(0, 2).map(([p, q]) => ({ t: `${p}/${q}`, h: kzH(p, q) }))];
      secT(l, () => ctx.dogru(`Evet! ${kesirSoz(d, b)}.`, `${kzH(a1, b)} ${top ? '+' : '−'} ${kzH(a2, b)} = <b>${kzH(d, b)}</b><small>Paydalar eşitse paylar ${top ? 'toplanır' : 'çıkarılır'}, payda aynı kalır.</small>`, 3000, 'sag'),
        o => ctx.yanlis(o.t.endsWith('/' + 2 * b) ? 'Paydaları toplama. Parçaların büyüklüğü değişmez; payda aynı kalır.' : 'Parçaları say. Payda aynı kalır.'));
      if (window.__TEST) window.__coz = () => [...$('eylem').querySelectorAll('.sec3')].find(x => x.dataset.i === '0').click();
    }
  },
};

/* ===================== 4) KONYA ÇARŞISI: tartma (kg-g), sıvı ölçme (L-mL), alan ===================== */
const kgYaz = g => [Math.floor(g / 1000) ? `${Math.floor(g / 1000)} kg` : '', g % 1000 ? `${g % 1000} g` : ''].filter(Boolean).join(' ');
const LYaz = m => [Math.floor(m / 1000) ? `${Math.floor(m / 1000)} L` : '', m % 1000 ? `${m % 1000} mL` : ''].filter(Boolean).join(' ');
YER.konya = {
  id: 'konya', ad: 'Konya Çarşısı', ders: 'Matematik', beceri: 'Tartma, sıvı ölçme, alan', ikon: '⚖️', renk: '#9c36b5', harita: { x: 490, y: 525 },
  hikaye: 'Esnaf Ayı çarşıda müşterilere hizmet ediyor. Teraziyi dengele, sürahiyi doldur, kilimlerin alanını bul.',
  seviyeler: [['Teraziyi dengele', 'Kilogram ve gram.'], ['Sürahiyi doldur', 'Litre ve mililitre.'], ['Kilimin alanı', 'Birim karelerle alan.']],
  bina(){ return yakinBina('konya', '⚖️', '#9c36b5'); },
  gorev(lvl, k, ctx){
    const arka = SAHNE('konya', '#f3e3c3', '#c79a64'), ayi = KAR('ayi-esnaf', 190, 1110, 710);
    if (lvl === 0) {
      const W = rint(1, 3) * 1000 + rint(1, 9) * 100 + (k >= 3 ? 50 : 0), mal = pick(['elma', 'armut', 'domates', 'patates', 'limon', 'mandalina']), A = [1000, 500, 100, 50]; let kef = [];
      const ciz = () => { const top = kef.reduce((s, v) => s + v, 0), aci = Math.max(-12, Math.min(12, (top - W) / 120));
        sv.innerHTML = arka + `<g transform="translate(560 430)"><rect x="-10" y="-40" width="20" height="230" fill="#7a5a2a"/><rect x="-90" y="186" width="180" height="22" rx="6" fill="#5b3c1e"/><g transform="rotate(${aci})"><rect x="-300" y="-50" width="600" height="14" rx="7" fill="#b08a4a"/>
          <g transform="translate(-260 -40)"><path d="M-110 70 Q0 110 110 70 Z" fill="#d4a373" stroke="#7a5a2a" stroke-width="4"/><line x1="-100" y1="70" x2="0" y2="0" stroke="#7a5a2a" stroke-width="3"/><line x1="100" y1="70" x2="0" y2="0" stroke="#7a5a2a" stroke-width="3"/>${RS(mal, 90, 0, 44)}<g transform="translate(0 130)">${etiket(kgYaz(W), 0, 0, 28, '#9c36b5')}</g></g>
          <g transform="translate(260 -40)"><path d="M-110 70 Q0 110 110 70 Z" fill="#d4a373" stroke="#7a5a2a" stroke-width="4"/><line x1="-100" y1="70" x2="0" y2="0" stroke="#7a5a2a" stroke-width="3"/><line x1="100" y1="70" x2="0" y2="0" stroke="#7a5a2a" stroke-width="3"/>${kef.map((v, i) => `<g transform="translate(${-80 + (i % 6) * 32} ${52 - Math.floor(i / 6) * 34})"><rect x="-14" y="-28" width="28" height="30" rx="4" fill="${{ 1000: '#495057', 500: '#868e96', 100: '#adb5bd', 50: '#dee2e6' }[v]}" stroke="#343a40" stroke-width="2"/><text y="-8" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">${v === 1000 ? '1kg' : v}</text></g>`).join('')}</g></g></g>` + ayi; };
      ciz();
      setInstr(k === 0 ? `Sol kefede ${kgYaz(W)} ${mal} var. Sağ kefeye ağırlık koyarak teraziyi dengele. Bir kilogram bin gramdır. Bitince Tamam düğmesine bas.` : `Teraziyi dengele: ${kgYaz(W)}.`);
      eylem(A.map(v => `<button class="cta alt" data-a="${v}">+ ${v === 1000 ? '1 kg' : v + ' g'}</button>`).join('') + '<button class="cta alt" id="kSil">Boşalt</button><button class="cta" id="kGo">Tamam</button>');
      $('eylem').querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (KILIT || kef.length >= 18) return; kef.push(+b.dataset.a); kef.sort((x, y) => y - x); sTik(); ciz(); });
      $('kSil').onclick = () => { if (KILIT) return; kef = []; ciz(); };
      $('kGo').onclick = () => { if (KILIT) return; const top = kef.reduce((s, v) => s + v, 0); if (top === W) ctx.dogru('Evet! Terazi dengede.', `<b>${kgYaz(W)}</b> = ${fN(W)} g<small>1 kg = 1.000 g</small>`, 2800, 'sag'); else ctx.yanlis(top < W ? 'Sağ kefe hafif kaldı. Biraz daha ağırlık ekle.' : 'Sağ kefe ağır geldi. Boşaltıp yeniden dene.'); };
      if (window.__TEST) window.__coz = () => { kef = []; let r = W; A.forEach(v => { while (r >= v) { kef.push(v); r -= v; } }); ciz(); $('kGo').click(); };
    } else if (lvl === 1) {
      const T = rint(1, 2) * 1000 + pick([250, 500, 750, 100, 350, 600]) * (k ? 1 : 1), A = [500, 250, 100]; let m = 0;
      const ciz = () => { const H = 360, h = Math.min(H, m / 3000 * H);
        sv.innerHTML = arka + `<g transform="translate(460 600)"><rect x="-110" y="${-H}" width="220" height="${H}" rx="12" fill="#e7f5ff" opacity=".55" stroke="#1971c2" stroke-width="4"/><rect x="-106" y="${-h}" width="212" height="${h}" fill="#4dabf7" opacity=".75"/>${[1000, 2000, 3000].map(v => `<line x1="-110" y1="${-v / 3000 * H}" x2="-70" y2="${-v / 3000 * H}" stroke="#1971c2" stroke-width="4"/><text x="-120" y="${-v / 3000 * H + 8}" text-anchor="end" class="ttkb" font-size="24" fill="#1d4e89">${v / 1000} L</text>`).join('')}</g>
          ${etiket(`Sipariş: ${LYaz(T)}`, 860, 260, 34, '#1971c2')}` + ayi; };
      ciz();
      setInstr(k === 0 ? `Müşteri ${LYaz(T)} ayran istiyor. Ölçü kaplarıyla sürahiyi doldur. Bir litre bin mililitredir. Bitince Tamam düğmesine bas.` : `Sürahiye ${LYaz(T)} ayran koy.`);
      eylem(A.map(v => `<button class="cta alt" data-a="${v}">+ ${v} mL</button>`).join('') + '<button class="cta alt" id="sSil">Boşalt</button><button class="cta" id="sGo">Tamam</button>');
      $('eylem').querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (KILIT || m >= 3000) return; m += +b.dataset.a; sPop(); ciz(); });
      $('sSil').onclick = () => { if (KILIT) return; m = 0; ciz(); };
      $('sGo').onclick = () => { if (KILIT) return; if (m === T) ctx.dogru(`Evet! ${LYaz(T)}.`, `<b>${LYaz(T)}</b> = ${fN(T)} mL<small>1 L = 1.000 mL</small>`, 2800, 'sag'); else ctx.yanlis(m < T ? `Sürahide ${LYaz(m) || 'hiç ayran'} var. Biraz daha ekle.` : `Sürahide ${LYaz(m)} var, fazla oldu. Boşaltıp yeniden dene.`); };
      if (window.__TEST) window.__coz = () => { m = T; ciz(); $('sGo').click(); };
    } else {
      const a = rint(3, 8), b = rint(2, 5), alanD = a * b, c = Math.min(70, 560 / a, 300 / b), x0 = 560 - a * c / 2, y0 = 300;
      const desen = ['#c92a2a', '#e8590c', '#f08c00', '#2f9e44', '#1971c2', '#7048e8'];
      sv.innerHTML = arka + `<g>${Array.from({ length: a * b }, (_, i) => { const x = i % a, y = Math.floor(i / a); return `<rect x="${x0 + x * c}" y="${y0 + y * c}" width="${c}" height="${c}" fill="${desen[(x + y) % desen.length]}" opacity=".85" stroke="#fffdf6" stroke-width="3"/><path d="M${x0 + x * c + c / 2} ${y0 + y * c + 8} l${c / 2 - 8} ${c / 2 - 8} l${-(c / 2 - 8)} ${c / 2 - 8} l${-(c / 2 - 8)} ${-(c / 2 - 8)} Z" fill="#fffdf6" opacity=".55"/>`; }).join('')}<rect x="${x0}" y="${y0}" width="${a * c}" height="${b * c}" fill="none" stroke="#5b3c1e" stroke-width="6"/></g>
        <g transform="translate(160 260)"><rect x="-30" y="-30" width="60" height="60" fill="#f08c00" stroke="#5b3c1e" stroke-width="3"/><text y="70" text-anchor="middle" class="ttkb" font-size="22">1 birim kare</text></g>` + ayi;
      setInstr(k === 0 ? 'Kilim birim karelerden dokunmuş. Kilimin alanı kaç birim kare? Satır ve sütunları say.' : 'Kilimin alanı kaç birim kare?');
      secT(farkli(alanD, 2 * (a + b), alanD + a, a + b).slice(0, 3).map(v => ({ t: String(v), ok: v === alanD })), () => ctx.dogru(`Evet! ${alanD} birim kare.`, `${b} satır × ${a} sütun = <b>${alanD}</b><small>Alan: yüzeyi kaplayan birim kare sayısı.</small>`, 2800, 'sag'),
        o => ctx.yanlis(+o.t === 2 * (a + b) ? 'Bu kilimin çevresi. Alan için içindeki birim kareleri say.' : 'Bir satırda kaç kare var? Kaç satır var?'));
      if (window.__TEST) window.__coz = () => secTiklat(String(alanD));
    }
  },
};
