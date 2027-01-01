/* 1940 年：Bombe。尺寸照實物（寬 213、高 200、深 61 公分），正面三排、每排十二組、每組三個轉鼓，共 108 個。
   上面那個一直轉；它每轉一圈半，中間那個進一格；中間轉完一圈，下面那個進一格。找到可能的設定，全部一起停 */
import { FULL_VS, clamp, mix, smooth } from '../../universe/gl.js';
import { FS } from '../../universe/glsl.js';
import { track, ink } from './film.js';

const SCENE = FS(`uniform vec3 uRo,uTurn;uniform mat3 uCam;uniform float uFoc,uStop,uBlur,uRule,uEveZ,uEveX,uEveA;uniform vec2 uOff,uA2,uB2,uTagAt;uniform sampler2D uAbc,uEve,uTag;
const float R=.0605,H=.056,XW=1.065,TOP=2.;const vec3 L1=vec3(-1.15,2.75,1.75),L2=vec3(2.6,2.1,2.4);
/* 這個位置屬於哪一個轉鼓：中心 x、y，格子半高，第幾列（0～2）；w<0＝沒有轉鼓 */
vec4 cellAt(vec2 p,out float bank,out float col){col=floor((p.x+.975)/.150);float Y=1.875-p.y;bank=floor(Y/.585);float y=Y-bank*.585,r=floor(y/.150);bool in1=y<.45;float ok=in1&&bank>=0.&&bank<=2.&&col>=0.&&(col<=11.||(col==12.&&bank==1.))?r:-1.;
 return vec4(-.90+col*.150,in1?1.80-bank*.585-r*.150:1.875-bank*.585-.5175,in1?.075:.0675,ok);}
vec3 env(vec3 d){return vec3(1.,.66,.34)*(.9*smoothstep(.2,.95,d.y*.8-d.x*.5+d.z*.1)+.10*smoothstep(-.3,.3,d.y))+vec3(.12,.22,.55)*.55*smoothstep(.2,.9,d.x*.9+d.z*.3)+vec3(.010,.013,.022);}
vec3 lit(vec3 P,vec3 n,vec3 V,vec3 base,float metal,float gl,float sh){vec3 l=L1-P;float q=dot(l,l);l/=sqrt(q);float k=sat(dot(n,l))*3.6/(1.+q*.52)*(1.+.9*uStop)*sh;vec3 h=normalize(l-V);float sp=pow(sat(dot(n,h)),mix(18.,150.,gl))*mix(.25,2.6,gl)*k;
 vec3 m=L2-P;float q2=dot(m,m);m/=sqrt(q2);float k2=sat(dot(n,m))*1.25/(1.+q2*.30);float s2=pow(sat(dot(n,normalize(m-V))),mix(14.,90.,gl))*mix(.15,1.2,gl)*k2;vec3 r=reflect(V,n),e=env(r);
 vec3 warm=vec3(1.,.66,.36),cool=vec3(.26,.44,1.);vec3 d=base*(warm*k+cool*k2+vec3(.030,.034,.052))*(1.-metal*.75);return d+mix(vec3(1.),base*2.2,metal)*(warm*sp+cool*s2)+e*mix(.030+.05*gl,.62,metal)*mix(vec3(1.),base*1.9,metal);}
vec3 brass=vec3(.62,.40,.15);
/* 轉鼓的正面 */
vec3 face(vec3 P,vec2 o,vec3 V,vec4 c,float bank,float col){float r=length(o)/R,gold=step(11.5,col),ph=h12(vec2(col,bank)+3.)*26.,turn=gold>.5?0.:(c.w<.5?uTurn.x:c.w<1.5?uTurn.y:uTurn.z),a=atan(o.y,o.x)-1.5708+turn+floor(ph)*TAU/26.;vec2 dir=o/max(length(o),1e-5);
 vec3 paint=gold>.5?brass*1.15:c.w<.5?vec3(.50,.030,.028):c.w<1.5?vec3(.165,.014,.026):vec3(.018,.175,.070);vec3 n=vec3(0.,0.,1.),b=paint;float metal=gold*.9,gl=.55;
 float e=smoothstep(.90,.985,r);n.xy+=dir*e*1.3;if(r>.915){b=brass*.8;metal=.9;gl=.8;}
 float g=smoothstep(.555,.575,r)*(1.-smoothstep(.600,.620,r));n.xy+=dir*(smoothstep(.555,.587,r)-smoothstep(.587,.620,r)*2.+smoothstep(.62,.63,r))*g*1.2;b*=1.-.55*g;
 if(r>.63&&r<.895){float v=(r-.64)/.245,s=0.;float bl=c.w<.5?uBlur:0.;for(int i=0;i<5;i++)s+=texture(uAbc,vec2(-(a+(float(i)-2.)*bl*.25)/TAU,1.-v)).r;s=s*.2*step(0.,v)*step(v,1.);b=mix(b,gold>.5?vec3(.02):vec3(.80,.74,.60),s*.95);metal*=1.-s;if(gold>.5)b+=vec3(1.,.55,.15)*uStop*.25;}
 if(r<.555){float sl=smoothstep(.20,.16,abs(fract(a/TAU*4.)-.5))*smoothstep(.335,.36,r)*(1.-smoothstep(.485,.51,r));b=mix(b*.72,vec3(.006),sl*.92);gl=.35;metal*=1.-sl;}
 if(r<.27){b=brass;metal=.95;gl=.85;n.xy+=dir*smoothstep(.05,.27,r)*.9;vec2 k=rot(-a)*vec2(r,0.);float cr=min(abs(k.x),abs(k.y));if(cr<.022&&r<.18){b*=.12;metal=.3;}}
 float pt=smoothstep(.030,.020,abs(fract(a/TAU+.5)-.5)*TAU*r)*smoothstep(.885,.90,r);b=mix(b,vec3(.95,.9,.8),pt*(1.-gold));
 return lit(P,normalize(n),V,b,metal,gl,1.);}
float hides(vec2 q){float b,k;vec4 c=cellAt(q,b,k);return c.w<0.?0.:smoothstep(R+.006,R-.010,length(q-c.xy));}
vec3 panel(vec3 P,vec3 V){vec3 l=normalize(L1-P);float sh=1.;for(int i=0;i<4;i++){float h=H*(float(i)+.6)/4.;sh=min(sh,1.-hides(P.xy+l.xy/l.z*h)*.94);}float bk,cl;vec4 c=cellAt(P.xy,bk,cl);float d=c.w<0.?1.:length(P.xy-c.xy)-R,ao=.35+.65*smoothstep(0.,.045,d);
 vec3 n=normalize(vec3((fbm2(P.xy*260.)-.5)*.22,(fbm2(P.xy*260.+9.)-.5)*.22,1.)),b=vec3(.016,.017,.021);float metal=0.,gl=.25;
 float gy=min(abs(P.y-1.3575),abs(P.y-.7725));if(gy<.0095){b=brass;metal=.95;gl=.8;n=normalize(vec3(0.,(P.y-(abs(P.y-1.3575)<.02?1.3575:.7725))*90.,1.));ao=1.;}
 else if(gy<.045){vec2 s=vec2(fract((P.x+1.05)/.075)-.5,(gy-.030)/.075);float q=length(s*vec2(.075,.075));if(q<.0075){b=brass*.8;metal=.9;gl=.8;n=normalize(vec3(s*9.,1.));}}
 float fr=max(abs(P.x)-1.035,max(P.y-1.965,.095-P.y));if(fr>0.){b=vec3(.105,.060,.030)*(.7+.6*vn(vec2(P.x*9.,P.y*180.)));gl=.45;n=vec3(0.,0.,1.);ao=1.;sh=max(sh,.6);}
 if(P.y<.235&&fr<0.){float lo=smoothstep(.30,.5,abs(fract(P.y*42.)-.5));b*=mix(.45,1.4,lo);}
 return lit(P,n,V,b,metal,gl,sh)*ao;}
/* 從 ro 看出去第一個碰到的東西（不含地板） */
vec3 world(vec3 ro,vec3 rd,out float T){T=1e5;vec3 c=vec3(0.);
 if(rd.z<0.){float t0=(0.-ro.z)/rd.z;vec3 P0=ro+rd*t0;
  // 轉鼓：從最前面那個平面一格一格找
  float tz=max((H-ro.z)/rd.z,0.);vec3 p=ro+rd*tz;for(int i=0;i<6;i++){float bk,cl;vec2 q=p.xy+rd.xy*1e-4;vec4 C=cellAt(q,bk,cl);vec2 o=p.xy-C.xy;float a=dot(rd.xy,rd.xy);
   if(C.w>=0.){float b=dot(o,rd.xy),k=dot(o,o)-R*R;if(k<0.){if(i==0){T=tz;return face(p,o,rd,C,bk,cl);}}else{float ds=b*b-a*k;if(ds>0.&&b<0.){float s=(-b-sqrt(ds))/a,z=p.z+rd.z*s;if(z>0.&&z<=H+.001){vec3 S=p+rd*s;vec3 n=vec3((S.xy-C.xy)/R,0.);float gold=step(11.5,cl),tu=C.w<.5?uTurn.x:C.w<1.5?uTurn.y:uTurn.z,an=atan(n.y,n.x)+tu,kn=.5+.5*cos(an*52.);vec3 pa=gold>.5?brass:C.w<.5?vec3(.33,.020,.020):C.w<1.5?vec3(.11,.010,.018):vec3(.012,.115,.048);n=normalize(n+vec3(-n.y,n.x,0.)*.35*sin(an*52.));T=length(S-ro);return lit(S,n,rd,pa*(.55+.45*kn),gold*.9,.5,1.)*(.35+.65*smoothstep(0.,.05,S.z));}}}}
   vec2 lo=C.xy-vec2(.075,C.z),hi=C.xy+vec2(.075,C.z),tb=vec2(rd.x>0.?hi.x-p.x:lo.x-p.x,rd.y>0.?hi.y-p.y:lo.y-p.y)/(abs(rd.xy)+1e-7)*sign(rd.xy+1e-9)*1.;float st=min(abs(tb.x),abs(tb.y))+1e-5;p+=rd*st;if(p.z<0.)break;}
  if(abs(P0.x)<XW&&P0.y<TOP&&P0.y>.05){T=t0;return panel(P0,rd);}}
 // 側面與上面
 if(abs(rd.x)>1e-4){float s=rd.x>0.?-1.:1.,t=(s*XW-ro.x)/rd.x;vec3 P=ro+rd*t;if(t>0.&&P.z<0.&&P.z>-.61&&P.y<TOP&&P.y>.05){T=t;float fr=min(min(-P.z,P.z+.61),min(TOP-P.y,P.y-.05));vec3 b=fr<.045?vec3(.105,.060,.030):vec3(.020,.021,.026);return lit(P,vec3(s,0.,0.),rd,b,0.,.35,1.);}}
 if(rd.y<-1e-4){float t=(TOP-ro.y)/rd.y;vec3 P=ro+rd*t;if(t>0.&&P.z<0.&&P.z>-.61&&abs(P.x)<XW){T=t;return lit(P,vec3(0.,1.,0.),rd,vec3(.07,.042,.024),0.,.3,1.);}}
 // 木屋的四面牆（少了旁邊那兩面，地板會一路鋪到天邊，露出一條地平線）
 float wz=rd.z<0.?(-1.5-ro.z)/rd.z:rd.z>0.?(13.-ro.z)/rd.z:1e5,wx=abs(rd.x)>1e-5?((rd.x>0.?4.2:-4.2)-ro.x)/rd.x:1e5;bool sd=wx<wz;float t=min(wx,wz);vec3 P=ro+rd*t;T=t;float h=sd?P.z+7.7:P.x,bd=abs(fract(h/.19)-.5)*2.,id=floor(h/.19);vec3 b=vec3(.060,.046,.036)*(.65+.5*h12(vec2(id,sd?9.:4.)))*(.75+.5*vn(vec2(h*40.,P.y*2.6)));b*=smoothstep(1.,.955,bd);if(P.y<1.02)b*=vec3(.50,.62,.55);if(abs(P.y-1.04)<.03)b*=1.6;
 return lit(P,sd?vec3(-sign(rd.x),0.,0.):vec3(0.,0.,-sign(rd.z)),rd,b,0.,.1,1.)*.85;}
vec4 eve(vec3 ro,vec3 rd,out float T){T=1e5;vec2 w=normalize(uRo.xz-vec2(uEveX,uEveZ));float q=dot(rd.xz,w);if(abs(q)<1e-4)return vec4(0.);float t=dot(vec2(uEveX,uEveZ)-ro.xz,w)/q;if(t<0.)return vec4(0.);vec3 P=ro+rd*t;vec2 u=vec2(dot(P.xz-vec2(uEveX,uEveZ),vec2(w.y,-w.x))/.4342+.5,1.-(P.y+.006)/1.730);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);T=t;vec4 e=texture(uEve,u);return vec4(e.rgb*(.92+.45*uStop)*1.15,smoothstep(.03,.97,e.a)*uEveA);}
void main(){vec2 s=(vUv*2.-1.)*vec2(uAsp,1.),p=s-uOff;vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;float T,Te;vec3 c=world(ro,rd,T);
 float tf=rd.y<0.?-ro.y/rd.y:1e5;if(tf<T){vec3 F=ro+rd*tf,r=vec3(rd.x,-rd.y,rd.z);float rg=fbm2(F.xz*vec2(3.,9.)),T2,T3;r=normalize(r+vec3((rg-.5)*.030,0.,(vn(F.xz*70.)-.5)*.012));vec3 rc=world(F+vec3(0.,.001,0.),r,T2);vec4 re=eve(F,r,T3);if(T3<T2)rc=mix(rc,re.rgb,re.a);
  vec2 tl=abs(fract(F.xz/.46)-.5);float gr=smoothstep(.49,.5,max(tl.x,tl.y)),fre=.10+.55*pow(1.-sat(-rd.y),4.);vec3 b=vec3(.052,.040,.033)*(.7+.5*rg)*(1.-.5*gr);float sh=mix(1.,.22,smoothstep(.42,-.05,F.z)*smoothstep(1.35,1.0,abs(F.x)));vec2 k=(F.xz-vec2(uEveX,uEveZ))/vec2(.25,.16);sh*=1.-.75*uEveA*exp(-dot(k,k)*1.6);
  c=lit(F,vec3(0.,1.,0.),rd,b,0.,.35,1.)*sh+rc*fre*(1.-.5*gr)*.9;T=tf;}
 vec4 e=eve(ro,rd,Te);if(Te<T)c=mix(c,e.rgb,e.a);
 // 吊燈的光暈
 vec3 q=(L1-ro)*uCam;if(q.z<0.){vec2 g=s-(q.xy/-q.z*uFoc+uOff);float r=dot(g,g);c+=vec3(1.,.62,.28)*(.010/(r+.02)+.018*exp(-r*.5))*(1.+uStop)*.5;}
 // 量高度的尺
 if(uRule>0.){vec2 a=uA2,b=uB2,ab=b-a;float t=sat(dot(s-a,ab)/dot(ab,ab)),len=sat(uRule*1.3),d=length(s-a-ab*min(t,len)),ln=smoothstep(.0055,.002,d);for(int i=0;i<5;i++){float k=float(i)/4.;if(k<=len)ln=max(ln,smoothstep(.005,.002,abs(dot(s-a-ab*k,normalize(ab))))*step(abs(dot(s-a-ab*k,vec2(1.,0.))-.0),mod(float(i),4.)<.5?.040:.022));}
  c=mix(c,vec3(1.7,1.05,.34),ln);vec2 w=(s-uTagAt)/vec2(.40,.10)+.5;if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){float m=texture(uTag,vec2(w.x,1.-w.y)).r*smoothstep(.55,.9,uRule);c=mix(c,vec3(1.7,1.10,.42),m);}}
 o=vec4(c,1.);}`);

const ABC = ink(2080, 96, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '700 84px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].forEach((c, i) => x.fillText(c, (i + .5) * 80, h / 2 + 5)); });
const TAG = ink(512, 128, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '700 92px "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText('2 公尺', w - 20, h / 2 + 4); });
const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const look = (o, at) => { const b = norm(o.map((x, i) => x - at[i])), r = norm(cross([0, 1, 0], b)), u = cross(b, r); return [...r, ...u, ...b]; };
const click = (x) => { const n = Math.floor(x), f = clamp((x - n - .86) / .14); return n + f * f * (3 - 2 * f); };
/* 進度, 相機 x y z, 看著 x y z, 焦距, 畫面往右、往上移 */
const WIDE = [[0, -1.12, 1.74, .56, .22, 1.44, 0, 1.45, .28, 0], [.18, -.92, 1.72, .60, .30, 1.44, 0, 1.45, .28, 0], [.28, 2.05, 1.40, 3.00, .80, 1.20, .50, 2.05, .52, -.05], [.40, 1.95, 1.42, 2.90, .78, 1.22, .50, 2.05, .52, -.05], [.48, -.40, 1.36, 1.10, .10, 1.10, 0, 1.45, .30, 0], [.605, -.10, 1.34, 1.00, .30, 1.12, 0, 1.45, .30, 0], [.66, .62, 1.16, .84, .74, 1.07, 0, 1.5, .48, 0], [.80, .66, 1.14, .78, .76, 1.07, 0, 1.5, .48, 0], [.89, .95, 1.22, 4.20, .30, .98, .2, 2.75, .42, -.05], [1, .85, 1.22, 4.35, .28, .98, .2, 2.75, .42, -.05]];
const TALL = [[0, -1.12, 1.74, .62, .56, 1.46, 0, 1.3, 0, .40], [.18, -.95, 1.72, .66, .62, 1.46, 0, 1.3, 0, .40], [.28, 1.9, 1.35, 4.3, 1.08, 1.02, .6, 2.0, 0, .40], [.40, 1.85, 1.35, 4.2, 1.06, 1.02, .6, 2.0, 0, .40], [.48, -.30, 1.30, 1.35, .05, 1.10, 0, 1.3, 0, .40], [.605, .00, 1.28, 1.25, .2, 1.10, 0, 1.3, 0, .40], [.66, .74, 1.14, 1.10, .80, 1.065, 0, 1.5, 0, .40], [.80, .76, 1.12, 1.02, .80, 1.065, 0, 1.5, 0, .40], [.89, .55, 1.25, 9.6, .30, .98, .2, 2.5, 0, .42], [1, .50, 1.25, 9.9, .30, .98, .2, 2.5, 0, .42]];
export const bombe = {
  cost: .85, ease: .7,
  async build(env) {
    const { g } = env, [p, eve, abc, tag] = await Promise.all([g.program('Bombe', FULL_VS, SCENE), g.image(env.url('eve.webp')), ABC(env), TAG(env)]), gl = g.gl;
    gl.bindTexture(gl.TEXTURE_2D, abc.tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); let spin = 4.2;
    return {
      draw(v) {
        const { base, asp, q, t, dt, ptr } = v, tall = asp < 1, K = track(tall ? TALL : WIDE, q), fit = tall ? 1 : Math.min(1, asp / 1.72), /* 畫面比較方的時候退後一點，兩邊才不會切到 */ run = 1 - smooth(.612, .620, q); spin += dt * 5.28 * run;
        const near = Math.hypot(K[0] - K[3], K[2] - K[5]), o = [K[0] + ptr[0] * .09 * near + .012 * near * Math.sin(t * .31), K[1] + ptr[1] * .05 * near + .008 * near * Math.cos(t * .27), K[2]], at = [K[3], K[4], K[5]], cam = look(o, at), foc = K[6] * fit, off = [K[7] * fit, K[8]];
        const scr = (P) => { const d = P.map((x, i) => x - o[i]), z = -dot(d, cam.slice(6, 9)); return [dot(d, cam.slice(0, 3)) / z * foc + off[0], dot(d, cam.slice(3, 6)) / z * foc + off[1]]; };
        const A = scr([-1.19, 0, 0]), B = scr([-1.19, 2, 0]), n = spin / (Math.PI * 2) / 1.5, st = clamp((q - .614) / .008) * Math.exp(-Math.max(0, q - .622) * 26);
        g.bind(0, abc.tex); g.bind(1, eve.tex); g.bind(2, tag.tex);
        p.use({ ...base, uAbc: 0, uEve: 1, uTag: 2, uRo: o, uCam: cam, uFoc: foc, uOff: off, uTurn: [spin, click(n) * Math.PI / 13, click(n / 26) * Math.PI / 13], uStop: st + .18 * smooth(.62, .64, q) * (1 - smooth(.82, .88, q)), uBlur: .085 * run, uEveZ: .40, uEveX: 1.46, uEveA: 1 - smooth(.425, .455, q) * (1 - smooth(.822, .852, q)), /* 貼近機器的那一段，她只剩一隻手臂在畫面邊上，先讓她退場 */ uRule: smooth(.89, .96, q), uA2: A, uB2: B, uTagAt: tall ? [B[0] + .10, B[1] + .055] : [(A[0] + B[0]) / 2 - .26, (A[1] + B[1]) / 2] }); g.tri();
        return { bloom: .30, spread: .82, exposure: 1.35, vignette: .75, ca: .014, grain: .024 };
      }, free() { abc.free(); tag.free(); }
    };
  }
};
