// Akıl ve Zekâ: ortak araçlar (resim, zemin, örnek gösterimi, düğmeler)
"use strict";
const zg = ad => `zeka/g/${ad}.webp`;
const zr = (ad, x, y, w, h, ek = '') => `<image href="${zg(ad)}" x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none" pointer-events="none" ${ek}/>`;
// Dik ekran: oyun alanı ince uzunsa sahne ona göre kurulur (tahta üstte ve büyük, taşlar altta). GOR: dik ekranda görünen alan [x, y, en, boy]
let DK = false, DONUS = null;
const GOR = { mangala: [230, -190, 740, 1150], hanoi: [50, -150, 1100, 1000], yolac: [225, -75, 760, 900], tangram: [35, -5, 720, 1110], sudoku: [55, 40, 720, 910], futosiki: [55, 40, 720, 910], kendoku: [55, 40, 720, 910], apartman: [55, 40, 720, 930] };
const dikMi = () => { const r = $('sv').parentNode; return r.clientWidth > 0 && r.clientWidth < r.clientHeight * .95; };
function gorus(ad){ DK = dikMi(); DONUS = null; sv.setAttribute('viewBox', (DK ? GOR[ad] : [0, 0, 1200, 760]).join(' ')); return DK; }
const ortaG = () => { const v = sv.viewBox.baseVal; return [v.x + v.width / 2, v.y + v.height / 2]; };
addEventListener('resize', () => setTimeout(() => { if (!app.hidden && DONUS && dikMi() !== DK) { const f = DONUS; f(); DONUS = DONUS || f; } }, 60));
if (typeof YON_GEC !== 'undefined') YON_GEC = true; // "telefonu çevir" uyarısı bu bölümde gerekmez
// Zemin 1920×1080, ortası (600, 380); geniş ekranda iki yana aynalanır, dik ekranda bütün alanı kaplar. BK: büyütme (oyun tahtası resmin sade ortasına otursun)
const BK = { mangala: 1.16 };
const zemin = (ad, renk) => { const im = (x, y, w, h, ek = '') => `<image href="${zg('arka-' + ad)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${ek}/>`; let ic;
  if (DK) { const [x, y, w, h] = GOR[ad], H = Math.max(h, w * 2) * (ad === 'hanoi' ? 1.28 : 1.15); ic = im(x + w / 2 - H * 8 / 9, ad === 'hanoi' ? 577 - H * .683 : y + h / 2 - H / 2, H * 16 / 9, H); } // Hanoi'nin tabanı tezgâhın üstünde durur
  else { const k = BK[ad] || 1, w = 1920 * k, h = 1080 * k, x = 600 - w / 2, y = 380 - h / 2, a = 'transform="scale(-1 1)"'; ic = im(x, y, w, h) + im(-x, y, w, h, a) + im(-x - 2 * w, y, w, h, a); }
  return `<g id="zm" pointer-events="none"><rect x="-3000" y="-1900" width="7200" height="4600" fill="${renk}"/>${ic}</g>`; };
const zeminYenile = (ad, renk) => { gorus(ad); const z = $('zm'); if (z) z.outerHTML = zemin(ad, renk); };
const levhaS = (x, y, t, id = '') => { const w = olc(t, 27) + 44; return `<g ${id ? `id="${id}"` : ''} transform="translate(${x} ${y})" pointer-events="none"><rect x="${-w / 2}" y="-24" width="${w}" height="48" rx="24" fill="#fff" opacity=".94"/><text y="10" text-anchor="middle" class="ttkb" font-size="27" fill="#22306E">${kes2(t)}</text></g>`; };
const kes2 = s => esc(s).replace(/'/g, '<tspan font-family="Andika">\'</tspan>');
const HIZLI = () => !!window.__TEST;
const OK_GERI = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg>';
// Eylem çubuğu: [[id, yazı, işlev, birincil mi]]
function dugmeler(L){ eylem(L.map(([id, t, , b]) => `<button class="cta ${b ? '' : 'alt'}" id="z-${id}">${t}</button>`).join('')); L.forEach(([id, , f]) => { $('z-' + id).onclick = () => { if (!KILIT) f(); }; }); }
// Tokmak, taş, ahşap sesleri: kısa süzülmüş gürültü + gövde tınısı
function tak(f = 900, v = .22, d = .05){ if (!SES) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), q = b.getChannelData(0); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 2.2; g.gain.value = v * 3; s.connect(fl).connect(g).connect(AC.destination); s.start(); tone(f * .32, d * 1.6, 'sine', v * .5); } catch(e){} }
const tasSes = () => tak(rint(2300, 3300), .16, .035), ahsapSes = () => tak(rint(520, 760), .3, .07);
// Gösteren el: parmak ucu (0,0)
const elS = `<g class="zel" pointer-events="none"><path d="M-9 2 C-12 -10 9 -10 9 2 L10 38 C16 32 27 34 28 42 C36 38 45 42 45 50 C54 48 60 54 60 62 L58 92 C56 112 44 124 24 124 C6 124 -4 114 -14 98 L-34 66 C-40 54 -26 46 -18 56 L-9 68 Z" fill="#fff" stroke="#22306E" stroke-width="5" stroke-linejoin="round"/><path d="M10 38 V58 M28 44 V60 M45 52 V64" stroke="#22306E" stroke-width="4" stroke-linecap="round"/></g>`;
let EL_ = null;
function elGetir(x, y){ if (!EL_ || !EL_.isConnected) { EL_ = S(sv, elS); konum(EL_, 1010, 690); } sv.appendChild(EL_); return EL_; }
const elGit = (x, y, ms = 650) => new Promise(r => git(elGetir(), x, y, ms, r));
const bekle = ms => new Promise(r => zaman(r, ms));
// İpucu halkası
function halka(x, y, r, ms = 2600){ const g = S(sv, `<g pointer-events="none"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="13" opacity=".9"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#f4a100" stroke-width="7">${RM ? '' : `<animate attributeName="r" values="${r};${r + 9};${r}" dur=".9s" repeatCount="indefinite"/>`}</circle></g>`); zaman(() => g.remove(), ms); return g; }
// Örnek: oyunun ornek(anlat) işlevi sahneyi kurar, el gösterir. anlat(söz) sözü yazar ve robot susunca sürer.
function ornekAc(id, sonra){ GEN++; const g = GEN; AKTIF = null; KILIT = true; kartKapat(); bildirimKapat(); $('secim').hidden = true; $('sonuc').hidden = true; ilerleme(0, 0); $('baslik').textContent = `${YER[id].ad} · Nasıl oynanır?`; EL_ = null; sv.innerHTML = '';
  const basla = () => { if (sonra) sonra(); else DUNYA.haritasiz(id); };
  eylem('<button class="cta alt" id="z-tekrar">Bir daha göster</button><button class="cta" id="z-basla">Anladım, başla</button>'); $('z-basla').onclick = basla; $('z-tekrar').onclick = () => ornekAc(id, sonra);
  const anlat = t => new Promise(r => { if (g !== GEN) return; $('yonerge').innerHTML = kes(t); INSTR = t; sayAfter(t); const t0 = Date.now(); afterSay(r, HIZLI() ? 10 : 900 + t.length * 45); });
  Promise.resolve(YER[id].ornek(anlat)).then(() => { if (g === GEN && EL_) EL_.remove(); }); }
// Oyunu ilk kez açan çocuğa önce örnek gösterilir
{ const eski = seviyeBasla; window.seviyeBasla = seviyeBasla = function(id, lvl){ EL_ = null; if (!HIZLI() && !KAYIT[id] && !ornekAc[id] && YER[id].ornek) { ornekAc[id] = 1; return ornekAc(id, () => eski(id, lvl)); } eski(id, lvl); }; }
