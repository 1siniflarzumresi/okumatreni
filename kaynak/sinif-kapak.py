# Sınıf kartlarının resimleri (deneme/kapak/1-4.webp): dünyanın boyalı sahnesi + maskotu.  python3 kaynak/sinif-kapak.py
from PIL import Image
import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');W,H=1050,600
o=lambda f:Image.open(os.path.join(K,f)).convert('RGBA')
def zemin(f,x=.5,y=1.,b=1.):   # b: 1 = tam genişlik; küçükse o kadarı kesilir
    m=o(f);w,h=m.size;gw=min(w,h*W/H)*b;gh=gw*H/W;l=(w-gw)*x;t=(h-gh)*y;return m.crop((round(l),round(t),round(l+gw),round(t+gh))).resize((W,H),Image.LANCZOS)
def koy(z,f,x,alt,boy):        # x: orta, alt: taban (piksel), boy: yükseklik
    m=o(f);m=m.crop(m.getbbox());m=m.resize((round(m.width*boy/m.height),boy),Image.LANCZOS);z.alpha_composite(m,(round(x-m.width/2),alt-boy))
S={}
S[1]=zemin('manzara/genis.webp',.62,1,.9);koy(S[1],'maskot/selam.webp',250,570,430)
S[2]=zemin('deneme/oyun2/s/saat.webp',.5,.35);koy(S[2],'deneme/oyun2/k/findik-sincap.webp',250,575,370)
S[3]=zemin('deneme/oyun3/s/liman.webp',.6,1);koy(S[3],'deneme/oyun3/r/kaptan-papagan.webp',250,580,380)
S[4]=zemin('deneme/oyun4/s/kapadokya.webp',.5,.6);koy(S[4],'deneme/oyun4/k/sicak-hava-balonu.webp',640,390,350);koy(S[4],'deneme/oyun4/k/leylek-kaptan.webp',250,580,410)
os.makedirs(os.path.join(K,'deneme/kapak'),exist_ok=True)
for n,m in S.items(): m.convert('RGB').resize((770,440),Image.LANCZOS).save(os.path.join(K,f'deneme/kapak/{n}.webp'),'WEBP',quality=84,method=6)
