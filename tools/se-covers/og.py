# 分享圖（1200×630）和「學 AI」區的入口圖：左邊名稱、右邊人物。名稱和底色讀 _data，人物用 build.py 輸出的去背版，所以要先跑 build.py
# 用法：python og.py [testing why course …]，不給名字就全部重做。字型從 Google Fonts 抓，要連網
import os, re, sys, html, math; sys.dont_write_bytecode=True
from draw import *
only=sys.argv[1:]
F='<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,400&family=Lato:wght@400;700&family=Noto+Serif+TC:wght@600&family=Noto+Sans+TC:wght@500;700&display=block" rel="stylesheet">'
CSS='''*{margin:0;box-sizing:border-box}body{width:1200px;height:var(--h);overflow:hidden;background:var(--c);color:var(--t);font-family:Lato,"Noto Sans TC",sans-serif;position:relative}
.x{position:absolute;left:58px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;padding-bottom:26px}
.en{font-weight:700;font-size:23px;line-height:1.35;margin-bottom:12px}h1{font:600 84px/1.17 Fraunces,"Noto Serif TC",serif;letter-spacing:-.015em}h1 span{display:block;white-space:nowrap}h1.l{font-size:76px}
.s{margin-top:22px;font:600 31px/1.5 Fraunces,"Noto Serif TC",serif}.s{max-width:510px}.s span{display:inline-block}
.f{position:absolute;right:0;bottom:0;width:600px;height:560px;object-fit:contain;object-position:92% 100%}.n .f{width:590px;height:470px}
.b{position:absolute;left:0;right:0;bottom:0;height:0}.w{position:absolute;left:58px;top:36px;font-weight:700;font-size:21px;opacity:.86}
.n b{position:absolute;right:44px;top:16px;font:600 170px/1 Fraunces,serif;font-variant-numeric:lining-nums;letter-spacing:-.05em}'''
def og(name,html_,c,t,w=1200,h=630,cls=''):
    p=f'{TMP}/{os.path.basename(name)}.png'; shot(f'<!doctype html><meta charset="utf-8">{F}<style>{CSS}</style><body class="{cls}" style="--c:{c};--t:{t};--h:{h}px">{html_}',w,h,p,wait=15000)
    im=Image.open(p).convert('RGB'); assert im.size==(w,h); o=f'{ROOT}/{name}'; im.save(o,**(dict(quality=86,optimize=True,progressive=True) if o.endswith('jpg') else dict(quality=84,method=6))); print(name,os.path.getsize(o)//1024,'KB',flush=True)
sp=lambda s:''.join(f'<span>{html.escape(x)}</span>' for x in s.split('｜'))
seg=lambda s:"".join(f"<span>{html.escape(x)}</span>" for x in re.findall(r"[^，、]+[，、]?",s))   # 只在逗號、頓號換行
g=lambda b,k:(re.search(rf'(?m)^  {k}: (.+?)\r?$',b) or [0,''])[1].strip().strip('\'"')
INK,PAPER='#121b36','#fffdf9'; WHERE='史旺基工作室　軟體工程學習分享'
topics=re.split(r'(?m)^- id: ',open(f'{ROOT}/_data/se_topics/index.yml',encoding='utf8').read())[1:]
for b in topics:
    i=b.split()[0]
    if only and i not in only: continue
    b='  id: '+b; og(f'assets/img/se-topic/og-{i}.jpg',f'<p class="w">{WHERE}</p><div class="x"><p class="en">{html.escape(g(b,"en"))}</p><h1>{sp(g(b,"b"))}</h1><p class="s">{seg(g(b,"one"))}</p></div><img class="f" src="file:///{ROOT}/assets/img/se-topic/fig-{i}.webp">',g(b,'c'),PAPER if g(b,'light') else INK)
SL='why now walk rules delegate evidence stop understand'.split(); TINT='#fdf0c9,#f9dc88,#f3c850,#eeb427,#dfe8fb,#c6d6f9,#a9c1f5,#8aabf0'.split(',')
qs=re.split(r'(?m)^- id: ',re.search(r'(?ms)^qs:\r?\n(.*?)^brief:',open(f'{ROOT}/_data/after_ai/page.yml',encoding='utf8').read())[1])[1:]
for k,(s,b) in enumerate(zip(SL,qs)):
    if only and s not in only: continue
    b='  id: '+b; og(f'assets/img/after-ai/og-{s}.jpg',f'<p class="w">超級智慧時代的軟體工程</p><b>{k+1}</b><div class="x"><p class="en">{html.escape(g(b,"en"))}</p><h1 class="l">{sp(g(b,"t"))}</h1><p class="s">{sp(g(b,"h"))}</p></div><img class="f" src="file:///{ROOT}/assets/img/after-ai/fig-{s}.webp">',TINT[k],INK,cls='n')
ray=lambda cx,cy:'<svg style="position:absolute;inset:0" width="1200" height="800"><path fill="#26367a" d="'+''.join(f'M{cx} {cy}L{cx+1600*math.cos(2*math.pi*i/26):.0f} {cy+1600*math.sin(2*math.pi*i/26):.0f}L{cx+1600*math.cos(2*math.pi*(i+.5)/26):.0f} {cy+1600*math.sin(2*math.pi*(i+.5)/26):.0f}Z' for i in range(26))+'"/></svg>'
if not only or 'course' in only:
    og('assets/img/after-ai/og.jpg',ray(900,360)+f'<p class="w">{WHERE}</p><div class="x"><p class="en" style="color:#f0b429">Software Engineering in the Age of Superintelligence</p><h1>{sp("超級智慧時代的｜軟體工程")}</h1><p class="s">八課，學 AI 會寫程式以後｜還要由人決定的事</p></div><img class="f" src="file:///{ROOT}/assets/img/se-topic/fig-course.webp">'.replace('以後｜還','以後，<br>還'),'#1b2a5e',PAPER)
    og('assets/img/after-ai/course.webp',ray(600,420)+f'<img style="position:absolute;left:0;right:0;bottom:0;margin:auto;height:720px" src="file:///{ROOT}/assets/img/se-topic/fig-course.webp">','#1b2a5e',PAPER,1200,800)
if not only or 'idols' in only:   # 技術偶像圖鑑：人數讀資料檔，不寫死
    n=len(re.findall(r'(?m)^  - id: \S+\r?\n    g: ',open(f'{ROOT}/_data/se_idols.yml',encoding='utf8').read()))
    og('assets/img/se-library/og/idols.jpg',f'<div style="position:absolute;inset:0;background:radial-gradient(60% 90% at 76% 46%,#2a3c80,transparent 72%)"></div><p class="w">{WHERE}</p><div class="x"><p class="en" style="color:#f5c53b">現在，可以跟著誰學？</p><h1>{sp("技術偶像｜圖鑑")}</h1><p class="s">{sp(f"{n} 位工程師、研究者與老師，｜每位附一篇打得開的作品")}</p></div><img class="f" style="width:640px;right:26px" src="file:///{ROOT}/assets/img/se-topic/fig-idols.webp">','#10172f',PAPER)
