// Akıl ve Zekâ Oyunları: motor.js'ten ÖNCE yüklenir. Harita yok; her oyun kendi sahnesinde açılır.
"use strict";
window.DUNYA = { ad: 'Akıl ve Zekâ Oyunları', kapak: 'zeka/kapak/', kayit: 'zk_ilerleme', giris: '', yakinda: [],
  haritasiz(yer){ const id = yer || (AKTIF && AKTIF.id) || window.ZSON; GEN++; try { speechSynthesis.cancel(); } catch(e){} AKTIF = null; KILIT = false; window.__coz = null; if (!YER[id]) return window.kapat();
    window.ZSON = id; $('baslik').textContent = YER[id].ad; ilerleme(0, 0); eylem(''); kartKapat(); bildirimKapat(); $('sonuc').hidden = true; $('yonerge').textContent = ''; INSTR = YER[id].hikaye; sv.innerHTML = YER[id].vitrin(); yerSec(id);
    const b = document.createElement('button'); b.className = 'cta alt nasil'; b.textContent = 'Nasıl oynanır?'; b.onclick = () => { $('secim').hidden = true; try { speechSynthesis.cancel(); } catch(e){} ornekAc(id); }; $('secim').querySelector('.secim-ic').appendChild(b);
    $('secKapat').onclick = () => window.kapat(); } };
