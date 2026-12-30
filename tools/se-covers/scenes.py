# 每一張圖的場景。一個函式一張，回傳（背景，前景）兩段 SVG；前景會另外輸出去背版，頁首和全貌圖用
# 參數 c 或 k 有值＝正在畫去背版，桌面和地板改畫成有邊的一塊，不然會被切平
from draw import *
W,Hh=900,1200
def bug(x,y,s=1,r=0):
    legs=''.join(pth(f'M{sx*58} {yy} q{sx*46} {-14 if yy<0 else 8} {sx*72} {dy}',w=13) for sx in (-1,1) for yy,dy in ((-46,-44),(4,6),(52,52)))
    ant=pth('M-20 -112 q-18 -52 -58 -58',w=11)+pth('M20 -112 q18 -52 58 -58',w=11)+ell(-80,-172,11,f=INK,w=0)+ell(80,-172,11,f=INK,w=0)
    body=ell(0,-96,46,40,f=INK,w=8)+ell(0,14,82,104,f=RED,w=10)+pth('M0 -88V116',w=9)+''.join(ell(sx*a,b,q,f=INK,w=0) for sx in (-1,1) for a,b,q in ((40,-26,17),(46,32,20),(28,82,13)))+ell(-17,-104,8,f=PAPER,w=0)+ell(17,-104,8,f=PAPER,w=0)
    return g(legs+ant+body,f'translate({x} {y}) rotate({r}) scale({s})')
def tick(x,y,s,c=PAPER,w=16): return pth(f'M{x-26*s} {y} l{18*s} {20*s} l{36*s} {-42*s}',s=c,w=w*s)
def bulb(x,y,s,c=GOLD): return g(pth('M-30 34c-24-16-38-40-38-66a68 68 0 0 1 136 0c0 26-14 50-38 66v22h-60z',f=c,w=9)+pth('M-26 74h52M-18 94h36',w=10)+pth('M-14 34v-38l14 14 14-14v38',w=7)+pth('M-44 -40a46 46 0 0 1 26 -36',s=PAPER,w=8),f'translate({x} {y}) scale({s})')
# —— 測試
def testing(c=0):
    t=''
    for r in range(9):
        for c in range(6): x,y=-40+c*172,-202+r*172; t+=f'<rect x="{x}" y="{y}" width="150" height="150" rx="22" fill="#b9cbfa"/>'+tick(x+66,y+78,1.25,'#d9e4fd',15)
    lens=(534,622,122); hx,hy=346,792; a=math.atan2(lens[1]-hy,lens[0]-hx); ex,ey=lens[0]-lens[2]*math.cos(a),lens[1]-lens[2]*math.sin(a); h0=(hx-46*math.cos(a),hy-46*math.sin(a))
    hand=pth(f'M{h0[0]:.0f} {h0[1]:.0f}L{ex:.0f} {ey:.0f}',w=46)+pth(f'M{h0[0]:.0f} {h0[1]:.0f}L{ex:.0f} {ey:.0f}',s=GOLD,w=28)
    glass=ell(*lens[:2],lens[2]+16,f=INK,w=0)+ell(*lens[:2],lens[2]+7,f=GOLD,w=0)+ell(*lens[:2],lens[2]-14,f=PAPER,s=INK,w=8)
    clip=f'<clipPath id="lz"><circle cx="{lens[0]}" cy="{lens[1]}" r="{lens[2]-18}"/></clipPath>'
    ins=f'<g clip-path="url(#lz)"><rect x="380" y="430" width="340" height="340" fill="{GOLD2}"/>'+rays(lens[0],lens[1],18,PAPER,.55,300)+bug(lens[0],lens[1]+20,.66,14)+'</g>'
    return t,fig('17-z4',352,372,850)+hand+fig('sj-z4',-16,462,760)+clip+glass+ins+pth(f'M{lens[0]-78} {lens[1]-42} q24 -52 76 -58',s=PAPER,w=13,e='opacity=".9"')
# —— 資安
def shield(cx,cy,s,f1,f2):
    d='M0 -300 C90 -236 180 -212 270 -212 C276 30 214 220 0 330 C-214 220 -276 30 -270 -212 C-180 -212 -90 -236 0 -300Z'
    return g(pth(d,f=f1,w=16)+pth(d,f=f2,s='none',w=0,e='transform="scale(.8)"')+pth('M0 -300 C-90 -236 -180 -212 -270 -212 C-276 30 -214 220 0 330Z',f=INK,s='none',w=0,e='opacity=".08"'),f'translate({cx} {cy}) scale({s})')
def padlock(cx,cy,s):
    return g(pth('M-92 -20V-96a92 92 0 0 1 184 0V-20',w=66)+pth('M-92 -20V-96a92 92 0 0 1 184 0V-20',s='#dfe3ea',w=42)+rct(-160,-34,320,264,34,GOLD,sw=14)+rct(-160,150,320,80,34,'#c98d00',s='none',sw=0)+rct(-160,-34,320,264,34,'none',sw=14)+ell(0,74,34,f=INK,w=0)+pth('M0 74 l-22 92 h44Z',f=INK,w=0)+pth('M-128 6 v110',s=GOLD2,w=14),f'translate({cx} {cy}) scale({s})')
def security(c=0):
    b=''.join(f'<rect x="{c*188+(94 if r%2 else 0)+4}" y="{r*96+4}" width="180" height="88" rx="10" fill="#2f59b3"/>' for r in range(-1,13) for c in range(-1,6))
    return b,shield(452,742,1.16,GOLD,GOLD2)+fig('17-w3',-46,392,850)+fig('sj-w3',450,430,1000)+padlock(474,1034,1.02)
# —— 需求
def page_ab(x,y,r,kind,best):
    head=rct(-104,-132,208,264,16,PAPER,sw=11)+pth('M-104 -84H104',w=8)+''.join(ell(-82+i*22,-108,6,f=INK,w=0) for i in range(3))
    if kind=='a': b=rct(-80,-62,160,84,8,SKY,sw=0)+pth('M-52 6 l34 -38 l26 26 l18 -16 l26 28Z',f=COB,s='none',w=0)+rct(-80,38,160,20,8,'#e4dcc9',sw=0)+rct(-80,76,96,34,10,GOLD,sw=0)
    else: b=rct(-80,-62,72,120,8,GOLD2,sw=0)+rct(6,-62,74,18,8,'#e4dcc9',sw=0)+rct(6,-34,74,18,8,'#e4dcc9',sw=0)+rct(6,-6,54,18,8,'#e4dcc9',sw=0)+rct(-80,76,160,34,10,COB,sw=0)
    s=ell(92,-124,40,f='#1c7a55',w=10)+tick(88,-122,.82,PAPER,18) if best else ''
    return g(head+b+s,f'translate({x} {y}) rotate({r})')
def discovery(c=0):
    b=''.join(ell(450,770,r,f=c,w=0) for r,c in ((900,'#eab11c'),(760,GOLD),(620,'#eab11c')))
    aim=ell(470,752,376,f=PAPER,w=14)+ell(470,752,292,f=RED,w=0)+ell(470,752,206,f=PAPER,w=0)+ell(470,752,118,f=RED,w=0)
    card=g(rct(-82,-96,164,186,10,PAPER,sw=9)+bulb(0,-22,.7),'translate(530 632) rotate(-6)')
    desk=rct(-60,1076,1010,200,30,NAVY,sw=14)+pth('M-20 1106H910',s='#33457e',w=10) if c else f'<path d="M-20 1076 H920 V1220 H-20Z" fill="{NAVY}" stroke="{INK}" stroke-width="14"/><path d="M-20 1106 H920" stroke="#33457e" stroke-width="10"/>'
    return b,aim+fig('17-a3',-196,404,790)+card+fig('sj-f1',428,440,840)+desk+page_ab(330,1038,-7,'a',False)+page_ab(560,1052,6,'b',True)
# —— 敏捷
def note(x,y,c,r=0,s=1,n=2): return g(f'<rect x="-46" y="-42" width="92" height="86" rx="5" fill="{INK}" opacity=".16" transform="translate(5 7)"/>'+rct(-46,-42,92,86,5,c,sw=0)+''.join(pth(f'M-28 {-16+i*22}h{56 if i<n-1 else 34}',s=INK,w=7,e='opacity=".55"') for i in range(n)),f'translate({x} {y}) rotate({r}) scale({s})')
def looparrow(cx,cy,r,w,c,a0,a1):
    p=lambda a,q=r:(cx+q*math.cos(math.radians(a)),cy+q*math.sin(math.radians(a))); x0,y0=p(a0); x1,y1=p(a1); h=w*1.25; t=math.radians(a1+90); nx,ny=math.cos(math.radians(a1)),math.sin(math.radians(a1)); tx,ty=math.cos(t),math.sin(t)
    return f'<path d="M{x0:.0f} {y0:.0f}A{r} {r} 0 {1 if a1-a0>180 else 0} 1 {x1:.0f} {y1:.0f}" fill="none" stroke="{c}" stroke-width="{w}"/><path d="M{x1+nx*h:.0f} {y1+ny*h:.0f}L{x1+tx*h*1.5:.0f} {y1+ty*h*1.5:.0f}L{x1-nx*h:.0f} {y1-ny*h:.0f}Z" fill="{c}"/>'
def agile(c=0):
    b=''.join(looparrow(450,720,r,w,'#efe0bd',a,a+148) for r,w in ((640,76),(500,64)) for a in (-78,102))
    bd=f'<path d="M286 1010 L250 1230 M640 1010 L676 1230" stroke="{INK}" stroke-width="34"/>'+rct(196,446,520,590,22,COB,sw=14)+rct(222,472,468,538,10,PAPER,sw=0)
    bd+=''.join(rct(222+i*156,472,156,58,0,c,sw=0) for i,c in enumerate((SKY,GOLD2,GOLD)))+''.join(pth(f'M{222+i*156} 472V1010',s='#d8cfba',w=5) for i in (1,2))
    N=[(300,590,GOLD2,-4),(300,698,SKY,3),(300,806,SKY2,-2),(300,914,GOLD2,2),(456,596,GOLD2,3),(456,704,SKY,-4),(456,812,GOLD,2),(612,590,SKY,-3),(612,698,GOLD2,4),(612,806,SKY2,-2),(612,914,GOLD,3)]
    return b,bd+''.join(note(*q) for q in N)+note(400,512,RED,-8,1.06)+fig('17-z1',398,378,920)+fig('sj-z1',-44,462,830)
# —— 架構
def block(cx,cy,a,h,top,left,right,sw=9):
    dx,dy=a*.866,a*.5; P=lambda *q:'M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in q)+'Z'
    A,B,C=(cx-dx,cy-dy),(cx,cy),(cx+dx,cy-dy); u=lambda p:(p[0],p[1]-h); D=(cx,cy-2*dy-h)
    return pth(P(A,B,u(B),u(A)),f=left,w=sw)+pth(P(B,C,u(C),u(B)),f=right,w=sw)+pth(P(u(A),u(B),u(C),D),f=top,w=sw)
GO,CO,PA,SK=(GOLD2,GOLD,'#b87f00'),('#5b83de','#3f69c8',NAVY),(PAPER,'#e9e0cc','#cbbf9f'),(SKY2,SKY,'#7f9fe6')
def architecture(c=0):
    b=''.join(f'<path d="M{x} -60V1200" stroke="#fff" stroke-width="{4 if x%180==0 else 2}" opacity=".13"/>' for x in range(0,901,45))+''.join(f'<path d="M0 {y}H900" stroke="#fff" stroke-width="{4 if y%180==0 else 2}" opacity=".13"/>' for y in range(-45,1201,45))
    tw=''.join(block(*q) for q in [(700,1090,96,104,*CO),(866,1090,96,104,*SK),(783,1138,96,104,*PA),(700,986,96,104,*PA),(866,986,96,104,*GO),(783,1034,96,104,*CO),(783,930,96,104,*SK),(783,826,96,104,*GO)])
    base=''.join(block(*q) for q in [(420,1180,96,104,*SK),(586,1180,96,104,*GO),(752,1236,96,104,*CO),(503,1236,96,104,*PA)])
    return b,tw+fig('17-z5',118,372,880,cut=.8)+base+fig('sj-z5',14,440,766)+block(346,1236,62,64,*GO)+block(60,1262,96,104,*CO)
# —— 資料一致性
def cyl(cx,top,rx,ry,h,c,l,sh):
    d=f'M{cx-rx} {top}V{top+h}A{rx} {ry} 0 0 0 {cx+rx} {top+h}V{top}'
    return pth(d,f=c,w=13)+f'<path d="M{cx+rx*.42:.0f} {top+ry*.9:.0f}V{top+h+ry*.9:.0f}A{rx} {ry} 0 0 0 {cx+rx} {top+h}V{top}A{rx} {ry} 0 0 1 {cx+rx*.42:.0f} {top+ry*.9:.0f}Z" fill="{sh}"/>'+pth(d,w=13)+ell(cx,top,rx,ry,f=l,w=13)+''.join(pth(f'M{cx-rx} {top+y}A{rx} {ry} 0 0 0 {cx+rx} {top+y}',w=9) for y in (86,))
def consistency(k=0):
    b=''.join(f'<path d="M0 {y}H900" stroke="#86a3ea" stroke-width="5" opacity=".6"/>' for y in range(-32,1200,62))+f'<path d="M150 -60V1200M760 -60V1200M774 -60V1200" stroke="{RED}" stroke-width="5" opacity=".42"/>'
    c=cyl(214,1108,178,42,190,GOLD,GOLD2,'#c98d00')+cyl(690,1108,178,42,190,COB,'#5b83de','#1c3a7c')
    eq=ell(452,1118,70,f=PAPER,w=13)+pth('M422 1101H482M422 1135H482',w=18)
    return b,g(rct(-62,-78,124,156,18,GOLD,sw=11)+rct(-44,-60,88,120,10,GOLD2,s='none',sw=0)+tick(-6,4,1.05,INK,15),'translate(436 540) rotate(15)')+fig('17-z2',409,372,980)+fig('sj-seh1',-150,440,620)+(rct(-196,1046,1200,220,28,NAVY,sw=14)+pth('M-160 1078H964',s='#33457e',w=10) if k else '')+c+eq
# —— DevOps
def devops(c=0):
    b=''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#2c3c70"/>' for y in range(-24,1200,48) for x in range(24,900,48))
    lp='M450 700 C560 520 660 470 740 470 C850 470 900 580 900 700 C900 820 850 930 740 930 C660 930 560 880 450 700 C340 520 240 470 160 470 C50 470 0 580 0 700 C0 820 50 930 160 930 C240 930 340 880 450 700Z'
    loop=g(pth(lp,w=112)+pth(lp,s=GOLD,w=86)+pth(lp,s=GOLD2,w=10,e='stroke-dasharray="46 40"')+''.join(g(pth('M-26 -34L30 0L-26 34Z',f=INK,s='none',w=0),f'translate({x} {y}) rotate({r})') for x,y,r in ((600,524,-38),(300,876,142),(742,930,180),(158,470,180))),'translate(0 -16)')
    con=pth('M150 1096L212 1052H588L650 1096Z',f=GOLD2,w=14)+pth('M150 1096H650V1230H150Z',f=GOLD,w=14)+ell(232,1156,27,f='#1c7a55',w=10)+ell(310,1156,27,f=PAPER,w=10)+rct(380,1130,210,52,14,INK,sw=0)+pth('M402 1156H470',s=GOLD2,w=12)+pth('M494 1156H568',s='#5f594c',w=12)
    lever=pth('M452 1078 L428 1000',w=44)+pth('M452 1078 L428 1000',s='#c9ced8',w=22)+ell(424,986,40,f=RED,w=12)
    return b,loop+fig('sj-pr1',392,436,860)+lever+fig('17-pr1',-74,372,880)+con
# —— 效能
def arc(cx,cy,r,a0,a1,c,w): 
    p=lambda a:(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a))); (x0,y0),(x1,y1)=p(a0),p(a1); return f'<path d="M{x0:.1f} {y0:.1f}A{r} {r} 0 {1 if a1-a0>180 else 0} 1 {x1:.1f} {y1:.1f}" fill="none" stroke="{c}" stroke-width="{w}"/>'
def performance(c=0):
    b=rays(478,1010,30,'#fbe6ae',.9)
    road=rct(560,1006,492,260,28,'#2a2925',sw=12)+pth('M820 1100H1010',s=PAPER,w=12,e='stroke-dasharray="70 44" stroke-linecap="butt"') if c else f'<path d="M-20 1006H920V1220H-20Z" fill="#2a2925" stroke="{INK}" stroke-width="12"/><path d="M-20 1100H920" stroke="{PAPER}" stroke-width="12" stroke-dasharray="70 44"/>'
    cx,cy,R=492,1026,322
    ga=ell(cx,cy,R,f=INK,w=0)+ell(cx,cy,R-16,f='#c9ced8',w=0)+ell(cx,cy,R-38,f=PAPER,w=10)
    ga+=arc(cx,cy,R-86,-205,-130,'#1c7a55',50)+arc(cx,cy,R-86,-127,-62,GOLD,50)+arc(cx,cy,R-86,-59,25,RED,50)
    for i in range(12):
        a=math.radians(-205+i*230/11); r0,r1=R-52,R-(74 if i%2 else 88); ga+=f'<path d="M{cx+r0*math.cos(a):.0f} {cy+r0*math.sin(a):.0f}L{cx+r1*math.cos(a):.0f} {cy+r1*math.sin(a):.0f}" stroke="{INK}" stroke-width="9"/>'
    a=math.radians(-44); n=(cx+(R-96)*math.cos(a),cy+(R-96)*math.sin(a)); q=(math.sin(a)*17,-math.cos(a)*17); ga+=pth(f'M{cx+q[0]:.0f} {cy+q[1]:.0f}L{n[0]:.0f} {n[1]:.0f}L{cx-q[0]:.0f} {cy-q[1]:.0f}Z',f=INK,w=8)+ell(cx,cy,40,f=GOLD,w=13)
    return b,fig('17-z6',128,372,880,cut=.75)+road+ga+fig('sj-z6',-112,440,872)
# —— 經濟學：書名那一塊當招牌，下面是布篷和櫃台。九扇窗是主題頁那九格：三扇有證據，三扇一半，三扇還在猜
def awning(x0,x1,y0,y1,n):
    w=(x1-x0)/n; return ''.join(pth(f'M{x0+w*i:.1f} {y0}h{w:.1f}V{y1}a{w/2:.1f} {w/2:.1f} 0 0 1 {-w:.1f} 0Z',f=COB if i%2==0 else PAPER,w=11) for i in range(n))
def coins(x,y,n): return ''.join(pth(f'M{x-50} {y-i*22}v-22a50 15 0 0 1 100 0v22a50 15 0 0 1 -100 0Z',f=GOLD,w=7)+ell(x,y-22-i*22,50,15,f=GOLD2,w=7) for i in range(n))
def windows(x,y,a,b,gap=11):
    s=rct(x-20,y-20,a*3+gap*2+40,b*3+gap*2+40,16,COB,sw=13)
    for i,e in enumerate((2,2,2,0,1,0,0,1,1)):
        u,v=x+i%3*(a+gap),y+i//3*(b+gap); s+=rct(u,v,a,b,6,('#17264f','#fbdf8c','#fbdf8c')[e],sw=8)
        if e==1: s+=f'<path d="M{u+a*.56:.0f} {v+4}H{u+a-4}V{v+b-4}H{u+a*.42:.0f}Z" fill="#c1963a"/>'+rct(u,v,a,b,6,'none',sw=8)
        if e==2: s+=tick(u+a/2-5,v+b/2+3,.78,'#1c7a55',17)
        if e==0: s+=rct(u+13,v+13,a-26,b-26,3,'none',s='#8fb0f5',sw=5,e='stroke-dasharray="11 9"')
    return s
def economics(c=0):
    b=f'<path d="M-20 432H920V1220H-20Z" fill="#f6cd62"/>'+''.join(f'<path d="M-20 {y}H920" stroke="#e2b23f" stroke-width="5"/>' for y in range(518,960,56))
    aw='' if c else f'<path d="M-20 432H920V506H-20Z" fill="{INK}" opacity=".16"/>'+awning(-26,926,394,428,10)
    top=rct(-60,950,1016,42,14,GOLD,sw=13)+rct(-34,992,964,226,0,NAVY,sw=13) if c else f'<path d="M-20 950H920V992H-20Z" fill="{GOLD}" stroke="{INK}" stroke-width="13"/><path d="M-20 992H920V1220H-20Z" fill="{NAVY}" stroke="{INK}" stroke-width="13"/>'
    top+=''.join(f'<path d="M{x} 1006V1212" stroke="#33457e" stroke-width="7"/>' for x in range(40,900,86))
    bill=pth('M66 938h120v232l-15-15-15 15-15-15-15 15-15-15-15 15-15-15-15 15z',f=PAPER,w=10)+pth('M88 976h76M88 1006h50M88 1036h64',w=8,e='opacity=".6"')+pth('M88 1066h76',w=5,e='stroke-dasharray="9 9"')+pth('M88 1100h76',s=RED,w=16)
    return b,aw+fig('sj-l3',512,428,740)+fig('17-seh1',-36,434,604)+top+bill+windows(596,826,78,68)+coins(250,948,4)+coins(366,948,2)
# —— 課程：交辦、動手、核可
def course(c=0):
    b=rays(470,690,26,'#1d2a55',1)+dots(20,1190,900,860,44,'#33457e',9,1)
    sun=ell(486,690,318,f=GOLD,w=14)+ell(486,690,250,f=GOLD2,w=0)
    return b,sun+fig('17-g1',196,366,1010,cut=.735)+fig('bot-ct1',512,706,430)+fig('sj-ct1',-196,566,690)
# —— 技術偶像圖鑑：看星星。七顆星是北斗，也是頁面上的七個分區
def star(x,y,r,f=GOLD2): 
    k=.24; d='M'+'L'.join(f'{x+(r if i%2==0 else r*k)*math.cos(math.radians(45*i-90)):.0f} {y+(r if i%2==0 else r*k)*math.sin(math.radians(45*i-90)):.0f}' for i in range(8))+'Z'
    return ell(x,y,r*.62,f=f,w=0,x='opacity=".2"')+pth(d,f=f,s=f,w=6)
def idols(c=0):
    S=[(-206,404,44),(66,346,38),(486,362,40),(944,384,46),(1140,432,58),(1098,628,42),(958,580,36)]   # 柄三顆、勺四顆
    ln=pth('M'+'L'.join(f'{x} {y}' for x,y,_ in S)+f'L{S[3][0]} {S[3][1]}',s=GOLD2,w=7,e='opacity=".62"')
    st=ln+''.join(star(*v) for v in S)
    leg=lambda w,col:''.join(pth(d,s=col,w=w) for d in ('M372 640L262 1230','M372 640L486 1230','M372 640V1230'))
    tube=lambda o,ink:rct(-236,-27,70,54,10,NAVY,s=ink,sw=o)+rct(-176,-41,310,82,14,GOLD,s=ink,sw=o)+rct(118,-55,108,110,16,GOLD2,s=ink,sw=o)
    eye=lambda o,ink:rct(-262,-24,46,50,8,NAVY,s=ink,sw=o)+g(rct(-20,-92,40,84,9,COB,s=ink,sw=o)+rct(-28,-112,56,28,8,NAVY,s=ink,sw=o),'translate(-240 -6) rotate(16)')
    T='translate(378 588) rotate(-41)'
    tel=leg(46,PAPER)+g(tube(30,PAPER)+eye(30,PAPER),T)+ell(372,640,46,f=PAPER,w=0)+leg(25,INK)+leg(11,'#5b6fae')+g(eye(10,INK)+tube(10,INK)+rct(-120,-41,26,82,0,NAVY,s='none',sw=0)+rct(78,-41,26,82,0,NAVY,s='none',sw=0)+pth('M-84 -22H62',s='#fff1bf',w=10)+pth('M140 -34H204',s=PAPER,w=10),T)+ell(372,640,33,f=RED,w=10)
    B=[(-272,1152,206,54,COB),(-284,1100,196,52,RED),(-262,1048,188,52,GOLD),(-278,1000,170,48,CREAM)]   # 左下角一疊書，擋住裙子在原圖裡被裁掉的直邊
    bk=''.join(rct(x,y,w,h,9,PAPER,s=PAPER,sw=30) for x,y,w,h,_ in B)+''.join(rct(x,y,w,h,9,f,sw=10)+rct(x+26,y+5,13,h-10,0,INK,s='none',sw=0,e='opacity=".28"') for x,y,w,h,f in B)
    return '',st+fig('17-w3',566,376,900)+tel+fig('sj-z4',-284,462,800)+bk
# —— 八課：只有去背版。中間的道具就是那一課在教的做法
def person(x,y,c,s=1): return g(ell(0,-26,21,f=PAPER,w=9)+pth('M-37 42a37 40 0 0 1 74 0Z',f=PAPER,w=9),f'translate({x} {y}) scale({s})') if c is None else g(ell(0,0,66,f=c,w=12)+ell(0,-22,19,f=PAPER,w=8)+pth('M-32 36a32 34 0 0 1 64 0Z',f=PAPER,w=8),f'translate({x} {y}) scale({s})')
def flag(x,y,s=1): return g(ell(0,0,112,f=GOLD,w=14)+ell(0,0,84,f=GOLD2,w=0)+pth('M-30 62V-62',w=13)+pth('M-26 -60C6 -78 26 -42 60 -58V8C26 24 6 -12 -26 6Z',f=RED,w=10),f'translate({x} {y}) scale({s})')
def l1(c=1):   # 影響地圖：目標往下分出人，再分出要做的事
    ln=''.join(pth(d,w=16) for d in ('M520 540V676M520 600H372V690M520 600H668V690','M372 750V900M520 750V900M668 750V900'))
    cards=''.join(rct(x-54,884,108,92,14,f,sw=11)+rct(x-32,908,64,13,6,INK,s='none',sw=0,e='opacity=".55"')+rct(x-32,934,42,13,6,INK,s='none',sw=0,e='opacity=".55"') for x,f in ((372,SKY),(520,GOLD2),(668,SKY)))
    return '',ln+person(372,722,COB)+person(520,722,RED)+person(668,722,COB)+cards+flag(520,452)+fig('17-w3',-168,372,900)+fig('sj-l3',676,470,800)
def l2(c=1):   # 事件風暴：一長條紙，照時間貼便利貼，有一張卡住
    roll=rct(-150,430,760,560,16,PAPER,sw=13)+pth('M-150 700H610',s='#d8cfba',w=8,e='stroke-dasharray="26 20"')
    N=[(-62,548,GOLD2,-4),(70,560,GOLD2,3),(196,540,SKY,-3),(-62,836,GOLD2,4),(74,848,RED,-6),(334,560,GOLD2,2)]
    ns=''.join(note(x,y,k,r,1.24) for x,y,k,r in N)
    ar=pth('M-96 700H470',w=12)+pth('M446 674L482 700L446 726',w=12)
    warn=g(pth('M0 -52L56 46H-56Z',f=GOLD,w=10)+pth('M0 -14V14',w=12)+ell(0,30,5,f=INK,w=0),'translate(150 910) scale(.82)')
    return '',roll+ar+ns+warn+fig('17-z4',510,372,900)+fig('sj-cr1',-10,520,690)
def l3(c=1):   # 直切：三層蛋糕，切出來的那一塊從上到底都有
    cx,top,rx,ry=470,812,276,74
    def layer(y,h,f,sh): return pth(f'M{cx-rx} {y}V{y+h}A{rx} {ry} 0 0 0 {cx+rx} {y+h}V{y}A{rx} {ry} 0 0 1 {cx-rx} {y}Z',f=f,w=13)+f'<path d="M{cx+rx*.5:.0f} {y+ry*.86:.0f}V{y+h+ry*.86:.0f}A{rx} {ry} 0 0 0 {cx+rx} {y+h}V{y}A{rx} {ry} 0 0 1 {cx+rx*.5:.0f} {y+ry*.86:.0f}Z" fill="{sh}" opacity=".5"/>'
    plate=ell(cx,1090,372,98,f=PAPER,w=13)+ell(cx,1082,316,76,f='#ece3cf',w=0)
    body=layer(984,80,COB,'#1c3a7c')+layer(898,86,GOLD,'#b87f00')+layer(top,86,RED,'#8f2c1a')+ell(cx,top,rx,ry,f=PAPER,w=13)
    A,w1,w2,H=(cx-10,top+2),(cx-128,top+67),(cx+104,top+69),252; P=lambda *z:'M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in z)+'Z'
    dark=''.join(pth(P((A[0],A[1]+y0),(w[0],w[1]+y0),(w[0],w[1]+y0+h),(A[0],A[1]+y0+h)),f=f,w=9) for w in (w1,w2) for y0,h,f in ((0,86,'#7a2318'),(86,86,'#a87300'),(172,80,'#17306a')))
    D=60; a,b,e=[(x-8,y+D) for x,y in (A,w1,w2)]; m=((b[0]+e[0])/2,(b[1]+e[1])/2+16); sl=''
    for y0,h,f1 in ((0,86,RED),(86,86,GOLD),(172,80,COB)): sl+=pth(f'M{b[0]:.0f} {b[1]+y0:.0f}Q{m[0]:.0f} {m[1]+y0:.0f} {e[0]:.0f} {e[1]+y0:.0f}V{e[1]+y0+h:.0f}Q{m[0]:.0f} {m[1]+y0+h:.0f} {b[0]:.0f} {b[1]+y0+h:.0f}Z',f=f1,w=11)
    ch=((a[0]+b[0]+e[0])/3,(a[1]+b[1]+e[1])/3-16)
    sl+=pth(f'M{a[0]:.0f} {a[1]:.0f}L{b[0]:.0f} {b[1]:.0f}Q{m[0]:.0f} {m[1]:.0f} {e[0]:.0f} {e[1]:.0f}Z',f=PAPER,w=11)+ell(*ch,27,f=RED,w=10)+pth(f'M{ch[0]+2:.0f} {ch[1]-26:.0f}q4 -30 30 -36',w=8)
    cut=pth('M424 372V640',s=INK,w=15,e='stroke-dasharray="34 30"')+pth('M384 622L424 676L464 622',w=15)
    srv=pth('M640 520L596 724',w=42)+pth('M640 520L596 724',s=RED,w=22); bl=pth('M596 716L574 760',w=26)+pth('M602 752L552 738L470 838C520 850 566 836 602 752Z',f='#dfe3ea',w=11)+pth('M560 764L516 818',s=PAPER,w=9)
    return '',srv+fig('17-z2',584,372,920)+plate+body+dark+sl+bl+cut+fig('sj-z1',-190,440,860)
def l4(c=1):   # 決策表：八格，有幾格還是空的
    x0,y0,cw,ch=158,420,112,92
    bd=rct(x0-26,y0-26,cw*4+52,ch*6+52,20,NAVY,sw=13)
    s=''
    for i in range(4): s+=rct(x0+i*cw+4,y0+4,cw-8,ch-8,8,(SKY,SKY,SKY,GOLD)[i],sw=0)
    for r in range(1,6):
        for i in range(3):
            v=[(1,1,1),(1,1,0),(1,0,1),(0,1,1),(0,0,0)][r-1][i]; s+=rct(x0+i*cw+4,y0+r*ch+4,cw-8,ch-8,8,'#f1ece0',sw=0)+(ell(x0+i*cw+cw/2,y0+r*ch+ch/2,19,f=COB if v else PAPER,w=8))
        gap=r in (3,5); s+=rct(x0+3*cw+4,y0+r*ch+4,cw-8,ch-8,8,RED if gap else PAPER,sw=0)+(g(pth('M-16 -14a17 17 0 1 1 24 16c-6 4 -8 8 -8 14',s=PAPER,w=11)+ell(0,32,6,f=PAPER,w=0),f'translate({x0+3*cw+cw/2} {y0+r*ch+ch/2-6})') if gap else tick(x0+3*cw+cw/2-4,y0+r*ch+ch/2+4,.9,INK,16))
    desk=rct(-286,1006,1330,300,28,COB,sw=14)+pth('M-246 1040H1004',s='#5b83de',w=10)
    return '',bd+s+fig('17-seh1',-290,452,640)+desk+fig('sj-pr1',618,452,790)
def l5(c=1):   # 放手：一扇來回都走得通的門，一扇關上就回不來的門
    fr=lambda x,f,sh:rct(x,440,250,640,10,f,sw=14)+rct(x+22,462,206,640,6,sh,sw=0)
    d1=fr(300,GOLD,'#fff7dc')+pth('M322 462L424 496V1100L322 1100Z',f=GOLD2,w=12)+ell(402,790,11,f=INK,w=0)+pth('M452 560H506M506 560l-20 -20M506 560l-20 20M506 640H452M452 640l20 -20M452 640l20 20',s='#1c7a55',w=16)
    d2=fr(580,INK,RED)+rct(610,500,146,190,8,'none',s='#8f2c1a',sw=12)+rct(610,860,146,200,8,'none',s='#8f2c1a',sw=12)
    lock=padlock(684,776,.42)
    desk=rct(-270,1050,1444,240,28,NAVY,sw=14)+pth('M-230 1084H1134',s='#33457e',w=10)
    return '',d1+d2+lock+fig('sj-w3',734,416,960)+fig('17-a3',-230,430,730)+desk+fig('bot-seh1',398,776,304)
def l6(c=1):   # 證據：光照得到的地方沒事，暗的那一角還有一隻
    x0,y0,w,h=150,400,560,620; L=(396,600,152)
    wall=rct(x0,y0,w,h,20,NAVY,sw=14); clip=f'<clipPath id="lt6"><circle cx="{L[0]}" cy="{L[1]}" r="{L[2]}"/></clipPath>'
    grid=lambda f,o:''.join(rct(x0+30+i*104,y0+30+j*116,84,94,12,f,s='none',sw=0,e=f'opacity="{o}"')+tick(x0+76+i*104,y0+80+j*116,.86,NAVY if o==1 else '#6d7fb0',14) for i in range(5) for j in range(5))
    T=(118,846); r=math.radians(-34); u=(math.cos(r),math.sin(r)); n=(-u[1],u[0]); tip=(T[0]+84*u[0],T[1]+84*u[1]); s1=(tip[0]+n[0]*54,tip[1]+n[1]*54); s0=(tip[0]-n[0]*54,tip[1]-n[1]*54); k=L[2]
    beam=f'<path d="M{s0[0]:.0f} {s0[1]:.0f}L{L[0]-k*.86:.0f} {L[1]-k*.5:.0f}A{k} {k} 0 0 1 {L[0]+k*.62:.0f} {L[1]+k*.78:.0f}L{s1[0]:.0f} {s1[1]:.0f}Z" fill="{GOLD2}" opacity=".42"/>'
    lit=clip+f'<g clip-path="url(#lt6)"><rect x="{L[0]-180}" y="{L[1]-180}" width="360" height="360" fill="#ffe9a6"/>'+grid(PAPER,1)+'</g>'+ell(*L,s=GOLD2,w=10)
    torch=g(rct(-190,-32,220,64,16,RED,sw=11)+rct(-60,-32,22,64,0,'#8f2c1a',s='none',sw=0)+pth('M26 -32L84 -56V56L26 32Z',f=GOLD,w=11),f'translate({T[0]} {T[1]}) rotate(-34)')
    return '',wall+f'<g opacity=".5">{grid("#2c3c70",.99)}</g>'+beam+lit+bug(590,890,.74,-16)+fig('17-z1',580,372,900)+torch+fig('sj-z4',-290,470,800)
def l7(c=1):   # 停得下來：警報燈亮，手按在紅色按鈕上
    al=g(''.join(pth(f'M{math.cos(math.radians(a))*104:.0f} {math.sin(math.radians(a))*104:.0f}L{math.cos(math.radians(a))*150:.0f} {math.sin(math.radians(a))*150:.0f}',s=RED,w=17) for a in (-160,-125,-90,-55,-20))+pth('M-62 34V-14a62 62 0 0 1 124 0V34Z',f=RED,w=12)+pth('M-30 14V-14a32 32 0 0 1 24 -30',s=PAPER,w=10)+rct(-86,32,172,38,10,INK,sw=0),'translate(596 540)')
    post=rct(576,580,40,290,0,'#5f594c',sw=11)
    con=pth('M236 860H804L872 1010H168Z',f=GOLD2,w=14)+rct(168,1006,704,260,18,GOLD,sw=14)+''.join(pth(f'M{x} 1020l-70 170h64l70 -170Z',f=INK,s='none',w=0) for x in range(260,900,130))
    btn=ell(470,940,160,52,f=INK,w=0)+pth('M336 908V928A134 44 0 0 0 604 928V908',f='#8f2c1a',w=12)+ell(470,904,134,44,f=RED,w=12)+pth('M410 890q30 -18 70 -18',s=PAPER,w=10,e='opacity=".8"')
    return '',post+al+fig('17-pr1',582,384,900)+con+btn+fig('sj-z6',-172,424,872)
def l8(c=1):   # 一起讀懂：兩個人翻同一本大書，想通了
    sp=''.join(pth(f'M{math.cos(math.radians(a))*120:.0f} {math.sin(math.radians(a))*120:.0f}L{math.cos(math.radians(a))*164:.0f} {math.sin(math.radians(a))*164:.0f}',s=GOLD,w=16) for a in (-170,-130,-90,-50,-10))
    return '',g(sp+bulb(0,10,1.24),'translate(560 566)')+fig('s1',-120,364,900)
# —— 小零件：輸送帶上的兩位、圓形頭像
def m_ai(c=1): return '',fig('bot-seh1',200,500,560,out=16,shadow=None)
def m_self(c=1): return '',fig('sj-seh1',60,440,760,out=12,shadow=None)
def av(name,x,y,h,bgc): return f'<clipPath id="av"><circle cx="450" cy="760" r="400"/></clipPath>'+ell(450,760,400,f=bgc,w=0)+f'<g clip-path="url(#av)">{fig(name,x,y,h,out=14,shadow=None)}</g>'+ell(450,760,400,w=26)
def a_17(c=1): return '',av('17-z1',-196,392,1830,GOLD2)
def a_sj(c=1): return '',av('sj-z5',-24,404,1760,SKY)
SCENES={'m-ai':(m_ai,None),'m-self':(m_self,None),'a-17':(a_17,None),'a-sj':(a_sj,None),**{f'l{i}':(f,None) for i,f in enumerate((l1,l2,l3,l4,l5,l6,l7,l8),1)},'discovery':(discovery,GOLD),'agile':(agile,'#f8f1e2'),'architecture':(architecture,COB),'consistency':(consistency,'#a9c1f5'),'testing':(testing,'#c9d8fb'),'devops':(devops,NAVY),'performance':(performance,'#f5d05f'),'security':(security,COB),'economics':(economics,'#ffe6a3'),'course':(course,NAVY),'idols':(idols,'#10172f')}
