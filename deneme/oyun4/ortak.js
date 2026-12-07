// Balon Yolculuğu (4. sınıf) ortak yardımcılar: motor.js'ten SONRA, duraklardan ÖNCE yüklenir.
// Görseller oyun4/s (sahne) ve oyun4/k (karakter, nesne, bina). Görsel yoksa yedek renk / eski resim görünür.
"use strict";
const SAHNE = (ad, r1, r2) => `<defs><linearGradient id="g4${ad}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r1}"/><stop offset="1" stop-color="${r2}"/></linearGradient></defs><rect x="-3000" y="-400" width="7200" height="1600" fill="url(#g4${ad})"/><image href="oyun4/s/${ad}.webp" x="-240" y="0" width="1680" height="760" preserveAspectRatio="xMidYMid slice" onerror="this.remove()"/>`;
const YEDEK4 = { 'leylek-kaptan': 'oyun2/r/leylek', 'marti-kaptan': 'oyun2/r/kus', 'tilki-balonci': 'oyun2/r/tilki', 'caretta-bahcivan': 'oyun2/r/kaplumbaga', 'ayi-esnaf': 'oyun2/r/ayi',
  'baykus-kutuphaneci': 'oyun3/r/bilge-baykus', 'kirpi-matbaaci': 'oyun2/r/sincap', 'van-kedisi-bilimci': 'oyun2/r/kedi', 'kunduz-muhendis': 'oyun2/r/sincap', 'keci-tarihci': 'oyun2/r/kuzu', 'kartal-haritaci': 'oyun2/r/kus' };
const KAR = (ad, w, x, y) => `<g transform="translate(${x} ${y})">${golge(0, 2, w * .3)}<image href="oyun4/k/${ad}.webp" x="${-w / 2}" y="${-w}" width="${w}" height="${w}" onerror="this.onerror=null;this.setAttribute('href','${YEDEK4[ad] || 'oyun2/r/kus'}.webp')"/></g>`;
const NES = (ad, w, x = 0, y = 0, yedek) => `<image href="oyun4/k/${ad}.webp" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" onerror="this.onerror=null;${yedek ? `this.setAttribute('href','${yedek}')` : 'this.remove()'}"/>`;
const RS = (ad, w, x = 0, y = 0) => `<image href="${R(ad)}" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}"/>`;
// Seçenek düğmeleri: l = [{t, ok, h}] (h: HTML gösterimi)
const secT = (l, iyi, kotu) => { if (typeof rakamKur === 'function' && rakamUygun(l)) return rakamKur(l, iyi, kotu); eylem(shuffle(l).map(o => `<button class="cta sec3" data-i="${l.indexOf(o)}">${o.h || kes(o.t)}</button>`).join(''));
  $('eylem').querySelectorAll('.sec3').forEach(b => b.onclick = () => { if (KILIT) return; const o = l[+b.dataset.i]; if (o.ok) iyi(o); else { b.disabled = true; kotu(o); } }); };
const secTiklat = t => { const b = [...$('eylem').querySelectorAll('.sec3')].find(x => x.textContent.replace(/\s+/g, ' ').trim() === t.replace(/\s+/g, ' ').trim()); if (b) b.click(); };
const sigdir = (t, px, w) => Math.min(px, Math.floor(px * w / Math.max(1, olc(t, px))));
// Cümle şeridi (iki satıra bölünebilir); vurgu kırmızı altı çizili
const serit = (cumle, vurgu, y = 150, w = 1100) => { let px = 40; const sat = [cumle]; if (olc(cumle, px) > w - 60) { const k = cumle.split(' '); let i = Math.ceil(k.length / 2); sat[0] = k.slice(0, i).join(' '); sat[1] = k.slice(i).join(' '); }
  px = Math.min(px, ...sat.map(s => sigdir(s, 40, w - 60)));
  const yaz = s => { const i = vurgu ? s.toLocaleLowerCase('tr').indexOf(vurgu.toLocaleLowerCase('tr')) : -1; return i < 0 ? esc(s) : `${esc(s.slice(0, i))}<tspan fill="#c0392b" font-weight="700" text-decoration="underline">${esc(s.slice(i, i + vurgu.length))}</tspan>${esc(s.slice(i + vurgu.length))}`; };
  const h = sat.length * px * 1.3 + 44;
  return `<g transform="translate(600 ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#fffdf2" stroke="#c9a227" stroke-width="4" opacity=".97"/>${sat.map((s, i) => `<text y="${(i - (sat.length - 1) / 2) * px * 1.3 + px * .35}" text-anchor="middle" class="ttkb" font-size="${px}" fill="#1f2a24">${yaz(s)}</text>`).join('')}</g>`; };
const kzH = (a, b) => `<span class="kz"><span>${a}</span><span>${b}</span></span>`;
const kzS = (a, b, x, y, px = 40, renk = '#1f2a24') => `<g transform="translate(${x} ${y})" class="ttkb" fill="${renk}"><text y="-6" text-anchor="middle" font-size="${px}">${a}</text><line x1="${-px * .5}" y1="4" x2="${px * .5}" y2="4" stroke="${renk}" stroke-width="4"/><text y="${px * .95}" text-anchor="middle" font-size="${px}">${b}</text></g>`;
const etiket = (t, x, y, px = 30, renk = '#1d4e89') => { const w = olc(t, px) + 36; return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-px * .9}" width="${w}" height="${px * 1.5}" rx="12" fill="#fff" stroke="${renk}" stroke-width="3" opacity=".95"/><text y="${px * .3}" text-anchor="middle" class="ttkb" font-size="${px}" fill="#1f2a24">${esc(t)}</text></g>`; };
// Sayılar ve okunuşları (sayıya ek eklenmez)
const fN = n => n.toLocaleString('tr-TR');
const B1 = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], O1 = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const ucB = n => { const y = Math.floor(n / 100), o = Math.floor(n / 10) % 10, b = n % 10; return [y ? (y > 1 ? B1[y] + ' ' : '') + 'yüz' : '', O1[o], B1[b]].filter(Boolean).join(' '); };
const sayiYazi = n => { if (!n) return 'sıfır'; const bin = Math.floor(n / 1000), k = n % 1000; return [bin ? (bin > 1 ? ucB(bin) + ' ' : '') + 'bin' : '', ucB(k)].filter(Boolean).join(' '); };
const PAYDA_DA = { 2: 'ikide', 3: 'üçte', 4: 'dörtte', 5: 'beşte', 6: 'altıda', 7: 'yedide', 8: 'sekizde', 9: 'dokuzda', 10: 'onda', 12: 'on ikide' };
const kesirSoz = (a, b) => `${PAYDA_DA[b]} ${B1[a] || sayiYazi(a)}`;
const farkli = (d, ...ek) => [...new Set([d, ...ek].filter(v => v !== undefined && v !== null && v !== '' && (typeof v !== 'number' || v >= 0)))];
// Sırayla dokunma: kartlara sırayla dokunulur, numara yazılır; hepsi seçilince bitti(sira) çağrılır
function siraDokun(secici, bitti){ const sec = []; sv.querySelectorAll(secici).forEach(g => g.addEventListener('click', () => { if (KILIT) return; const i = +g.dataset.i; if (sec.includes(i)) return; sec.push(i); sPop();
  g.insertAdjacentHTML('beforeend', `<g class="no"><circle cx="${g.dataset.nx || 0}" cy="${g.dataset.ny || -60}" r="22" fill="#e8590c" stroke="#fff" stroke-width="3"/><text x="${g.dataset.nx || 0}" y="${(+g.dataset.ny || -60) + 9}" text-anchor="middle" fill="#fff" font-size="26" class="ttkb">${sec.length}</text></g>`);
  if (sec.length === sv.querySelectorAll(secici).length) bitti(sec.slice(), () => { sec.length = 0; sv.querySelectorAll(secici + ' .no').forEach(n => n.remove()); }); })); }
// Kodla çizilmiş yedek + görsel: görsel yüklenince yedek silinir, yüklenmezse görsel silinir
const yedekli = (kod, ad, w, x = 0, y = 0) => `<g><g>${kod}</g><image href="oyun4/k/${ad}.webp" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" onload="this.previousElementSibling.remove()" onerror="this.remove()"/></g>`;
