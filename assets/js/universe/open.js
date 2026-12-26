/* 開場：封面插畫活過來，鏡頭穿過史旺姬和小機器人飛向太陽；太陽變成一顆球，
   依序是金、木、水、火、土、電，最後連球也看不見，只剩背後的星系被彎曲（暗物質）。 */
import { FULL_VS, seeded, clamp, mix, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

/* 封面分成六層：天空沙丘湖、石階、石拱、銅門、史旺姬、小機器人。每層整片移動，臉和門框不會變形；
   鏡頭往前走時，近的先從旁邊掠過去。沙丘和湖面照地面的透視往腳下流。 */
const COVER = FS(`uniform sampler2D uC,uB,uF,uM;uniform vec4 uFit;uniform vec3 uSunP;uniform vec2 uPan,uPar,uBallP;uniform float uDol,uBurn,uTall,uGo;
const vec2 F=vec2(.2122,.1074),PX=vec2(1536.,1024.);
vec2 fold(vec2 s){return 1.-abs(1.-abs(s));}
vec3 crisp(sampler2D t,vec2 s,float l){vec2 px=1./PX;vec3 c=textureLod(t,s,l).rgb;if(l>.8)return c;vec3 b=.25*(textureLod(t,s+px*vec2(1.3,0),l).rgb+textureLod(t,s-px*vec2(1.3,0),l).rgb+textureLod(t,s+px*vec2(0,1.3),l).rgb+textureLod(t,s-px*vec2(0,1.3),l).rgb);return max(c+(c-b)*.55*(1.-l),0.);}
/* 飛的時候會看到圖外面：天空改接右半邊的雲，才不會多出一顆太陽 */
vec3 far(vec2 v,float l){float m=max(smoothstep(.03,-.03,v.y),smoothstep(.09,-.02,v.x)*(1.-smoothstep(.20,.29,v.y)));vec3 c=m<1.?crisp(uB,vec2(fold(v).x,clamp(abs(v.y),.002,.998)),l):vec3(0.);if(m>0.)c=mix(c,textureLod(uB,vec2(.45+.50*abs(1.-2.*fract(v.x*.8+.30)),abs(v.y)*.86+.012),max(l,1.2)).rgb,m);return c;}
/* 一整片的一層：z 是近的程度 */
vec2 slab(vec2 q,float z,out float k){k=1.-uDol*z;return F+q*k+uPar*(z-.12);}
float ground(float qy,float a,float b,float y0){return(F.y+qy*(1.-uDol*a+uDol*b*y0))/(1.+qy*uDol*b);}
void main(){vec2 s=uFit.xy+vec2(vUv.x,1.-vUv.y)*uFit.zw,q=s-F-uPan;float T=uTime,k,z=.024,n0=ign(gl_FragCoord.xy);
 float yl=ground(q.y,.15,1.235,.749),yd=ground(q.y,.024,.2716,.285);if(q.y>0.&&yl>.749)z=.15+(yl-.749)*1.235;else if(yd>.285&&q.y>0.)z=.024+(yd-.285)*.2716;
 vec2 v=slab(q,z,k);vec2 p=v*PX;float lake=smoothstep(766.,776.,p.y),dune=smoothstep(262.,330.,p.y)*(1.-smoothstep(735.,766.,p.y)),fast=smoothstep(.05,.5,uDol*z);
 vec2 w=lake*vec2(sin(p.y*.16+T*2.1+sin(p.x*.02+T)*2.)*3.4,sin(p.x*.05+p.y*.11-T*1.6)*1.5)+dune*vec2(sin(p.y*.12+T*2.6),cos(p.x*.09-T*2.2))*.45;
 vec3 c=far(v+w/PX,fast*1.5);if(fast>.02){vec2 m=(v-F)*.05*fast;for(int i=0;i<5;i++)c+=far(v+m*(float(i)-2.+n0-.5),1.).rgb;c/=6.;}
 // 陽光往外灑、湖面閃光、風沙
 vec3 ray=vec3(0.);vec2 st=(F-v)/13.;for(int i=0;i<9;i++){vec2 e=v+st*(float(i)+n0)*1.33;if(e.y<0.||e.x<.0)continue;vec3 a=textureLod(uB,fold(e),2.5).rgb;ray+=a*smoothstep(.42,.95,dot(a,vec3(.35,.5,.15)))*(1.-float(i)/10.5);}
 ray*=vec3(1.1,.62,.26)/9.*(.95+.18*sin(T*.7)+.1*sin(T*1.9))*(1.-.75*uGo);float sd=length(p-vec2(326.,110.));
 vec3 sg=vec3(1.,.55,.18)*(.24*exp(-sd*.0055)+.45*exp(-sd*.018))*(.9+.1*sin(T*1.3))*(1.-.8*uGo);
 if(lake>0.)c+=c*lake*pow(max(vn(vec2(p.x*.045,p.y*.30-T*1.3))*vn(vec2(p.x*.07+9.,p.y*.42+T*1.7)),0.),2.)*2.4;
 if(dune>0.){float sand=fbm2(vec2(p.x*.0045-T*.55,p.y*.060+sin(p.x*.004)*2.))*fbm2(vec2(p.x*.010-T*.95,p.y*.11+4.));c+=dune*vec3(1.,.46,.14)*smoothstep(.22,.60,sand)*.20;}
 const vec4 G[6]=vec4[](vec4(80.,835.,46.,.0),vec4(218.,800.,28.,1.7),vec4(33.,790.,18.,3.1),vec4(628.,855.,24.,4.4),vec4(686.,846.,18.,5.2),vec4(184.,822.,12.,2.3));
 if(p.y>640.)for(int i=0;i<6;i++){vec2 e=p-G[i].xy;float f=.75+.25*sin(T*(2.1+.3*G[i].w)+G[i].w*7.)*sin(T*1.1+G[i].w);c+=vec3(1.,.50,.14)*f*(exp(-dot(e,e)/(G[i].z*G[i].z*1.6))*.75+.35*exp(-abs(e.x)/(G[i].z*.5))*exp(-max(e.y,0.)/90.)*step(0.,e.y)*lake);}
 c+=(ray+sg)*(1.-.5*lake);
 // 石階、石拱、銅門
 {float y=ground(q.y,.24,.915,.716),zz=.24+max(y-.716,0.)*.915;vec2 u=slab(q,zz,k);if(k>.05&&u.x>.30&&u.x<.868&&u.y>.70&&u.y<1.){float a=textureLod(uM,u,0.).b*smoothstep(.05,.2,k);c=mix(c,crisp(uF,u,3.*smoothstep(.6,.15,k)),a);}}
 {vec2 u=slab(q,.40,k);if(k>.05&&u.x<.2&&u.x>-.6&&u.y<1.){vec2 e=vec2(abs(u.x),abs(u.y));float a=textureLod(uM,e,0.).b*smoothstep(.05,.2,k);if(u.x<0.)a=max(a,step(e.y,.76)*smoothstep(.05,.2,k));c=mix(c,crisp(uF,e,3.*smoothstep(.6,.15,k))+ray*.35,a);}}
 {vec2 u=slab(q,.60,k);if(k>.05&&u.x>.86){vec2 e=fold(u);float a=u.x>1.?1.:textureLod(uM,e,0.).b;a*=smoothstep(.05,.2,k);c=mix(c,crisp(uF,e,3.*smoothstep(.6,.15,k)),a);}}
 // 史旺姬和信：只有髮梢與緞帶被風吹動
 {vec2 u=slab(q,.57,k);if(k>.05&&u.x>.3&&u.x<.972&&u.y<1.&&u.y>0.){vec2 e=u*PX;float hair=max((1.-smoothstep(0.,170.,length((e-vec2(765.,500.))*vec2(.9,1.1))))*step(e.x,900.),1.-smoothstep(30.,230.,length((e-vec2(1290.,265.))*vec2(1.,1.5))));
  vec2 h=u+hair*vec2(sin(e.x*.018+e.y*.012-T*1.9)*2.6,sin(e.x*.022-T*2.3+1.)*3.4)/PX;float a=textureLod(uM,h,0.).r*smoothstep(.05,.2,k);vec3 g=crisp(uC,h,3.*smoothstep(.6,.15,k));
  float lit=smoothstep(140.,20.,length(e-vec2(653.,675.)))*0.;c=mix(c,g+ray*.30+lit,a);}}
 // 小機器人：眼睛和耳環慢慢亮暗。和史旺姬同一個遠近，遞信的手才不會分開
 {vec2 u=slab(q,.57,k);u.y+=sin(T*1.25)*.0006;if(k>.05&&u.x>.1&&u.x<.42&&u.y>.5&&u.y<1.){vec2 e=u*PX;float a=textureLod(uM,u,0.).g*smoothstep(.05,.2,k);vec3 g=crisp(uC,u,3.*smoothstep(.6,.15,k));
  g+=vec3(1.,.62,.2)*(.5+.5*sin(T*1.4))*.34*(exp(-dot(e-vec2(303.,773.),e-vec2(303.,773.))/2600.)+exp(-dot(e-vec2(428.,672.),e-vec2(428.,672.))/2400.));c=mix(c,g,a);}}
 // 愈飛愈近，太陽換成自己畫的：邊緣清楚、表面會翻動，才接得上那顆球
 if(uGo>0.){vec2 e=(vUv*2.-1.)*vec2(uAsp,1.)-uSunP.xy;float r=length(e)/uSunP.z;vec3 gl=vec3(1.,.40,.08)*exp(-max(r-1.,0.)*2.8)*.40;float m=0.;if(r<1.02){m=1.-smoothstep(.975,1.01,r);float mu=sqrt(max(1.-r*r,0.));vec2 g=e/uSunP.z/(.35+.65*mu);float n=fbm2(g*3.+T*.10),n2=fbm2(g*9.-T*.13+n*2.5);float gr=fbm2(g*22.+n2*3.+T*.2);vec3 sun=mix(vec3(1.,.40,.045),vec3(1.,.90,.52),smoothstep(.05,1.15,mu*.80+(n-.5)*.42+(n2-.5)*.40+(gr-.5)*.34))*(.80+.24*mu);c=mix(c,sun,m*uGo);}
  c+=gl*uGo*(1.-m);}
 // 直式螢幕：圖畫完以後，下面接深藍的水
 float below=smoothstep(.80,1.02,s.y-uDol*.6)*uTall;c=mix(c,vec3(.006,.010,.030),below);
 // 天空從太陽開始燒穿，露出宇宙
 if(uBurn<=0.){o=vec4(c,1.);return;}
 vec2 e=((vUv*2.-1.)*vec2(uAsp,1.)-uBallP);float r=length(e),n=fbm2(e*2.6+vec2(0.,-T*.15))-.5+(fbm2(e*9.+T*.1)-.5)*.35,edge=uBurn*3.6-.25+n*1.1*smoothstep(0.,.3,uBurn)-r;
 float a=1.-smoothstep(-.02,.05,edge);c+=vec3(3.2,1.15,.28)*exp(-abs(edge)*11.)*step(.001,uBurn)*1.2;
 o=vec4(c*a,a);}`);

/* 球：每種材質一支程式，共用鏡頭、星空、背後的大字，和「新材質從一側漫過來」的邊界 */
const BALL = `const float CAM=4.2;uniform vec2 uOff;uniform vec3 uGp;uniform float uFoc,uRad,uIn,uOut,uGly,uLod,uK;uniform vec3 uGc;uniform sampler2D uSky,uG;
vec3 skyTex(vec3 d,float l){return textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),l).rgb;}
vec3 space(vec3 d,float l){d.xy*=rot(-.46);d.yz*=rot(.50+.02*sin(uTime*.05));d.xz*=rot(uTime*.006-.05);vec3 c=skyTex(d,max(l,uLod));float g=dot(c,vec3(.3,.5,.2));c=mix(vec3(g),c,.80)*mix(vec3(.62,.80,1.60),vec3(1.08,.88,.92),smoothstep(.02,.45,g))*.78;if(l<1.5)c+=starDust(d,.085)*1.2;return c;}
vec3 glyph(vec3 ro,vec3 rd){if(rd.z>-.05)return vec3(0.);float t=(-2.2-ro.z)/rd.z;vec3 p=ro+rd*t;vec2 u=(p.xy-uGp.xy)/uGp.z+.5;u.y=1.-u.y;if(min(u.x,u.y)<-.2||max(u.x,u.y)>1.2)return vec3(0.);
 float a=textureLod(uG,u,0.).r,b=textureLod(uG,u,3.6).r,c=textureLod(uG,u,5.2).r,n=texture(uN3,vec3(p.xy*.16,uTime*.018)).r,m=texture(uN3,vec3(p.xy*.55,uTime*.03+.4)).a;
 float e=sat(a*(1.-textureLod(uG,u,2.2).r)*3.2);return uGc*uGly*(a*(.035+.42*smoothstep(.42,.78,n)+.22*smoothstep(.5,.8,m))+e*1.5+max(b-a*.6,0.)*.34+c*.10);}
vec3 back(vec3 ro,vec3 rd,float l){return space(rd,l)+glyph(ro,rd);}
/* 金屬要有東西可以照：一片柔光、一輪落日、一道鈷藍的邊光 */
vec3 desert(vec3 d){float h=d.y+.05*sin(d.x*5.+d.z*3.)+.03*sin(d.x*13.-d.z*9.);vec3 sk=mix(vec3(1.7,.62,.16),vec3(.16,.05,.10),smoothstep(0.,.42,h));sk=mix(sk,vec3(.010,.014,.05),smoothstep(.30,.95,h));float cl=texture(uN3,vec3(d.x*.7,d.y*2.6,d.z*.7)).r;sk+=vec3(1.5,.55,.18)*smoothstep(.52,.80,cl)*smoothstep(.75,.05,abs(h-.22))*.8;
 vec3 gr=mix(vec3(1.05,.44,.11),vec3(.085,.032,.010),smoothstep(0.,-.60,h));gr*=.6+.8*smoothstep(.35,.7,texture(uN3,vec3(d.x*1.1,.3,d.z*1.1)).g);vec3 c=mix(gr,sk,smoothstep(-.012,.012,h));vec3 sd=normalize(vec3(-.86,.16,.40));float s=dot(d,sd);c+=vec3(1.,.80,.46)*(smoothstep(.972,.978,s)*16.+pow(sat(s),40.)*1.8);c+=space(d,1.5)*smoothstep(.35,.8,h)*1.2;
 c+=vec3(.12,.34,1.)*pow(sat(dot(d,normalize(vec3(.92,.05,-.30)))),9.)*2.4;return c+vec3(1.,.95,.88)*smoothstep(.93,.97,dot(d,normalize(vec3(-.30,.80,.50))))*3.;}
vec3 studio(vec3 d){vec3 c=space(d,3.2)*1.7;c+=vec3(1.,.93,.82)*smoothstep(.70,.93,dot(d,normalize(vec3(-.50,.66,.42))))*5.5;
 c+=vec3(1.,.50,.18)*(pow(sat(dot(d,normalize(vec3(-.92,-.05,.25)))),18.)*3.6+pow(sat(dot(d,normalize(vec3(-.92,-.05,.25)))),160.)*20.);c+=vec3(.16,.36,1.)*pow(sat(dot(d,normalize(vec3(.90,.10,-.34)))),7.)*2.6;
 c+=vec3(1.,.80,.56)*exp(-sq((d.y+.18-.1*d.x)*11.))*smoothstep(-.4,.7,d.z)*.8;c+=vec3(.12,.05,.015)*sat(-d.y);return c;}
float front(vec2 p){return .5+dot(p/uRad,vec2(.80,-.60))*.27+(texture(uN3,vec3(p/uRad*.30,.37)).r-.5)*.72+(texture(uN3,vec3(p/uRad*.95,.11)).a-.5)*.22;}
vec2 ball(vec3 ro,vec3 rd,float R){float b=dot(ro,rd),h=b*b-dot(ro,ro)+R*R;return h<0.?vec2(-1.):vec2(-b-sqrt(h),-b+sqrt(h));}
`;
/* 每種材質只要交出 mat(ro,rd,p)：rgb 是顏色，a 是蓋住背景多少 */
const material = (body, edge) => FS(`${body}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;float f=front(p),a=uIn*1.3-.15,b=uOut*1.3-.15;if(f>a||f<b)discard;
 vec3 ro=vec3(0.,0.,CAM),rd=normalize(vec3(p/uFoc,-1.));vec4 c=mat(ro,rd,p);float e=length(p)/uRad;
 if(uIn<1.)c.rgb+=${edge}*exp(-(a-f)*46.)*exp(-max(e-1.02,0.)*9.)*(.6+.8*texture(uN3,vec3(p*3.,uTime*.4)).a);o=c;}`, BALL);

const SPACE = FS(`void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=normalize(vec3(p/uFoc,-1.));o=vec4(back(vec3(0.,0.,CAM),rd,0.)*uK,1.);}`, BALL);

const GOLD = material(`float disp(vec3 p){float t=uTime*.42;vec3 q=p+.38*sin(p.yzx*2.3+t);float a=sin(q.x*3.1+t*1.2)*sin(q.y*2.7-t)*sin(q.z*3.3+t*.8),b=nd3(p*1.9+vec3(.3,-t*.5,t*.35)).x;
 float s=acos(clamp(dot(normalize(p),normalize(vec3(-.35,.45,.82))),-1.,1.)),w=fract(uTime*.16),r=sin(s*30.-uTime*7.)*exp(-s*2.6)*smoothstep(0.,.12,w)*(1.-w);return a*.046+b*.040+nd3(p*4.2+vec3(t*.4,-t*.7,1.)).x*.0115+r*.014;}
float sd(vec3 p){return length(p)-1.-disp(p);}
vec4 mat(vec3 ro,vec3 rd,vec2 p){vec4 halo=vec4(vec3(1.,.48,.12)*exp(-max(length(p)/uRad-1.,0.)*5.)*.09,0.);vec2 h=ball(ro,rd,1.17);if(h.x<0.)return halo;float t=h.x,d=0.;for(int i=0;i<40;i++){d=sd(ro+rd*t);if(d<.0012||t>h.y)break;t+=d*.72;}
 if(t>h.y||d>.02)return halo;
 vec3 P=ro+rd*t;vec3 nn=NORMAL(sd,P,.0035)vec3 n=normalize(nn),r=reflect(rd,n);float nv=sat(dot(-rd,n));
 vec3 F0=vec3(1.,.68,.26),F=F0+(1.-F0)*pow(1.-nv,5.);vec3 c=desert(r);vec3 r2=normalize(r+n*.30);c=mix(c,desert(r2)*F0,.20);float ao=.62+.38*sat(.5+disp(P)*7.);
 return vec4(c*F*ao*1.02,1.);}`, 'vec3(5.,2.6,.7)');

/* 木：藤蔓一樣的枝條織成球，中間透出樹液的光，枝條上有纖維和年輪 */
const WOOD = material(`float gy(vec3 p){p+=.22*sin(p.zxy*3.1+vec3(0.,1.7,3.9));vec3 q=p*6.6;return dot(sin(q),cos(q.yzx*1.03+.6));}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float sd(vec3 p){float r=length(p),a=(abs(gy(p))-.34)*.125,b=abs(r-.92)-.085,c=(abs(gy(p*1.55+4.))-.16)*.075,d=abs(r-.80)-.035;return min(smx(a,b,.085),smx(c,d,.04));}
float tree(vec3 p){float d=sd(p),r=length(p);return min(d,max(r-.80,-(r-.70)));}
vec4 mat(vec3 ro,vec3 rd,vec2 p){float a=uTime*.10;mat2 R=rot(a),Q=rot(.35);ro.xz*=R;rd.xz*=R;ro.yz*=Q;rd.yz*=Q;vec2 h=ball(ro,rd,1.045);vec3 glow=vec3(0.);if(h.x<0.)return vec4(vec3(.35,.8,.25)*exp(-max(length(p)/uRad-1.,0.)*8.)*.10,0.);
 float t=h.x,d=1.;bool in1=false;for(int i=0;i<64;i++){vec3 P=ro+rd*t;d=sd(P);if(d<.0016)break;float r=length(P);glow+=(vec3(1.,.72,.14)*exp(-r*r*7.)*.012+vec3(1.,.85,.42)*exp(-r*r*60.)*.12)*(1.-smoothstep(.55,1.0,r)*.7);t+=max(d*.80,.006);if(t>h.y)break;}
 vec3 L=normalize(vec3(-.55,.66,.52));L.xz*=R;L.yz*=Q;vec3 c;float cov=1.;
 if(t<h.y){vec3 P=ro+rd*t;vec2 e=vec2(.003,0.);vec3 nn=NORMAL(sd,P,.003)vec3 n=normalize(nn);
  // 沿著枝條走向的纖維
  vec3 g=vec3(gy(P+e.xyy),gy(P+e.yxy),gy(P+e.yyx))-gy(P),along=normalize(cross(g,P)+1e-4);vec3 s=P-along*dot(P,along)*.93;vec4 fb=nd3(s*34.+3.),fc=nd3(s*13.);vec4 gv=nd3(s*vec3(58.));n=normalize(n-(fb.yzw*.17+fc.yzw*.13+gv.yzw*.10)*.80);
  float ring=.5+.5*sin(length(s*vec3(1.,.8,1.1))*92.+fc.x*5.);vec3 al=mix(vec3(.085,.036,.014),vec3(.46,.235,.095),sat(.42+.42*fb.x+.30*(ring-.5)+.25*gv.x));float moss=smoothstep(.15,.7,n.y+fc.x*.7)*smoothstep(.93,1.01,length(P));al=mix(al,vec3(.10,.20,.030)*(.6+.8*sat(fb.x+.5)),moss*.75);
  float r=length(P),inner=exp(-(r-.76)*9.),df=sat(dot(n,L)*.92+.08),ao=smoothstep(.80,1.0,r)*.9+.1;ao*=.55+.45*smoothstep(-.9,.6,gv.x+fb.x);vec3 v=-rd,hh=normalize(L+v);
  c=al*(vec3(3.6,3.0,2.3)*df*ao+vec3(.22,.42,1.)*pow(sat(1.-dot(v,n)),3.)*1.6+vec3(.05,.06,.10))+vec3(1.,.9,.7)*pow(sat(dot(n,hh)),38.)*.35*ao;
  c+=al*vec3(2.6,2.2,.42)*inner*(1.5+.4*sin(uTime*1.1))*sat(.42-dot(n,normalize(P)));}
 else{c=vec3(0.);cov=0.;}
 float pulse=.85+.15*sin(uTime*1.1);return vec4(c+glow*pulse*1.55,cov);}`, 'vec3(1.6,2.6,.5)');

/* 水：光進去彎一次、出來再彎一次，所以背後的字是倒的；三種顏色彎的角度不同 */
const WATER = material(`float disp(vec3 p){float t=uTime*.9;return .030*sin(p.x*2.1+t)*sin(p.y*2.6-t*.8)+.024*sin(p.z*3.4+p.y*1.7+t*1.1)+.014*nd3(p*2.4+vec3(0.,t*.35,0.)).x+.0035*nd3(p*7.+t*.3).x;}
float sd(vec3 p){return length(p)-.985-disp(p);}vec3 nor(vec3 P){vec3 nn=NORMAL(sd,P,.004)return normalize(nn);}
vec4 mat(vec3 ro,vec3 rd,vec2 p){vec2 h=ball(ro,rd,1.09);if(h.x<0.)return vec4(0.);float t=h.x,d=0.;for(int i=0;i<30;i++){d=sd(ro+rd*t);if(d<.0012||t>h.y)break;t+=d*.85;}if(t>h.y||d>.02)return vec4(0.);
 vec3 P=ro+rd*t,n=nor(P);float nv=sat(dot(-rd,n)),F=.02+.98*pow(1.-nv,5.);vec3 c=vec3(0.),r=refract(rd,n,.75);
 float len=-2.*dot(P,r)*.985;vec3 E=P+r*max(len,.02);vec3 m=nor(E);
 for(int k=0;k<3;k++){float ior=1.325+.016*float(k);vec3 q=refract(r,-m,ior);vec3 w=vec3(k==0,k==1,k==2);if(dot(q,q)<.1){vec3 r3=reflect(r,-m);vec3 E3=E+r3*max(-2.*dot(E,r3),.02);vec3 q3=refract(r3,-normalize(E3),1.33);q=dot(q3,q3)<.1?r3:q3;c+=w*(studio(q)*.16+space(q,1.)*1.1);}else c+=w*(back(E,q,.6)*1.5+studio(q)*.05);}
 c*=exp(-max(len,0.)*vec3(.62,.16,.05));
 // 水裡的光紋與氣泡
 vec3 M=P+r*len*.55;float ca=pow(sat(1.-abs(texture(uN3,M*.42+vec3(0.,uTime*.03,0.)).r-.5)*9.),3.)*pow(sat(1.-abs(texture(uN3,M*.55+vec3(.3,-uTime*.025,.2)).g-.5)*8.),2.);c+=vec3(.25,.75,1.)*ca*.85*sat(.4+dot(M,vec3(-.5,.6,.3)));
 for(int i=0;i<9;i++){float f=float(i);vec3 b=(h33(vec3(f,3.,7.))-.5)*1.15;b.y+=.12*sin(uTime*.5+f*2.);b*=.86;float R=.018+.05*h11(f*3.7+1.);vec3 oc=P-b;float B=dot(oc,r),D=B*B-dot(oc,oc)+R*R;if(D>0.){vec3 bn=normalize(P+r*(-B-sqrt(D))-b);float e=1.-abs(dot(bn,r));c+=vec3(.6,.9,1.)*(pow(e,3.)*.9+pow(sat(dot(bn,normalize(vec3(-.5,.7,.5)))),40.)*3.);}}
 c+=studio(reflect(rd,n))*F*.9;c+=vec3(1.,.97,.9)*pow(sat(dot(reflect(rd,n),normalize(vec3(-.50,.66,.42)))),260.)*14.;c+=vec3(.02,.09,.16)*pow(1.-nv,2.);
 return vec4(c,1.);}`, 'vec3(.5,1.8,3.2)');

/* 火：沒有上下之分的火會收成一顆球。裡面最熱，往外翻捲、變紅、散掉 */
const FIRE = material(`vec4 mat(vec3 ro,vec3 rd,vec2 p){const float R=1.62;vec2 h=ball(ro,rd,R);vec3 warm=vec3(1.,.26,.05)*exp(-max(length(p)/uRad-.9,0.)*2.4)*.11;if(h.x<0.)return vec4(warm,0.);
 float st=(h.y-h.x)/52.,t=h.x+st*ign(gl_FragCoord.xy+floor(uTime*30.)*3.1);vec3 c=vec3(0.);float T=1.,tm=uTime;mat2 A=rot(tm*.10),B=rot(.4);
 for(int i=0;i<52;i++){vec3 P=ro+rd*t;t+=st;float r=length(P);if(r>R)continue;P.xz*=A;P.yz*=B;vec3 u=P/max(r,.05);
  vec3 q=u*.62+P*.26-vec3(0.,0.,0.);float n1=texture(uN3,q*.62+vec3(0.,-tm*.030,tm*.021)).r-.5,n2=texture(uN3,P*.62-u*tm*.13+n1*.55).g-.5,n3=texture(uN3,P*1.5-u*tm*.24+n2*.35).a-.5;
  float e=r-.74-n1*1.25-n2*.95*smoothstep(.35,1.1,r)-n3*.42,den=(1.-smoothstep(-.22,.20,e))*(1.-smoothstep(1.05,R,r));if(den<.004)continue;
  float heat=sat(.56-(e+.30)*.95+n3*1.35+n2*.75);vec3 em=mix(vec3(.80,.030,.004),vec3(1.,.19,.018),smoothstep(.05,.42,heat));em=mix(em,vec3(1.,.44,.070),smoothstep(.38,.70,heat));em=mix(em,vec3(1.,.80,.42),smoothstep(.72,1.,heat));
  float a=1.-exp(-den*st*6.4);c+=T*a*em*(.10+3.4*heat*heat*heat);T*=1.-a;if(T<.02)break;}
 float ed=length(p)/uRad;c+=vec3(.05,.16,1.)*exp(-sq((ed-1.20)*9.))*.030*(1.-smoothstep(1.3,1.55,ed))*(.4+1.2*texture(uN3,vec3(p*.7,tm*.05)).r);
 return vec4(c+warm*T,1.-T);}`, 'vec3(5.,1.5,.2)');

/* 土：火冷下來，先結成裂開的殼，裂縫裡還有光；再冷，變成有沙、有坑的陸地 */
const EARTH = material(`vec3 vor(vec3 p){vec3 i=floor(p),f=fract(p),mr;float m=9.,id=0.;for(int k=0;k<27;k++){vec3 g=vec3(k%3,(k/3)%3,k/9)-1.,r=g+h33(i+g)*.9-f;float d=dot(r,r);if(d<m){m=d;mr=r;id=h13(i+g+3.);}}
 float b=9.;for(int k=0;k<27;k++){vec3 g=vec3(k%3,(k/3)%3,k/9)-1.,r=g+h33(i+g)*.9-f;vec3 w=r-mr;if(dot(w,w)>1e-4)b=min(b,dot(.5*(mr+r),normalize(w)));}return vec3(b,id,sqrt(m));}
float relief(vec3 p){float a=.5,s=0.;vec3 q=p*2.1;for(int i=0;i<6;i++){float n=nd3(q).x;s+=a*(i<2?n:1.-2.*abs(n));q=q*2.03+vec3(1.7,9.2,3.3);a*=.5;}return s;}
vec4 mat(vec3 ro,vec3 rd,vec2 p){mat2 A=rot(uTime*.055+.8),B=rot(-.35);vec3 L=normalize(vec3(-.74,.46,.50));ro.yz*=B;rd.yz*=B;L.yz*=B;ro.xz*=A;rd.xz*=A;L.xz*=A;vec2 h=ball(ro,rd,1.);float e=length(p)/uRad;vec3 v=-rd;
 float side=sat(.5+.7*dot(normalize(vec3(p,.2)),vec3(-.74,.46,.50)));if(h.x<0.)return vec4(vec3(1.,.60,.30)*exp(-(e-1.)*17.)*side*.55+vec3(1.,.25,.04)*exp(-(e-1.)*6.)*uK*.25,0.);
 vec3 P=ro+rd*h.x,w=P+.06*vec3(nd3(P*4.).x,nd3(P*4.+7.).x,nd3(P*4.+13.).x);vec3 vo=vor(w*3.1),v2=vor(w*8.5+5.);vec2 ee=vec2(.0045,0.);
 float r0=0.;vec3 g=vec3(0.);for(int i=0;i<4;i++){float r=relief(P+ee.x*vec3(float(i==1),float(i==2),float(i==3)));if(i==0)r0=r;else g+=vec3(float(i==1),float(i==2),float(i==3))*(r-r0);}g/=ee.x;
 vec3 q=P+ee.x*normalize(L-P*dot(L,P));float open=mix(.028,.090,uK),cr=smoothstep(open,open*.25,vo.x+.018*r0),c2=smoothstep(.05,.01,v2.x)*(.35+.65*uK),lift=smoothstep(0.,.16,vo.x),lq=smoothstep(0.,.16,vor((P+.02*normalize(L-P*dot(L,P)))*3.1).x);
 vec3 n=normalize(P-(g-P*dot(g,P))*.105);float df=sat(dot(n,L)),lim=smoothstep(-.12,.25,dot(P,L));df*=1.+clamp((lift-lq)*2.4,-.7,.9)*.8;
 vec3 al=mix(vec3(.36,.15,.060),vec3(.74,.46,.23),smoothstep(-.45,.55,r0+.35*(vo.y-.5)));al=mix(al,vec3(.86,.67,.44),smoothstep(.35,.9,r0)*.6);al*=.72+.5*vo.y;al=mix(al,vec3(.055,.030,.024),uK*.86);al*=1.-.80*cr-.40*c2*(1.-cr);
 vec3 c=al*(vec3(3.7,3.05,2.35)*df*lim+vec3(.030,.055,.13)*(1.+n.y)+vec3(.10,.22,.60)*pow(1.-sat(dot(n,v)),3.)*.8);
 float fl=.62+.38*sin(uTime*.9+vo.y*20.)+.35*nd3(P*5.+uTime*.12).x;c+=(vec3(1.,.24,.030)*6.5*cr+vec3(1.,.55,.16)*9.*smoothstep(open*.45,0.,vo.x)+vec3(1.,.16,.02)*1.4*c2+vec3(.9,.10,.01)*exp(-vo.x*11.)*.9)*uK*uK*fl;
 float rim=pow(1.-sat(dot(P,v)),3.2);c+=vec3(1.,.62,.32)*rim*sat(.25+dot(P,L)*1.1)*1.5;return vec4(c,1.);}`, 'vec3(5.,1.2,.15)');

/* 電：玻璃球裡的電漿。霧、中心與玻璃在這裡畫，電弧另外畫成光帶 */
const VOLT = material(`vec4 mat(vec3 ro,vec3 rd,vec2 p){vec2 h=ball(ro,rd,1.);float ed=length(p)/uRad;if(h.x<0.)return vec4(vec3(.22,.30,1.)*exp(-(ed-1.)*5.5)*.30,0.);
 float st=(h.y-h.x)/8.,t=h.x+st*ign(gl_FragCoord.xy);vec3 c=vec3(0.);for(int i=0;i<8;i++){vec3 P=ro+rd*t;t+=st;float r=length(P);c+=mix(vec3(.62,.22,1.),vec3(.14,.40,1.),smoothstep(.2,.9,r))*(.060*exp(-r*2.4)+.034+.006*smoothstep(.70,1.,r))*st*3.;}
 float b=dot(ro,rd),m=sqrt(max(dot(ro,ro)-b*b,0.));c+=vec3(.80,.62,1.)*((1.-smoothstep(.085,.115,m))*1.5+.05/(m*m*18.+.10)*.42);
 vec3 P=ro+rd*h.x;float nv=sat(dot(-rd,P)),F=.04+.96*pow(1.-nv,5.);c+=vec3(.9,.95,1.)*smoothstep(.955,.985,dot(reflect(rd,P),normalize(vec3(-.42,.72,.42))))*.35*smoothstep(.35,.6,fract(P.y*2.2+.1))+skyTex(reflect(rd,P),3.)*F*1.2+vec3(.20,.34,1.)*pow(1.-nv,3.5)*.40;return vec4(c,.86);}`, 'vec3(1.4,1.8,5.)');
/* 每一道電弧從中心走到玻璃，路上一直改道，半路岔出一條；第一道會去找滑鼠。每個實例是其中一小段 */
const ARC_VS = VS(`layout(location=0) in vec4 a;uniform float uTime,uAsp,uFoc,uRad;uniform vec2 uOff,uPtr;out vec2 vUv;out vec4 vA;
float h(float x){x=fract(x*.1031);x*=x+33.33;x*=x+x;return fract(x);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
vec2 wig(float r,float i){float t=uTime*(1.1+.25*h(i)),e=r*5.2-t*1.6+i*17.;return vec2(sin(e)+.55*sin(e*2.3+i)+.32*sin(e*5.1-t*3.)+.16*sin(e*11.7+t*5.),cos(e*1.1+2.)+.55*sin(e*2.7+i*3.)+.32*cos(e*4.7+t*3.4)+.16*cos(e*12.9-t*4.))*.105*smoothstep(.10,.40,r)*(1.-.45*smoothstep(.75,1.,r));}
vec3 D,U,V;vec3 at(float r){vec2 w=wig(r,a.x);if(a.w>.5)w+=wig(r+3.7,a.x+.5)*smoothstep(.42,1.,r)*1.5;return D*sqrt(max(r*r-dot(w,w),0.))+U*w.x+V*w.y;}
vec2 scr(vec3 p){return p.xy/(4.2-p.z)*uFoc;}
void main(){float i=a.x,t=uTime*.16;D=normalize(vec3(h(i*7.+1.3),h(i*13.+72.),h(i*19.+144.))*2.-1.+.55*vec3(sin(t*1.7+i*2.),cos(t*1.3+i*3.),sin(t*1.1+i*5.)));if(i<.5)D=normalize(mix(D,vec3(clamp(uPtr*vec2(uAsp,1.)-uOff,-1.,1.)/uRad*.75,.65),.8));
 U=normalize(cross(D,abs(D.y)<.9?vec3(0,1,0):vec3(1,0,0)));V=cross(D,U);float end=float(gl_VertexID>>1),side=float(gl_VertexID&1)*2.-1.,r=mix(a.y,a.z,end);bool cap=a.y==a.z;vec3 P=at(r);
 vec2 T=scr(at(min(r+.02,1.)))-scr(at(r-.02));T/=max(length(T),1e-5);const float R=.085;float w=R*uFoc/(4.2-P.z),over=cap&&(r>.5?end>.5:end<.5)?1.:0.;
 vec2 s=scr(P)+vec2(-T.y,T.x)*side*w+T*over*(r>.5?w:-w)+uOff;gl_Position=vec4(s/vec2(uAsp,1.),0.,1.);vUv=gl_Position.xy*.5+.5;vA=vec4(side*R,over*R,r,(.34+.66*smoothstep(.25,.65,n1(i*3.1+uTime*.9)))*(a.w>.5?smoothstep(.42,.55,r)*.55:1.));}`);
const ARC_FS = FS(`in vec4 vA;void main(){const float R=.085;float d=vA.x*vA.x+vA.y*vA.y,k=1.-d/(R*R);if(k<=0.)discard;vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;float e=length(p)/uRad;if(e>1.01)discard;if(uIn<1.||uOut>0.){float f=front(p);if(f>uIn*1.3-.15||f<uOut*1.3-.15)discard;}
 float q=vA.x*vA.x+sq(vA.z-1.)+vA.y*vA.y;vec3 c=vec3(.66,.74,1.)*.0056/sqrt(d+.000013)*k*k*k*k+mix(vec3(.62,.22,1.),vec3(.14,.40,1.),smoothstep(.2,.9,vA.z))*.0082/sqrt(d+.0016)*k*k*k+vec3(.70,.50,1.)*(exp(-q*620.)*1.5+exp(-q*190.)*.35)*k*k;o=vec4(c*vA.w*smoothstep(1.01,.985,e),0.);}`, BALL);

/* 暗物質：球沒有了。只剩它後面的星系被彎成弧、繞成環（奇異等溫球的簡化算法） */
const DARK = FS(`uniform sampler2D uH;uniform float uGal;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;float f=front(p),a=uIn*1.3-.15;if(f>a)discard;float r=length(p),E=uRad*1.12*uK;
 vec2 s=p-p*E/sqrt(r*r+.0035);float mag=1./max(abs(1.-E/max(r,.02)),.10);
 vec3 rd=normalize(vec3(s/uFoc,-1.));vec2 u=(s+uOff*.4)*.265+vec2(.565,.47)+vec2(uTime*.0009,0.);vec3 g=texture(uH,vec2(u.x,1.-u.y)).rgb;g=max(g-.012,0.)*4.2;
 vec3 c=mix(back(vec3(0.,0.,CAM),rd,0.),g+glyph(vec3(0.,0.,CAM),rd),uGal);c*=min(mag,5.)*.55+.45;
 float e=r/uRad;if(uIn<1.)c+=vec3(.6,1.4,4.)*exp(-(a-f)*46.)*exp(-max(e-1.02,0.)*9.);
 o=vec4(c,1.);}`, BALL);

/* 圍著球轉的碎屑：金珠、葉屑、水珠、火星、塵土、電花 */
const BITS_VS = VS(`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec4 uTint;uniform vec3 uTint2;uniform vec2 uOff;uniform float uFoc,uAsp,uTime,uPx,uRise,uSize,uSpread,uOnly;out vec4 vC;out float vS;
void main(){float t=uTime*(.05+.12*b.x)*(b.y>.5?1.:.8),R=mix(1.22,3.4,pow(a.x,1.7))*uSpread,A=a.y*6.2831+t,I=(a.z-.5)*2.2;vec3 p=vec3(cos(A)*R,sin(A)*R*sin(I*.5)*.8,sin(A)*R*cos(I*.5));p.y+=(a.w-.5)*.9;
 float up=fract(b.z+uTime*(.05+.07*b.w));p=mix(p,vec3(p.xz*(.35+.65*up)*.62,p.y)*.0+vec3(p.x*(.45+.5*up),mix(-.6,3.2,up)+.2*sin(uTime+b.x*20.),p.z*.6),uRise);p+=.05*sin(uTime*vec3(.7,.9,.6)+a.xyz*40.);
 float z=4.2-p.z;if(z<.35||b.w>uOnly){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}
 bool hid=dot(p.xy,p.xy)*z*z<1.02*z*z&&p.z<0.;vec2 s=p.xy/z*uFoc+uOff;gl_Position=vec4(s/vec2(uAsp,1.),0.,1.);float d=abs(z-4.2)*2.2,S=uSize*uPx*(1.5+7.*pow(b.y,9.))*4.2/z,c=S+d*uPx*2.2;gl_PointSize=clamp(c,1.5,70.);vS=c;
 float tw=.6+.4*sin(uTime*(2.+3.*b.x)+b.z*30.);vC=vec4(mix(uTint.rgb,uTint2,b.x)*uTint.a*tw*min(1.,S*S/(c*c)*1.9)*(hid?.0:1.)*mix(1.,sin(up*3.1416),uRise),1.);}`);

const NAMES = '金木水火土電？';
/* 每種材質：大字顏色、亮度、碎屑顏色與大小、是否往上飄 */
const LOOK = [
  { gc: [1.0, .55, .16], tint: [1, .62, .20, 1.5], tint2: [1, .82, .45], rise: 0, size: 1.1, bloom: .50, streak: .20, exp: .95 },
  { gc: [.52, .72, .22], tint: [.55, .75, .16, 1.0], tint2: [.95, .70, .22], rise: 0, size: 1.3, bloom: .50, streak: .05, exp: 1.0 },
  { gc: [.22, .62, 1.0], tint: [.35, .75, 1, 1.0], tint2: [.8, .95, 1], rise: 0, size: 1.4, bloom: .42, streak: .16, exp: 1.0 },
  { gc: [1.0, .28, .05], tint: [1, .30, .05, 3.0], tint2: [1, .62, .18], rise: 1, size: .8, bloom: .62, streak: .10, exp: .92 },
  { gc: [.85, .46, .20], tint: [.85, .55, .30, .55], tint2: [1, .8, .55], rise: 0, size: 1.0, bloom: .42, streak: .05, exp: 1.0 },
  { gc: [.34, .46, 1.0], tint: [.40, .55, 1, 1.6], tint2: [.85, .6, 1], rise: 0, size: .8, bloom: .40, streak: .16, exp: .92 },
  { gc: [.20, .30, .62], tint: [.3, .4, .8, .25], tint2: [.6, .7, 1], rise: 0, size: .7, bloom: .45, streak: .12, exp: 1.0 }
];
/* 捲動的節拍（單位：幾個畫面高） */
export const BEAT = { cover: .42, fly: 1.55, first: 1.95, each: .82, turn: .30, tail: .55 };
export const OPEN_LENGTH = BEAT.first + NAMES.length * BEAT.each + BEAT.tail;

export const open = {
  cost: 1,
  async build(env) {
    const { g } = env, { gl } = g, prog = (n, fs) => g.program(n, FULL_VS, fs);
    const cover = await prog('封面', COVER), tex = await Promise.all([g.image(`${env.base}/assets/img/linkedin/ai-god-universe-control-plane.jpg`), g.image(env.url('cover-back.webp')), g.image(env.url('cover-frame.webp')), g.image(env.url('cover-mask.webp'), { srgb: false })]);
    const mats = [], born = [], names = [GOLD, WOOD, WATER, FIRE, EARTH, VOLT, DARK]; let space = null, sky = null, hudf = null, bits = null, arcs = null, glyphs = [], more = null;
    const segs = []; for (let i = 0; i < 14; i++) for (const [r0, n, fork] of [[.06, 30, 0], [.42, 18, 1]]) { for (let j = 0; j < n; j++) segs.push(i, mix(r0, 1, j / n), mix(r0, 1, (j + 1) / n), fork); segs.push(i, 1, 1, fork); if (!fork) segs.push(i, r0, r0, 0); }
    const bolts = g.mesh(new Float32Array(segs), 4, [[0, 4, 0, 1]]), make = async (i) => { if (i === 5) arcs ??= await g.program('電弧', ARC_VS, ARC_FS); mats[i] ??= await prog(NAMES[i], names[i]); };
    const r = seeded(7919), seeds = new Float32Array(1600 * 8); for (let i = 0; i < seeds.length; i++) seeds[i] = r();
    const dots = g.mesh(seeds, 8, [[0, 4, 0], [1, 4, 4]]);
    // 封面先動起來，其餘材質在背景一支一支編譯
    const base = (async () => {
      [sky, space, bits] = await Promise.all([env.tex('sky'), prog('星空', SPACE), g.program('碎屑', BITS_VS, DOT_FS)]);
      await Promise.race([document.fonts?.load?.('600 400px "Noto Serif TC"', NAMES) ?? 0, new Promise((k) => setTimeout(k, 2500))]).catch(() => {});
      for (const ch of NAMES) {
        const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, N, N); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${N * .80}px "Noto Serif TC","Songti TC","PMingLiU",serif`; x.fillText(ch, N / 2, N * .52);
        const t = gl.createTexture(); g.bind(6, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); g.sampler(gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, g.EDGE); glyphs.push(t); await g.frame();
      }
    })(), rest = () => (more ??= (async () => {
      // 七種材質一起送去編譯，哪一種先好就先用；還沒好的先只看到後面的大字
      await Promise.all([base, ...names.map((_, i) => make(i)), (async () => { hudf ??= await env.tex('hudf'); })()]);
    })());
    if (!env.lab) rest().catch((e) => { env.fail?.(e); });
    return {
      wait: env.lab ? async (v) => { const k = clamp(Math.floor((v.s - BEAT.first) / BEAT.each), 0, 6); for (const i of [k - 1, k]) if (i >= 0 && v.s > BEAT.fly - .1) await make(i); if (k === 6) hudf ??= await env.tex('hudf'); await base; } : rest,
      draw(v) {
        const { base, asp, s = v.q * OPEN_LENGTH } = v, tall = asp < 1;
        const rad = tall ? Math.min(.50, asp * .78) : .56, off = tall ? [0, .30] : [Math.min(asp * .30, .62), .0], foc = rad * Math.sqrt(4.2 * 4.2 - 1);
        const [gx, gy, gh] = tall ? [0, -.36, 1.02] : [-Math.min(asp * .235, .52), .14, 1.72], gp = [(gx - off[0]) / foc * 6.4, (gy - off[1]) / foc * 6.4, gh / foc * 6.4];
        const at = (s - BEAT.first) / BEAT.each, k = clamp(Math.floor(at), 0, 6), turn = k === 0 ? 1 : smooth(0, BEAT.turn / BEAT.each, at - k), burn = smooth(BEAT.fly - .06, BEAT.first + .30, s);
        const A = LOOK[Math.max(0, k - 1)], B = LOOK[k], L = (f) => Array.isArray(A[f]) ? A[f].map((x, i) => mix(x, B[f][i], turn)) : mix(A[f], B[f], turn);
        const live = burn > 0 && glyphs.length === 7 && space, grown = (i) => { if (!mats[i]) return 0; born[i] ??= v.t; return env.lab ? 1 : smooth(0, .7, v.t - born[i]); };
        const ball = { ...base, uOff: off, uFoc: foc, uRad: rad, uGp: gp, uSky: 0, uG: 1, uLod: Math.max(0, Math.log2(4096 / 6.283 / (foc * v.h / 2)) - .4), uK: 1, uIn: 1, uOut: 0 };
        if (live) {
          g.bind(0, sky.tex); const dark = k === 6 ? turn : 0;
          if (dark < 1) {
            g.bind(1, glyphs[turn < .5 && k ? k - 1 : k]); const gly = Math.abs(turn * 2 - 1) * smooth(BEAT.first - .1, BEAT.first + .5, s) * .85;
            space.use({ ...ball, uGc: turn < .5 && k ? A.gc : B.gc, uGly: gly, uK: .85 }); g.tri(); g.over();
            const one = (i, uIn, uOut, extra) => { g.bind(1, glyphs[i]); mats[i].use({ ...ball, uGc: LOOK[i].gc, uGly: gly, uIn, uOut, ...extra }); g.tri(); if (i === 5) { g.add(); arcs.use({ ...ball, uIn, uOut }); bolts.quads(); g.over(); } };
            const cool = (i) => (i === 4 ? { uK: 1 - smooth(.30, .92, at - 4) } : {});
            if (turn < 1 && k && mats[k - 1]) one(k - 1, 1, turn, cool(k - 1)); if (k < 6 && mats[k]) one(k, Math.min(turn, grown(k)), 0, cool(k));
            bits.use({ uTint: L('tint'), uTint2: L('tint2'), uOff: off, uFoc: foc, uAsp: asp, uTime: v.t, uPx: v.px, uRise: smooth(.3, .7, L('rise')), uSize: L('size'), uSpread: 1, uOnly: v.low ? .5 : 1 }); g.add(); dots.points();
          }
          if (dark > 0 && mats[6] && hudf) { g.solid(); g.bind(1, glyphs[6]); g.bind(2, hudf.tex); const drift = smooth(0, 1.4, at - 6); mats[6].use({ ...ball, uH: 2, uGc: B.gc, uGly: .30 * smooth(.35, .8, at - 6) * (1 - smooth(1.0, 1.4, at - 6)), uIn: turn, uK: smooth(0, .9, at - 6) * (1 - .12 * drift), uGal: 1 }); g.tri(); }
          g.solid();
        }
        const cov = 1 - smooth(BEAT.first + .22, BEAT.first + .30, s);
        if (cov > 0) {
          const fit = tall ? [.10, 0, .62, .62 * 1.5 / asp] : asp > 1.5 ? [0, 0, 1, 1.5 / asp] : [.02, 0, asp / 1.5, 1]; if (!tall && asp <= 1.5) fit[0] = clamp(.49 - fit[2] * .5, 0, 1 - fit[2]);
          // 太陽要停在球的位置、放大到球的大小
          const sun = [.2122, .1074], aim = [fit[0] + (off[0] / asp * .5 + .5) * fit[2], fit[1] + (.5 - off[1] * .5) * fit[3]], rest0 = .0977 / fit[3] * 2, zoom = Math.max(rad / rest0, 1.05), e = clamp((s - BEAT.cover * .4) / (BEAT.fly - BEAT.cover * .4)), go = e * e * (3 - 2 * e);
          const dmax = (1 - 1 / zoom) / .024, kk = 5.0, dol = dmax * (Math.exp(kk * go) - 1) / (Math.exp(kk) - 1), pan = smooth(.12, .98, e), sc = 1 / (1 - dol * .024);
          if (live) g.over(); tex.forEach((x, i) => g.bind(i, x.tex));
          const idle = 1 - smooth(0, .3, e);
          cover.use({ ...base, uC: 0, uB: 1, uF: 2, uM: 3, uFit: fit, uPan: [(aim[0] - sun[0]) * pan, (aim[1] - sun[1]) * pan], uPar: [(v.ptr[0] * .030 + .007 * Math.sin(v.t * .23)) * idle, (-v.ptr[1] * .018 + .004 * Math.sin(v.t * .31)) * idle], uBallP: off, uDol: dol, uBurn: live ? burn : 0, uTall: tall ? 1 : 0, uGo: smooth(.45, .95, e), uSunP: [((sun[0] + (aim[0] - sun[0]) * pan - fit[0]) / fit[2] * 2 - 1) * asp, 1 - (sun[1] + (aim[1] - sun[1]) * pan - fit[1]) / fit[3] * 2, rest0 * sc] }); g.tri(); g.solid();
        }
        const tone = live ? smooth(BEAT.fly, BEAT.first + .2, s) : 0;
        return { tone, flat: 1, exposure: mix(1, L('exp'), tone), bloom: mix(.16, L('bloom'), tone), streak: L('streak') * tone, soft: .03, vignette: mix(.35, .8, tone), ca: .02 * tone, grain: .018 };
      },
      free() { glyphs.forEach((t) => gl.deleteTexture(t)); tex.forEach((x) => gl.deleteTexture(x.tex)); dots.free(); bolts.free(); }
    };
  }
};
