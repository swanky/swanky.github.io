/* 1824 年，柏林：一張兵棋桌。
   照 1824 年原書畫的：棋子是鉛做的小長方塊，一邊漆紅、一邊漆藍；第一號骰子沒有點數，三面黑圈、三面白圈；誰躲著、誰看得到，只有裁判全部知道。
   地形、隊伍怎麼走是示意；桌子那一頭的三個人是畫的，小機器人是這篇文章的守衛，1824 年沒有它。一格長度＝10 公分 */
import { FULL_VS, clamp, mix, smooth, seeded } from '../../universe/gl.js';
import { FS, VS, DOT_FS } from '../../universe/glsl.js';
import { track, ink } from './film.js';
import { corners } from './quad.js';

const C0 = [-6.9, -4.3], C1 = [5.0, -3.5], BR = .93;                                       // 兩支蠟燭、橋的位置
const RZ = (x) => -.35 + .35 * Math.sin(x * .55 + .5) + .12 * Math.sin(x * 1.6 + 1);      // 河的中線

/* ---------- 共用：鏡頭、燈光 ---------- */
const CAM = `uniform vec3 uRo;uniform mat3 uCam;uniform float uFoc,uF,uAp;uniform vec2 uOff;uniform vec4 uL[3];
const vec3 WARM=vec3(1.,.50,.175),MOON=vec3(.16,.34,1.);
float fall(float q){return 1./(.55+q*.20);}
vec3 lamp(vec3 P,vec3 n,vec3 V,vec3 b,float sp,float gl){vec3 c=b*(vec3(.010,.016,.044)+MOON*.13*sat(dot(n,normalize(vec3(-.8,.5,-.35)))));for(int i=0;i<3;i++){vec3 l=uL[i].xyz-P;float q=dot(l,l);l*=inversesqrt(q);float k=uL[i].w*fall(q);c+=b*WARM*k*sat(dot(n,l))+WARM*k*sp*pow(sat(dot(n,normalize(l-V))),gl);}return c;}
/* 鏡頭有大小：從鏡頭上的一點出發，穿過對焦面上的同一點，前後就會糊 */
void ray(vec2 s,vec2 d,out vec3 ro,out vec3 rd){vec3 a=vec3(d*uAp,0.),f=vec3((s-uOff)/uFoc,-1.)*uF;ro=uRo+uCam*a;rd=uCam*normalize(f-a);}
vec2 disc(int i,float n,float j){float a=float(i)*2.39996+j;return vec2(cos(a),sin(a))*sqrt((float(i)+.5)/n);}
float deep(vec3 P){return dot(P-uRo,-uCam[2]);}
float blur(float z){return uAp*abs(z-uF)/uF;}
`;

/* ---------- 房間、桌子、地圖、蠟燭、桌子那一頭的三個人 ---------- */
const SCENE = FS(`uniform sampler2D uMap,uWho;uniform vec4 uMan;uniform vec3 uLit;uniform float uHalo,uFl0,uFl1,uSeen;
vec3 wood(vec2 p){float g=vn(vec2(p.x*.9+fbm2(p*.5)*1.6,p.y*9.)),f=vn(vec2(p.x*5.,p.y*46.));return mix(vec3(.040,.015,.0065),vec3(.118,.048,.019),g*.75+f*.25);}
/* 燭台的半徑，從底座到蠟燭頂端 */
float prof(float y){float r=y<.09?.56:y<.27?mix(.52,.085,smoothstep(.09,.27,y)):.064;r=max(r,.150*sqrt(max(0.,1.-sq((y-.54)/.075))));r=max(r,.112*sqrt(max(0.,1.-sq((y-.93)/.055))));if(y>1.20&&y<1.255)r=.31;else if(y>=1.255&&y<1.44)r=.158;else if(y>=1.44)r=.112;return y>2.58||y<0.?0.:r;}
vec3 stick(vec3 ro,vec3 rd,vec2 at,float fl,float seed,vec3 back,float tb){vec2 a=rd.xz,q=at-ro.xz;float L=length(a),t0=dot(q,a)/(L*L);if(t0<.1)return back;float b=(q.x*a.y-q.y*a.x)/L;if(abs(b)>3.2)return back;vec3 P=ro+rd*t0;float z=deep(P),cw=blur(z)+.006,y=P.y,t=t0,r=0.;
 if(t0<tb){for(int i=0;i<3;i++){r=(prof(y-cw*.6)+prof(y)+prof(y+cw*.6))/3.;t=abs(b)<r?t0-sqrt(r*r-b*b)/L:t0;y=ro.y+rd.y*t;}
  float al=smoothstep(r+cw,r-cw,abs(b))*step(.0001,r);if(al>0.){P=ro+rd*t;float nx=clamp(-b/max(r,.01),-1.,1.);vec3 n=normalize(vec3(a.y,0.,-a.x)/L*nx+vec3(-a.x,0.,-a.y)/L*sqrt(max(0.,1.-nx*nx))+vec3(0.,clamp((prof(y-.03)-prof(y+.03))*6.,-1.4,1.4),0.));
   vec3 k;if(y<1.44){vec3 br=vec3(.60,.36,.105),e=reflect(rd,n);k=lamp(P,n,rd,br*.30,.55,34.)*1.3+br*(WARM*(.55*smoothstep(.1,.9,e.y)+.30*smoothstep(.55,1.,abs(e.x)))+MOON*.10*smoothstep(.3,.9,-e.x));}
   else k=lamp(P,n,rd,vec3(.62,.54,.40)*.6,.05,20.)+vec3(1.,.44,.13)*(exp((y-2.58)*2.3)*2.4+.10)*fl;back=mix(back,k,al);}}
 // 火焰：往上收尖，底下帶一點藍；失焦時變成一顆光球
 if(t0<tb+.5){float yy=ro.y+rd.y*t0-2.615,sw=(N3(vec3(uTime*.30,seed,.3)).r-.5)*.30+(N3(vec3(uTime*.9,seed,.7)).a-.5)*.06,f=yy/.50,x=b+sw*sat(f)*sat(f)*.55,w=.088*sqrt(sat(f*2.4))*pow(sat(1.-f),.66),co=smoothstep(w+cw+.012,max(w-cw-.030,0.),abs(x))*step(0.,f)*step(f,1.);
  vec3 h=mix(vec3(1.,.34,.05),vec3(1.,.74,.34),smoothstep(0.,.07,w-abs(x)))*(1.-.55*smoothstep(.16,.0,f));h=mix(h,vec3(.05,.14,.75),smoothstep(.20,.02,f)*.8);float far=sat((cw-.05)/.16),bo=smoothstep(cw+.075,cw*.86,length(vec2(b,(yy-.22)*.86)))*.020/(cw*cw+.016);
  back+=h*co*13.*fl*(1.-far)+vec3(1.,.50,.16)*bo*7.*fl*far;float g=dot(vec2(b,yy-.2),vec2(b,yy-.2));back+=vec3(1.,.42,.12)*fl*(.030/(g+.10)+.020*exp(-g*.35));}
 return back;}
float seg(float d,float s){return smoothstep(s,-s,d);}
vec3 room(vec3 ro,vec3 rd){float t=(-17.-ro.z)/min(rd.z,-1e-3);vec3 P=ro+rd*t;float s=blur(deep(P))*.55+.10;vec3 c=vec3(.0042,.0052,.0115)*(.5+.9*fbm2(P.xy*.35));
 vec2 w=P.xy-vec2(-11.2,7.4);float in1=seg(max(abs(w.x)-2.5,abs(w.y)-4.6),s),bar=max(seg(abs(w.x)-.13,s*.8),max(seg(abs(w.y-1.5)-.11,s*.8),seg(abs(w.y+1.6)-.11,s*.8)));c+=vec3(.015,.040,.150)*in1*(1.-.85*bar)*(1.1+.5*w.y/4.6);c+=vec3(.006,.016,.060)*exp(-length(w)*.22);
 c+=vec3(.060,.022,.006)*(uFl1*exp(-sq((P.x-9.5)*.16)-sq((P.y-3.)*.20))+uFl0*.7*exp(-sq((P.x+12.)*.16)-sq((P.y-3.)*.22)));
 /* 三個人：一張畫立在桌子後面。左邊紅軍、中間裁判、右邊藍軍，燈一個一個照過去（uLit） */
 float tw=(uMan.z-ro.z)/min(rd.z,-1e-3);vec3 W=ro+rd*tw;vec2 u=vec2((W.x-uMan.x)/uMan.w+.52,1.-(W.y-uMan.y)/(uMan.w*.5755));float zw=deep(W),sw=blur(zw)/uMan.w;
 if(u.x>-.02&&u.x<1.02&&u.y>-.02&&u.y<1.3){vec3 k=vec3(0.);float lo=log2(max(1.,3072.*zw/(uRes.y*uFoc*uMan.w)));if(sw*1536.<.8)k=textureLod(uWho,clamp(u,.001,.999),lo).rgb;else{float j=ign(gl_FragCoord.xy)*TAU;lo=max(lo,log2(sw*1536.*.62));for(int i=0;i<14;i++)k+=textureLod(uWho,clamp(u+disc(i,14.,j)*sw*vec2(1.,1.7376),.001,.999),lo).rgb/14.;}
  float l=smoothstep(.37,.30,u.x),r=smoothstep(.67,.73,u.x),e=smoothstep(.0,.07,u.x)*smoothstep(1.,.95,u.x)*smoothstep(-.01,.11,u.y);c=mix(c,k*(uLit.x*l*(.30+.78*uFl0)+uLit.z*r*(.30+.78*uFl1)+uLit.y*(1.-l)*(1.-r)*(.30+.78*uFl1)),e);}
 vec2 hl=vec2(u.x-.514,(u.y-.077)*.5755);c+=vec3(1.,.47,.10)*uHalo*(.34*exp(-dot(hl,hl)*130.)+.10*exp(-dot(hl,hl)*22.));return c;}
void main(){vec2 s=(vUv*2.-1.)*vec2(uAsp,1.);vec3 ro,rd;ray(s,vec2(0.),ro,rd);float tP=rd.y<-1e-4?-ro.y/rd.y:1e5;vec3 P=ro+rd*min(tP,400.);float z=deep(P),cw=blur(z),ed=rd.y<-1e-4?smoothstep(-cw-.02,cw+.02,P.z+5.75):0.;vec3 c=vec3(0.);
 if(ed<1.)c=room(ro,rd);
 if(ed>0.){vec3 a,b;float e=2./uRes.y;ray(s+vec2(e,0.),vec2(0.),a,b);vec2 gx=((a+b*(-a.y/min(b.y,-1e-4))).xz-P.xz)/vec2(16.,10.);ray(s-vec2(0.,e),vec2(0.),a,b);vec2 gy=((a+b*(-a.y/min(b.y,-1e-4))).xz-P.xz)/vec2(16.,10.);float bp=cw*uFoc/z*uRes.y*.5,in1=0.;vec3 al=vec3(0.);
  if(bp<.7){vec2 m=step(abs(P.xz),vec2(8.,5.));in1=m.x*m.y;al=textureGrad(uMap,P.xz/vec2(16.,10.)+.5,gx,gy).rgb*in1;}
  else{float j=ign(gl_FragCoord.xy+floor(uTime*24.)*3.7)*TAU,k=max(1.,bp*.62);gx*=k;gy*=k;for(int i=0;i<12;i++){ray(s,disc(i,12.,j),a,b);vec2 Q=(a+b*(-a.y/min(b.y,-1e-4))).xz,m=step(abs(Q),vec2(8.,5.));in1+=m.x*m.y/12.;al+=textureGrad(uMap,Q/vec2(16.,10.)+.5,gx,gy).rgb*m.x*m.y/12.;}}
  al=al*al*vec3(.74,.70,.62);vec2 q=abs(P.xz)-vec2(8.,5.);float od=length(max(q,0.));vec3 w=wood(P.xz)*(.30+.70*smoothstep(.02,.45,od));vec3 n=vec3(0.,1.,0.);float fd=min(min(abs(P.x-4.),abs(P.x+4.)),min(abs(P.x),abs(P.z)));
  if(in1>0.){n.x+=(vn(P.xz*vec2(1.1,.8))-.5)*.16+(vn(P.xz*34.)-.5)*.07;n.z+=(vn(P.xz*vec2(.8,1.2)+9.)-.5)*.16+(vn(P.xz*34.+5.)-.5)*.07;float cx=P.x-4.*floor(P.x/4.+.5);n.x+=sign(cx)*exp(-abs(cx)*16.)*.22;n.z+=sign(P.z)*exp(-abs(P.z)*16.)*.16;n=normalize(n);}
  vec3 t=lamp(P,n,rd,mix(w,al,in1),mix(.26,.012,in1),mix(70.,9.,in1));{vec2 h=(P.xz-vec2(3.36,-2.20))*vec2(.62,1.25);t+=al*vec3(1.,.50,.10)*uSeen*2.7*exp(-dot(h,h)*2.0);}
  float k0=length(P.xz-vec2(${C0})),k1=length(P.xz-vec2(${C1}));t*=mix(.16,1.,smoothstep(.50,.50+.42,k0))*mix(.16,1.,smoothstep(.50,.50+.42,k1));t*=mix(.30,1.,smoothstep(-5.75,-4.9,P.z));c=mix(c,t,ed);}
 float tb=ed>.5?tP:1e4;c=stick(ro,rd,vec2(${C0}),uFl0,.13,c,tb);c=stick(ro,rd,vec2(${C1}),uFl1,.61,c,tb);
 o=vec4(max(c,0.),1.);}`, CAM);

/* ---------- 棋子：每顆一個小方框，框裡自己算光線打到哪一面，邊緣和失焦都乾淨 ---------- */
const BOX_VS = VS(`layout(location=0) in vec4 a0;layout(location=1) in vec4 a1;layout(location=7) in vec2 aK;uniform vec3 uRo;uniform mat3 uCam;uniform float uFoc,uF,uAp,uAsp;uniform vec2 uOff,uRes;flat out vec4 vA,vB;out vec2 vS;
void main(){vA=a0;vB=a1;vec2 lo=vec2(1e5),hi=vec2(-1e5);float zc=0.,c=cos(a0.w),s=sin(a0.w);for(int i=0;i<8;i++){vec3 k=(vec3(float(i&1),float((i>>1)&1),float(i>>2))*2.-1.)*a1.xyz;k=vec3(c*k.x-s*k.z,k.y,s*k.x+c*k.z)+a0.xyz;vec3 q=transpose(uCam)*(k-uRo);float z=max(-q.z,.12);vec2 p=q.xy/z*uFoc+uOff;lo=min(lo,p);hi=max(hi,p);zc+=z*.125;}
 float b=uAp*uFoc*abs(1./uF-1./zc)*1.05+4./uRes.y;lo-=b;hi+=b;vS=mix(lo,hi,aK);gl_Position=zc<.3?vec4(2.,2.,0.,1.):vec4(vS.x/uAsp,vS.y,0.,1.);}`);
const SLAB = `/* 光線和方塊：回傳進去、出來的距離，n 是打到的那一面 */
vec2 slab(vec3 ro,vec3 rd,vec3 h,out vec3 n){vec3 m=1./(rd+vec3(1e-7)),k=abs(m)*h,a=-m*ro-k,b=-m*ro+k;n=-sign(rd)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz);return vec2(max(max(a.x,a.y),a.z),min(min(b.x,b.y),b.z));}
`;
const BOX = FS(`flat in vec4 vA,vB;in vec2 vS;uniform vec2 uCue;uniform float uSeen;
vec3 paint(vec3 L,vec3 nr,vec3 N0,vec3 rd,vec3 W,float code){float gh=step(7.5,code);code-=gh*8.;float kind=floor(code*.5),side=code-kind*2.,cue=side<.5?uCue.x:uCue.y;vec3 h=vB.xyz,e=h-abs(L);float ed=abs(nr.y)>.5?min(e.x,e.z):abs(nr.x)>.5?min(e.y,e.z):min(e.x,e.y),no=vn(vec2(L.x*46.+L.y*17.,L.z*46.-L.y*23.)+vA.xz*7.)*.6+vn(vec2(L.x*120.+L.y*61.,L.z*120.+L.y*83.)+vA.zx*9.)*.4;
 if(gh>.5)return vec3(1.,.47,.075)*(.16+1.75*smoothstep(.026,.003,ed)+.35*pow(1.-abs(dot(N0,rd)),2.));
 vec3 red=vec3(.50,.018,.016),blu=vec3(.016,.085,.50),cr=vec3(.66,.58,.42),b=side<.5?red:blu,own=b;
 if(nr.y>.5){vec2 q=L.xz/h.xz;float m=0.;if(kind<.5)m=smoothstep(.13,.07,abs(q.y-.0))*step(abs(q.x),.74);else if(kind<1.5)m=smoothstep(-.06,.06,q.x*.9+q.y*.9);else m=max(smoothstep(.16,.10,length((L.xz-vec2(h.x*.42,0.))/h.z*.5)),smoothstep(.16,.10,length((L.xz+vec2(h.x*.42,0.))/h.z*.5)));b=mix(b,cr,m*(.80+.2*no));}
 b*=.72+.5*no;float wear=smoothstep(.017,.003,ed-.014*(no-.35));vec3 lead=vec3(.24,.25,.27)*(.6+.8*no);b=mix(b,lead,wear*.72);vec3 bev=vec3(smoothstep(.014,0.,e.x),smoothstep(.014,0.,e.y),smoothstep(.014,0.,e.z))*sign(L)*.85,n=normalize(nr+bev);float c=cos(vA.w),s=sin(vA.w);n=vec3(c*n.x-s*n.z,n.y,s*n.x+c*n.z);
 float ao=.42+.58*smoothstep(0.,.07,W.y);vec3 k=lamp(W,n,rd,b*(1.+cue*1.1),mix(.10,.34,wear),mix(26.,48.,wear))*ao;return k*(1.-.35*cue*wear)+own*cue*(.50+.9*smoothstep(.030,.002,ed));}
void main(){vec4 acc=vec4(0.);float j=ign(gl_FragCoord.xy+floor(uTime*24.)*3.7)*TAU,c=cos(vA.w),s=sin(vA.w);vec3 n;for(int i=0;i<NS;i++){vec2 px=(vec2(h11(float(i)*1.7+.3),h11(float(i)*2.9+.8))-.5)*2.6/uRes.y;vec3 ro,rd;ray(vS+px,disc(i,float(NS),j),ro,rd);vec3 a=ro-vA.xyz,b=rd;a=vec3(c*a.x+s*a.z,a.y,-s*a.x+c*a.z);b=vec3(c*b.x+s*b.z,b.y,-s*b.x+c*b.z);vec2 t=slab(a,b,vB.xyz,n);if(t.x>t.y||t.x<0.)continue;vec3 N0=vec3(c*n.x-s*n.z,n.y,s*n.x+c*n.z);acc+=vec4(paint(a+b*t.x,n,N0,rd,ro+rd*t.x,vB.w),1.);}
 acc/=float(NS);if(vB.w>7.5){acc.rgb*=uSeen*2.1;acc.a*=.55*uSeen;}o=acc;}`, CAM + SLAB);

/* ---------- 影子：一顆棋子、一盞燈，各算一塊；越遠越淡、越糊 ---------- */
const SHADE_VS = VS(`layout(location=0) in vec4 a0;layout(location=1) in vec4 a1;layout(location=7) in vec2 aK;uniform vec3 uRo;uniform mat3 uCam;uniform float uFoc,uF,uAp,uAsp;uniform vec2 uOff;uniform vec3 uS;flat out vec4 vA,vB;
void main(){vA=a0;vB=a1;vec2 d=a0.xz-uS.xz;float D=length(d),H=a0.y+a1.y,r=length(a1.xz),L=H*(D+r)/max(uS.y-.28-H,.3);d/=D;vec2 k=aK,q;float z=dot(vec3(a0.x,0.,a0.z)-uRo,-uCam[2]),b=uAp*abs(z-uF)/uF*1.3+.10;q=a0.xz+d*mix(-r-b,r+L+b,k.x)+vec2(-d.y,d.x)*(r+b+L*.06)*(k.y*2.-1.);vec3 v=transpose(uCam)*(vec3(q.x,0.,q.y)-uRo);gl_Position=a1.w>7.5?vec4(2.,2.,0.,1.):vec4((v.x*uFoc+uOff.x*-v.z)/uAsp,v.y*uFoc+uOff.y*-v.z,0.,-v.z);}`);
const SHADE = FS(`flat in vec4 vA,vB;uniform vec3 uS;uniform float uI,uAo;
void main(){vec2 s=(gl_FragCoord.xy/uRes*2.-1.)*vec2(uAsp,1.);float j=ign(gl_FragCoord.xy+floor(uTime*24.)*3.7)*TAU,c=cos(vA.w),q=sin(vA.w),sh=0.,ao=0.;vec3 n,P0=vec3(0.);for(int i=0;i<NS;i++){vec3 ro,rd;ray(s,disc(i,float(NS),j),ro,rd);if(rd.y>-1e-4)continue;vec3 P=ro+rd*(-ro.y/rd.y);if(i==0)P0=P;float a=float(i)*2.4+j;vec3 l=uS+vec3(cos(a)*.06,(h11(float(i)*3.1+j)-.5)*.46,sin(a)*.06)-P,p=P-vA.xyz;p=vec3(c*p.x+q*p.z,p.y,-q*p.x+c*p.z);l=vec3(c*l.x+q*l.z,l.y,-q*l.x+c*l.z);vec2 t=slab(p,l,vB.xyz,n);sh+=step(max(t.x,0.),t.y)*step(0.,t.y);float d=length(max(abs(p.xz)-vB.xz,0.));ao+=exp(-d*26.)*smoothstep(.5,.0,vA.y-vB.y);}
 sh/=float(NS);ao/=float(NS);float tot=.05,me=0.;for(int i=0;i<3;i++){vec3 l=uL[i].xyz-P0;float r=dot(l,l),k=uL[i].w*fall(r)*sat(l.y*inversesqrt(r));tot+=k;if(float(i)==uI)me=k;}
 vec3 f=1.-sh*me/tot*vec3(.90,.93,.97);f*=1.-ao*.62*uAo;o=vec4(f,1.);}`, CAM + SLAB);

/* ---------- 骰子 ---------- */
const DIE = FS(`flat in vec4 vA,vB;in vec2 vS;uniform mat3 uDR;uniform sampler2D uPip;
float sd(vec3 p){vec3 q=abs(p)-(vB.x-.034);return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.034;}
void main(){vec4 acc=vec4(0.);float j=ign(gl_FragCoord.xy+floor(uTime*24.)*3.7)*TAU;mat3 T=transpose(uDR);for(int i=0;i<NS;i++){vec2 px=(vec2(h11(float(i)*1.7+.3),h11(float(i)*2.9+.8))-.5)*2.6/uRes.y;vec3 ro,rd;ray(vS+px,disc(i,float(NS),j),ro,rd);vec3 a=T*(ro-vA.xyz),b=T*rd;float t=max(0.,dot(-a,b)-.42),d=1.;for(int k=0;k<20;k++){d=sd(a+b*t);if(d<.0008||t>40.)break;t+=d;}if(d>.006)continue;vec3 L=a+b*t,q=abs(L)-(vB.x-.034),n=normalize(max(q,0.)*sign(L)+1e-5),m=abs(L);
  float f;vec2 u;if(m.y>m.x&&m.y>m.z){f=L.y>0.?0.:1.;u=vec2(L.x,L.z*sign(L.y));}else if(m.x>m.z){f=L.x>0.?2.:3.;u=vec2(-L.z*sign(L.x),-L.y);}else{f=L.z>0.?4.:5.;u=vec2(L.x*sign(L.z),-L.y);}
  u=u/vB.x*.5+.5;vec3 k=textureLod(uPip,(vec2(mod(f,3.),floor(f/3.))+clamp(u,.01,.99))/vec2(3.,2.),max(0.,log2(3.2*256./(vB.x*2.*uFoc/uF*uRes.y*.5)))).rgb;float no=vn(L.xy*60.)*.5+vn(L.yz*60.+3.)*.5,rim=smoothstep(.030,.0,vB.x-max(m.x,max(min(m.x,m.y),min(m.y,m.z))));
  vec3 al=vec3(.70,.60,.42)*(.86+.24*no)*k*k;vec3 W=ro+rd*t,N=uDR*n;float ao=.40+.60*smoothstep(0.,.16,W.y);acc+=vec4(lamp(W,N,rd,al,.16,44.)*ao,1.);}
 o=acc/float(NS);}`, CAM);

/* ---------- 空氣裡的灰塵 ---------- */
const DUST = VS(`layout(location=0) in vec4 a;uniform vec3 uRo;uniform mat3 uCam;uniform float uFoc,uF,uAp,uAsp,uTime,uPx;uniform vec2 uOff;uniform vec4 uL[3];out vec4 vC;out float vS;
void main(){vec3 P=a.xyz;P.x+=sin(uTime*.11+a.w*40.)*.5;P.y=.15+mod(a.y+uTime*(.020+.03*a.w),4.2);P.z+=cos(uTime*.09+a.w*23.)*.4;vec3 q=transpose(uCam)*(P-uRo);float z=-q.z;vec2 s=q.xy/max(z,.1)*uFoc+uOff;gl_Position=z<.5?vec4(2.,2.,0.,1.):vec4(s.x/uAsp,s.y,0.,1.);float b=uAp*uFoc*abs(1./uF-1./z)*900.;vS=clamp(1.5+b*.55,1.5,26.)*uPx;gl_PointSize=vS;float k=0.;for(int i=0;i<2;i++){vec3 l=uL[i].xyz-P;k+=uL[i].w/(1.+dot(l,l)*.9);}vC=vec4(vec3(1.,.54,.22)*k*(.25+.75*a.w)*.055/(1.+b*b*.030),1.);}`);

/* ---------- 地圖：用畫布畫一次。鵝毛筆的短線是山，越陡越密 ---------- */
const WOODS = [[3.35, -1.55, .95, .42], [-4.1, -.95, .8, .5], [-2.9, 2.5, .9, .45], [5.9, 1.0, .7, .55], [-1.6, -3.3, .8, .4]];
const HILLS = [[-5.0, 1.9, 1.7, 1.25, 1], [-5.4, -2.5, 1.5, 1.0, 2], [1.1, 3.55, 1.7, .78, 3], [-.1, -3.75, 1.5, .72, 4], [3.3, -3.75, 1.45, .7, 5], [6.3, -1.2, 1.05, .95, 6], [-2.2, 3.9, 1.2, .62, 7]];
const ROAD = [[-.15, 5], [.1, 3.0], [.35, 1.9], [.78, .9], [BR, .2], [BR, RZ(BR)], [BR, -.8], [.62, -1.35], [.05, -1.95], [-.55, -2.6], [-1.9, -3.9], [-2.6, -5]];
const spline = (P, n) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } } o.push(P.at(-1)); return o; };
const LANE = spline(ROAD, 14);

async function drawMap(env) {
  const { g, low } = env, { gl } = g, W = low ? 2048 : 4096, H = W * .625, c = document.createElement('canvas'); c.width = W; c.height = H; await document.fonts?.ready;
  const x = c.getContext('2d'), R = seeded(1824), k = W / 16, A = (v) => `rgba(44,30,18,${v})`; x.setTransform(k, 0, 0, k, W / 2, H / 2); x.lineCap = 'round'; x.lineJoin = 'round';
  const line = (P, w, s) => { x.lineWidth = w; x.strokeStyle = s; x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); }, blob = (a, b, r, col, al) => { const q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, `rgba(${col},${al})`); q.addColorStop(1, `rgba(${col},0)`); x.fillStyle = q; x.fillRect(a - r, b - r, r * 2, r * 2); };
  x.fillStyle = '#e2d2a8'; x.fillRect(-8, -5, 16, 10); for (let i = 0; i < 70; i++) blob(R() * 16 - 8, R() * 10 - 5, .5 + R() * 2.2, i % 3 ? '176,140,82' : '246,234,200', .05 + R() * .09); await g.rest();
  // 田：一塊一塊淡彩，加上犁溝
  for (let i = 0; i < 46; i++) { const a = R() * 14 - 7, b = R() * 8.6 - 4.3, w = .35 + R() * .5, h = .22 + R() * .32; if (Math.abs(b - RZ(a)) < .55) continue; x.save(); x.translate(a, b); x.rotate((R() - .5) * 1.1); x.fillStyle = ['rgba(150,164,98,.20)', 'rgba(206,174,92,.22)', 'rgba(170,140,90,.14)'][i % 3]; x.fillRect(-w, -h, w * 2, h * 2); x.setLineDash([.012, .030]); for (let y = -h + .05; y < h; y += .065) line([[-w + .04, y], [w - .04, y]], .009, A(.34)); x.setLineDash([]); x.restore(); }
  await g.rest();
  // 山：一圈一圈往下的短線
  for (const [hx, hy, rx, ry, sd] of HILLS) {
    const q = seeded(sd * 97), pa = q() * 6, pb = q() * 6, form = (t) => 1 + .15 * Math.sin(2 * t + pa) + .10 * Math.sin(3 * t + pb) + .05 * Math.sin(5 * t + pa * 2), at = (t, r) => [hx + Math.cos(t) * rx * r * form(t), hy + Math.sin(t) * ry * r * form(t)];
    blob(hx + .3, hy + .25, Math.max(rx, ry) * 1.25, '96,70,40', .26); blob(hx - .22, hy - .2, rx * .55, '250,238,206', .40);
    for (let j = 0; j < 10; j++) { const a = .17 + j * .083, steep = Math.sin((j + 1) / 11 * Math.PI), n = Math.round((rx + ry) * Math.PI * a / (.0275 - .0105 * steep)); x.strokeStyle = A(.44 + .30 * steep); for (let i = 0; i < n; i++) { const t = (i + (q() - .5) * .9) / n * Math.PI * 2, sun = .62 + .50 * Math.sin(t + .6), s = a + (q() - .5) * .050, u = at(t, s), v = at(t + .010, s + .070 + q() * .055); x.lineWidth = (.0042 + .0078 * steep) * sun; x.beginPath(); x.moveTo(...u); x.lineTo(...v); x.stroke(); } await g.rest(); }
  }
  // 河：沿著岸畫平行的水紋
  const RV = Array.from({ length: 161 }, (_, i) => { const a = -8 + i * .1; return [a, RZ(a)]; }); line(RV, .60, 'rgba(120,150,150,.20)'); line(RV, .50, A(.85)); line(RV, .478, '#8fa9a6'); [.42, .35, .28, .20, .11].forEach((w, i) => { line(RV, w, `rgba(52,92,106,${.62 - i * .07})`); line(RV, w - .013, i % 2 ? '#86a2a1' : '#93adaa'); });
  const ST = Array.from({ length: 40 }, (_, i) => [-3.3 + i * .05 + Math.sin(i * .5) * .10, 5 - i * (5 - RZ(-1.6) - .2) / 39]); line(ST, .052, A(.7)); line(ST, .034, '#8fa9a6'); await g.rest();
  // 路
  const side = spline([[-8, 1.05], [-5.6, .75], [-3.2, .62], [-.9, 1.15], [.52, 1.45], [2.4, 1.75], [5.0, 1.45], [8, 2.0]], 12), far = spline([[-8, -1.5], [-4.8, -1.75], [-2.0, -1.72], [.05, -1.95], [2.6, -2.75], [5.4, -2.35], [8, -2.9]], 12); for (const P of [side, far, LANE]) { line(P, .072, A(.86)); line(P, .050, '#e6d8b2'); }
  for (const P of [LANE, side]) P.forEach(([a, b], i) => { if (i % 2 || i > P.length - 2 || Math.abs(b - RZ(a)) < .5) return; const [m, n] = P[i + 1], l = Math.hypot(m - a, n - b) || 1; for (const s of [-1, 1]) { x.fillStyle = A(.62); x.beginPath(); x.arc(a - (n - b) / l * .075 * s, b + (m - a) / l * .075 * s, .0135, 0, 7); x.fill(); } });
  // 橋
  x.save(); x.translate(BR, RZ(BR)); x.rotate(.03); x.fillStyle = '#d9c391'; x.fillRect(-.062, -.33, .124, .66); for (let y = -.31; y < .32; y += .034) line([[-.058, y], [.058, y]], .006, A(.55)); for (const s of [-1, 1]) { line([[s * .066, -.34], [s * .066, .34]], .017, A(.95)); line([[s * .066, -.34], [s * .105, -.40]], .014, A(.9)); line([[s * .066, .34], [s * .105, .40]], .014, A(.9)); } x.restore();
  // 樹林：一棵一棵的小圈
  for (const [a, b, rx, ry] of WOODS) { blob(a, b, rx * 1.15, '104,122,72', .55); for (let i = 0; i < rx * ry * 620; i++) { const t = R() * 6.283, r = Math.sqrt(R()), u = a + Math.cos(t) * rx * r * (1 + .12 * Math.sin(t * 5)), v = b + Math.sin(t) * ry * r * (1 + .12 * Math.sin(t * 4)), z = .020 + R() * .014; x.fillStyle = `rgba(${64 + R() * 30 | 0},${84 + R() * 24 | 0},50,.86)`; x.beginPath(); x.arc(u, v, z, 0, 7); x.fill(); x.strokeStyle = A(.72); x.lineWidth = .0072; x.beginPath(); x.arc(u, v, z, -.4, 2.7); x.stroke(); x.fillStyle = A(.38); x.beginPath(); x.ellipse(u + z * .7, v + z * .8, z * .8, z * .32, .5, 0, 7); x.fill(); if (!(i % 60)) await g.rest(); } }
  // 村子
  const houses = (a, b, n, s) => { for (let i = 0; i < n; i++) { const t = R() * 6.283, r = .10 + R() * s; x.save(); x.translate(a + Math.cos(t) * r, b + Math.sin(t) * r * .7); x.rotate(R() * 3); x.fillStyle = 'rgba(168,52,40,.88)'; x.fillRect(-.042, -.024, .084, .048); x.lineWidth = .006; x.strokeStyle = A(.9); x.strokeRect(-.042, -.024, .084, .048); x.restore(); } x.fillStyle = A(.92); x.fillRect(a - .035, b - .022, .07, .044); line([[a, b - .03], [a, b - .115]], .010, A(.95)); line([[a - .026, b - .088], [a + .026, b - .088]], .010, A(.95)); };
  houses(-.62, -2.42, 15, .36); houses(1.0, 1.95, 11, .28); houses(-3.5, .98, 10, .26); houses(5.0, 1.78, 9, .24); houses(-6.4, -1.1, 8, .24); await g.rest();
  // 右下角：這套棋的名字、年份、比例尺（原書：一個十進位寸等於四百步）
  const tx = 4.55, ty = 3.45; blob(tx, ty, 1.7, '240,228,192', .9); x.strokeStyle = A(.85); x.lineWidth = .014; x.strokeRect(tx - 1.55, ty - .86, 3.1, 1.72); x.lineWidth = .006; x.strokeRect(tx - 1.49, ty - .80, 2.98, 1.60);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = A(.95); const say = (s, y, z, f) => { x.save(); x.translate(tx, ty + y); x.scale(.01, .01); x.font = `${f} ${z * 100}px Georgia, "Times New Roman", serif`; x.fillText(s, 0, 0); x.restore(); }; say('Kriegs-Spiel', -.46, .40, 'italic 700'); say('BERLIN  1824', -.02, .30, '700');
  for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#efe3c0' : A(.92); x.fillRect(tx - 1.131 + i * .377, ty + .30, .377, .055); } x.lineWidth = .008; x.strokeStyle = A(.95); x.strokeRect(tx - 1.131, ty + .30, 2.262, .055); x.fillStyle = A(.95); say('400    800    1200    1600    2000  Schritt', .52, .125, '600');
  // 外框、折痕、舊
  x.strokeStyle = A(.85); x.lineWidth = .030; x.strokeRect(-7.72, -4.72, 15.44, 9.44); x.lineWidth = .008; x.strokeRect(-7.62, -4.62, 15.24, 9.24);
  const fold = (v, h) => { for (const [o, col, w] of [[-.030, 'rgba(255,246,216,.34)', .05], [.012, A(.42), .018], [.034, A(.13), .07]]) line(h ? [[-8, v + o], [8, v + o]] : [[v + o, -5], [v + o, 5]], w, col); }; fold(-4); fold(0); fold(4); fold(0, 1);
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(92,58,26,${.05 + R() * .16})`; x.beginPath(); x.arc(R() * 16 - 8, R() * 10 - 5, .004 + R() * .016, 0, 7); x.fill(); } for (const [a, b, r] of [[-8, -5, 3], [8, -5, 2.6], [8, 5, 2.4], [-8, 5, 3.2]]) blob(a, b, r, '96,60,24', .34); await g.rest();
  const tex = gl.createTexture(), an = gl.getExtension('EXT_texture_filter_anisotropic'); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); g.sampler(gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, g.EDGE); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, low ? 4 : 8); c.width = c.height = 0;
  return { tex, free() { gl.deleteTexture(tex); } };
}
/* 第一號骰子：上、左、後是白圈，下、右、前是黑圈 */
const PIPS = ink(768, 512, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; [0, 1, 1, 0, 1, 0].forEach((black, i) => { const a = (i % 3) * 256 + 128, b = (i / 3 | 0) * 256 + 128; x.strokeStyle = '#1d150d'; x.lineWidth = 5; x.strokeRect(a - 94, b - 94, 188, 188); x.fillStyle = '#1d150d'; x.font = '700 44px Georgia, "Times New Roman", serif'; x.fillText('I', a, b - 66); x.lineWidth = 9; x.beginPath(); x.arc(a, b + 18, 52, 0, 7); if (black) x.fill(); else { x.fillStyle = '#fff'; x.fill(); } x.stroke(); }); });

/* ---------- 棋子怎麼擺：[x, z, 角度, 種類]，種類 0 步兵、1 騎兵、2 砲兵 ---------- */
const RED = [[-1.75, .62, .05, 0], [-1.36, .60, 0, 0], [-.97, .64, -.05, 0], [1.66, .62, .10, 0], [2.05, .68, .12, 0], [2.44, .76, .14, 0], [2.83, .86, .15, 0], [-1.5, 1.04, .03, 0], [-1.1, 1.06, 0, 0], [1.72, 1.12, .08, 0], [2.11, 1.18, .1, 0], [2.50, 1.25, .1, 0], [3.30, 1.02, .5, 1], [3.52, 1.17, .5, 1], [-2.25, .98, -.5, 1], [1.30, .50, .05, 2], [-.56, .62, -.05, 2]];
const BLUE = [[-1.75, -1.02, 0, 0], [-1.36, -.98, .03, 0], [-.97, -.98, .05, 0], [-.58, -1.02, .05, 0], [1.66, -1.02, -.05, 0], [2.05, -1.02, -.03, 0], [2.44, -1.0, 0, 0], [-1.5, -1.42, 0, 0], [-1.1, -1.42, .03, 0], [1.62, -1.42, -.04, 0], [2.0, -1.42, 0, 0], [-2.3, -1.22, .45, 1], [-2.5, -1.38, .45, 1], [1.28, -.94, 0, 2], [-.18, -1.0, .04, 2]], HOLD = [[.30, -1.08, .1, 0], [.72, -1.16, -.06, 0], [.45, -1.48, .05, 0]], HID = [[2.80, -2.22, .04, 0], [3.19, -2.26, 0, 0], [3.58, -2.24, -.04, 0], [3.95, -2.14, -.2, 1]];
const SIZE = [[.150, .052, .068], [.098, .050, .064], [.126, .050, .058]];
const norm = (v) => { const l = Math.hypot(...v); return v.map((a) => a / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const look = (o, at) => { const b = norm(o.map((a, i) => a - at[i])), r = norm(cross([0, 1, 0], b)), u = cross(b, r); return [...r, ...u, ...b]; };

/* 進度｜相機 x y z｜看著 x y z｜焦距｜畫面移 x y｜對焦距離｜光圈 */
const WIDE = [
  [0, .10, .56, 2.95, 1.55, .05, -.9, 2.05, .18, -.06, 2.42, .060], [.17, .46, .47, 2.52, 1.74, .05, -.9, 2.05, .22, -.04, 1.80, .055],
  [.225, .62, .46, 2.40, 1.95, .05, -.5, 2.10, .24, -.02, 1.52, .050], [.275, .66, .46, 2.36, 1.90, .05, -.7, 2.10, .24, -.02, 1.52, .050], [.305, .66, .50, 2.34, 1.78, .05, -1.0, 2.20, .24, -.02, 3.45, .060], [.35, .68, .50, 2.30, 1.76, .05, -1.1, 2.20, .24, -.02, 3.42, .060],
  [.43, 1.0, 5.6, 6.1, 1.62, 0, .62, 1.72, .18, .04, 8.1, .050], [.52, 1.15, 5.3, 5.9, 1.75, 0, .55, 1.72, .18, .04, 7.9, .050],
  [.595, 1.9, 1.95, 4.1, 2.75, 2.62, -6.0, 2.10, .22, -.03, 10.6, .070], [.75, 2.1, 1.92, 3.8, 3.05, 2.64, -6.0, 2.10, .22, -.03, 10.3, .070], [.80, 2.1, 1.85, 3.7, 3.00, 2.30, -6.0, 2.10, .22, -.05, 6.9, .050], [.855, 2.1, 1.84, 3.65, 3.00, 2.30, -6.0, 2.10, .22, -.05, 6.9, .050],
  [.92, 1.72, .80, 3.70, 2.20, .46, .8, 1.72, .26, 0, 1.83, .042], [1, 1.86, .72, 3.50, 2.30, .42, .5, 1.72, .26, 0, 1.59, .042]];
const TALL = [
  [0, 1.0, .80, 3.7, 1.35, .05, -.5, 1.55, 0, .36, 3.1, .060], [.17, 1.2, .74, 3.5, 1.45, .05, -.6, 1.55, 0, .36, 2.8, .060],
  [.225, 1.75, .56, 2.85, 1.95, .05, -.5, 1.6, 0, .36, 1.9, .050], [.275, 1.75, .56, 2.80, 1.9, .05, -.7, 1.6, 0, .36, 1.9, .050], [.305, 1.70, .58, 2.8, 1.75, .05, -1.0, 1.65, 0, .36, 3.9, .060], [.35, 1.68, .60, 2.75, 1.7, .05, -1.1, 1.65, 0, .36, 3.9, .060],
  [.43, 1.1, 6.6, 6.6, .95, 0, .2, 1.45, 0, .36, 9.3, .050], [.52, 1.2, 6.3, 6.4, 1.05, 0, .1, 1.45, 0, .36, 9.0, .050],
  [.575, -.4, 1.95, 4.5, .15, 2.35, -6.0, 1.62, 0, .24, 11.0, .070], [.61, -.2, 1.95, 4.5, .25, 2.35, -6.0, 1.62, 0, .24, 11.0, .070], [.655, 6.6, 1.95, 4.4, 7.55, 2.30, -6.0, 1.66, 0, .24, 10.9, .070], [.70, 6.6, 1.95, 4.4, 7.50, 2.30, -6.0, 1.66, 0, .24, 10.9, .070],
  [.75, 3.2, 1.90, 4.5, 3.9, 2.60, -6.0, 1.60, 0, .24, 11.0, .070], [.77, 3.1, 1.88, 4.4, 3.8, 2.55, -6.0, 1.60, 0, .23, 10.9, .070], [.81, 2.9, 1.80, 4.4, 3.55, 2.0, -6.0, 1.66, 0, .21, 7.0, .055], [.855, 2.9, 1.78, 4.3, 3.55, 2.0, -6.0, 1.66, 0, .21, 7.0, .055],
  [.92, 2.05, .80, 4.2, 2.30, .55, .6, 1.35, 0, .28, 2.24, .048], [1, 2.10, .74, 4.0, 2.32, .52, .4, 1.35, 0, .28, 2.03, .048]];

export const game = {
  cost: .85, ease: .7,
  async build(env) {
    const { g, low } = env, { gl } = g, ns = (s) => s.replaceAll('NS', low ? '6' : '9'), R = seeded(29);
    const [scene, box, shade, die, dust, who, map, pips] = await Promise.all([g.program('兵棋桌', FULL_VS, SCENE), g.program('棋子', BOX_VS, ns(BOX)), g.program('影子', SHADE_VS, ns(SHADE)), g.program('骰子', BOX_VS, ns(DIE)), g.program('灰塵', DUST, DOT_FS), g.image(env.url('k12.webp')), drawMap(env), PIPS(env)]);
    const fix = [...RED.map((a) => [...a, 0]), ...BLUE.map((a) => [...a, 1]), ...HOLD.map((a) => [...a, 1, 1]), ...HID.map((a) => [...a, 1, 2])].map(([x, z, a, k, side, how]) => ({ x: x + (R() - .5) * .03, z: z + (R() - .5) * .03, a: a + (R() - .5) * .09, k, side, how })), march = Array.from({ length: 6 }, (_, i) => ({ i, k: i === 5 ? 2 : i > 3 ? 1 : 0, side: 0, a: 0, how: 3 }));
    const all = [...fix, ...march], n = all.length, data = new Float32Array((n + 1) * 8), attrs = [[0, 4, 0, 1], [1, 4, 4, 1]], [pieces, cast, one] = [data.slice(0, n * 8), data, new Float32Array(8)].map((d) => corners(g, g.mesh(d, 8, attrs, gl.DYNAMIC_DRAW)));
    const motes = g.mesh(Float32Array.from({ length: (low ? 70 : 150) * 4 }, (_, i) => [R() * 12 - 4, R() * 4.2, R() * 11 - 6, R()][i % 4]), 4, [[0, 4, 0]]);
    // 路線的長度表：隊伍照路走
    const len = [0]; for (let i = 1; i < LANE.length; i++) len.push(len[i - 1] + Math.hypot(LANE[i][0] - LANE[i - 1][0], LANE[i][1] - LANE[i - 1][1])); const on = (s) => { let i = 1; while (i < LANE.length - 1 && len[i] < s) i++; const t = clamp((s - len[i - 1]) / (len[i] - len[i - 1])), a = LANE[i - 1], b = LANE[i]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0])]; }; const gate = len[LANE.findIndex(([, z]) => z < RZ(BR) + .01)];
    const H = .165, END = [2.42, 2.02], DIR = norm([-.80, 0, -.60]);                       // 骰子停在哪裡、從哪個方向滾來
    return {
      draw(v) {
        const { base, asp, q, t, ptr } = v, tall = asp < 1, K = track(tall ? TALL : WIDE, q), o = [K[0], K[1], K[2]], at = [K[3], K[4], K[5]], near = Math.min(Math.hypot(...o.map((a, i) => a - at[i])), 6); o[0] += ptr[0] * .030 * near + .004 * near * Math.sin(t * .29); o[1] += ptr[1] * .016 * near + .003 * near * Math.cos(t * .23);
        const cam = look(o, at), fl = (s) => .90 + .07 * Math.sin(t * 7.3 + s) * Math.sin(t * 3.1 + s * 2) + .05 * Math.sin(t * 13.7 + s * 3) + .03 * Math.sin(t * 23 + s), f0 = fl(1), f1 = fl(4), L = [C0[0], 2.84, C0[1], 6.0 * f0, C1[0], 2.84, C1[1], 9.5 * f1, -3.2, 4.2, 6.6, 2.6];
        const U = { ...base, uRo: o, uCam: cam, uFoc: K[6], uOff: [K[7], K[8]], uF: K[9], uAp: K[10], uL: L };
        const seen = smooth(.765, .805, q) * (1 - smooth(.86, .89, q)) * (.86 + .14 * Math.sin(t * 2.2));
        const end = 1 - .42 * smooth(.85, .91, q), hush = 1 - .45 * smooth(.705, .75, q), lit = [mix(.10, 1.06, smooth(.55, .595, q)) * hush * end, mix(.09, .98, smooth(.70, .745, q)) * end, mix(.10, 1.06, smooth(.615, .655, q)) * hush * end];   // 紅軍、裁判、藍軍，依字幕一個一個亮
        g.bind(0, map.tex); g.bind(1, who.tex); scene.use({ ...U, uMap: 0, uWho: 1, uMan: [3.9, -.45, -6.5, 12], uHalo: (.03 + .97 * smooth(.70, .75, q) * (1 - .6 * smooth(.85, .91, q))) * f1, uFl0: f0, uFl1: f1, uSeen: seen, uLit: lit }); g.tri();

        // 每顆棋子現在在哪裡
        const go = mix(gate - 2.35, gate + 1.02, smooth(.36, .76, q)), back = smooth(.60, .80, q), list = all.map((a) => { let { x, z, a: r } = a; if (a.how === 1) { z -= .34 * back; x -= .10 * back; r += .18 * back * (x > .5 ? 1 : -1); } if (a.how === 3) [x, z, r] = on(go - a.i * .40); const [hx, hy, hz] = SIZE[a.k].map((m) => m * (a.how === 2 ? 1.18 : 1)), y = hy; return { d: -dot([x - o[0], y - o[1], z - o[2]], cam.slice(6, 9)), v: [x, y, z, r, hx, hy, hz, a.side + a.k * 2 + (a.how === 2 ? 8 : 0)] }; }).sort((a, b) => b.d - a.d);
        // 骰子：一邊翻一邊跳，越來越慢，最後平平停住
        const u = clamp((q - .848) / .078), left = Math.pow(1 - u, 2.1) * 9, fr = (left % 1) * Math.PI / 2, sp = left * 2 * H, dp = [END[0] - DIR[0] * sp, H * (Math.cos(fr) + Math.sin(fr)) + .42 * Math.abs(Math.sin(left * .78)) * clamp(left / 5), END[1] - DIR[2] * sp], ax = [DIR[2], 0, -DIR[0]], an = -left * Math.PI / 2, c = Math.cos(an), s = Math.sin(an), yaw = Math.atan2(DIR[2], DIR[0]) + Math.PI, F = [[Math.cos(yaw), 0, Math.sin(yaw)], [0, 1, 0], [-Math.sin(yaw), 0, Math.cos(yaw)]], turn = (p) => { const k = dot(ax, p), w = cross(ax, p); return p.map((a, i) => a * c + w[i] * s + ax[i] * k * (1 - c)); }, DR = F.flatMap(turn), rolling = u > 0.001, dd = -dot(dp.map((a, i) => a - o[i]), cam.slice(6, 9));
        list.forEach((a, i) => data.set(a.v, i * 8)); data.set([...dp, yaw, H * .95, H * .95, H * .95, rolling ? 0 : 8], n * 8); cast.set(data, (n + 1) * 8); pieces.set(data, n * 8); one.set(Float32Array.from([...dp, 0, H, H, H, 0]), 8);

        gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.SRC_COLOR); for (let i = 0; i < 2; i++) { shade.use({ ...U, uS: [L[i * 4], L[i * 4 + 1], L[i * 4 + 2]], uI: i, uAo: i }); cast.quads(n + 1); }
        const cue = [smooth(.20, .235, q) * (1 - smooth(.28, .305, q)), smooth(.28, .315, q) * (1 - smooth(.35, .39, q))], split = rolling ? list.findIndex((a) => a.d < dd) : -1, cut = split < 0 ? n : split; g.over(); box.use({ ...U, uCue: cue, uSeen: seen });
        pieces.quads(cut); if (rolling) { g.bind(2, pips.tex); die.use({ ...U, uPip: 2, uDR: DR }); one.quads(1); if (cut < n) { pieces.set(data.subarray(cut * 8, n * 8), (n - cut) * 8); box.use({}); pieces.quads(n - cut); } }
        g.add(); dust.use({ ...U, uPx: v.px }); motes.points(); g.solid();
        return { bloom: .34, spread: .86, exposure: 1.16, vignette: .85, ca: .016, grain: .026 };
      }, free() { map.free(); pips.free(); [pieces, cast, one, motes].forEach((m) => m.free()); }
    };
  }
};
