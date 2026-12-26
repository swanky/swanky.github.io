/* 人造的三個世界：雷射打靶點火、旋轉太空城的裡面、一座晶片城市 */
import { FULL_VS, clamp, mix, seeded, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

const SKY = `uniform sampler2D uSky;
vec3 milky(vec3 d,float l){vec3 k=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),l).rgb;float g=dot(k,vec3(.3,.5,.2));return mix(vec3(g),k,.85)*mix(vec3(.60,.80,1.7),vec3(1.05,.88,.95),smoothstep(.02,.45,g));}
`;

/* ── 點火：四圈角度照 NIF 的配置（23.5°、30°、44.5°、50°），一端 24 束，每束四道，兩端合計 192 道。
   光其實是看不見的紫外線，藍紫色是示意 ── */
const IGNITE = FS(`uniform mat3 uCam;uniform vec3 uRo;uniform vec2 uOff;uniform float uFoc,uFront,uPow,uHot,uCap,uStar,uShell,uFlash;uniform vec2 uWave;
const float R=1.,L=1.72;
vec3 quad(float i,out float an){float a,f;if(i<4.){a=.4101;f=(i+.5)/4.;}else if(i<8.){a=.5236;f=(i-4.)/4.;}else if(i<16.){a=.7767;f=(i-8.+.25)/8.;}else{a=.8727;f=(i-16.+.75)/8.;}an=a;f*=TAU;return vec3(cos(a),sin(a)*cos(f),sin(a)*sin(f));}
float shell(vec3 p){float r=length(p.yz),d=max(abs(r-R)-.045,abs(p.x)-L),c=max(max(abs(abs(p.x)-L+.02)-.045,r-R-.045),.50-r);d=min(d,c);d=min(d,length(vec2(abs(abs(p.x)-L+.02),r-.50))-.055);float a=atan(p.y-.10,p.z);d=max(d,-max(max(abs(p.x)-.98,abs(a)*r-.66),-p.z));
 // 剖面邊緣的補強框
 float fr=max(abs(max(abs(p.x)-.98,abs(a)*r-.66))-.03,abs(r-R)-.075);return min(d,max(fr,-p.z));}
vec3 gold(vec3 n,vec3 rd,vec3 P){vec3 r=reflect(rd,n);r.xy*=rot(.4);vec3 e=milky(r,3.)*1.6+vec3(1.,.93,.82)*pow(sat(dot(r,normalize(vec3(-.35,.8,.5)))),18.)*2.4+vec3(.25,.30,1.)*pow(sat(abs(r.x)-.25),3.)*1.6*uPow+vec3(.10,.09,.10)*(r.y*.5+.5);float F=pow(1.-sat(dot(n,-rd)),5.);return (e+vec3(.16,.13,.12))*mix(vec3(1.,.56,.13),vec3(1.,.86,.6),F)*1.35;}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo,c=milky(rd,.8)*.34+starDust(rd,.06)*.6;float tHit=1e3;vec3 add=vec3(0.);
 if(uShell>.004){float b=dot(ro,rd),h=b*b-dot(ro,ro)+4.6;if(h>0.){float t=max(-b-sqrt(h),0.),e=-b+sqrt(h),d=1.;for(int i=0;i<84;i++){d=shell(ro+rd*t);if(d<.0015||t>e)break;t+=d*.86;}
  if(d<.004){tHit=t;vec3 P=ro+rd*t;vec2 q=vec2(.002,0.);vec3 n=normalize(vec3(shell(P+q.xyy)-shell(P-q.xyy),shell(P+q.yxy)-shell(P-q.yxy),shell(P+q.yyx)-shell(P-q.yyx)));float r=length(P.yz);vec3 g=gold(n,rd,P);float in1=smoothstep(R-.01,R-.03,r)*step(abs(P.x),L-.05);
   // 光束打到內壁的亮斑
   float sp=0.;if(in1>0.&&uPow>.01)for(float i=0.;i<24.;i++){float an;vec3 D=quad(i,an);for(float s=-1.;s<2.;s+=2.){vec3 W=vec3(s*(L-(R-.05)*cos(an)/sin(an)),D.yz/sin(an)*(R-.05));vec3 k=P-W;sp+=exp(-dot(k,k)*75.);}}
   vec3 glow=in1*(uHot*mix(vec3(.55,.20,1.2),vec3(1.,.70,.34),smoothstep(.2,.9,uHot))*(.20+.62*uHot)*(.55+.45*smoothstep(1.4,.2,abs(P.x)))+sp*uPow*vec3(.55,.50,1.5)*2.6);c=g*(.55+.5*n.y)*(1.-in1*.35)+glow;c+=vec3(1.,.55,.22)*(1.-in1)*uHot*uHot*.30*pow(sat(1.-abs(dot(n,rd))),2.);}}}
 // 燃料小球：內爆時愈縮愈小、愈來愈亮
 if(uCap>.004){float b=dot(ro,rd),h=b*b-dot(ro,ro)+uCap*uCap,t=-b-sqrt(max(h,0.));if(h>0.&&t<tHit){vec3 n=(ro+rd*t)/uCap;float nv=sat(dot(n,-rd));float s=smoothstep(.34,.05,uCap);vec3 r=reflect(rd,n);c=mix(vec3(.10,.34,.36)*(.4+.6*nv)+milky(r,2.)*.8+vec3(1.,.95,.9)*pow(sat(dot(r,normalize(vec3(-.35,.8,.5)))),60.)*3.+vec3(.45,.95,1.)*pow(1.-nv,3.)*1.2,vec3(1.,.70,.38)*(1.1+9.*s)*(.35+.65*nv),smoothstep(.0,.55,uHot));tHit=t;}
  vec3 K=ro+rd*max(-b,0.);float m=length(K);add+=vec3(1.,.55,.25)*uHot*uHot*(.0035/(sq(max(m-uCap,0.))+.004))*.35;}
 // 192 道雷射，沿路把稀薄的氣體照亮
 if(uPow>.002)for(float i=0.;i<24.;i++){float an;vec3 D=quad(i,an);float in2=(R-.05)/sin(an);for(float s=-1.;s<2.;s+=2.){vec3 d=vec3(D.x*s,D.yz),H=vec3(s*L,0.,0.),w=ro-H;float b=dot(rd,d),e=dot(d,w),f=dot(rd,w),k=max(1.-b*b,1e-4),l=clamp((e-b*f)/k,-in2,30.);if(l<uFront)l=uFront;vec3 Q=H+d*l;float tr=max(dot(Q-ro,rd),0.);if(tr>tHit)continue;vec3 v=ro+rd*tr-Q;float q=dot(v,v),wd=.012+.020*abs(l);float fl=.93+.07*sin(l*1.3-uTime*18.+i*2.);
   add+=(vec3(.22,.18,1.)*exp(-q/(wd*wd))*.80+vec3(.80,.78,1.)*exp(-q/(wd*wd*.06))*.85+vec3(.14,.09,.9)*.0009/(q+.004))*uPow*fl*smoothstep(30.,12.,l)*(l<0.?.34:1.);}}
 // 點燃以後：一顆小太陽
 if(uStar>.002){float S=uStar,b=dot(ro,rd),h=b*b-dot(ro,ro)+S*S*3.2;vec3 K=ro+rd*max(-b,0.);float m=length(K)/S;vec3 f=vec3(0.);float A=1.;if(h>0.){float sq2=sqrt(h),t=max(-b-sq2,0.),st=2.*sq2/40.;t+=st*ign(gl_FragCoord.xy);for(int i=0;i<40;i++){vec3 P=(ro+rd*t)/S;t+=st;float r=length(P);vec3 u=P/max(r,.001);float n=texture(uN3,P*.42-u*uTime*.045).r,n2=texture(uN3,P*1.1-u*uTime*.09+n*.4).a;float d=smoothstep(1.32,.55,r+(n-.5)*1.05+(n2-.5)*.45);if(d<.004)continue;float ht=sat(1.25-r*.80+(n2-.5)*.7);vec3 e=mix(vec3(.55,.06,.30),vec3(1.,.27,.05),smoothstep(.05,.42,ht));e=mix(e,vec3(1.,.66,.24),smoothstep(.36,.72,ht));e=mix(e,vec3(1.,.95,.85),smoothstep(.72,1.,ht));float a=1.-exp(-d*st/S*3.4);f+=A*a*e*(.22+1.75*ht*ht*ht);A*=1.-a;if(A<.02)break;}}
  c=mix(c,vec3(0.),1.-A)+f;float an=atan(dot(K,uCam[1]),dot(K,uCam[0]));float ray=pow(vn(vec2(an*5.,uTime*.25)),2.)*.8+pow(vn(vec2(an*13.+3.,uTime*.4)),3.)*.7;add+=(vec3(1.,.36,.10)*exp(-(m-.7)*2.6)*.40+vec3(1.,.50,.22)*ray*exp(-m*1.1)*.50)*smoothstep(.5,1.1,m)*min(S*1.4,1.);}
 // 震波：一顆愈脹愈大的薄殼，邊緣最亮；後面的星光被它推歪一點
 if(uWave.y>.002){vec3 K=ro+rd*max(-dot(ro,rd),0.);float m=length(K),W=uWave.x,e=W*W-m*m,an=atan(dot(K,uCam[1]),dot(K,uCam[0]));float th=.030*W,edge=e>0.?th/sqrt(e+th*th):exp(e/(th*W)*1.6);float n=.55+.9*vn(vec2(an*7.,W*1.3))*vn(vec2(an*23.+5.,W*.7));
  add+=(vec3(.42,.60,1.35)*edge*2.5+vec3(1.,.46,.18)*exp(-sq((m-W*.90)/(W*.10)))*.42+vec3(.26,.30,.95)*(e>0.?.055:0.))*n*uWave.y;}
 // 點燃那一瞬間，整個畫面都是光
 if(uFlash>.002){float d=length(p);add+=uFlash*(vec3(1.,.91,.76)*8.*exp(-d*d*4.2)+vec3(1.,.50,.14)*2.3*exp(-d*1.25)+vec3(1.,.72,.42)*.034/(p.y*p.y*30.+.012)*exp(-abs(p.x)*.9));}
 o=vec4(min(c+add,vec3(50.)),1.);}`, SKY);
/* 被炸開的黃金圓筒：每一點是一小片碎屑，位置只由捲動決定，往回捲就會收攏 */
const SHARD_VS = VS(`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat3 uCam;uniform vec3 uRo;uniform vec2 uOff;uniform float uFoc,uAsp,uPx,uTime,uB,uGain;out vec4 vC;out float vS;
void main(){vec3 n=vec3(0.,cos(a.y),sin(a.y)),P=vec3(a.x,n.yz),d=normalize(n+vec3(a.x*.62,0.,0.)+(b.xyz-.5)*.95);float e=1.-exp(-uB*(3.4+3.*b.y)),sp=mix(.9,8.5,a.w*a.w);vec3 w=P*(1.-.3*e)+d*sp*e,v=(w-uRo)*uCam;
 if(v.z>-.3){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;vC=vec4(0.);vS=1.;return;}
 gl_Position=vec4((v.xy/-v.z*uFoc+uOff)/vec2(uAsp,1.),0.,1.);float S=mix(2.4,15.,pow(b.z,5.))*uPx*5.4/-v.z*(.55+.45*exp(-uB*1.2));gl_PointSize=clamp(S,1.8,46.*uPx);vS=smoothstep(14.*uPx,34.*uPx,S)*20.;
 float hot=exp(-uB*(1.6+2.6*b.y)),tw=pow(.5+.5*sin(uTime*(1.5+4.*b.x)+a.z*40.),3.);vec3 k=mix(vec3(1.,.36,.07),vec3(1.,.74,.32),smoothstep(.05,.45,hot));k=mix(k,vec3(1.,.95,.86),smoothstep(.55,1.,hot));vC=vec4(k*(hot*5.5+.16+.9*tw)*uGain/(1.+vS*.12),1.);}`);
const fusion = {
  cost: .55, ease: .55,
  async build(env) {
    const { g, low } = env, [p, s, sky] = await Promise.all([g.program('點火', FULL_VS, IGNITE), g.program('碎屑', SHARD_VS, DOT_FS), env.tex('sky')]);
    const n = low ? 1100 : 3200, r = seeded(192), A = new Float32Array(n * 8); for (let i = 0; i < n; i++) A.set([(r() * 2 - 1) * 1.72, r() * 6.2832, r(), r(), r(), r(), r(), r()], i * 8);
    const m = g.mesh(A, 8, [[0, 4, 0], [1, 4, 4]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, go = smooth(.545, .575, q), b = clamp((q - .566) / .434), star = 1 - Math.exp(-b * 9.5), flash = smooth(.550, .572, q) * Math.exp(-Math.max(q - .576, 0) * 34), az = -.42 + q * .55 + v.ptr[0] * .25 + Math.sin(t * .11) * .04, el = .26 - v.ptr[1] * .15, D = mix(6.6, 5.4, smooth(0, .5, q)) * (tall ? 1.95 : 1);
        const ro = [Math.sin(az) * Math.cos(el) * D, Math.sin(el) * D, Math.cos(az) * Math.cos(el) * D], f = ro.map((x) => x / D), l = Math.hypot(f[0], f[2]), r = [f[2] / l, 0, -f[0] / l], u = [f[1] * r[2], f[2] * r[0] - f[0] * r[2], -f[1] * r[0]];
        g.bind(0, sky.tex);
        const cam = { uCam: [...r, ...u, ...f], uRo: ro, uOff: tall ? [0, .22] : [Math.min(asp * .24, .46), .02], uFoc: 1.95 };
        p.use({ ...base, ...cam, uSky: 0, uFlash: flash, uWave: [.25 + 9.5 * (1 - Math.exp(-b * 3.4)), b > 0 ? Math.exp(-b * 3.6) * 1.5 : 0], uFront: mix(24, -3, smooth(.05, .24, q)), uPow: smooth(.05, .10, q) * (1 - go) * (.55 + .45 * smooth(.2, .5, q)), uHot: smooth(.22, .52, q), uCap: q < .574 ? mix(.34, .045, smooth(.30, .555, q)) : 0, uStar: star * (1.22 + .03 * Math.sin(t * .8)), uShell: 1 - go }); g.tri();
        if (b > 0) { g.add(); s.use({ ...cam, uAsp: asp, uPx: v.px, uTime: t, uB: b * 1.6, uGain: smooth(0, .02, b) }); m.points(); g.solid(); }
        return { bloom: .55 + flash * .35, spread: .92 + flash * .1, streak: .22 + flash * .5, exposure: 1 + flash * 1.2, vignette: .8, ca: .02 };
      }, free() { m.free(); }
    };
  }
};

/* ── 旋轉太空城：半徑 224 公尺，每分鐘兩圈。窗外的星空就照這個速度轉過去 ── */
const CITY = FS(`uniform mat3 uCam;uniform vec3 uRo;uniform float uFoc,uSpin,uEve;uniform vec2 uOff;
/* 圓筒內壁分成六條：三條是地，三條是窗。回傳 (在這一條裡的橫向位置, 是不是地, 第幾條) */
vec3 strip(vec3 P){float a=atan(P.y,P.x)+PI*.5+PI/6.,s=mod(a,TAU/3.);float k=floor(mod(a,TAU)/(TAU/3.));return s<PI/3.?vec3(s-PI/6.,1.,k):vec3(s-PI*.5,0.,k);}
float town(vec2 u){return smoothstep(.50,.62,vn(u*vec2(2.6,1.1)+7.));}
float H(vec3 P,out float kind){vec3 s=strip(P);kind=0.;if(s.y<.5){kind=9.;return -.004;}vec2 u=vec2(s.x,P.z)+vec2(s.z*3.7,s.z*11.);float e=PI/6.-abs(s.x);if(e<.018){kind=5.;return .020;}
 float rv=abs(s.x-.16*sin(P.z*1.1+s.z*2.)-.05*sin(P.z*3.1));if(rv<.034){kind=4.;return -.002;}
 float tw=town(u);vec2 g=u*vec2(15.,11.),i=floor(g),f=fract(g)-.5;float h=h12(i+s.z*17.);if(tw>.5&&h>.38&&max(abs(f.x),abs(f.y))<.33){kind=2.+fract(h*37.)*.9;return .012+.085*pow(fract(h*91.),2.4)*tw;}
 float wd=smoothstep(.46,.60,vn(u*vec2(4.,2.3)+31.))*(1.-tw)*smoothstep(.05,.10,rv);if(wd>.05){vec2 t=u*46.,j=floor(t);float r=h12(j);vec2 k=fract(t)-.5-(vec2(r,h12(j+9.))-.5)*.4;float b=sqrt(max(.20-dot(k,k),0.));if(b>0.&&r<wd){kind=1.+r*.9;return b*.055;}}
 return .003*vn(u*20.);}
vec3 out1(vec3 d){float c=cos(uSpin),s=sin(uSpin);d.xy=mat2(c,s,-s,c)*d.xy;vec3 k=milky(vec3(d.x,d.z,-d.y),.6)*.95+starDust(d,.10)*1.5;
 // 每半分鐘從窗外經過一次的地球
 vec3 e=normalize(vec3(.92,.10,-.42));float b=dot(d,e),r=acos(clamp(b,-1.,1.))/.30;if(r<1.12){vec3 t1=normalize(cross(e,vec3(0.,0.,1.))),t2=cross(e,t1);vec2 q=vec2(dot(d,t1),dot(d,t2))/sin(.30);float z=sqrt(max(1.-dot(q,q),0.));vec3 n=vec3(q,z);float lit=sat(dot(n,normalize(vec3(-.75,.45,.35))));float cl=smoothstep(.50,.72,texture(uN3,n*.55+vec3(0.,uTime*.002,.2)).r*.6+texture(uN3,n*1.6).a*.4);vec3 sf=mix(vec3(.02,.11,.30),vec3(.12,.17,.09),smoothstep(.55,.66,texture(uN3,n*.35+.4).g));k=mix(k,(mix(sf,vec3(.92),cl)*lit*2.4+vec3(.15,.42,1.)*pow(1.-z,3.)*lit*2.2),1.-smoothstep(.985,1.,r));k+=vec3(.15,.42,1.)*exp(-max(r-1.,0.)*30.)*step(1.,r)*.5*sat(dot(normalize(q),normalize(vec2(-.75,.45)))+.4);}
 return k;}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;float a=dot(rd.xy,rd.xy),b=dot(ro.xy,rd.xy),cc=dot(ro.xy,ro.xy)-1.,tw=(-b+sqrt(max(b*b-a*cc,0.)))/max(a,1e-6);const float END=-13.;float te=rd.z<0.?(END-ro.z)/rd.z:1e4;
 vec3 c=vec3(0.);float t=.02,kd=0.,T=min(tw,te);bool land=false;
 // 先走到離地 0.11 以內再開始細看高低
 {float r2=.886,q=b*b-a*(dot(ro.xy,ro.xy)-r2*r2);if(dot(ro.xy,ro.xy)<r2*r2)t=(-b+sqrt(max(q,0.)))/max(a,1e-6);}
 if(t<te){for(int i=0;i<120;i++){vec3 P=ro+rd*t;float h=1.-length(P.xy),d=h-H(P,kd);if(d<.0010+.0004*t){land=true;break;}t+=max(min(d*.60,h<.10?.007+.011*t:.05+.03*t),.0012+.0006*t);if(t>T)break;}T=min(t,T);}
 vec3 L=normalize(vec3(0.,1.,0.));vec3 warm=vec3(1.,.62,.30),dusk=vec3(.10,.16,.36);float hz=0.;
 if(te<=tw&&!land){// 盡頭：一層一層的梯田，中央是船塢的燈
  vec3 P=ro+rd*te;float r=length(P.xy),an=atan(P.y,P.x);float tr=fract(r*9.);vec3 k=mix(vec3(.030,.050,.045),vec3(.07,.09,.05),vn(vec2(an*9.,r*22.)))*(.35+.65*smoothstep(0.,.25,tr));float li=step(.80,h12(floor(vec2(an*62.,r*34.))))*smoothstep(.3,.6,r);c=k+vec3(1.,.66,.32)*li*.8+vec3(1.,.80,.52)*(exp(-r*r*46.)*7.+exp(-r*5.)*1.0);c+=vec3(.4,.7,1.)*exp(-sq((r-.30)*60.))*.7;}
 else{vec3 P=ro+rd*T;vec3 s=strip(P);vec3 up=vec3(-normalize(P.xy),0.),tg=vec3(up.y,-up.x,0.);
  if(s.y<.5||kd>8.5){// 窗：外面的星空，加上窗格與微弱反光
   vec3 k=out1(rd);vec2 g=vec2(s.x/(PI/6.)*3.,P.z*2.4);vec2 f=abs(fract(g)-.5);float w=fwidth(P.z)*2.+.012,bar=1.-smoothstep(.46-w,.475,max(f.x,f.y));bar=max(1.-bar,smoothstep(.96,.985,abs(s.x)/(PI/6.)));float F=pow(1.-sat(abs(dot(rd,up))),4.);c=mix(k*(1.-F*.6),vec3(.018,.022,.034)+warm*.05*uEve,bar*.92)+vec3(.09,.14,.28)*F*.55;}
  else{float e=.0035+T*.0007,k0;float h0=H(P,k0);vec3 A=P+tg*e,B=P+vec3(0.,0.,e);float ka,kb;vec3 n=normalize(up-tg*(H(A,ka)-h0)/e*.9-vec3(0.,0.,1.)*(H(B,kb)-h0)/e*.9);
   // 夕陽從斜上方的窗照進來
   vec3 Ls=normalize(up*.42+vec3(0.,0.,-1.)*.86+tg*.28);float df=sat(dot(n,Ls)),sh=1.;for(int i=1;i<7;i++){vec3 X=P+Ls*(.014*float(i*i)*.5+.004);float kk,hh=1.-length(X.xy)-H(X,kk);sh=min(sh,smoothstep(-.004,.006,hh)+.0);}
   vec2 u=vec2(s.x,P.z)+vec2(s.z*3.7,s.z*11.);vec3 al=mix(vec3(.050,.082,.030),vec3(.165,.135,.060),smoothstep(.35,.7,vn(u*vec2(7.,5.))));al=mix(al,vec3(.085,.105,.048),smoothstep(.45,.55,vn(u*vec2(9.,6.)+40.)))*(.72+.5*vn(u*90.));vec3 em=vec3(0.);
   if(k0>=1.&&k0<2.)al=mix(vec3(.014,.034,.016),vec3(.050,.056,.018),fract(k0*7.));
   else if(k0>=2.&&k0<3.){al=vec3(.17,.15,.14)*(.7+.6*fract(k0*13.));vec2 w=vec2(dot(P,tg),P.z)*210.;float ht=(1.-length(P.xy))*210.;vec2 gg=abs(n.z)>.6?vec2(w.x,ht):vec2(w.y,ht);float win=step(.45,fract(gg.x))*step(.5,fract(gg.y))*step(.35,h12(floor(gg)+floor(k0*100.)));em=vec3(1.,.62,.26)*win*(1.-sat(dot(n,up)))*1.1*exp(-T*.22);}
   else if(k0>=4.&&k0<5.){vec3 r=reflect(rd,normalize(up+tg*(vn(u*60.+uTime*.4)-.5)*.10));al=vec3(.01,.03,.05);em=out1(r)*.7+warm*pow(sat(dot(r,Ls)),40.)*3.*uEve+dusk*.35;}
   else if(k0>=5.)al=vec3(.16,.17,.19);
   // 路燈
   vec2 st=u*vec2(15.,11.);float rd1=min(abs(fract(st.x)-.5+.5),1.)*0.;float lamp=town(u)*exp(-dot(fract(st+.5)-.5,fract(st+.5)-.5)*60.);em+=vec3(1.,.56,.20)*lamp*1.0*step(k0,1.);
   c=al*(warm*df*sh*3.4*uEve+dusk*(.55+.45*dot(n,up))*1.35+vec3(.45,.36,.30)*sat(-n.z*.4+.3)*.25)+em;}
  }
 // 空氣：愈遠愈藍，靠近盡頭轉成暖色；中間飄著薄雲
 float dz=T*sqrt(max(1.-a,0.)),f=1.-exp(-T*.105);vec3 air=mix(vec3(.050,.085,.21),vec3(1.,.55,.27)*.62*uEve,pow(sat(-rd.z),26.));c=mix(c,air,f*.80);
 float A=1.;vec3 cl=vec3(0.);for(int i=0;i<16;i++){float s=(float(i)+ign(gl_FragCoord.xy))/16.;float q=.25+s*s*min(T,11.);if(q>T)break;vec3 P=ro+rd*q;float r=length(P.xy);float d=texture(uN3,vec3(P.xy*.55,P.z*.16+uTime*.004)).r*.62+texture(uN3,vec3(P.xy*1.7,P.z*.6-uTime*.006)).a*.38;d=smoothstep(.56,.74,d)*smoothstep(.80,.55,r)*smoothstep(.06,.22,r);if(d<.01)continue;float k=1.-exp(-d*(.06+.40*s));cl+=A*k*mix(vec3(.20,.26,.46),vec3(1.,.66,.42)*1.15*uEve+.1,sat(.10+.75*texture(uN3,vec3(P.xy*.55+.1,P.z*.16)).g));A*=1.-k;}
 c=c*A+cl;c+=vec3(1.,.62,.30)*pow(sat(-rd.z),220.)*.55*uEve+vec3(1.,.55,.26)*pow(sat(-rd.z),12.)*.05*uEve;o=vec4(max(c,0.),1.);}`, SKY);
const habitat = {
  cost: .42,
  live: (q) => (.80 * smooth(.30, .78, q)).toFixed(2),                    // 腳下這個高度的重力，單位是 g
  async build(env) {
    const { g } = env, [p, sky] = await Promise.all([g.program('太空城', FULL_VS, CITY), env.tex('sky')]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, down = smooth(.30, .78, q), y = -.80 * down, z = 1.2 - q * 3.4 - t * .012, roll = mix(.55 - q * .9 + t * .015, 0, down), yaw = v.ptr[0] * .28, pit = mix(-.02, .05, smooth(.6, 1, q)) + v.ptr[1] * .18;
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), cr = Math.cos(roll), sr = Math.sin(roll); let r = [cy, 0, sy], u = [sy * sp, cp, -cy * sp]; const b = [-sy * cp, sp * -1, cy * cp]; const R = r.map((x, i) => x * cr + u[i] * sr), U = u.map((x, i) => x * cr - r[i] * sr);
        g.bind(0, sky.tex); p.use({ ...base, uSky: 0, uCam: [...R, ...U, ...b], uRo: [0, y, z], uFoc: tall ? 1.0 : 1.08, uSpin: t * .2094, uEve: 1, uOff: [0, 0] }); g.tri();
        return { bloom: .46, spread: .88, streak: .10, exposure: 1.18, vignette: .7, ca: .015 };
      }, free() {}
    };
  }
};

/* ── 晶片城市：左邊是網路，中間是算到一半的 AI，右邊是帳本。拔掉這台電腦的電，只有中間暗下來 ── */
const CHIP = FS(`uniform mat3 uCam;uniform vec3 uRo;uniform float uFoc,uCut,uGo;uniform vec2 uSide;
int zone(float x){return x<uSide.x?0:x>uSide.y?2:1;}
vec3 hue(int z){return z==0?vec3(1.,.50,.09):z==1?vec3(.10,.30,1.):vec3(.05,.86,.62);}
/* 電還在不在：從近處往遠處一排一排暗掉 */
float live(int z,float d){return z!=1?1.:mix(1.,.035,smoothstep(0.,6.,uCut*120.-d));}
float road(vec2 c){return min(step(mod(c.x+400.,6.),.5)+step(mod(c.y+4000.,9.),.5),1.);}
float hgt(vec2 c,int z){if(road(c)>.5)return 0.;float h=h12(c*1.7+3.);if(z==2)return .85+.12*step(.5,h);if(z==0)return .22+1.0*pow(h,3.);float core=exp(-sq(length((fract(c/vec2(24.,36.))-.5)*vec2(24.,36.))*.13));return .45+3.4*pow(h,2.6)+core*2.8*h12(c+5.);}
vec3 street(vec2 P,vec2 c,int z,float d){vec3 k=hue(z)*live(z,d);vec2 f=P-c;vec3 e=vec3(0.);float w=fwidth(P.x)+fwidth(P.y)*.5+.012;
 bool rx=mod(c.x+400.,6.)<.5,ry=mod(c.y+4000.,9.)<.5;
 // 路上跑的一小包一小包資料
 for(int i=0;i<4;i++){float u=(float(i)+.5)/4.-.5;if(rx){float l=c.x*7.+float(i)*3.1,sp=(h11(l)<.5?-1.:1.)*(2.5+6.*h11(l+1.)),q=fract(P.y*.055+uTime*sp*.055+h11(l+2.)),s=exp(-(1.-q)*9.)*step(.25,h11(l+floor(P.y*.055+uTime*sp*.055+h11(l+2.))));float ln=exp(-sq((f.x-u*.86)/(w+.022)));e+=k*ln*(.10+s*10.);}
  if(ry){float l=c.y*5.+float(i)*2.3,sp=(h11(l)<.5?-1.:1.)*(2.+5.*h11(l+1.)),q=fract(P.x*.055+uTime*sp*.055+h11(l+2.)),s=exp(-(1.-q)*9.);float ln=exp(-sq((f.y-u*.86)/(w+.022)));e+=k*ln*(.10+s*8.);}}
 return e;}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;vec3 c=milky(normalize(rd+vec3(0.,.12,0.)),.6)*1.0*smoothstep(-.02,.22,rd.y)+starDust(rd,.08)*smoothstep(0.,.1,rd.y);float T=1e3;vec3 hz=vec3(.010,.018,.055);c+=vec3(.05,.09,.30)*exp(-max(rd.y,0.)*9.)*.55;
 float t0=0.;if(ro.y>4.8){if(rd.y>=0.)t0=1e3;else t0=(4.8-ro.y)/rd.y;}
 if(t0<150.){vec3 P=ro+rd*t0;vec2 i=floor(P.xz+.5),s=sign(rd.xz),dt=abs(1./(rd.xz+1e-6)),sd=(s*(i-P.xz)+.5)*dt;float t=t0;vec3 acc=vec3(0.);
  for(int n=0;n<130;n++){float te=t0+min(sd.x,sd.y);int z=zone(i.x);float h=hgt(i,z);vec3 A=ro+rd*t;
   // 這一格裡的方塊
   if(h>0.){float hw=z==2?.36:.41;vec3 q0=(vec3(i.x-hw,0.,i.y-hw)-ro)/rd,q1=(vec3(i.x+hw,h,i.y+hw)-ro)/rd,a=min(q0,q1),b=max(q0,q1);float tn=max(max(a.x,a.y),a.z),tf=min(min(b.x,b.y),b.z);
    if(tn<tf&&tn>t0-.001){T=tn;vec3 X=ro+rd*tn,L=X-vec3(i.x,0.,i.y);vec3 nn=a.y>a.x&&a.y>a.z?vec3(0.,1.,0.):a.x>a.z?vec3(-s.x,0.,0.):vec3(0.,0.,-s.y);float lv=live(z,tn),px=tn*.0016+.004;vec3 k=hue(z);float rn=h12(i+7.);
     vec3 r=reflect(rd,nn);vec3 m=vec3(.010,.013,.022)+milky(normalize(r+vec3(0.,.2,0.)),3.)*.10*(.3+.7*pow(1.-abs(dot(rd,nn)),3.));
     if(nn.y>.5){vec2 g=L.xz/hw;float ed=1.-max(abs(g.x),abs(g.y));m+=k*lv*(exp(-sq(ed/(px*3.+.030)))*(.10+.75*rn*rn*rn))*exp(-tn*.035);
       // 晶片上的線路
       vec2 u=floor(g*5.),v=fract(g*5.)-.5;float w=h12(u+i*3.);float tr=w<.4?abs(v.x):w<.75?abs(v.y):9.;m+=k*lv*exp(-sq(tr/(px*4.+.09)))*.13*exp(-tn*.05);
       if(z==2){float blk=floor(uTime*.8),mine=mod(i.y*1.+i.x*7.,23.);float on=exp(-mod(uTime*.8-mine,23.)*.55);m+=k*(on*3.2*exp(-tn*.018)+.03);}
       if(z==1){float pul=pow(.5+.5*sin(uTime*(.8+rn*1.6)+rn*40.),6.);m+=k*lv*pul*.70*smoothstep(.75,.2,length(g))*step(.55,rn);}}
     else{float u=abs(nn.x)>.5?L.z:L.x,ed=hw-abs(u);m+=k*lv*(exp(-sq(ed/(px*3.+.018)))*.07+exp(-sq((h-L.y)/(px*3.+.018)))*(.10+.8*rn*rn*rn))*exp(-tn*.035);
       vec2 g=vec2(u*31.,L.y*27.),j=floor(g),f=fract(g);float on=step(.60+.30*h12(i*3.+1.),h12(j+i*5.+floor(uTime*.35+h12(j)*4.)))*(.35+1.3*h12(j*2.+i))*step(.28,f.x)*step(.34,f.y)*step(L.y,h-.07);float far=exp(-tn*.045);m+=mix(k,vec3(.75,.90,1.),.16)*lv*on*far*(z==1?1.25:.8);m+=k*lv*exp(-L.y*2.4)*.34;}
     // 斷電以後，記憶體裡的東西還在：只剩很淡的底光
     if(z==1)m+=vec3(.03,.06,.16)*(1.-lv)*(.10+.5*step(.80,rn)*exp(-tn*.05));c=mix(m,hz,1.-exp(-tn*tn*.00042));break;}}
   // 路面
   float tg=-ro.y/rd.y;if(rd.y<0.&&tg>=t-.001&&tg<=te){T=tg;vec3 X=ro+rd*tg;vec3 r=reflect(rd,vec3(0.,1.,0.));vec3 m=vec3(.006,.008,.015)+milky(normalize(r+vec3(0.,.1,0.)),2.5)*.10+street(X.xz,i,z,tg);float g=h>0.?0.:1.;m+=hue(z)*live(z,tg)*.022*(1.-g);c=mix(m,hz,1.-exp(-tg*tg*.00042));break;}
   if(sd.x<sd.y){sd.x+=dt.x;i.x+=s.x;}else{sd.y+=dt.y;i.y+=s.y;}t=te;if(t>120.)break;}}
 o=vec4(max(c,0.),1.);}`, SKY);
const chip = {
  cost: .6,
  async build(env) {
    const { g } = env, [p, sky] = await Promise.all([g.program('晶片', FULL_VS, CHIP), env.tex('sky')]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, half = tall ? mix(5.5, 9.5, Math.max(0, (asp - .5) / .5)) : 9.5, mid = tall ? 2 : 0, /* 直式畫面窄，中間那一區跟著收窄，三種顏色才都看得到 */ up = smooth(.24, .54, q), y = mix(3.7, 8.4, up), z = -t * 1.5 - q * 26, x = 2 + Math.sin(t * .07) * .35 + v.ptr[0] * 1.6, yaw = -v.ptr[0] * .10 + .03 * Math.sin(t * .09), pit = mix(-.21, -.31, up) + v.ptr[1] * .08 + (tall ? -.05 : 0), roll = -v.ptr[0] * .05;
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), cr = Math.cos(roll), sr = Math.sin(roll), r = [cy, 0, -sy], u = [sy * sp, cp, cy * sp], b = [sy * cp, -sp, cy * cp], R = r.map((k, i) => k * cr + u[i] * sr), U = u.map((k, i) => k * cr - r[i] * sr);
        g.bind(0, sky.tex); p.use({ ...base, uSky: 0, uCam: [...R, ...U, ...b], uRo: [x, y, z], uFoc: tall ? 1.05 : 1.25, uCut: smooth(.64, .88, q), uGo: 0, uSide: [mid - half, mid + half] }); g.tri();
        return { bloom: .60, spread: .90, streak: .16, exposure: 1.15, vignette: .7, ca: .02 };
      }, free() {}
    };
  }
};
export { fusion, habitat, chip };
