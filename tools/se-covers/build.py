# 主題封面、八課首圖、頭像：程式畫場景，疊上既有插畫裡的人物，直接寫進 assets/img/
# 用法：python build.py            全部重做（大約一分鐘）
#       python build.py testing l6  只做這幾張。名字在 scenes.py 最後一行
#       python build.py --to 資料夾 [名字…]  先輸出到別的地方看，不動網站的圖
import os, sys, numpy as np; sys.dont_write_bytecode=True
from draw import *
from scenes import SCENES
a=sys.argv[1:]; TO=os.path.abspath(a[1]).replace('\\','/') if a[:1]==['--to'] else ROOT+'/assets/img'; only=a[2:] if a[:1]==['--to'] else a
LES='why now walk rules delegate evidence stop understand'.split()   # l1–l8 依序
PART={'m-ai':[('belt-ai',240)],'m-self':[('belt-self',330)],'a-17':[('avatar-17152',168)],'a-sj':[('avatar-ji',168)],**{f'l{i}':[(f'fig-{s}',520),(f'fig-{s}-s',300)] for i,s in enumerate(LES,1)}}
def save(im,p,**k): os.makedirs(os.path.dirname(p),exist_ok=True); im.save(p,method=6,**k); print(p[len(TO)+1:],im.size,f'{os.path.getsize(p)//1024}KB',flush=True)
def cut(png,out):   # 去背版：裁到有東西的範圍，縮成指定高度
    f=Image.open(png).convert('RGBA'); al=np.asarray(f)[...,3]; ys,xs=np.where(al>6); f=f.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    for p,h in out: save(f.resize((round(f.width*h/f.height),h),Image.LANCZOS),p,quality=84,alpha_quality=90)
bad=[n for n in only if n not in SCENES]
if bad: raise SystemExit(f'沒有這幾張：{bad}。可用的名字：{" ".join(SCENES)}')
for k,(fn,bg) in SCENES.items():
    if only and k not in only: continue
    png=f'{TMP}/{k}-cut.png'; render(fn(1)[1],1500,880,png,'transparent',True,box='-300 320 1500 880')
    if bg is None: cut(png,[(f'{TO}/after-ai/{n}.webp',h) for n,h in PART[k]]); continue
    cut(png,[(f'{TO}/se-topic/fig-{k}.webp',520)])
    if k in ('course','idols'): continue   # 這兩張沒有書封，頁首都用去背版
    back,front=fn()
    fade=f'<linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg}" stop-opacity=".86"/><stop offset=".26" stop-color="{bg}" stop-opacity=".72"/><stop offset=".42" stop-color="{bg}" stop-opacity="0"/></linearGradient><rect y="-60" width="900" height="1260" fill="url(#fd)"/>'   # 上方淡掉，書名才讀得清楚
    c=f'{TMP}/{k}.png'; render(back+fade+front,900,1260,c,bg,box='0 -60 900 1260'); c=Image.open(c).convert('RGB')
    save(c,f'{TO}/se-topic/cover-{k}.webp',quality=82); save(c.resize((480,672),Image.LANCZOS),f'{TO}/se-topic/cover-{k}-480.webp',quality=82)
