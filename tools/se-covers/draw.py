# 畫圖用的共用零件：色票、人物貼上去（fig）、基本形狀、用無頭 Chromium 截圖（render）
import os, math, glob, atexit, shutil, subprocess, tempfile, numpy as np, cv2
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)).replace('\\','/'); ROOT=os.path.abspath(HERE+'/../..').replace('\\','/'); FIG=HERE+'/fig'
TMP=tempfile.mkdtemp(prefix='se-covers-').replace('\\','/'); atexit.register(shutil.rmtree,TMP,True)   # 中間檔跑完就刪
def chrome():
    if os.environ.get('CHROME'): return os.environ['CHROME']
    f=[p for b in ('LOCALAPPDATA','HOME') if os.environ.get(b) for d in ('ms-playwright','.cache/ms-playwright','Library/Caches/ms-playwright') for p in glob.glob(os.path.join(os.environ[b],d,'chromium_headless_shell-*','*','*headless*shell*')) if os.path.isfile(p)]
    if not f: raise SystemExit('找不到無頭 Chromium。先跑 npx playwright install chromium-headless-shell，或用環境變數 CHROME 指定執行檔')
    return sorted(f)[-1]
CH=chrome()
def shot(html,w,h,out,clear=False,wait=0):
    """html 內容截成 w×h 的 PNG；clear＝透明底；wait＝等字型的毫秒數"""
    f=f'{TMP}/{os.path.basename(out)}.html'; open(f,'w',encoding='utf8').write(html)
    subprocess.run([CH,'--headless','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',f'--window-size={w},{h}','--force-device-scale-factor=1',*(['--default-background-color=00000000'] if clear else []),*([f'--virtual-time-budget={wait}'] if wait else []),f'--screenshot={out}','file:///'+f],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=90)
INK,PAPER,GOLD,GOLD2,COB,COB2,SKY,SKY2,NAVY,RED,CREAM='#1b1a17','#fffdf9','#e5a300','#f3c850','#264b9d','#4f78d6','#a9c1f5','#dfe8fb','#121b36','#c8372d','#f6efe0'
def fig(name,x,y,h,out=9,cut=None,shadow=(12,14),rot=0,back=PAPER):
    """h＝整個人物縮放後的高度；cut＝只留上面這麼多（0–1）；out＝白邊寬"""
    im=Image.open(f'{FIG}/{name}.webp').convert('RGBA'); s=h/im.height
    if cut: im=im.crop((0,0,im.width,int(im.height*cut)))
    im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
    p=out+18; c=Image.new('RGBA',(im.width+2*p,im.height+2*p),(0,0,0,0)); c.paste(im,(p,p)); 
    if rot: c=c.rotate(rot,resample=Image.BICUBIC,expand=True)
    a=np.asarray(c)[...,3]; big=cv2.resize(a,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); dist=cv2.distanceTransform((big<128).astype(np.uint8),cv2.DIST_L2,5)/2
    ring=np.clip(out-dist+.5,0,1); ring=cv2.GaussianBlur(ring.astype(np.float32),(0,0),2.2); ring=np.clip((ring-.5)*3+.5,0,1); ring=cv2.resize(ring,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA)
    # 邊緣碰到圖框的那幾側（原圖就裁在那裡）不描白邊，由版面把它藏到畫面外
    rgb=tuple(int(back[i:i+2],16) for i in (1,3,5)); o=Image.new('RGBA',c.size,(*rgb,0)); o.putalpha(Image.fromarray((ring*255).astype(np.uint8))); o.alpha_composite(c)
    f=f'{TMP}/{name}-{h}-{out}-{cut}-{rot}.png'; o.save(f)
    dx=x-p-(c.width-(im.width+2*p))/2; dy=y-p-(c.height-(im.height+2*p))/2; W,Hh=o.size; sh=''
    if shadow: 
        m=Image.new('RGBA',c.size,(27,26,23,0)); m.putalpha(Image.fromarray((ring*70).astype(np.uint8))); fs=f[:-4]+'-sh.png'; m.save(fs); sh=f'<image href="file:///{fs}" x="{dx+shadow[0]:.1f}" y="{dy+shadow[1]:.1f}" width="{W}" height="{Hh}"/>'
    return sh+f'<image href="file:///{f}" x="{dx:.1f}" y="{dy:.1f}" width="{W}" height="{Hh}"/>'
def ell(cx,cy,rx,ry=None,f='none',s=INK,w=8,x=''): return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry or rx}" fill="{f}" stroke="{s}" stroke-width="{w}" {x}/>'
def rct(x,y,w,h,r=0,f=PAPER,s=INK,sw=8,e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}" {e}/>'
def pth(d,f='none',s=INK,w=8,e=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {e}/>'
def g(inner,t='',e=''): return f'<g transform="{t}" {e}>{inner}</g>'
def rays(cx,cy,n,c,o=1,R=1600,k=.5): 
    d=''
    for i in range(n):
        a=2*math.pi*i/n; b=a+2*math.pi/n*k; d+=f'M{cx} {cy}L{cx+R*math.cos(a):.0f} {cy+R*math.sin(a):.0f}L{cx+R*math.cos(b):.0f} {cy+R*math.sin(b):.0f}Z'
    return f'<path d="{d}" fill="{c}" opacity="{o}"/>'
def dots(x0,y0,x1,y1,st,c,r0,r1,o=1):   # 網點：由下往上變小
    s=''; row=0; y=y0
    while y<=y1:
        r=r0+(r1-r0)*(y-y0)/max(1,(y1-y0)); x=x0+(st/2 if row%2 else 0)
        while x<=x1:
            if r>.4: s+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}"/>'
            x+=st
        y+=st*.5; row+=1
    return f'<g fill="{c}" opacity="{o}">{s}</g>'
def render(svg,w,h,out,bg,clear=False,box=None):
    shot(f'<!doctype html><meta charset="utf-8"><style>*{{margin:0}}html,body{{width:{w}px;height:{h}px;overflow:hidden;background:{bg}}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{box or f"0 0 {w} {h}"}">{svg}</svg>',w,h,out,clear)
