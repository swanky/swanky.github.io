# 小圖示：跟場景同一套畫法（粗黑線、平塗），輸出成一個向量檔 assets/img/se-learn/kit.svg，網頁用 _includes/se-learn/k.html 取用
# 用法：python kit.py            寫進網站
#       python kit.py --to 檔名   先輸出到別的地方看
import os, sys, math, re; sys.dont_write_bytecode=True
from figs import *
def cu(k,x=-41,y=-29,a=70): f,hi,lo,ic={'ui':(GOLD,GOLD2,GO3,ic_ui(.66)),'api':(GRN,GRN2,GRN3,ic_api(.66)),'unit':(COB2,SKY,COB,ic_gear(.66,PAPER,COB2))}[k]; return cube(x,y,a,f,hi,lo,ic,d=15,sw=6,r=10)
def tile(f,ic,s=.86): return rct(-44,-44,88,88,18,f,sw=6)+g(ic,f'scale({s})')      # 有底色的方塊
def stone(ic): return poly([(-44,-26),(-14,-44),(34,-38),(46,4),(30,38),(-30,40)],'#efe5cd',6)+g(ic,'scale(.74)')
def coin(n): return ''.join(ell(0,24-i*15,30,13,f=(GOLD if i<n else 'none'),w=6,x='' if i<n else 'stroke-dasharray="7 7" opacity=".28"')+(ell(0,22-i*15,17,6,f=GOLD2,w=0) if i<n else '') for i in range(4))
def man(c=COB,x=0,y=0,s=1): return g(pth('M-26 40a26 30 0 0 1 52 0Z',f=c,w=6)+ell(0,-12,17,f=PAPER,w=6),f'translate({x} {y}) scale({s})')
def doc(c=PAPER,h=GOLD,n=3): return rct(-30,-40,60,80,8,c,sw=6)+f'<path d="M-27 -20V-32a5 5 0 0 1 5 -5H22a5 5 0 0 1 5 5V-20Z" fill="{h}"/>'+pth('M-30 -19H30',w=5)+''.join(pth(f'M-17 {-4+i*14}H{17 if i<n-1 else 4}',s='#cbbf9f',w=6) for i in range(n))
def mail(c=GOLD2): return rct(-42,-28,84,58,8,c,sw=6)+pth('M-40 -22L0 10L40 -22',w=6)
def lens(ic): return pth('M18 18L38 38',w=19)+pth('M18 18L38 38',s=GOLD,w=8)+ell(-6,-6,31,f=GOLD,w=6)+ell(-6,-6,22,f=PAPER,w=5)+g(ic,'translate(-6 -6)')
def t_(s,c=PAPER,w=7): return pth(f'M{-13*s} {1*s}L{-3*s} {11*s}L{14*s} {-10*s}',s=c,w=w)
def bars(): return pth('M-38 38H40',w=6)+rct(-32,10,17,28,3,SKY,sw=5)+rct(-8,-8,17,46,3,COB2,sw=5)+rct(16,-26,17,64,3,GRN,sw=5)+pth('M-34 -10L-10 -28L4 -24L26 -44',s=INK,w=6)+pth('M12 -44H27V-30',w=6)
def loop(): h=lambda t:g(poly([(-17,-9),(17,-9),(0,13)],GOLD,6),t); return ''.join(pth('M-31 -2A31 31 0 0 1 24 -20M31 2A31 31 0 0 1 -24 20',s=c,w=w) for c,w in ((INK,20),(GOLD,9)))+h('translate(31 -8) rotate(-14)')+h('translate(-31 8) rotate(166)')
def db(): return pth('M-28 -28V26A28 11 0 0 0 28 26V-28',f=GRN,w=6)+ell(0,-28,28,11,f=GRN2,w=6)+pth('M-28 -10A28 11 0 0 0 28 -10M-28 8A28 11 0 0 0 28 8',w=5)
def plugc(): return pth('M-46 20C-34 20 -34 4 -22 4',w=15)+pth('M-46 20C-34 20 -34 4 -22 4',s=GOLD,w=5)+pth('M-22 -16H0a20 20 0 0 1 0 40H-22Z',f=GOLD,w=6)+pth('M18 -6H34M18 14H34',w=8)
def folder(): return pth('M-42 30V-28a6 6 0 0 1 6 -6H-14L-4 -22H36a6 6 0 0 1 6 6V30a6 6 0 0 1 -6 6H-36a6 6 0 0 1 -6 -6Z',f=GOLD,w=6)+rct(-30,-14,60,30,4,PAPER,sw=5)+pth('M-20 -2H20M-20 8H6',s='#cbbf9f',w=5)+pth('M-42 8H42V30a6 6 0 0 1 -6 6H-36a6 6 0 0 1 -6 -6Z',f=GOLD2,w=6)
def pencil(): return doc(PAPER,SKY,3)+g(pth('M-9 -40H9V22L0 40L-9 22Z',f=GOLD,w=6)+pth('M-9 22H9',w=5)+rct(-9,-46,18,12,3,RED,sw=5),'translate(18 10) rotate(38) scale(.86)')
def term(): return rct(-42,-34,84,68,9,NAVY,sw=6)+pth('M-26 -12L-12 0L-26 12',s=GRN2,w=7)+pth('M-2 14H22',s=GOLD2,w=7)
def wrench(): return ''.join(pth('M-26 28L10 -8',s=c,w=w) for c,w in ((INK,23),('#c9ced8',11)))+pth('M34 -34L18 -18L8 -28L24 -42A24 24 0 0 0 -2 -14A24 24 0 0 0 40 -26Z',f='#c9ced8',w=6)
def flagk(): return pth('M-20 42V-42',w=9)+pth('M-20 -38C0 -52 14 -26 38 -38V6C14 18 0 -8 -20 6Z',f=RED,w=6)
def clip(n=3): return rct(-32,-36,64,78,8,COB,sw=6)+rct(-24,-26,48,60,4,PAPER,sw=4)+rct(-13,-45,26,15,5,GOLD,sw=5)+''.join(g(t_(.5,GRN3,6),f'translate(-12 {-12+i*17})')+pth(f'M2 {-11+i*17}H16',s='#cbbf9f',w=6) for i in range(n))
def bubble(c=SKY,ic=''): return pth('M-34 -38H34a10 10 0 0 1 10 10V12a10 10 0 0 1 -10 10H-6L-24 40V22H-34a10 10 0 0 1 -10 -10V-28a10 10 0 0 1 10 -10Z',f=c,w=6)+g(ic,'translate(0 -8)')
def seat(c=COB2,e=''): return pth('M-24 6V-26a10 10 0 0 1 10 -10H14a10 10 0 0 1 10 10V6',f=c,w=6,e=e)+pth('M-36 -4a9 9 0 0 1 12 9V10H24V5a9 9 0 0 1 12 -9V28a7 7 0 0 1 -7 7H-29a7 7 0 0 1 -7 -7Z',f=c,w=6,e=e)+pth('M-22 36V44M22 36V44',w=7)
def sat(c=COB2,who=GOLD2): return pth('M-24 6V-26a10 10 0 0 1 10 -10H14a10 10 0 0 1 10 10V6',f=c,w=6)+man(who,0,-15,.74)+pth('M-36 -4a9 9 0 0 1 12 9V10H24V5a9 9 0 0 1 12 -9V28a7 7 0 0 1 -7 7H-29a7 7 0 0 1 -7 -7Z',f=c,w=6)+pth('M-22 36V44M22 36V44',w=7)   # 有人坐的座位
def backbox(c): return g(boxk(),'translate(-7 17) scale(.8)')+''.join(pth('M36 14V-18a18 18 0 0 0 -18 -18H-16',s=q,w=w) for q,w in ((INK,21),(c,9)))+pth('M-14 -52L-42 -36L-14 -20Z',f=c,w=6)   # 退回來的箱子
def unlike(): return rct(-2,-46,46,88,6,'#c9ced8',sw=6)+''.join(rct(6,-37+i*20,30,13,3,NAVY,sw=4)+ell(13,-30.5+i*20,3,f=(GRN2 if i%2 else GOLD),w=0) for i in range(4))+rct(-46,-10,32,52,7,NAVY,sw=6)+rct(-40,-2,20,32,2,SKY,sw=0)+ell(-30,36,2.6,f=PAPER,w=0)+bad(-14,-28,.5)   # 手機和大型主機硬比
def btn(): return ell(0,26,42,13,f=NAVY,w=6)+pth('M-30 8V18A30 10 0 0 0 30 18V8',f='#8f2c1a',w=6)+ell(0,8,30,10,f=RED,w=6)+pth('M0 -44V-18M-12 -29L0 -16L12 -29',w=7)
def yes(): return pth('M0 40V6M0 6L-28 -14M0 6L28 -14',w=8)+ell(-28,-24,16,f=GRN3,w=5)+g(t_(.55,PAPER,5),'translate(-28 -24)')+ell(28,-24,16,f=RED,w=5)+g(pth('M-6 -6L6 6M6 -6L-6 6',s=PAPER,w=5),'translate(28 -24)')
def eye(): return pth('M-42 0C-24 -30 24 -30 42 0C24 30 -24 30 -42 0Z',f=PAPER,w=6)+ell(0,0,15,f=COB2,w=6)+ell(0,0,5,f=INK,w=0)
def qm(c=GOLD): return ''.join(pth('M-18 -20a20 20 0 1 1 28 18c-7 5 -10 9 -10 17',s=q,w=w) for q,w in ((INK,20),(c,9)))+ell(0,37,8,f=c,w=5)
def tap(): return rct(-40,2,80,34,10,GOLD,sw=6)+ell(0,-8,11,f=INK,w=0)+''.join(pth(f'M{-r} -8A{r} {r} 0 0 1 {r} -8',w=5) for r in (22,36))
def robot(): return pth('M0 -30V-42',w=6)+ell(0,-44,6,f=GOLD,w=5)+rct(-32,-30,64,48,15,PAPER,sw=6)+rct(-23,-20,46,26,10,NAVY,sw=0)+ell(-10,-7,5,f=SKY,w=0)+ell(10,-7,5,f=SKY,w=0)+pth('M-18 24H18a10 10 0 0 1 10 10V40H-28V34a10 10 0 0 1 10 -10Z',f='#c9ced8',w=6)+pth('M-38 -12V2M38 -12V2',w=8)
def boxk(c=BOX,b=''): return cube(-40,-24,62,*c,'',d=16,sw=6,r=8)+rct(-17,-21,15,26,2,'#f6e3c4',sw=4)+b
def nail(): return pth('M-34 34L6 -6',w=17)+pth('M-34 34L6 -6',s='#c98d4a',w=7)+g(rct(-26,-15,52,26,6,'#c9ced8',sw=6),'translate(14 -14) rotate(45)')
T=lambda s:g(s,'scale(1)')
K={ # 名字: 圖
 'cube-ui':cu('ui'),'cube-api':cu('api'),'cube-unit':cu('unit'),'cube-bad':cu('ui')+bad(26,-32,.56),'cube-add':cu('unit')+g(ell(0,0,19,f=PAPER,w=6)+pth('M-9 0H9M0 -9V9',s=COB,w=6),'translate(26 -32)'),
 'tangle':tile('#7b9dec',k_tangle()),'misfit':tile(COB2,k_misfit(),.78),'change':tile('#5b83de',k_change()),'unseen':tile(COB,k_unseen()),
 'chip':stone(k_chip()),'wait':stone(k_wait()),'unlink':stone(k_unlink()),'syntax':stone(k_syntax()),
 'watch-1':g(watch(0,6,32,50,COB2),'scale(1.02)'),'watch-2':g(watch(0,6,32,150,GRN),'scale(1.02)'),'watch-3':g(watch(0,6,32,290,GOLD),'scale(1.02)'),
 'coin-1':coin(1),'coin-2':coin(2),'coin-3':coin(4),'ok':ok(0,0,1.2),'bad':bad(0,0,1.2),
 'c1':tile(GOLD2,bulb(0,0,.35,PAPER),1),'c2':tile(SKY,editor(-34,-27,68,54),1),'c3':tile(PAPER,lens(t_(.72,GRN3,7)),.88),'c4':tile('#c9ead9',g(boxk(),'translate(-1 17) scale(.6)')+''.join(pth('M2 -8V-26',s=q,w=w)+pth('M-12 -20L2 -35L16 -20',s=q,w=w) for q,w in ((INK,16),(PAPER,6))),1),'c5':tile('#fdf0c9',bars(),.82),
 'form':doc(PAPER,COB2,3)+rct(-17,24,20,9,3,GOLD,sw=4),'seat':seat(),'seat-on':sat(),'seat-free':seat(PAPER,'stroke-dasharray="9 7"'),'mail':mail(),'mail-ok':mail()+ok(30,-26,.5),'list':doc(PAPER,RED,3),'list-miss':doc(PAPER,RED,3)+g(qm(),'translate(26 16) scale(.62)'),
 'man':man(),'man-gold':man(GOLD),'man-teal':man('#19a9b5'),'bot':robot(),'code':editor(-42,-33,84,66),'site':site(-42,-35,84,70),'chat':bubble(SKY,pth('M-26 -8H26M-26 8H10',w=6)),'chat-code':bubble(NAVY,pth('M-26 -10H-4M8 -10H26',s=GOLD2,w=7)+pth('M-18 6H18',s=SKY,w=7)),
 'rules':doc(PAPER,GOLD,3)+g(ell(0,0,15,f=GOLD,w=5)+pth('M0 -7V1M0 7V7.2',w=5),'translate(24 26)'),'data':db(),'plug':plugc(),'folder':folder(),'edit':pencil(),'run':term(),'fix':wrench(),'flag':flagk(),'proof':clip(),'button':btn(),'yesno':yes(),'eye':eye(),'ask':qm(),'tap':tap(),'repeat':loop(),'box':boxk(),'box-ok':boxk()+ok(26,-30,.54),'box-back':backbox(RED),'box-undo':backbox(GRN3),'unlike':unlike(),'box-bad':boxk(('#e07b6f','#f3b3aa','#8f2c1a'))+bad(26,-30,.54),'hammer':nail(),'bug':g(bug(0,0,.34,14),'translate(0 8)'),
 'site-bug':site(-42,-35,84,70)+g(bug(0,0,.15,10),'translate(26 24)'),
 'light':rct(-21,-45,42,90,13,NAVY,sw=6)+ell(0,-27,12,f='#ef4b3c',w=5)+ell(0,0,12,f='#574b2c',w=5)+ell(0,27,12,f='#23493b',w=5)+pth('M-44 -27H-32M32 -27H44M-39 -43L-31 -37M39 -43L31 -37',s=RED,w=6),
 'belt':rct(-47,14,94,24,12,'#5f594c',sw=6)+''.join(ell(x,26,5,f='#c9ced8',w=4) for x in (-32,-11,11,32))+g(boxk(),'translate(14 -14) scale(.62)')+pth('M-46 -26H-26M-46 -12H-22M-40 2H-26',s=RED,w=6),
 'podium':rct(-46,10,30,30,3,SKY,sw=6)+rct(16,18,30,22,3,SKY,sw=6)+rct(-16,-6,32,46,3,GOLD,sw=6)+man(GRN,-31,-12,.42)+man(COB,0,-28,.42)+man(RED,31,-4,.42),
 'badge':pth('M-18 -46L0 -28L18 -46',s=COB,w=8)+rct(-34,-30,68,72,9,PAPER,sw=6)+man(COB2,0,-4,.5)+pth('M-18 30H-2',s='#cbbf9f',w=6)+g(poly([(0,-13),(4,-4),(13,-4),(6,3),(8,12),(0,7),(-8,12),(-6,3),(-13,-4),(-4,-4)],GOLD,5),'translate(20 26) scale(1.15)'),
 'target':ell(-4,4,40,f=RED,w=6)+ell(-4,4,26,f=PAPER,w=5)+ell(-4,4,11,f=RED,w=5)+''.join(pth('M-4 4L28 -28',s=c,w=w) for c,w in ((INK,14),(GOLD,5)))+pth('M24 -24L26 -42L40 -46L42 -40L46 -26L28 -28Z',f=GOLD,w=5),
 'lens':lens(g(bug(0,0,.13,14),'translate(0 2)')),'say':bubble(PAPER,pth('M-26 -8q7 -10 13 0t13 0t13 0t13 0M-26 8q7 -10 13 0t13 0t13 0',w=5)),'stamp':rct(-34,20,68,16,4,GOLD,sw=6)+pth('M-14 20V4C-14 -6 -22 -12 -22 -24a22 20 0 0 1 44 0C22 -12 14 -6 14 4V20Z',f=GOLD2,w=6),
}
# 重複排的單位圖：一個時鐘＝10 分鐘、一個人＝1%
def clock(c): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">'+rct(3,3,54,54,10,c,sw=5)+ell(30,30,17,f=PAPER,w=4)+pth('M30 20V30L37 34',w=4)+'</svg>'
def one(c,o=1): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 64"><g opacity="{o}">'+pth('M5 58V44a15 15 0 0 1 30 0V58Z',f=c,w=4)+ell(20,17,11,f=c,w=4)+'</g></svg>'
UNIT={'clock-base':clock('#d8cfba'),'clock-blue':clock(COB2),'clock-red':clock(RED),'man-blue':one(COB2),'man-green':one(GRN),'man-red':one(RED),'man-rest':one('#efe6d2',.8),'seat':'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-46 -44 92 96">'+sat()+'</svg>'}
def build():
    num=lambda m:(lambda v:('%g'%round(float(v),1)))(m.group(0)); o='<svg xmlns="http://www.w3.org/2000/svg">\n'
    for k,v in K.items(): o+=f'<symbol id="{k}" viewBox="-54 -54 108 108">'+re.sub(r'(?<![#\w])-?\d+\.\d+',num,v).replace(' stroke-linejoin="round" stroke-linecap="round" />',' class="r"/>').replace(' stroke-linejoin="round" stroke-linecap="round" ',' class="r" ')+'</symbol>\n'
    return o.replace('<svg xmlns="http://www.w3.org/2000/svg">','<svg xmlns="http://www.w3.org/2000/svg">\n<!-- 由 tools/se-covers/kit.py 產生，改那裡再重跑 -->')+'</svg>\n'
if __name__=='__main__':
    p=sys.argv[2] if sys.argv[1:2]==['--to'] else ROOT+'/assets/img/se-learn/kit.svg'; s=build().replace(' class="r"',' stroke-linejoin="round" stroke-linecap="round"'); open(p,'w',encoding='utf8',newline='\n').write(s); [open(os.path.join(os.path.dirname(os.path.abspath(p)),f'unit-{k}.svg'),'w',encoding='utf8',newline='\n').write(v+'\n') for k,v in UNIT.items()]; print(os.path.basename(p),len(K),'個圖示',len(s)//1024,'KB')
    if sys.argv[1:2]==['--to']:   # 試看：排成一張
        n=10; W=n*150; H=math.ceil(len(K)/n)*172; t=''.join(g(v,f'translate({75+i%n*150} {70+i//n*172})')+f'<text x="{75+i%n*150}" y="{152+i//n*172}" font-size="17" text-anchor="middle" font-family="Segoe UI">{k}</text>' for i,(k,v) in enumerate(K.items())); render(t,W,H,p[:-4]+'.png','#fffdf9')
