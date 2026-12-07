# Okuma Treni (1. sınıf) · Oku ve Yap + Sayının Yeri · 4 çizim

## Chrome'daki Claude için görev

Gemini'de (gemini.google.com) aşağıdaki 4 promptu SIRAYLA çizdir. Her çizim için:
1. Yeni bir sohbet aç (her prompt ayrı sohbette).
2. Görsel üretme aracını seç, modeli değiştirme.
3. PROMPT kutusundaki metnin TAMAMINI olduğu gibi yapıştır ve gönder.
4. Kontrol et: resimde yazı, harf, rakam olmamalı; ızgaralarda tam 4 sütun × 2 satır = 8 kare olmalı ve sıra prompttaki gibi olmalı. Uymuyorsa aynı sohbette "Please redraw exactly as requested: no text, exactly 4 columns and 2 rows, items in the given order." yazıp bir kez yeniden çizdir.
5. Görseli tam boyutta indir, DOSYA ADI satırındaki adla kaydet.

Dosyaları Claude Code oturumuna ek olarak (DOSYA olarak) gönder; adları değiştirme.

---

## 1/4 · Oku ve Yap · oyun odası (sahne)
DOSYA ADI: `ot-01-oyun-odasi.png`

PROMPT:
```
One single wide illustration, aspect ratio 16:9, no grid, no frame. Style: warm hand-painted children's picture-book illustration, gouache and colored-pencil texture, soft natural shading, rich but calm colors, gentle paper grain. Absolutely no text, no letters, no numbers anywhere. No people, no animals. Scene: a bright, cozy, tidy children's playroom seen straight from the front at child eye level. A plain light wooden floor fills the lower 40 percent of the picture. A soft pastel wall above it. A tall window with a curtain and a view of a sunny garden on the far left edge, a potted green plant on the far right edge. The whole middle of the room, both the wall and the floor, is completely EMPTY: no furniture, no toys, no rug, no shelves, no pictures on the wall, because furniture and toys will be placed there later. Warm morning light.
```

## 2/4 · Oku ve Yap · eşyalar (ızgara)
DOSYA ADI: `ot-02-esyalar.png`
Sıra: masa, kutu, sepet, kova, sandalye, kilim, raf, yatak

PROMPT:
```
Create exactly ONE 4x2 grid: exactly 4 columns and exactly 2 rows, 8 cells in total, no extra rows, no repeated items. Pure white background, image ratio 2:1. Each cell is an equal square separated by thin light-gray lines. Style: warm hand-painted children's picture-book illustration, gouache and colored-pencil texture, soft natural shading. No text, no letters, no numbers, no logos anywhere. Each item alone in its cell, centered, filling most of the cell, no background scenery and no ground shadow. All furniture seen straight from the FRONT at child eye level (not from above), completely empty, nothing on or in them. In order, left to right, top row then bottom row: 1) a simple light wooden children's table with four legs, wide, the empty space under the table clearly visible, 2) a large OPEN brown cardboard box with the flaps open, seen slightly from above so the empty inside is visible, 3) a large round empty wicker basket without a handle, the empty inside slightly visible, 4) a large empty red plastic bucket with a handle, 5) a small wooden children's chair, 6) a small oval colorful woven rug seen from the front lying flat on the floor (a thin flat oval), 7) a low empty wooden shelf with two empty shelves, 8) a small children's bed with a blue blanket and a white pillow.
```

## 3/4 · Sayının Yeri · çayır (sahne)
DOSYA ADI: `ot-03-cayir.png`

PROMPT:
```
One single wide illustration, aspect ratio 16:9, no grid, no frame. Style: warm hand-painted children's picture-book illustration, gouache and colored-pencil texture, soft natural shading, rich but calm colors, gentle paper grain. Absolutely no text, no letters, no numbers anywhere. No people, no animals, no birds. Scene: a wide sunny green meadow under a soft blue sky with a few fluffy clouds. Gentle rolling hills and small trees only near the bottom edge and at the far left and far right edges. The middle horizontal band of the picture (from 25 percent to 65 percent of the height) is only open sky and distant soft hills, completely empty: no poles, no wires, no fences, no trees, because a long wire with birds will be drawn there later. Soft grass with a few tiny flowers in the bottom quarter.
```

## 4/4 · Sayının Yeri · kuşlar ve direk (ızgara)
DOSYA ADI: `ot-04-kuslar.png`
Sıra: kus-mavi, kus-kirmizi, kus-sari, kus-yesil, kus-mor, kus-kahve, direk, tabela

PROMPT:
```
Create exactly ONE 4x2 grid: exactly 4 columns and exactly 2 rows, 8 cells in total, no extra rows, no repeated items. Pure white background, image ratio 2:1. Each cell is an equal square separated by thin light-gray lines. Style: warm hand-painted children's picture-book illustration, gouache and colored-pencil texture, soft natural shading. No text, no letters, no numbers, no logos anywhere. Each item alone in its cell, centered, no background scenery and no ground shadow. Birds 1 to 6: small round cute songbirds seen from the side, facing right, PERCHED in a sitting pose with both little feet together at the very bottom center of the bird as if holding on to a thin wire (but do NOT draw the wire), friendly eyes. In order, left to right, top row then bottom row: 1) a sky-blue bird, 2) a red bird, 3) a yellow bird, 4) a green bird, 5) a purple bird, 6) a light brown bird, 7) a tall plain wooden pole like an old telephone pole, seen from the front, with a short crossbar at the top, no wires, filling the cell from top to bottom, 8) a small blank light wooden sign board on a short stick, the board completely empty.
```

---
Durum (Aralık 2026): 4 çizim geldi ve işlendi (`python3 kaynak/ot-isle.py`). Raftaki nesneler şimdilik 2. sınıf resimlerinden (`deneme/oyun2/r`).
