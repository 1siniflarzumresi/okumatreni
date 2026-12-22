// Ladin Ormanı oyunları — ortak etkileşim kalıpları (motor.js'ten SONRA yüklenir).
// Seçenek düğmesi yerine elle yapılan işler: kartları kutulara taşı (sınıflandır), kartları sıraya diz, eşleştir.
// Her kalıp: sürükle-bırak; ayrıca karta dokunup sonra hedefe dokunarak da yapılır (küçük eller ve akıllı tahta için).
"use strict";
const _kes = t => esc(t).replace(/'|&#39;|&#039;|&apos;/g, '<tspan style="font-family:Andika,sans-serif">’</tspan>');
const _olcT = (t, px, w) => Math.min(px, Math.floor(px * w / Math.max(1, olc(t, px))));
// Metin kartı (ortası 0,0): genişlik w, yükseklik h, iki satıra bölünebilir
function kartSVG(t, w, h, renk, resim){
  if (resim && resim.startsWith('<')) return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="#fffdf6" stroke="${renk}" stroke-width="4"/><g transform="translate(0 ${t ? -12 : 0})">${resim}</g>${t ? `<text y="${h / 2 - 10}" text-anchor="middle" class="ttkb" font-size="${_olcT(t, 24, w - 16)}">${_kes(t)}</text>` : ''}`;
  if (resim) return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="#fffdf6" stroke="${renk}" stroke-width="4"/><image href="${resim}" x="${-h * .42}" y="${-h / 2 + 6}" width="${h * .84}" height="${h * .84 - 18}"/><text y="${h / 2 - 10}" text-anchor="middle" class="ttkb" font-size="${_olcT(t, 24, w - 16)}">${_kes(t)}</text>`;
  let px = 30, sat = [t];
  if (olc(t, px) > w - 24) { const k = t.split(' '), i = Math.ceil(k.length / 2); sat = [k.slice(0, i).join(' '), k.slice(i).join(' ')]; }
  px = Math.min(px, Math.floor((h - 14) / (sat.length * 1.15)), ...sat.map(s => _olcT(s, 30, w - 24)));
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="#fffdf6" stroke="${renk}" stroke-width="4"/>${sat.map((s, i) => `<text y="${(i - (sat.length - 1) / 2) * px * 1.15 + px * .35}" text-anchor="middle" class="ttkb" font-size="${px}">${_kes(s)}</text>`).join('')}`;
}

/* ---------- 1) KUTULARA TAŞI: her kart doğru kutuya ---------- */
// o = { arka, kar, kartlar: [{ t, k, r? }], kutular: [{ id, ad, renk, ikon? }], ipucu(kart, kutuId), son: html, w?, h? }
function kutulara(o, ctx){
  const K = o.kutular, n = K.length, bw = Math.min(260, 1060 / n - 16), by = 600, bx = i => 600 + (i - (n - 1) / 2) * (bw + 18);
  const L = o.kartlar.map((c, i) => ({ ...c, i, yer: null })), cw = o.w || (L.some(c => c.r) ? 170 : 300), ch = o.h || (L.some(c => c.r) ? 150 : 86);
  const kol = Math.min(L.length, cw > 200 ? 3 : 4), sat = Math.ceil(L.length / kol), kx = i => 600 + ((i % kol) - (Math.min(kol, L.length - Math.floor(i / kol) * kol) - 1) / 2) * (cw + 20), ky = i => (sat > 1 ? 210 : 300) + Math.floor(i / kol) * (ch + 22);
  let secili = null;
  const kutuIc = []; K.forEach(() => kutuIc.push([]));
  function ciz(){
    let s = o.arka + K.map((b, i) => `<g class="kutuT" data-i="${i}" transform="translate(${bx(i)} ${by})" style="cursor:pointer"><rect x="${-bw / 2}" y="-70" width="${bw}" height="160" rx="20" fill="${b.renk}" opacity=".18"/><rect x="${-bw / 2}" y="-70" width="${bw}" height="160" rx="20" fill="none" stroke="${b.renk}" stroke-width="5" stroke-dasharray="${secili !== null ? '12 8' : '0'}"/><rect x="${-bw / 2}" y="50" width="${bw}" height="40" rx="0" fill="${b.renk}"/><text y="80" text-anchor="middle" class="ttkb" font-size="${_olcT(b.ad, 28, bw - 12)}" fill="#fff">${esc(b.ad)}</text>${kutuIc[i].map((c, j) => `<g transform="translate(${-bw / 2 + 26 + (j % Math.max(1, Math.floor((bw - 20) / 46))) * 46} ${-44 + Math.floor(j / Math.max(1, Math.floor((bw - 20) / 46))) * 46})"><circle r="19" fill="#fff" stroke="${b.renk}" stroke-width="3"/>${c.r && !c.r.startsWith('<') ? `<image href="${c.r}" x="-15" y="-15" width="30" height="30"/>` : `<text y="9" text-anchor="middle" font-size="22">✓</text>`}</g>`).join('')}</g>`).join('') + (o.kar || '');
    L.forEach((c, j) => { if (c.yer !== null) return; s += `<g class="kartT" data-j="${j}" data-x="${kx(j)}" data-y="${ky(j)}" transform="translate(${kx(j)} ${ky(j)})">${secili === j ? `<rect x="${-cw / 2 - 8}" y="${-ch / 2 - 8}" width="${cw + 16}" height="${ch + 16}" rx="20" fill="#ffe066"/>` : ''}${kartSVG(c.t, cw, ch, '#7a5a2a', c.r)}</g>`; });
    sv.innerHTML = s;
    sv.querySelectorAll('.kartT').forEach(g => { const j = +g.dataset.j;
      surukle(g, { dokun: () => { secili = secili === j ? null : j; sTik(); ciz(); }, birak: (x, y) => { const b = K.findIndex((_, i) => icinde(x, y, [bx(i) - bw / 2, by - 90, bx(i) + bw / 2, by + 100])); if (b < 0) return false; return koy(j, b); } }); });
    sv.querySelectorAll('.kutuT').forEach(g => g.addEventListener('click', () => { if (KILIT || secili === null) return; const j = secili; secili = null; if (!koy(j, +g.dataset.i)) ciz(); }));
  }
  function koy(j, b){ const c = L[j];
    if (K[b].id !== c.k) { ctx.yanlis(o.ipucu ? o.ipucu(c, K[b].id) : 'Bu kart buraya ait değil. Bir daha düşün.'); secili = null; zaman(ciz, 30); return false; }
    c.yer = b; kutuIc[b].push(c); secili = null; sPop(); bildirimKapat(); ciz();
    if (L.every(x => x.yer !== null)) ctx.dogru(o.dogruSoz || 'Harika! Hepsini doğru kutuya koydun.', o.son || '<b>Hepsi yerinde!</b>', 2400, 'sag');
    return true; }
  ciz();
  if (window.__TEST) window.__coz = () => L.forEach((c, j) => { if (c.yer === null) koy(j, K.findIndex(b => b.id === c.k)); });
}

/* ---------- 2) SIRAYA DİZ: kartları numaralı yuvalara taşı ---------- */
// o = { arka, kar, kartlar: [doğru sırada metinler ya da { t, r } (r: resim ya da SVG)], uclar: ['önce', 'sonra'], renk, son: html, h? }
function siraya(o, ctx){
  const N = o.kartlar.length, L = shuffle(o.kartlar.map((t, i) => (typeof t === 'object' ? { t: t.t || '', r: t.r, i, yer: null } : { t, i, yer: null }))), yuva = Array(N).fill(null), renk = o.renk || '#1d4e89';
  const sw = Math.min(250, 1080 / N - 14), sx = i => 600 + (i - (N - 1) / 2) * (sw + 14), sy = 560, cw = Math.min(320, 1080 / Math.min(N, 3) - 24), ch = o.h || 84, sh = Math.max(130, ch + 20);
  const kx = j => 600 + ((j % 3) - (Math.min(3, N - Math.floor(j / 3) * 3) - 1) / 2) * (cw + 20), ky = j => 205 + Math.floor(j / 3) * (ch + 18);
  let secili = null;
  function ciz(){
    let s = o.arka + `<line x1="${sx(0) - sw / 2}" y1="${sy + sh - 38}" x2="${sx(N - 1) + sw / 2}" y2="${sy + sh - 38}" stroke="${renk}" stroke-width="6" stroke-linecap="round"/><path d="M${sx(N - 1) + sw / 2} ${sy + sh - 50} l22 12 l-22 12 Z" fill="${renk}"/>` +
      (o.uclar ? `<text x="${sx(0) - sw / 2}" y="${sy + sh - 6}" class="ttkb" font-size="24" fill="${renk}" stroke="#fff" stroke-width="6" paint-order="stroke">${esc(o.uclar[0])}</text><text x="${sx(N - 1) + sw / 2}" y="${sy + sh - 6}" text-anchor="end" class="ttkb" font-size="24" fill="${renk}" stroke="#fff" stroke-width="6" paint-order="stroke">${esc(o.uclar[1])}</text>` : '') +
      yuva.map((c, i) => `<g class="yuvaT" data-i="${i}" transform="translate(${sx(i)} ${sy})" style="cursor:pointer"><rect x="${-sw / 2}" y="-60" width="${sw}" height="${sh}" rx="16" fill="#fffdf6" opacity="${c === null ? .55 : 1}" stroke="${c && c.ok ? '#12b886' : renk}" stroke-width="4" stroke-dasharray="${c === null ? '10 8' : '0'}"/><circle cy="-60" r="20" fill="${renk}"/><text y="-52" text-anchor="middle" fill="#fff" font-size="22" class="ttkb">${i + 1}</text>${c ? `<g transform="translate(0 6)">${kartSVG(c.t, sw - 12, sh - 20, c.ok ? '#12b886' : renk, c.r).replace(/<rect[^>]*\/>/, '')}</g>` : ''}</g>`).join('') + (o.kar || '');
    L.forEach((c, j) => { if (c.yer !== null) return; s += `<g class="kartT" data-j="${j}" data-x="${kx(j)}" data-y="${ky(j)}" transform="translate(${kx(j)} ${ky(j)})">${secili === j ? `<rect x="${-cw / 2 - 8}" y="${-ch / 2 - 8}" width="${cw + 16}" height="${ch + 16}" rx="20" fill="#ffe066"/>` : ''}${kartSVG(c.t, cw, ch, renk, c.r)}</g>`; });
    sv.innerHTML = s;
    sv.querySelectorAll('.kartT').forEach(g => { const j = +g.dataset.j;
      surukle(g, { dokun: () => { secili = secili === j ? null : j; sTik(); ciz(); }, birak: (x, y) => { const i = yuva.findIndex((_, i) => icinde(x, y, [sx(i) - sw / 2, sy - 80, sx(i) + sw / 2, sy + 80])); if (i < 0 || yuva[i]) return false; koy(j, i); return true; } }); });
    sv.querySelectorAll('.yuvaT').forEach(g => g.addEventListener('click', () => { if (KILIT) return; const i = +g.dataset.i;
      if (secili !== null && !yuva[i]) { const j = secili; secili = null; koy(j, i); return; }
      if (yuva[i] && !yuva[i].ok) { yuva[i].yer = null; yuva[i] = null; sTik(); ciz(); } }));
  }
  function koy(j, i){ const c = L[j]; c.yer = i; yuva[i] = c; secili = null; sPop(); ciz();
    if (yuva.every(x => x)) { const yanlis = yuva.filter((x, k) => x.i !== k);
      if (!yanlis.length) { yuva.forEach(x => x.ok = true); ciz(); ctx.dogru(o.dogruSoz || 'Evet! Hepsi doğru sırada.', o.son || '<b>Doğru sıra!</b>', 2800, 'sag'); return; }
      yuva.forEach((x, k) => { if (x.i === k) x.ok = true; });
      ctx.yanlis(`${yanlis.length} kart yanlış yerde. Yeşil olanlar doğru; ötekiler geri döndü. Bir daha dene.`);
      zaman(() => { yuva.forEach((x, k) => { if (x && !x.ok) { x.yer = null; yuva[k] = null; } }); ciz(); }, 900); } }
  ciz();
  if (window.__TEST) window.__coz = () => { yuva.forEach((x, k) => { if (x && x.i !== k) { x.yer = null; yuva[k] = null; } }); for (let k = 0; k < N; k++) if (!yuva[k]) koy(L.findIndex(c => c.i === k), k); };
}

/* ---------- 3) EŞLEŞTİR: soldaki kartı sağdaki eşine taşı ---------- */
// o = { arka, kar, ciftler: [[sol, sag]], renk, son }
function eslestir(o, ctx){
  const N = o.ciftler.length, sag = shuffle(o.ciftler.map((c, i) => ({ t: c[1], i }))), sol = o.ciftler.map((c, i) => ({ t: c[0], i, tamam: false })), renk = o.renk || '#7048e8';
  const h = Math.min(96, 470 / N - 14), y = i => 190 + i * (h + 14) + h / 2, cw = 430;
  let secili = null;
  function ciz(){
    let s = o.arka + sag.map((c, i) => `<g class="hedefT" data-i="${c.i}" transform="translate(830 ${y(i)})" style="cursor:pointer">${kartSVG(c.t, cw, h, sol[c.i].tamam ? '#12b886' : renk)}</g>`).join('');
    sol.forEach((c, i) => { if (c.tamam) { const k = sag.findIndex(z => z.i === c.i); s += `<line x1="${290 + (cw - 90) / 2}" y1="${y(i)}" x2="${830 - cw / 2}" y2="${y(k)}" stroke="#12b886" stroke-width="6" stroke-linecap="round"/>`; } });
    sol.forEach((c, i) => { s += `<g class="kartT" data-j="${i}" data-x="${290}" data-y="${y(i)}" transform="translate(290 ${y(i)})">${secili === i ? `<rect x="${-cw / 2 - 8}" y="${-h / 2 - 8}" width="${cw + 16}" height="${h + 16}" rx="20" fill="#ffe066"/>` : ''}${kartSVG(c.t, cw - 90, h, c.tamam ? '#12b886' : '#7a5a2a')}</g>`; });
    sv.innerHTML = s + (o.kar || '');
    sv.querySelectorAll('.kartT').forEach(g => { const j = +g.dataset.j; if (sol[j].tamam) return;
      surukle(g, { dokun: () => { secili = secili === j ? null : j; sTik(); ciz(); }, birak: (x, yy) => { const k = sag.findIndex((_, i) => icinde(x, yy, [830 - cw / 2, y(i) - h / 2 - 6, 830 + cw / 2, y(i) + h / 2 + 6])); if (k < 0) return false; return dene(j, sag[k].i); } }); });
    sv.querySelectorAll('.hedefT').forEach(g => g.addEventListener('click', () => { if (KILIT || secili === null) return; const j = secili; secili = null; if (!dene(j, +g.dataset.i)) ciz(); }));
  }
  function dene(j, i){ if (j !== i) { ctx.yanlis(o.ipucu || 'Bu ikisi eş değil. Anlamına dikkat et.'); secili = null; zaman(ciz, 30); return false; }
    sol[j].tamam = true; secili = null; sPop(); bildirimKapat(); ciz();
    if (sol.every(c => c.tamam)) ctx.dogru(o.dogruSoz || 'Harika! Hepsini eşleştirdin.', o.son || '<b>Hepsi eşleşti!</b>', 2600, 'sag');
    return true; }
  ciz();
  if (window.__TEST) window.__coz = () => sol.forEach((c, j) => { if (!c.tamam) dene(j, j); });
}

/* ---------- 4) RAKAMLA KUR: sayı seçeneği yerine cevabı rakam kartlarıyla kur ---------- */
// secT'in seçenekleri yalnız sayıysa (12, 1.250) düğmeler yerine kutular + 0-9 rakam kartları çıkar.
// Karta dokunmak sıradaki boş kutuya koyar; kart bir kutuya da sürüklenebilir; dolu kutuya dokununca boşalır. Kutular dolunca denetlenir.
// Testler için gizli .sec3 düğmeleri durur (secTiklat aynen çalışır).
(function(){ const st = document.createElement('style'); st.textContent = `.rk{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.rk-k{display:flex;gap:6px;align-items:flex-end}.rk-k b{display:inline-flex;align-items:center;justify-content:center;width:52px;height:60px;border-radius:12px;border:3px dashed #7048e8;background:#fff;font:700 38px TTKB,Andika,sans-serif;color:#1f2a24;cursor:pointer;touch-action:none}.rk-k b.dolu{border-style:solid;background:#f3f0ff}.rk-k b.ok{border-color:#12b886;background:#e6fcf5}.rk-k b.no{border-color:#e03131;background:#fff5f5}.rk-k i{font:700 34px TTKB,Andika,sans-serif;font-style:normal;padding-bottom:4px}.rk-t{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.rk-t span{display:inline-flex;align-items:center;justify-content:center;width:46px;height:50px;border-radius:12px;background:#fff8e1;box-shadow:0 0 0 3px #f59f00 inset,0 4px 0 #e67700;font:700 30px TTKB,Andika,sans-serif;cursor:grab;user-select:none;touch-action:none}.rk-t span:active{transform:translateY(2px)}.rk-uc{position:fixed;z-index:99;pointer-events:none;width:46px;height:50px;border-radius:12px;background:#ffe066;display:flex;align-items:center;justify-content:center;font:700 30px TTKB,Andika,sans-serif;box-shadow:0 6px 16px #0003}@media (max-height:520px) and (orientation:landscape){.rk-k b{width:34px;height:40px;font-size:26px}.rk-t span{width:30px;height:34px;font-size:20px}.rk-t{max-width:190px}}`; document.head.appendChild(st); })();
const rakamUygun = l => l.length > 1 && l.some(o => o.ok) && (l.every(o => !o.h && /^\d{1,3}(\.\d{3})*$/.test(String(o.t).trim())) || l.every(o => /^\d{1,2}\/\d{1,2}$/.test(String(o.t).trim())));
function rakamKur(l, iyi, kotu){
  const dog = l.find(o => o.ok), kesir = String(dog.t).includes('/'), [pay, payda] = String(dog.t).split('/'), hedef = String(dog.t).replace(/[./]/g, ''), n = hedef.length, deger = Array(n).fill(null);
  if (window.__TEST) window.__rk = hedef;
  const kb = i => `<b data-i="${i}" class="${deger[i] === null ? '' : 'dolu'}">${deger[i] === null ? '' : deger[i]}</b>`;
  const kutu = () => kesir ? `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px"><span style="display:flex;gap:6px">${[...pay].map((_, i) => kb(i)).join('')}</span><span style="width:${Math.max(pay.length, payda.length) * 58}px;height:5px;background:#1f2a24;border-radius:3px"></span><span style="display:flex;gap:6px">${[...payda].map((_, i) => kb(pay.length + i)).join('')}</span></span>`
    : deger.map((d, i) => `${i && (n - i) % 3 === 0 ? '<i>.</i>' : ''}${kb(i)}`).join('');
  eylem(`<div class="rk"><div class="rk-k">${kutu()}</div><div class="rk-t">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<span data-d="${d}">${d}</span>`).join('')}</div>${l.map((o, i) => `<button class="sec3" hidden data-i="${i}">${o.h || esc(o.t)}</button>`).join('')}</div>`);
  const K = $('eylem').querySelector('.rk-k');
  const yenile = () => { K.innerHTML = kutu(); };
  const denetle = () => { if (deger.some(d => d === null)) return; const v = deger.join('');
    if (v === hedef) { K.querySelectorAll('b').forEach(b => b.classList.add('ok')); iyi(dog); return; }
    K.querySelectorAll('b').forEach(b => b.classList.add('no')); const sayi = +v; kotu(kesir ? { t: `${+v.slice(0, pay.length)}/${+v.slice(pay.length)}` } : { t: sayi.toLocaleString('tr-TR'), v: sayi });
    zaman(() => { deger.fill(null); yenile(); }, 900); };
  const koy = (i, d) => { if (KILIT || i < 0 || i >= n) return; deger[i] = d; sTik(); yenile(); denetle(); };
  K.addEventListener('click', e => { const b = e.target.closest('b'); if (!b || KILIT) return; const i = +b.dataset.i; if (deger[i] !== null) { deger[i] = null; sTik(); yenile(); } });
  $('eylem').querySelectorAll('.rk-t span').forEach(s => s.addEventListener('pointerdown', e => { if (KILIT) return; e.preventDefault(); const d = s.dataset.d, x0 = e.clientX, y0 = e.clientY; let uc = null;
    try { s.setPointerCapture(e.pointerId); } catch(_){}
    const mv = ev => { if (!uc && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; if (!uc) { uc = document.createElement('div'); uc.className = 'rk-uc'; uc.textContent = d; document.body.appendChild(uc); } uc.style.left = ev.clientX - 23 + 'px'; uc.style.top = ev.clientY - 25 + 'px'; };
    const up = ev => { s.removeEventListener('pointermove', mv); s.removeEventListener('pointerup', up); s.removeEventListener('pointercancel', up);
      if (!uc) { koy(deger.indexOf(null), d); return; } uc.remove(); const el = document.elementFromPoint(ev.clientX, ev.clientY), b = el && el.closest && el.closest('.rk-k b'); if (b) koy(+b.dataset.i, d); };
    s.addEventListener('pointermove', mv); s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up); }));
  $('eylem').querySelectorAll('.sec3').forEach(b => b.onclick = () => { if (KILIT) return; String(l[+b.dataset.i].t).replace(/[./]/g, '').split('').forEach((d, i) => deger[i] = d); if (deger.length !== n) deger.length = n; yenile(); denetle(); });
}
