// Akıl ve Zekâ: bulmaca üreticileri. Ekrandaki oyun da yazdırılan sayfa da buradan üretir; her bulmacanın TEK çözümü olduğu sayılarak doğrulanır.
"use strict";
(function(kok){
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ara = n => Array.from({ length: n }, (_, i) => i);

// Latin kare çözücü: k = { n, kutu: [en, boy] | null, sart(g, i) → bool }. verilen: 0 = boş. En çok `en` çözüm sayar.
function coz(k, verilen, en = 2){
  const { n } = k, N = n * n, g = verilen.slice(), sat = Array(n).fill(0), sut = Array(n).fill(0), kut = Array(N).fill(0), tam = (1 << (n + 1)) - 2, cz = [];
  const kn = i => k.kutu ? Math.floor(Math.floor(i / n) / k.kutu[1]) * 10 + Math.floor((i % n) / k.kutu[0]) : 0;
  const koy = (i, v) => { const b = 1 << v; g[i] = v; sat[Math.floor(i / n)] |= b; sut[i % n] |= b; if (k.kutu) kut[kn(i)] |= b; }, al = (i, v) => { const b = ~(1 << v); g[i] = 0; sat[Math.floor(i / n)] &= b; sut[i % n] &= b; if (k.kutu) kut[kn(i)] &= b; };
  const ilk = g.map((v, i) => [v, i]).filter(q => q[0]); g.fill(0);
  for (const [v, i] of ilk) { if ((sat[Math.floor(i / n)] | sut[i % n] | (k.kutu ? kut[kn(i)] : 0)) & (1 << v)) return []; koy(i, v); }
  if (k.sart) for (const [, i] of ilk) if (!k.sart(g, i)) return [];
  (function don(){
    let bi = -1, bm = 0, bn = 99;
    for (let i = 0; i < N; i++) if (!g[i]) { const m = tam & ~(sat[Math.floor(i / n)] | sut[i % n] | (k.kutu ? kut[kn(i)] : 0)); let s = 0; for (let q = m; q; q &= q - 1) s++; if (s < bn) { bn = s; bi = i; bm = m; if (s < 2) break; } }
    if (bi < 0) { cz.push(g.slice()); return cz.length >= en; }
    for (const v of kar(ara(n).map(x => x + 1))) if (bm & (1 << v)) { koy(bi, v); if ((!k.sart || k.sart(g, bi)) && don()) return true; al(bi, v); }
    return false; })();
  return cz; }
const tek = (k, v) => coz(k, v, 2).length === 1;
const dolu = k => coz(k, Array(k.n * k.n).fill(0), 1)[0];
// ipuçlarını tek tek siler; tek çözüm bozulursa geri koyar
function seyrelt(k, tam, hedef){ const v = tam.slice(); let kalan = v.length; for (const i of kar(ara(v.length))) { if (kalan <= hedef) break; const e = v[i]; v[i] = 0; if (tek(k, v)) kalan--; else v[i] = e; } return v; }

function sudoku(n, kutu, hedef){ const k = { n, kutu }, c = dolu(k); return { tur: 'sudoku', n, kutu, c, v: seyrelt(k, c, hedef) }; }

// Futoşiki: is = [[i, j]] → i karesi j karesinden KÜÇÜK (komşu kareler)
function futosiki(n, isaret, hedef){
  const K = is => { const y = Array.from({ length: n * n }, () => []); is.forEach(([a, b]) => { y[a].push([b, 1]); y[b].push([a, -1]); }); return { n, is, sart: (g, i) => y[i].every(([j, s]) => !g[j] || (s > 0 ? g[i] < g[j] : g[i] > g[j])) }; };
  for (;;) { const c = dolu({ n }), hep = []; for (let i = 0; i < n * n; i++) { if (i % n < n - 1) hep.push([i, i + 1]); if (i < n * n - n) hep.push([i, i + n]); }
    const is = kar(hep).slice(0, isaret).map(([a, b]) => c[a] < c[b] ? [a, b] : [b, a]), k = K(is), v = seyrelt(k, c, hedef); if (v.filter(Boolean).length <= hedef + 1) return { tur: 'futosiki', n, c, v, is }; } }

// Kendoku: kafes = { h: [kareler], is: '+' '−' '×' '', s: sonuç }
const HESAP = { '+': a => a.reduce((x, y) => x + y, 0), '×': a => a.reduce((x, y) => x * y, 1), '−': a => a.length === 2 ? Math.abs(a[0] - a[1]) : NaN, '': a => a[0] };
function kendoku(n, islem, boy = 3){
  for (let d = 0; ; d++) { const c = dolu({ n }), ait = Array(n * n).fill(-1), kf = [];
    for (const i of kar(ara(n * n))) { if (ait[i] >= 0) continue; const h = [i]; ait[i] = kf.length; const hed = Math.random() < .12 ? 1 : 2 + Math.floor(Math.random() * (boy - 1));
      while (h.length < hed) { const ad = kar(h.flatMap(q => [q % n && q - 1, q % n < n - 1 && q + 1, q >= n && q - n, q < n * n - n && q + n].filter(z => z !== false && z !== 0 || (z === 0 && (q === 1 || q === n)))).filter(z => ait[z] < 0)); if (!ad.length) break; ait[ad[0]] = kf.length; h.push(ad[0]); } kf.push({ h: h.sort((a, b) => a - b) }); }
    if (kf.filter(k => k.h.length === 1).length > Math.max(1, n - 2)) continue;
    kf.forEach(k => { const d = k.h.map(i => c[i]); const ol = d.length === 1 ? [''] : islem.filter(o => o !== '−' || d.length === 2).filter(o => o !== '×' || HESAP['×'](d) <= 36); k.is = ol[Math.floor(Math.random() * ol.length)]; k.s = HESAP[k.is](d); });
    const K = { n, sart: (g, i) => { const k = kf[ait[i]], d = k.h.map(q => g[q]), bos = d.filter(q => !q).length; if (!bos) return HESAP[k.is](d) === k.s; const e = d.filter(Boolean); return k.is === '+' ? HESAP['+'](e) + bos <= k.s : k.is === '×' ? k.s % HESAP['×'](e) === 0 : true; } };
    if (tek(K, Array(n * n).fill(0))) return { tur: 'kendoku', n, c, v: Array(n * n).fill(0), kf, ait }; } }

// Apartmanlar: ip = { u, a, sl, sg }: üst, alt, sol, sağ kenardan görünen bina sayıları (0 = yazılmaz)
const gorunen = L => { let e = 0, s = 0; L.forEach(v => { if (v > e) { e = v; s++; } }); return s; };
function apartman(n, hedef, gizli = 0){
  for (;;) { const c = dolu({ n }), S = i => ara(n).map(j => i * n + j), T = i => ara(n).map(j => j * n + i), ters = a => [...a].reverse(), ip = { u: [], a: [], sl: [], sg: [] };
    for (let i = 0; i < n; i++) { ip.u.push(gorunen(T(i).map(q => c[q]))); ip.a.push(gorunen(ters(T(i)).map(q => c[q]))); ip.sl.push(gorunen(S(i).map(q => c[q]))); ip.sg.push(gorunen(ters(S(i)).map(q => c[q]))); }
    const K = { n, sart: (g, i) => { const r = Math.floor(i / n), q = i % n; const bak = (L, h) => { if (!h) return true; const d = L.map(z => g[z]); return d.includes(0) ? true : gorunen(d) === h; }; return bak(T(q), ip.u[q]) && bak(ters(T(q)), ip.a[q]) && bak(S(r), ip.sl[r]) && bak(ters(S(r)), ip.sg[r]); } };
    const v = seyrelt(K, c, hedef); if (v.filter(Boolean).length > hedef) continue;
    let g = gizli; for (const [k, i] of kar(Object.keys(ip).flatMap(k => ara(n).map(i => [k, i])))) { if (!g) break; const e = ip[k][i]; ip[k][i] = 0; if (tek(K, v)) g--; else ip[k][i] = e; }
    return { tur: 'apartman', n, c, v, ip }; } }

// Yolu Aç: bloklar = [x, y, boy, 'h'|'v']; ilki kırmızı araba (2, h, y = 2). Tepsi 6×6, çıkış sağda.
const izgara = B => { const g = Array(36).fill(-1); B.forEach(([x, y, n, d], i) => { for (let k = 0; k < n; k++) g[(d === 'h' ? y : y + k) * 6 + (d === 'h' ? x + k : x)] = i; }); return g; };
// [ileri, geri] kaç kare kayabilir
function kayar(B, i){ const g = izgara(B), [x, y, n, d] = B[i], bos = (a, b) => a >= 0 && b >= 0 && a < 6 && b < 6 && g[b * 6 + a] < 0; let p = 0, m = 0; if (d === 'h') { while (bos(x + n + p, y)) p++; while (bos(x - 1 - m, y)) m++; } else { while (bos(x, y + n + p)) p++; while (bos(x, y - 1 - m)) m++; } return [m, p]; }
// en kısa çözüm: [[blok, kayma], …] ya da null
function yolCoz(B0, sinir = 60000){ const an = B => B.map(b => b[3] === 'h' ? b[0] : b[1]).join(''), gor = new Map([[an(B0), null]]); let kat = [B0];
  while (kat.length && gor.size < sinir) { const y = []; for (const B of kat) { if (B[0][0] === 4) { const yol = []; let k = an(B); while (gor.get(k)) { const [o, h] = gor.get(k); yol.unshift(h); k = o; } return yol; }
      const k0 = an(B); B.forEach((b, i) => { const [m, p] = kayar(B, i); for (let s = -m; s <= p; s++) if (s) { const C = B.map(q => q.slice()); C[i][b[3] === 'h' ? 0 : 1] += s; const k = an(C); if (!gor.has(k)) { gor.set(k, [k0, [i, s]]); y.push(C); } } }); } kat = y; } return null; }

const Z = { kar, coz, tek, dolu, sudoku, futosiki, kendoku, apartman, gorunen, HESAP, kayar, izgara, yolCoz };
if (typeof module !== 'undefined' && module.exports) module.exports = Z; else kok.ZB = Z;
})(this);
