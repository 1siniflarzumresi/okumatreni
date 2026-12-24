// Yolu Aç sorularını üretir: rastgele yerleşim, en kısa çözüm genişlik aramasıyla bulunur. node yolac-uret.js [saniye] [çıktı]
const Z = require('../../deneme/zeka/bulmaca.js'), fs = require('fs'), r = n => Math.floor(Math.random() * n);
const bit = Date.now() + (+process.argv[2] || 50) * 1000, G = { 0: [3, 5], 1: [6, 8], 2: [9, 12], 3: [13, 30] }, out = { 0: [], 1: [], 2: [], 3: [] }, gor = new Set();
while (Date.now() < bit) {
  const B = [[r(3), 2, 2, 'h']], hed = 5 + r(8); for (let d = 0; d < 60 && B.length < hed; d++) { const yon = r(5) < 2 ? 'h' : 'v', n = r(3) ? 2 : 3, x = r(yon === 'h' ? 7 - n : 6), y = r(yon === 'h' ? 6 : 7 - n); if (yon === 'h' && y === 2) continue; const g = Z.izgara(B); let ok = true; for (let k = 0; k < n; k++) if (g[(yon === 'h' ? y : y + k) * 6 + (yon === 'h' ? x + k : x)] >= 0) ok = false; if (ok) B.push([x, y, n, yon]); }
  if (B.filter(b => b[3] === 'v').length < 2) continue; const c = Z.yolCoz(B, 12000); if (!c) continue; const s = Object.keys(G).find(k => c.length >= G[k][0] && c.length <= G[k][1]); if (s == null || out[s].length >= 60 && s < 2) continue;
  const oynayan = new Set(c.map(h => h[0])).size; if (oynayan < Math.min(4, 2 + +s)) continue; const an = JSON.stringify(B); if (gor.has(an)) continue; gor.add(an); out[s].push([c.length, B.map(b => b.join('')).join(' ')]); }
fs.writeFileSync(process.argv[3] || '/dev/stdout', JSON.stringify(out)); console.error(Object.values(out).map(a => a.length).join(' '));
