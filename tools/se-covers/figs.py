# 圖解的主圖：把概念畫成場景，圖上不放文字（說明寫在旁邊的網頁文字，手機才讀得清楚）
# 用法：python figs.py            全部重做
#       python figs.py pyramid    只做這幾張。名字在最後的 FIGS
#       python figs.py --to 資料夾 [名字…]  先輸出到別的地方看，不動網站的圖
import os, sys, math; sys.dont_write_bytecode=True
from draw import *
from scenes import bug, tick, note, bulb, padlock, arc
GRN,GRN2,GRN3='#3aa57c','#7fd0ae','#1c6b4d'; GO3,CO3='#b87f00','#17306a'
# —— 共用零件
def cube(x,y,a,f,hi,lo,ic='',d=24,sw=9,r=13):   # 正面 a×a 的積木，看得到上面和右側；(x,y)＝正面左上角
    return pth(f'M{x+r} {y}L{x+d+r*.6:.0f} {y-d}H{x+a+d-r*.3:.0f}L{x+a-r*.4:.0f} {y+2}Z',f=hi,w=sw)+pth(f'M{x+a-2} {y+r*.6:.0f}L{x+a+d} {y-d}V{y+a-d-r*.4:.0f}L{x+a-2} {y+a-r*.5:.0f}Z',f=lo,w=sw)+rct(x,y,a,a,r,f,sw=sw)+pth(f'M{x+19} {y+34}V{y+19}H{x+40}',s=hi,w=7)+(g(ic,f'translate({x+a/2} {y+a/2})') if ic else '')
def ic_ui(s=1,c=PAPER): return g(rct(-34,-28,68,56,8,c,sw=7)+pth('M-34 -12H34',w=6)+pth('M4 -4L4 26L12 19L18 31L25 28L19 16L29 15Z',f=RED,w=5),f'scale({s})')
def ic_api(s=1,c=PAPER): return g(''.join(pth('M-30 -14H26M10 -30L28 -14L10 2M30 16H-26M-10 0L-28 16L-10 32',s=q,w=w) for q,w in ((INK,20),(c,9))),f'scale({s})')
def ic_gear(s=1,c=PAPER,h=COB): return g(''.join(f'<rect x="-8" y="-34" width="16" height="18" rx="3" fill="{c}" stroke="{INK}" stroke-width="6" transform="rotate({a})"/>' for a in range(0,360,45))+ell(0,0,23,f=c,w=6)+f'<circle r="20" fill="{c}"/>'+ell(0,0,9,f=h,w=6),f'scale({s})')
def bad(x,y,s=1): return g(ell(0,0,34,f=RED,w=9)+pth('M-13 -13L13 13M13 -13L-13 13',s=PAPER,w=11),f'translate({x} {y}) scale({s})')
def ok(x,y,s=1): return g(ell(0,0,34,f=GRN3,w=9)+pth('M-15 1L-4 13L16 -12',s=PAPER,w=11),f'translate({x} {y}) scale({s})')
def desk(y,w,h=200,c=NAVY,l='#33457e'): return f'<path d="M-20 {y}H{w+20}V{y+h}H-20Z" fill="{c}" stroke="{INK}" stroke-width="12"/><path d="M-20 {y+28}H{w+20}" stroke="{l}" stroke-width="8"/>'
# —— 測試金字塔：20 塊積木，2／4／14＝10%／20%／70%
def pyramid():
    W,H=1200,850; a=104; y0=748; b=dots(-20,-10,W+20,330,46,'#b9cbfa',8,1)+rays(600,430,28,'#fff',.35,1100)
    F={'ui':(GOLD,GOLD2,GO3,ic_ui(.92)),'api':(GRN,GRN2,GRN3,ic_api(.92)),'unit':(COB2,SKY,COB,ic_gear(.92,PAPER,COB2))}
    s=''
    for i,(n,k) in enumerate(((8,'unit'),(6,'unit'),(4,'api'),(2,'ui'))):
        for j in range(n): x=600-n*a/2+j*a-10; s+=cube(x,y0-(i+1)*a,a,*F[k])
    s+=bad(600+a-24,y0-4*a+14,.92)
    x1,y1=600+3*a-10,y0-2*a; slot=rct(x1+7,y1+9,a-14,a-16,13,PAPER,sw=7,e='stroke-dasharray="17 13" opacity=".92"')+pth(f'M{x1+a/2} {y1+34}V{y1+76}M{x1+a/2-21} {y1+55}H{x1+a/2+21}',s=COB,w=11)
    drop=''.join(pth(f'M880 402C902 446 934 472 {x1+a/2} {y1-28}',s=c,w=w) for c,w in ((INK,27),(GOLD,14)))+f'<path d="M{x1+a/2-27} {y1-42}L{x1+a/2+5} {y1+3}L{x1+a/2+27} {y1-48}Z" fill="{GOLD}" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'
    hold=cube(812,256,92,*F['unit'][:3],ic_gear(.8,PAPER,COB2),d=20,sw=8)
    return W,H,'#dfe8fb',b+fig('17-pr1',-64,44,800)+fig('sj-f1',800,76,820)+hold+desk(y0,W)+s+slot+drop
# —— 兩種困難：外殼敲得掉，核心還在。碎片上是附帶的四種麻煩，核心四面是本質的四個特性
def poly(p,f,w=10,e=''): return pth('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in p)+'Z',f=f,w=w,e=e)
def k_tangle(c=PAPER): return pth('M-34 -22C-6 -44 30 -34 26 -8S-22 8 -26 26S22 42 36 18',s=INK,w=17)+pth('M-34 -22C-6 -44 30 -34 26 -8S-22 8 -26 26S22 42 36 18',s=c,w=7)+rct(-46,-34,22,22,4,GOLD,sw=6)+ell(38,16,12,f=RED,w=6)+poly([(-2,-6),(12,16),(-16,16)],SKY,6)
def k_misfit(c=PAPER): return pth('M-44 -30H-8V-10a13 13 0 1 1 0 22V32H-44Z',f=c,w=8)+pth('M46 -30H20L30 -14L16 0L30 14L20 32H46Z',f=GOLD,w=8)
def k_change(c=PAPER): return rct(-34,-28,68,62,8,c,sw=8)+pth('M-34 -10H34',w=7)+pth('M-18 -38V-22M18 -38V-22',w=9)+pth('M-14 16A15 15 0 0 1 14 8',s=RED,w=8)+pth('M16 -6V10H1',s=RED,w=8)
def k_unseen(c=PAPER): return pth('M-44 0C-24 -30 24 -30 44 0C24 30 -24 30 -44 0Z',f='none',s=c,w=8,e='stroke-dasharray="15 12"')+ell(0,0,13,f=c,w=0)+pth('M-34 32L34 -32',s=RED,w=10)
def k_syntax(c=INK): return pth('M-14 -24L-36 0L-14 24M14 -24L36 0L14 24',s=c,w=10)+pth('M-20 40q7 -11 14 0t14 0t14 0',s=RED,w=7)
def k_chip(c=INK): return ''.join(pth(f'M{q} -40V-26M{q} 26V40M-40 {q}H-26M26 {q}H40',s=c,w=8) for q in (-14,0,14))+rct(-26,-26,52,52,7,SKY,sw=8)+rct(-10,-10,20,20,3,PAPER,sw=6)
def k_wait(c=INK): return pth('M-24 -36H24M-24 36H24',s=c,w=10)+pth('M-18 -34C-18 -8 18 8 18 34H-18C-18 8 18 -8 18 -34Z',f=PAPER,w=8)+pth('M-11 32C-9 18 9 18 11 32Z',f=GOLD,w=5)
def k_unlink(c=INK): return pth('M-8 14L-20 26A15 15 0 0 1 -41 5L-24 -12A15 15 0 0 1 -8 -14',s=c,w=11)+pth('M8 -14L20 -26A15 15 0 0 1 41 -5L24 12A15 15 0 0 1 8 14',s=c,w=11)+pth('M-14 -40L-8 -28M14 40L8 28',s=RED,w=8)
def essence():
    W,H=1200,850; cx,cy=636,372; ST,ST2,ST3='#d6c6a0','#efe5cd','#b5a478'
    b=dots(-20,470,W+20,860,46,'#ecd9a6',1,9)+rays(cx,cy,26,'#fff',.55,1100)
    P=lambda a,r:(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a)))
    out=[P(a,r) for a,r in ((26,300),(48,286),(70,304),(96,292),(122,306),(148,290),(172,308),(196,292),(218,306),(240,288),(256,298))]
    inn=[P(a,r) for a,r in ((262,262),(254,246),(268,226),(262,190),(180,180),(100,180),(20,190),(26,228),(16,244),(28,262))]
    shell=poly(out+inn,ST,13)
    shell+=''.join(poly([P(a,r) for a,r in q],f,0) for q,f in ((((26,292),(48,278),(70,296),(60,226),(30,226)),ST3),(((70,296),(96,284),(122,298),(108,226),(72,226)),'#c4b387'),(((148,282),(172,300),(196,284),(176,226),(154,226)),ST2),(((196,284),(218,298),(240,280),(236,226),(204,226)),'#f7efdc')))
    shell+=''.join(pth('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in (P(t+d,r) for d,r in ((0,296),(3,276),(-2,258),(2.5,238)))),w=8) for t in (122,196,76,232))
    core=[P(a,r) for a,r in ((-90,226),(-44,218),(0,226),(44,218),(90,224),(134,218),(180,226),(226,218))]; m=(cx-6,cy-4)
    q=[(core[7],core[0],core[1],m,'#7b9dec'),(core[1],core[2],core[3],m,COB2),(core[3],core[4],core[5],m,COB),(core[5],core[6],core[7],m,'#5b83de')]
    gem=''.join(poly([z[0],z[1],z[2],z[3]],z[4],11) for z in q)+pth(f'M{core[7][0]+30:.0f} {core[7][1]+6:.0f}L{core[0][0]-20:.0f} {core[0][1]+22:.0f}',s=SKY2,w=10,e='opacity=".85"')
    ic=''.join(g(k(),f'translate({x} {y}) scale(1.36)') for k,x,y in ((k_tangle,cx,cy-128),(k_misfit,cx+130,cy),(k_unseen,cx,cy+126),(k_change,cx-132,cy-2)))
    A=[(-66,-34),(-22,-62),(52,-52),(74,4),(44,58),(-46,56)]; B=[(-62,-48),(18,-62),(70,-22),(60,50),(-20,62),(-74,16)]
    frag=lambda x,y,r,k,p:g(poly([(u+7,v+9) for u,v in p],INK,0,'opacity=".22"')+poly(p,ST2,11)+g(k(),f'rotate({-r*.5:.0f}) scale(.94)'),f'translate({x} {y}) rotate({r})')
    fr=frag(470,744,-5,k_chip,A)+frag(630,750,6,k_wait,B)+frag(790,744,-7,k_unlink,A)+frag(948,750,5,k_syntax,B)
    bits=''.join(g(poly([(-s*.7,-s*.3),(s*.6,-s*.6),(s*.3,s*.7)],ST,7),f'translate({x} {y}) rotate({r})') for x,y,s,r in ((742,64,26,10),(812,40,18,50),(690,36,17,90),(900,300,22,20),(884,372,15,70),(790,118,15,0)))
    hit=''.join(pth(f'M{x} {y}L{u} {v}',s=c,w=w) for c,w in ((INK,22),(GOLD,11)) for x,y,u,v in ((806,176,776,138),(838,162,832,114),(794,206,752,200)))
    X,Y,S=846,58,960/858; F=[(0,60),(50,62),(53,70),(49,78),(44,80),(50,88),(46,92),(41,93),(44,101),(38,104),(34,103),(37,111),(30,114),(24,113),(22,118),(18,126),(0,126)]   # 手指的輪廓（原圖座標）：槌子畫在手上面，手指要露出來
    msk='<mask id="fgr" maskUnits="userSpaceOnUse" x="700" y="-20" width="500" height="400"><rect x="700" y="-20" width="500" height="400" fill="#fff"/>'+poly([(X+S*u,Y+S*v) for u,v in F],'#000',0)+'</mask>'
    ham=msk+g(g(rct(-19,-62,38,196,12,'#c98d4a',sw=9)+pth('M-6 -20V112',s='#e2b27a',w=7)+rct(-84,-134,168,92,14,'#c9ced8',sw=11)+rct(-84,-134,40,92,12,'#eef0f4',s='none',sw=0)+rct(-84,-134,168,92,14,'none',sw=11),f'translate({X+S*46:.0f} {Y+S*104:.0f}) rotate(27.5)'),'','mask="url(#fgr)"')
    return W,H,'#fdf0c9',b+fig('17-a3',-128,142,664)+shell+gem+ic+bits+hit+fig('sj-w3',X,Y,960)+ham+desk(760,W)+fr
# —— 四道關卡：一條輸送帶，切成四格（桌機並排，手機每格跟著自己的說明）
BOX=('#d39a55','#ecc38c','#a56f33')
def pkg(x,y,a=96,tape=True,ic='',c=BOX): return cube(x,y,a,c[0],c[1],c[2],'',d=round(a*.22),sw=8,r=9)+(rct(x+a*.38,y+3,a*.24,a*.42,2,'#f6e3c4',sw=5) if tape else '')+(g(ic,f'translate({x+a/2} {y+a*.62})') if ic else '')
def watch(x,y,r,deg,c=GOLD): # 碼錶：扇形＝花掉的時間，轉一圈是一小時
    t=math.radians(deg-90); return g(rct(-r*.17,-r*1.42,r*.34,r*.3,4,'#c9ced8',sw=7)+pth(f'M{r*.74:.0f} {-r*.86:.0f}L{r*.92:.0f} {-r*1.04:.0f}',w=13)+ell(0,0,r,f=PAPER,w=10)+f'<path d="M0 0V{-r*.76:.1f}A{r*.76:.1f} {r*.76:.1f} 0 {1 if deg>180 else 0} 1 {r*.76*math.cos(t):.1f} {r*.76*math.sin(t):.1f}Z" fill="{c}"/>'+''.join(pth(f'M{r*.78*math.cos(q):.1f} {r*.78*math.sin(q):.1f}L{r*.66*math.cos(q):.1f} {r*.66*math.sin(q):.1f}',w=5) for q in (i*math.pi/6 for i in range(12)))+pth(f'M0 0L{r*.62*math.cos(t):.1f} {r*.62*math.sin(t):.1f}',w=8)+ell(0,0,r*.09,f=INK,w=0),f'translate({x} {y})')
def site(x,y,w,h,ok1=True):   # 一個報名頁
    k=w/220; return g(rct(0,0,220,h/k,14,PAPER,sw=9/k)+pth('M0 36H220',w=7/k)+''.join(ell(20+i*18,18,5,f=INK,w=0) for i in range(3))+rct(18,52,184,46,6,SKY,s='none',sw=0)+pth('M34 98l34 -34l24 22l18 -14l30 26Z',f=COB2,s='none',w=0)+rct(18,110,120,11,5,'#cbbf9f',s='none',sw=0)+rct(18,130,150,11,5,'#cbbf9f',s='none',sw=0)+rct(18,152,88,26,8,GOLD if ok1 else '#c9ced8',sw=6/k),f'translate({x} {y}) scale({k:.3f})')
def pipeline():
    T,H=480,580; W=T*4; by=430; bgs=('#dfe8fb','#c9d8fb','#fdf0c9',GOLD2); b=''
    for i,c in enumerate(bgs): b+=f'<rect x="{i*T}" width="{T}" height="{H}" fill="{c}"/>'
    b+=dots(-20,-10,T,240,40,'#b9cbfa',7,1)+dots(T*2+10,-10,T*3-10,240,40,'#f0d58a',7,1)+f'<clipPath id="t4"><rect x="{T*3}" width="{T}" height="{H}"/></clipPath><g clip-path="url(#t4)">{rays(T*3+340,180,22,PAPER,.5,700)}</g><clipPath id="t2"><rect x="{T}" width="{T}" height="{H}"/></clipPath><g clip-path="url(#t2)">{rays(T+240,300,20,PAPER,.35,700)}</g>'
    belt=rct(-30,by+20,W-110,H,12,NAVY,sw=11)+''.join(ell(x,by+60,17,f='#c9ced8',w=8) for x in range(30,W-160,75))+rct(-30,by,W-104,38,10,'#5f594c',sw=11)
    def gate(cx,w,h,f,hi,lo): x=cx-w/2; y=by-h; return pth(f'M{x} {by}V{y+54}a54 54 0 0 1 54 -54H{x+w-54}a54 54 0 0 1 54 54V{by}H{x+w-46}V{y+118}a22 22 0 0 0 -22 -22H{x+68}a22 22 0 0 0 -22 22V{by}Z',f=f,w=11)+pth(f'M{x+20} {by-16}V{y+60}a38 38 0 0 1 38 -38H{x+w*.5}',s=hi,w=9)+f'<path d="M{x+46} {by-5}V{y+118}a22 22 0 0 1 22 -22H{x+w-68}a22 22 0 0 1 22 22V{by-5}Z" fill="{lo}"/>'
    # 1 提交：很快跑完一批小檢查，沒過就退回去
    g1=gate(318,236,322,COB2,SKY,'#17306a')+''.join(ok(262+i*56,by-322+48,.62) for i in range(3))+pkg(270,by-100,96)
    back=''.join(pth('M404 520V535a16 16 0 0 1 -16 16H92a16 16 0 0 1 -16 -16V530',s=c,w=w) for c,w in ((INK,25),(RED,12)))+f'<path d="M46 542L76 502L106 542Z" fill="{RED}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'+pkg(212,516,56)+bad(272,518,.68)
    t1=watch(104,150,62,60,COB2)+pkg(52,by-88,84)+g1
    # 2 後段：照得更深，查得更多
    cx=T+232; scr=rct(cx-112,by-388,224,96,12,NAVY,sw=10)+''.join(ok(cx-80+i*40,by-364+j*40+4,.46) for i in range(5) for j in range(2))
    beam=f'<path d="M{cx-34} {by-236}H{cx+34}L{cx+78} {by}H{cx-78}Z" fill="{GOLD2}" opacity=".62"/>'
    xr=rct(cx-54,by-106,108,104,10,'#17306a',sw=9)+g(ic_gear(.62,PAPER,COB2),f'translate({cx-22} {by-72})')+g(ic_api(.56),f'translate({cx+20} {by-32})')+rct(cx-46,by-46,34,34,5,GOLD,sw=6)+rct(cx+10,by-96,34,30,5,GRN2,sw=6)
    t2=gate(cx,276,318,COB,COB2,'#0d1a3f')+scr+rct(cx-40,by-250,80,26,8,'#c9ced8',sw=9)+beam+xr+watch(T+406,122,50,285,GOLD)
    # 3 人工：史旺姬拿著清單，看機器看不出來的
    x3=T*2; eye=g(ell(0,0,54,f=PAPER,w=10)+pth('M-36 0C-18 -26 18 -26 36 0C18 26 -18 26 -36 0Z',f=PAPER,w=8)+ell(0,0,12,f=INK,w=0),f'translate({x3+402} 116)')
    t3=fig('sj-pr1',x3+4,28,600)+eye
    # 4 上線：一個按鈕，按不按由人決定
    x4=T*3; btn=rct(x4+6,by-32,146,46,12,'#33457e',sw=11)+ell(x4+79,by-34,64,17,f='#8f2c1a',w=9)+ell(x4+79,by-46,64,17,f=RED,w=9)
    t4=site(x4+290,58,172,150)+ok(x4+446,60,.88)+''.join(pth(f'M{x4+376} {by-120}V{268}',s=c,w=w) for c,w in ((INK,27),(PAPER,13)))+f'<path d="M{x4+342} 276L{x4+376} 230L{x4+410} 276Z" fill="{PAPER}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'
    c4=fig('17-g1',x4+26,8,456,out=8)
    return W,H,'#dfe8fb',b+t1+t2+t3+t4+btn+c4+belt+back+pkg(x3+340,by-92,92)+pkg(x4+326,by-92,92),4
# —— DORA 五項：兩張人物、五張小圖。快不快三張，穩不穩兩張
def ruler(x0,x1,y,c=GOLD,r=46,deg=70):   # 量一段時間：兩頭有邊的尺，中間一支碼錶
    return ''.join(pth(f'M{x0} {y-26}V{y+26}M{x1} {y-26}V{y+26}M{x0} {y}H{x1}',s=q,w=w) for q,w in ((INK,25),(c,11)))+watch((x0+x1)/2,y+4,r,deg,c)
def editor(x,y,w,h): # 正在改的程式
    k=w/200; return g(rct(0,0,200,h/k,12,NAVY,sw=9/k)+''.join(ell(18+i*17,17,5,f=c,w=0) for i,c in enumerate((RED,GOLD,GRN)))+''.join(pth(f'M{x0} {y0}H{x1}',s=c,w=9) for x0,x1,y0,c in ((20,70,46,GOLD2),(84,150,46,SKY),(40,120,70,SKY),(40,86,94,GRN2),(100,168,94,SKY),(20,60,118,GOLD2)) if y0<h/k-14),f'translate({x} {y}) scale({k:.3f})')
def broken(x,y,w,h): k=w/220; return site(x,y,w,h,False)+g(pth('M150 6L118 60L150 88L112 134L138 172',w=22)+pth('M150 6L118 60L150 88L112 134L138 172',s=RED,w=9),f'translate({x} {y}) scale({k:.3f})')
def panel(W,H,c,d): return f'<rect width="{W}" height="{H}" fill="{c}"/>'+dots(-20,-10,W+20,150,38,d,6,1)
def dora1(): W,H=480,380; return W,H,SKY2,panel(W,H,'#dfe8fb','#b9cbfa')+editor(26,58,176,150)+site(278,58,176,150)+ok(446,62,.86)+pth('M214 132H262M244 114L264 132L244 150',w=13)+ruler(34,446,296)
def dora2():   # 四週 10 次部署，跟 dora-4、dora-5 是同一組
    W,H=480,380; x0,y0,c=72,132,48; s=panel(W,H,'#dfe8fb','#b9cbfa')+rct(48,46,384,296,18,PAPER,sw=10)+f'<path d="M53 {y0-16}V64a13 13 0 0 1 13 -13H414a13 13 0 0 1 13 13V{y0-16}Z" fill="{COB}"/>'+pth(f'M48 {y0-14}H432',w=8)+''.join(pth(f'M{x} 28V64',w=17)+pth(f'M{x} 30V62',s='#c9ced8',w=7) for x in (128,240,352))
    for r_ in range(4):
        for i in range(7): s+=rct(x0+i*c+3,y0+r_*c+4,c-6,c-8,6,'#eee6d3',s='none',sw=0)
    return W,H,SKY2,s+''.join(rct(x0+i*c+5,y0+r_*c+6,c-10,c-12,7,BOX[0],sw=6)+rct(x0+i*c+18,y0+r_*c+7,12,15,2,'#f6e3c4',s='none',sw=0) for r_,i in ((0,1),(0,4),(1,2),(1,5),(2,0),(2,3),(2,6),(3,1),(3,3),(3,5)))
def dora3(): W,H=480,380; return W,H,SKY2,panel(W,H,'#dfe8fb','#b9cbfa')+broken(26,58,176,150)+g(bug(0,0,.3,-16),'translate(186 196)')+site(278,58,176,150)+ok(446,62,.86)+pth('M214 132H262M244 114L264 132L244 150',w=13)+ruler(34,446,296,RED,46,110)
def ten(kind):   # 十次部署，兩次有事
    W,H=720,380; s=panel(W,H,'#fdf0c9','#f0d58a'); hit=(3,5) if kind=='fail' else (4,6)   # 同一組十次：第 4、6 次出事，第 5、7 次是臨時補救
    for i in range(10):
        x,y=62+(i%5)*122,62+(i//5)*152; h=i in hit
        s+=rct(x-14,y+98,126,13,6,'#cbbf9f',s='none',sw=0)+(pkg(x,y,96) if not h else pkg(x,y,96,c=('#e07b6f','#f3b3aa','#8f2c1a'))+bad(x+88,y+4,.9) if kind=='fail' else cube(x,y,96,PAPER,'#fff','#cbbf9f','',d=21,sw=8,r=9)+g(rct(-40,-15,80,30,15,'#eec39a',sw=7)+rct(-13,-15,26,30,0,'#f8e0c4',sw=5)+''.join(ell(u,v,2.6,f=INK,w=0) for u in (-28,28) for v in (-5,5)),f'translate({x+48} {y+50}) rotate(-28)'))
    return W,H,SKY2,s
def dora4(): return ten('fail')
def dora5(): return ten('fix')
def dora17(): W,H=480,380; return W,H,COB,f'<rect width="{W}" height="{H}" fill="{COB}"/>'+rays(300,170,20,'#3a5fb8',.9,600)+watch(388,130,64,60,GOLD)+fig('17-z5',-70,18,560,shadow=(10,12))
def dorasj(): W,H=480,380; return W,H,GOLD,f'<rect width="{W}" height="{H}" fill="{GOLD}"/>'+rays(300,170,20,GOLD2,.75,600)+''.join(pkg(276,166-i*46,46) for i in range(3))+ok(299,42,.56)+pkg(362,166,46)+g(pkg(-23,-23,46),'translate(394 142) rotate(9)')+g(pkg(-23,-23,46),'translate(414 92) rotate(27)')+''.join(pth(f'M{x} {y}q13 9 15 25',s=INK,w=6) for x,y in ((390,46),(376,58)))+pth('M266 217H456',w=9)+fig('sj-z6',-46,34,600,shadow=(10,12))
# —— 檢查和測試：左半亮，機器照單子打勾；右半暗，史旺姬拿放大鏡找
def checking():
    T,H=900,600; W=T*2; b=f'<rect width="{T}" height="{H}" fill="#fdf0c9"/><clipPath id="lh"><rect width="{T}" height="{H}"/></clipPath><g clip-path="url(#lh)">{rays(300,250,26,"#fff",.6,1000)}</g><rect x="{T}" width="{T}" height="{H}" fill="{NAVY}"/>'+dots(T+20,20,W+20,H,46,'#22315f',6,3)
    bd=rct(38,44,346,492,18,COB,sw=13)+rct(59,65,304,450,9,PAPER,sw=7)
    for i in range(6):
        y=108+i*70; bd+=(ok(102,y,.74) if i<5 else ell(102,y,25,f=PAPER,w=8))+rct(146,y-10,(170,132,186,150,176,120)[i],20,8,'#cbbf9f' if i<5 else '#e6dcc4',s='none',sw=0)
    L=(T+560,226,138); a=math.atan2(L[1]-408,L[0]-(T+394)); hx,hy=T+394,408; ex,ey=L[0]-L[2]*math.cos(a),L[1]-L[2]*math.sin(a)
    q=lambda x,y,s,o:g(pth('M-26 -22a27 27 0 1 1 38 25c-9 6 -13 12 -13 22',s=GOLD,w=17)+ell(-1,52,10,f=GOLD,w=0),f'translate({x} {y}) scale({s})',f'opacity="{o}"')
    dim=lambda t,x,y,s:g(t,f'translate({x} {y}) scale({s})','opacity=".42"')
    tap=rct(-70,-22,140,60,16,'#5b6ca3',sw=0)+''.join(ell(0,-34,r,s='#8fa0d8',w=8) for r in (24,46))+ell(0,-34,11,f='#8fa0d8',w=0)   # 連按兩次
    say=pth('M-84 -58H84a14 14 0 0 1 14 14V30a14 14 0 0 1 -14 14H-20L-52 78V44H-84a14 14 0 0 1 -14 -14V-44a14 14 0 0 1 14 -14Z',f='#5b6ca3',s='none',w=0)+pth('M-66 -24q14 -22 28 0t28 0t28 0t28 0M-66 12q14 -22 28 0t28 0t28 0',s='#c5cff0',w=9)   # 看不懂的提示
    lens=pth(f'M{hx} {hy}L{ex:.0f} {ey:.0f}',w=42)+pth(f'M{hx} {hy}L{ex:.0f} {ey:.0f}',s=GOLD,w=24)+ell(*L[:2],L[2]+15,f=INK,w=0)+ell(*L[:2],L[2]+7,f=GOLD,w=0)+ell(*L[:2],L[2]-12,f=PAPER,w=8)+f'<clipPath id="lz2"><circle cx="{L[0]}" cy="{L[1]}" r="{L[2]-16}"/></clipPath><g clip-path="url(#lz2)"><rect x="{L[0]-160}" y="{L[1]-160}" width="320" height="320" fill="#ffe9a6"/>{rays(L[0],L[1],18,PAPER,.7,260)}{bug(L[0],L[1]+18,.72,14)}</g>'+pth(f'M{L[0]-92} {L[1]-44}q26 -58 84 -64',s=PAPER,w=12,e='opacity=".9"')
    r_=dim(tap,T+800,176,.96)+dim(say,T+716,474,.98)+q(T+762,66,.9,1)+q(T+842,330,1.0,.9)+q(T+560,470,.84,.8)+q(T+62,86,.8,.6)
    return W,H,NAVY,b+bd+fig('17-z1',484,6,640)+fig('bot-ct1',344,338,262)+r_+fig('sj-z4',T+24,70,740)+lens,2
# —— 縮短的是同一段時間：幾個月、兩週、當天、幾分鐘
def cal(x,y,w,h,rows,cols,fill=None,c=RED,sw=9,mark=()):
    hd=h*.24; s=rct(x,y,w,h,w*.06,PAPER,sw=sw)+f'<path d="M{x+sw/2} {y+hd}V{y+w*.06+2}a{w*.05} {w*.05} 0 0 1 {w*.05} {-w*.05+2}H{x+w-w*.05-sw/2}a{w*.05} {w*.05} 0 0 1 {w*.05} {w*.05-2}V{y+hd}Z" fill="{c}"/>'+pth(f'M{x} {y+hd}H{x+w}',w=sw*.8)+''.join(pth(f'M{x+w*q} {y-h*.05}V{y+h*.09}',w=sw*1.5) for q in (.26,.74))
    gw,gh=(w-w*.12)/cols,(h-hd-h*.1)/rows
    for r_ in range(rows):
        for i in range(cols):
            n=r_*cols+i; s+=rct(x+w*.06+i*gw+gw*.1,y+hd+h*.05+r_*gh+gh*.1,gw*.8,gh*.8,gw*.12,(fill or {}).get(n,'#e8dfc9'),s='none',sw=0)
    return s
def shrink():
    T,H=480,420; W=T*4; b=''.join(f'<rect x="{i*T}" width="{T}" height="{H}" fill="{c}"/>' for i,c in enumerate((GOLD2,'#fdf0c9','#dfe8fb',SKY)))+dots(T,-10,T*2-10,150,38,'#f0d58a',6,1)+dots(T*2,-10,T*3-10,150,38,'#b9cbfa',6,1)
    ground=rct(-20,350,W+40,90,0,NAVY,sw=11)+f'<path d="M-20 374H{W+20}" stroke="#33457e" stroke-width="7"/>'
    s1=''.join(g(cal(-86,-92,172,184,4,5),f'translate({x} {y}) rotate({r_})') for x,y,r_ in ((226,146,-9),(276,160,-2),(326,176,6),(362,212,12)))+bad(424,112,.95)
    s2=cal(T+82,96,316,232,2,7,{**{i:SKY for i in range(13)},13:GOLD},COB)+ok(T+392,316,.9)
    s3=cal(T*2+138,84,204,244,1,1,{0:PAPER},GRN3)+g(ell(0,0,34,f=GOLD,w=9)+''.join(pth(f'M{52*math.cos(q):.0f} {52*math.sin(q):.0f}L{66*math.cos(q):.0f} {66*math.sin(q):.0f}',s=INK,w=9) for q in (i*math.pi/4 for i in range(8))),f'translate({T*2+240} 236)')+ok(T*2+340,320,.9)
    s4=watch(T*3+116,146,68,36,COB2)+ok(T*3+52,214,.84)
    return W,H,SKY,b+s1+fig('sj-l3',-22,26,470)+s2+s3+fig('17-z2',T*3+88,10,700)+s4+ground,4
FIGS={'pyramid':pyramid,'essence':essence,'pipeline':pipeline,'dora-1':dora1,'dora-2':dora2,'dora-3':dora3,'dora-4':dora4,'dora-5':dora5,'dora-17':dora17,'dora-sj':dorasj,'checking':checking,'shrink':shrink}
if __name__=='__main__':
    a=sys.argv[1:]; TO=os.path.abspath(a[1]).replace('\\','/') if a[:1]==['--to'] else ROOT+'/assets/img/se-learn'; only=a[2:] if a[:1]==['--to'] else a
    miss=[n for n in only if n not in FIGS]
    if miss: raise SystemExit(f'沒有這幾張：{miss}。可用的名字：{" ".join(FIGS)}')
    os.makedirs(TO,exist_ok=True)
    for k,fn in FIGS.items():
        if only and k not in only: continue
        W,H,bg,svg,*n=fn(); n=n[0] if n else 1; p=f'{TMP}/{k}.png'; render(svg,W,H,p,bg); im=Image.open(p).convert('RGB')
        def save(im,q): im.save(q,method=6,quality=84); print(os.path.basename(q),im.size,f'{os.path.getsize(q)//1024}KB',flush=True)
        if n>1:   # 切成 n 格，各自一張
            for i in range(n): save(im.crop((round(W*i/n),0,round(W*(i+1)/n),H)),f'{TO}/fig-{k}-{i+1}.webp')
            if TO!=ROOT+'/assets/img/se-learn': im.save(f'{TO}/fig-{k}.webp',quality=84)   # 試畫時多存一張整張的，方便看
        else:
            save(im,f'{TO}/fig-{k}.webp')
            if W>720: save(im.resize((720,round(H*720/W)),Image.LANCZOS),f'{TO}/fig-{k}-720.webp')
