/* 地面上的三幕：一堆會熄、也能再生的火；沙丘上的閃電；四光年外的落日 */
import { FULL_VS, seeded, clamp, mix, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

const SKY = `uniform sampler2D uSky;
vec3 milky(vec3 d,float a,float b,float c,float l){d.xy*=rot(a);d.yz*=rot(b);d.xz*=rot(c);vec3 k=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),l).rgb;float g=dot(k,vec3(.3,.5,.2));return mix(vec3(g),k,.85)*mix(vec3(.60,.80,1.7),vec3(1.05,.88,.95),smoothstep(.02,.45,g));}
`;
/* ── 火堆 ── */
const FIRE = FS(`uniform float uFire,uEmber,uStrike,uShift;
float fb3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;float h=sat(dot(q,e)/dot(e,e));return length(q-e*h)-r*(1.-.18*h);}
float logs(vec3 p){float d=9.;for(int i=0;i<6;i++){float a=float(i)*1.047+.35,l=.62+.12*h11(float(i)*3.);vec3 e=vec3(cos(a),0.,sin(a));d=min(d,cap(p,e*l+vec3(0.,.055,0.),-e*.10+vec3(0.,.34+.05*h11(float(i)),0.),.075));}return d+.018*(texture(uN3,p*1.6).a-.5);}
float stones(vec3 p){float d=9.;for(int i=0;i<11;i++){float a=float(i)*.571;vec3 c=vec3(cos(a)*.98,.03,sin(a)*.98);vec3 q=(p-c)/vec3(1.,.72+.2*h11(float(i)),1.);d=min(d,length(q)-.13-.045*h11(float(i)*7.));}return (d+.03*(texture(uN3,p*.9).r-.5))*.8;}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);p.x-=uShift;vec3 ro=vec3(0.,.80,3.25),rd=normalize(vec3(p.x/1.75,p.y/1.75+.045,-1.));rd.xz*=rot(uPtr.x*.10);ro.xz*=rot(uPtr.x*.10);
 float T=uTime,fl=(.82+.12*sin(T*7.1+sin(T*3.3)*2.)+.08*sin(T*13.7))*uFire;vec3 c=milky(rd,-.9,.62,.10+T*.002,.6)*.85*smoothstep(-.02,.25,rd.y)+starDust(rd,.09)*smoothstep(0.,.12,rd.y)*1.3+vec3(.010,.016,.05)*exp(-max(rd.y,0.)*5.);float tHit=1e3;
 // 遠處的山脊
 float az=rd.x/-rd.z,rg=.045+.05*vn(vec2(az*2.4+3.,1.))+.02*vn(vec2(az*8.,4.));c=mix(c,vec3(.004,.006,.016),smoothstep(.003,-.003,rd.y-rg));
 if(rd.y<0.){float t=-ro.y/rd.y;vec3 P=ro+rd*t;tHit=t;float r=length(P.xz);vec2 e=vec2(.02,0.);vec3 n=normalize(vec3((fb3(P.xz*3.+e)-fb3(P.xz*3.-e))*-3.+cos(P.x*16.+fb3(P.xz*2.)*7.+P.z*5.)*.10,1.,(fb3(P.xz*3.+e.yx)-fb3(P.xz*3.-e.yx))*-3.));
  vec3 L=vec3(0.,.55,0.)-P;float dl=length(L);vec3 al=vec3(.34,.19,.095)*(.75+.35*fb3(P.xz*9.));float occ=smoothstep(.35,1.35,r);c=al*(vec3(1.,.42,.10)*sat(dot(n,L/dl))*7.5*fl/(1.+dl*dl*2.1)*occ+vec3(1.,.16,.02)*uEmber*.55/(1.+r*r*5.)+vec3(.014,.022,.055)*(.5+.5*n.y));c=mix(c,vec3(.004,.006,.016),1.-exp(-t*.030));}
 // 石頭與柴
 {vec3 oc=ro-vec3(0.,.2,0.);float bb=dot(oc,rd),hh=bb*bb-dot(oc,oc)+1.56,t=max(1.7,-bb-sqrt(max(hh,0.))),d=1.;int k=0;if(hh>0.)for(int i=0;i<60;i++){vec3 P=ro+rd*t;if(P.y<-.02)break;float a=logs(P),b=stones(P);d=min(a,b);k=a<b?1:0;if(d<.003||t>-bb+1.25)break;t+=d*.85;}
  if(d<.004&&t<tHit){vec3 P=ro+rd*t;vec2 e=vec2(.006,0.);vec3 n=k==1?normalize(vec3(logs(P+e.xyy)-logs(P-e.xyy),logs(P+e.yxy)-logs(P-e.yxy),logs(P+e.yyx)-logs(P-e.yyx))):normalize(vec3(stones(P+e.xyy)-stones(P-e.xyy),stones(P+e.yxy)-stones(P-e.yxy),stones(P+e.yyx)-stones(P-e.yyx)));vec3 L=vec3(0.,.62,0.)-P;float dl=length(L);float df=sat(dot(n,L/dl)*.8+.2);tHit=t;
   if(k==1){float cr=texture(uN3,P*2.7).a,hot=smoothstep(.50,.66,cr+.12*sin(T*.7+P.x*9.))*exp(-length(P.xz)*1.5);c=vec3(.030,.016,.010)+vec3(1.,.42,.12)*df*.16*fl;c+=vec3(1.,.17,.018)*hot*uEmber*3.4+vec3(1.,.50,.12)*pow(hot,4.)*uEmber*4.;}
   else c=vec3(.16,.13,.115)*(vec3(1.,.42,.11)*df*4.2*fl/(1.+dl*dl*1.4)+vec3(1.,.18,.03)*uEmber*.35*df+vec3(.016,.024,.06)*(.5+.5*n.y));}}
 // 火焰
 vec2 fr=normalize(rd.xz);if(uFire>.003&&abs(ro.x*fr.y-ro.z*fr.x)<1.05){float H=2.5,R=.95,t0=max(3.25-R*1.25,0.),st=(R*2.5)/44.,t=t0+st*ign(gl_FragCoord.xy+floor(T*30.)*3.1);vec3 f=vec3(0.);float A=1.;for(int i=0;i<44;i++){vec3 P=ro+rd*t;t+=st;if(t>tHit)break;float h=P.y/H;if(h<-.02||h>1.||dot(P.xz,P.xz)>sq(.82+.25*h))continue;
  vec3 q=vec3(P.x,P.y*.52-T*1.15,P.z);float n1=texture(uN3,q*.34).r-.5,n2=texture(uN3,q*.95+vec3(0.,-T*.35,n1)).g-.5,n3=texture(uN3,q*2.2+vec3(n2,-T*.6,0.)).a-.5;vec2 w=P.xz+vec2(n1,texture(uN3,q*.34+.5).g-.5)*h*1.5+vec2(n2)*h*.35;
  float r=length(w)/(.60*(1.-h*.62)*(.45+.55*smoothstep(-.02,.14,h))),d=r+h*1.35/max(uFire,.05)-n2*1.5*(.25+h)-n3*.75*(.2+h);float den=1.-smoothstep(.50,.98,d);if(den<.003)continue;
  float heat=sat(1.12-d*.78-h*.50+n3*.45);vec3 em=mix(vec3(.85,.045,.004),vec3(1.,.23,.020),smoothstep(.10,.42,heat));em=mix(em,vec3(1.,.50,.085),smoothstep(.38,.70,heat));em=mix(em,vec3(1.,.82,.46),smoothstep(.70,1.,heat));em=mix(em,vec3(.12,.28,1.),(1.-smoothstep(.015,.075,h))*smoothstep(.55,.9,r)*.8);
  float a=1.-exp(-den*st*7.5);f+=A*a*em*(.25+4.6*heat*heat);A*=1.-a*.86;if(A<.02)break;}
  c=c*A+f;}
 float g=length(p/1.75*3.25-vec2(0.,.10));c+=vec3(1.,.30,.05)*(exp(-g*1.15)*.20+exp(-g*3.2)*.18)*fl+vec3(1.,.14,.02)*exp(-g*2.6)*uEmber*.16;
 // 敲石頭迸出的火星把附近照亮一下
 vec2 s=p/1.75*3.25-vec2(-.10,-.02);c+=vec3(1.,.80,.50)*uStrike*(exp(-dot(s,s)*90.)*3.+exp(-length(s)*3.6)*.42);o=vec4(c,1.);}`, SKY);
const SPARK_VS = VS(`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform float uTime,uAsp,uPx,uShift,uFire,uStrikeT,uYaw;out vec4 vC;out float vS;
void main(){vec3 P;float k,s;if(b.w<.80){float l=fract(a.w+uTime*(.055+.09*b.x)),h=l*(3.+5.5*b.y);P=vec3((a.x-.5)*.55,.35+h,(a.z-.5)*.55);float w=h*.42;P.x+=w*(sin(h*1.7+a.w*30.+uTime*.7)*.55+sin(h*3.9+b.x*20.)*.22)+w*.30;P.z+=w*cos(h*1.5+b.y*30.+uTime*.5)*.5;k=(1.-l)*(.4+.6*sin(uTime*(6.+9.*b.x)+a.w*50.)*.5+.3)*uFire*smoothstep(0.,.03,l);s=.9+1.7*b.z;k*=2.6;}
 else{float t=uStrikeT;vec3 v=normalize(vec3(a.x-.5,a.y*.9+.05,a.z-.5))*(1.1+2.3*b.x);P=vec3(-.10,.34,.35)+v*t*exp(-t*.9)-vec3(0.,1.9*t*t,0.);k=exp(-t*(3.+3.*b.y))*5.*step(0.,t)*step(t,1.6);s=1.2;if(P.y<.02)P.y=.02;}
 float c=cos(uYaw),n=sin(uYaw);vec3 q=vec3(P.x*c-P.z*n,P.y-.80,P.x*n+P.z*c-3.25);if(q.z>-.2){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}vec2 u=q.xy/-q.z*1.75;u.y-=.045*1.75;u.x+=uShift;gl_Position=vec4(u/vec2(uAsp,1.),0.,1.);float S=s*uPx*9./-q.z;gl_PointSize=max(S,1.5);vS=1.;vC=vec4(mix(vec3(1.,.26,.03),vec3(1.,.66,.26),b.z)*k*min(1.,S*S/2.2),1.);}`);
const fire = {
  cost: .62, ease: .62,
  async build(env) {
    const { g, low } = env, [p, s, sky] = await Promise.all([g.program('火堆', FULL_VS, FIRE), g.program('火星', SPARK_VS, DOT_FS), env.tex('sky')]), n = low ? 420 : 900, r = seeded(400), A = new Float32Array(n * 8); for (let i = 0; i < A.length; i++) A[i] = r(); const m = g.mesh(A, 8, [[0, 4, 0], [1, 4, 4]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, a = 1 - smooth(.26, .44, q), b = smooth(.66, .84, q), F = Math.max(a, b * 1.12), dark = smooth(.40, .52, q) * (1 - smooth(.64, .72, q)), st = (t % 1.9), hit = dark * Math.exp(-st * 7) * (st < 1.6 ? 1 : 0), sh = asp < 1 ? 0 : Math.min(asp * .28, .5);
        g.bind(0, sky.tex); p.use({ ...base, uSky: 0, uFire: F, uEmber: mix(.10, 1, Math.max(F, 1 - smooth(.40, .62, q))), uStrike: hit, uShift: sh }); g.tri(); g.add(); s.use({ uTime: t, uAsp: asp, uPx: v.px, uShift: sh, uFire: F * F, uStrikeT: dark > .3 ? st : -1, uYaw: -v.ptr[0] * .10 }); m.points(); g.solid();
        return { bloom: .60, spread: .9, streak: .05, exposure: 1.0, vignette: .8, ca: .015 };
      }, free() { m.free(); }
    };
  }
};

/* ── 沙丘：同一片地形，換光線就是雷夜，或四光年外的黃昏 ── */
const DUNE = FS(`uniform vec4 uBolt;uniform vec3 uSunD;uniform float uMode,uFlash,uSeed,uSnap,uDrift;
float du(vec2 p){vec2 q=p;q.x+=1.4*vn(p*.16+3.);float a=1.-abs(sin(q.x*.42+vn(p*.11)*3.6+p.y*.10)),b=1.-abs(sin(q.x*.95+p.y*.33+vn(p*.31+9.)*2.6));return pow(a,1.5)*1.55+pow(b,1.7)*.42+vn(p*.10)*1.1;}
float hi(vec2 p){return du(p)+.010*vn(p*9.);}
/* 閃電：從雲底往下，一路分岔的折線 */
float bolt(vec2 p,float x0,float sd,float top,float bot,out float gl){float y=sat((top-p.y)/(top-bot)),w=0.,a=.16,f=2.3;for(int i=0;i<6;i++){w+=a*(vn(vec2((top-p.y)*f+sd*13.,sd+float(i)*5.))-.5)*2.;a*=.56;f*=2.15;}
 float in1=step(p.y,top)*step(bot,p.y),d=abs(p.x-x0-w*smoothstep(0.,.10,y)*(.5+y));float c=in1*(.0012/(d*d+.0000035)*.0045+exp(-d*24.)*.30);gl=in1*exp(-d*3.6)*.22;
 for(int k=0;k<5;k++){float s=.16+.15*float(k)+.05*h11(sd+float(k)),yy=y-s,l=.12+.28*h11(sd*3.+float(k));if(yy<0.||yy>l)continue;float dir=h11(sd*7.+float(k))<.5?-1.:1.,w2=0.;a=.09;f=5.;for(int i=0;i<4;i++){w2+=a*(vn(vec2((top-p.y)*f+float(k)*7.,sd*3.+float(i)))-.5)*2.;a*=.55;f*=2.1;}float yq=top-s*(top-bot),wm=0.;a=.16;f=2.3;for(int i=0;i<6;i++){wm+=a*(vn(vec2((top-yq)*f+sd*13.,sd+float(i)*5.))-.5)*2.;a*=.56;f*=2.15;}
  float e=abs(p.x-x0-wm*(.5+s)-dir*yy*(1.1+.9*h11(sd+float(k)*2.))*(top-bot)*.7-w2*smoothstep(0.,.05,yy));c+=in1*(1.-yy/l)*(.0012/(e*e+.0000050)*.0016+exp(-e*40.)*.10);}return c;}
vec3 stormSky(vec3 d,vec2 s){float y=max(d.y,0.);vec2 u=d.xz/(d.y+.16)*.34;float n=fbm2(u*1.6+vec2(uTime*.012,0.)),m=fbm2(u*4.2+n*2.+vec2(uTime*.03,0.));float cl=smoothstep(.28,.80,n*.65+m*.45);vec3 c=mix(vec3(.012,.018,.050),vec3(.030,.028,.062),cl)*(.4+.9*exp(-y*3.));c=mix(milky(d,-.7,.75,.2,.8)*.35+starDust(d,.06)*.5,c,sat(cl*1.3+.18)*smoothstep(.0,.05,y+.03));c+=vec3(.34,.12,.05)*exp(-y*11.)*.16;
 float dx=s.x-uBolt.x;c+=(vec3(.42,.44,1.)*exp(-dx*dx*1.3)*(.05+.95*m*m*m*2.6)+vec3(.62,.60,1.)*exp(-dx*dx*9.)*exp(-sq(s.y-uBolt.y)*7.)*.42)*uFlash*smoothstep(.02,.22,y)*.52;return c;}
/* 另一顆恆星的黃昏：一大一小兩個太陽。顏色是想像的 */
vec3 alienSky(vec3 d,float orb){float y=max(d.y,0.);vec3 c=mix(vec3(1.05,.40,.16),vec3(.20,.20,.42),smoothstep(0.,.26,y));c=mix(c,vec3(.018,.034,.110),smoothstep(.16,.72,y));float a=dot(d,uSunD);vec3 s2=normalize(uSunD+vec3(.34,.30,.02));float b=dot(d,s2);
 float n=fbm2(vec2(d.x/(-d.z+.3)*3.,d.y*24.)+vec2(uTime*.008,0.)),bnd=smoothstep(.44,.78,n)*exp(-y*6.);c=mix(c,vec3(1.35,.52,.24),bnd*.45);c+=vec3(1.,.42,.13)*(pow(sat(a),7.)*.40+pow(sat(a),60.)*.55);float ds=acos(clamp(a,-1.,1.));float disc=1.-smoothstep(.078,.081,ds);c=mix(c,vec3(3.4,2.05,.95)*(.72+.28*sqrt(max(1.-sq(ds/.081),0.))),disc*orb);
 float d2=acos(clamp(b,-1.,1.));c+=vec3(1.,.62,.34)*((1.-smoothstep(.0115,.0135,d2))*14.*orb+pow(sat(b),900.)*1.1+pow(sat(b),90.)*.18);c+=(starDust(d,.07)*1.1+milky(d,.4,-.3,2.6,.8)*.35)*smoothstep(.12,.6,y);return c;}
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*sat(dot(q,e)/dot(e,e)))-r;}
void main(){vec2 s=(vUv*2.-1.)*vec2(uAsp,1.);float T=uTime;vec3 ro=vec3(uDrift,0.,0.);ro.y=du(ro.xz)*.35+2.35;vec3 rd=normalize(vec3(s.x,s.y-(uMode>.5?.02:-.06),-1.62));rd.xz*=rot(uPtr.x*.08);bool al=uMode>.5;
 float t=.4,d=0.;bool hit=false;for(int i=0;i<100;i++){vec3 P=ro+rd*t;d=P.y-du(P.xz);if(d<.0016*t){hit=true;break;}t+=max(d*.50,.012);if(t>72.)break;}
 vec3 sk=al?alienSky(rd,1.):stormSky(rd,s),c=sk;vec3 hz=al?mix(vec3(.80,.32,.17),alienSky(normalize(vec3(rd.x,.035,rd.z)),0.),.65):vec3(.030,.026,.050)+vec3(.20,.20,.52)*uFlash*exp(-sq(s.x-uBolt.x)*.8)*.30;
 if(hit){vec3 P=ro+rd*t;float e=.006+t*.0022;vec2 gg=vec2(0.);for(int i=0;i<4;i++){vec2 ax=(i<2?vec2(1.,0.):vec2(0.,1.))*(float(i&1)*2.-1.);gg-=ax*hi(P.xz+ax*e);}vec3 n=normalize(vec3(gg.x,2.*e,gg.y));float w=vn(P.xz*.7)*3.,rp=sin(P.x*10.+P.z*21.+w*6.+vn(P.xz*3.)*2.);n=normalize(n+vec3(.4,0.,.9)*cos(P.x*10.+P.z*21.+w*6.+vn(P.xz*3.)*2.)*.10*exp(-t*.075));
  vec3 L=al?normalize(uSunD+vec3(0.,.05,0.)):normalize(vec3((uBolt.x)*22.*.62,9.,-24.)-vec3(P.x-ro.x,P.y,P.z));float df=sat(dot(n,L)),sh=1.;{float q=.12;for(int i=0;i<16;i++){vec3 X=P+L*q;float h=X.y-du(X.xz);sh=min(sh,.5+7.*h/q);q+=max(h*.7,.14);if(sh<0.||q>14.)break;}sh=sat(sh);}
  vec3 A=al?vec3(.62,.25,.12):vec3(.46,.28,.155);A*=.86+.14*rp*exp(-t*.10);float sp=step(.9965,h12(floor(P.xz*210./max(t*.35,1.))))*exp(-t*.22);
  if(al)c=A*(vec3(1.,.55,.26)*df*sh*3.4+vec3(.16,.18,.40)*(.55+.45*n.y)*.62+vec3(1.,.40,.14)*pow(sat(1.+dot(rd,n)),4.)*.35)+vec3(1.,.7,.4)*sp*df*sh*1.6;
  else c=A*(vec3(.011,.017,.044)*(.6+.8*n.y)+vec3(.30,.085,.025)*sat(-n.x*.6+n.y*.2)*.05+vec3(.62,.68,1.30)*uFlash*df*sh*2.1/(1.+sq((P.x-ro.x)*.05-uBolt.x*.9)*1.5));c=mix(c,hz,1.-exp(-t*t*(al?.00105:.00085)));}
 // 貼著稜線飛的細沙
 float ds=fbm2(vec2(s.x*2.2-T*.75,s.y*13.+sin(s.x*3.)*1.2))*fbm2(vec2(s.x*5.-T*1.3,s.y*21.));c+=(al?vec3(1.,.46,.20)*.55:vec3(.25,.26,.42)*(.05+uFlash*.9))*smoothstep(.16,.50,ds)*exp(-sq((s.y+.16)*3.8))*.5;
 if(!al){float g,b=bolt(s,uBolt.x,uSeed,uBolt.y+.12,uBolt.z,g);float front=hit&&t<24.?0.:1.;c+=(vec3(.80,.84,1.30)*b*uBolt.w*11.*front+vec3(.40,.40,1.1)*g*uFlash*1.2)*smoothstep(uBolt.y+.16,uBolt.y-.10,s.y);}
 else{// 剪影：先到的探測器，相機架在三腳架上
  vec3 C=vec3(ro.x+1.05,0.,-5.4);C.y=du(C.xz)-.03;float q=3.2,m=1.;for(int i=0;i<40;i++){vec3 P=ro+rd*q-C;float a=cp(P,vec3(0.,1.02,0.),vec3(-.42,0.,.16),.016);a=min(a,cp(P,vec3(0.,1.02,0.),vec3(.40,0.,.20),.016));a=min(a,cp(P,vec3(0.,1.02,0.),vec3(.02,0.,-.44),.016));a=min(a,bx(P-vec3(0.,1.13,0.),vec3(.15,.095,.10))-.012);a=min(a,length((P-vec3(-.02,1.13,-.14)).xz)*0.+cp(P,vec3(0.,1.13,-.09),vec3(0.,1.13,-.24),.062));a=min(a,cp(P,vec3(.10,1.22,0.),vec3(.10,1.52,0.),.006));m=a;if(a<.002||q>9.)break;q+=a;}
  if(m<.004&&(!hit||q<t)){vec3 P=ro+rd*q-C;c=vec3(.016,.012,.020)+vec3(1.,.46,.18)*pow(sat(1.-abs(rd.z)*.2-P.z*2.),3.)*.02;c+=vec3(1.,.55,.25)*smoothstep(-.02,-.10,P.z)*.03;c+=vec3(1.,.12,.06)*exp(-dot(P-vec3(.10,1.52,0.),P-vec3(.10,1.52,0.))*900.)*3.*step(.5,fract(T*.5));}
  c=mix(c,vec3(1.,.96,.90)*1.6,uSnap);}
 o=vec4(max(c,0.),1.);}`, SKY);
const dunes = (mode) => ({
  cost: .55, ease: .5,
  async build(env) {
    const { g } = env, [p, sky] = await Promise.all([g.program('沙丘', FULL_VS, DUNE), env.tex('sky')]); let born = -9, x = .5, seed = 3, next = 1.2, n = 0, was = -1;
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1;
        if (!mode) {
          // 一次一道，至少隔 1.3 秒：不會變成連續閃爍
          const fire = (at) => { born = t; x = at; seed = 1 + (n++ * 7.31) % 40; next = t + 2.3 + (n * 1.7) % 1.9; };
          if (v.steps !== undefined || !v.dt) { born = t - .06; x = tall ? .1 : .62; seed = v.seed ?? 5; } else if (v.click && t - born > 1.3) fire(v.click[0] * asp); else if (t > next || t < born || (t - born > 1.3 && [.02, .34, .68].some((k) => was < k !== q < k))) fire(((n * .618) % 1 - .35) * asp * 1.1);
          was = q;                                                          // 捲到新的一段也會打一道，捲得快的人不會只看到黑夜
        }
        const a = t - born, env2 = a < 0 ? 0 : Math.exp(-a * 5.2) + .42 * Math.exp(-Math.max(a - .17, 0) * 6) * (a > .17 ? 1 : 0), fl = Math.min(env2, 1);
        g.bind(0, sky.tex); p.use({ ...base, uSky: 0, uMode: mode, uBolt: [x, tall ? .62 : .72, -.10, a < .55 ? fl : 0], uFlash: Math.max(fl * .85, mode ? 0 : .20 * Math.max(0, Math.sin(t * 1.3) * Math.sin(t * .71 + 2)) ** 2), uSeed: seed, uSunD: [tall ? -.02 : .20, mix(.105, -.012, smooth(0, 1, q)), -1].map((k, i, z) => k / Math.hypot(...z)), uSnap: mode ? smooth(.52, .55, q) * (1 - smooth(.55, .66, q)) * .55 : 0, uDrift: q * 1.6 + t * .02 }); g.tri();
        return { bloom: mode ? .50 : .55, spread: .9, streak: mode ? .16 : .10, exposure: mode ? .82 : 1.12, vignette: .7, ca: .015 };
      }, free() {}
    };
  }
});
const storm = dunes(0), arrive = dunes(1);
export { fire, storm, arrive };
