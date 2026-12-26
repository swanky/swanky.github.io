/* 遠行三幕：以 0.1、0.5、0.9 倍光速看真實的星空；湖上的燈籠；回頭望向地球，直到台灣的日出 */
import { FULL_VS, seeded, clamp, mix, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

const rad = (d) => d * Math.PI / 180, norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k);
/* 相機三軸：右、上、後（欄優先），看向 f */
const look = (f, up, roll = 0) => { const b = f.map((x) => -x), r0 = norm(cross(up, b)), u0 = cross(b, r0), c = Math.cos(roll), s = Math.sin(roll), r = add(r0.map((x) => x * c), u0, s), u = add(u0.map((x) => x * c), r0, -s); return [...r, ...u, ...b]; };

/* ── 飛行：9,096 顆星的真實方位、亮度、顏色（耶魯亮星星表第五版）；
   位置往前聚用光行差公式，顏色與亮度用都卜勒因子算，前藍後紅 ── */
const BEAM = `uniform float uBeta;uniform vec3 uHead;
/* 船上看到的方向 ↔ 靜止時的方向 */
vec3 toShip(vec3 n){float c=dot(n,uHead),k=(c+uBeta)/(1.+uBeta*c);vec3 t=n-uHead*c;float l=length(t);return uHead*k+(l>1e-5?t/l:vec3(0.))*sqrt(max(1.-k*k,0.));}
vec3 toRest(vec3 n){float c=dot(n,uHead),k=(c-uBeta)/(1.-uBeta*c);vec3 t=n-uHead*c;float l=length(t);return uHead*k+(l>1e-5?t/l:vec3(0.))*sqrt(max(1.-k*k,0.));}
float shift(float c){return (1.+uBeta*c)/sqrt(1.-uBeta*uBeta);}
float vis(float T){return 1./(exp(26160./T)-1.);}
`;
const FLY_VS = VS(BEAM + `layout(location=0) in vec4 a;layout(location=1) in float b;uniform mat3 uCam;uniform float uFoc,uAsp,uPx,uTime,uGain;out vec4 vC;out float vS;
vec3 kelvin(float T){vec3 l=vec3(.610,.549,.465),k=pow(vec3(.55)/l,vec3(5.))/(exp(14.388/(l*T*1e-3))-1.);return k/max(max(k.r,k.g),k.b);}
void main(){vec3 n=normalize(a.xyz),s=toShip(n)*uCam;if(s.z>-.05){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}gl_Position=vec4(s.xy/-s.z*uFoc/vec2(uAsp,1.),0.,1.);
 float bv=b*2.6-.4,T=4600.*(1./(.92*bv+1.7)+1./(.92*bv+.62)),D=shift(dot(n,uHead)),T2=clamp(T*D,900.,60000.);float m=a.w*10.-1.5,f=pow(10.,-.4*(m-2.1))*vis(T2)/vis(T)/(D*D);
 float S=uPx*(1.9+2.7*pow(f,.34)),g=min(f*1.6,1.)*.80+min(pow(f,.55)*1.25,3.6);S=min(S,26.*uPx);float tw=1.;gl_PointSize=S*2.4;vS=1.;vC=vec4(mix(vec3(1.),kelvin(T2),.86)*g*uGain*tw,1.);}`);
const STAR_FS = VS(`in vec4 vC;in float vS;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;vec2 q=abs(p);float x=(exp(-q.y*34.)*exp(-q.x*4.2)+exp(-q.x*34.)*exp(-q.y*4.2))*.30;o=vec4(vC.rgb*(exp(-d*24.)*1.9+exp(-d*5.)*.12+x*smoothstep(.9,2.2,max(vC.r,vC.b)))*(1.-d),0.);}`);
const FLY_BG = FS(`uniform sampler2D uSky;uniform mat3 uCam;uniform float uFoc,uSun,uGlow;uniform vec2 uSunP;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);vec3 d=uCam*normalize(vec3(p/uFoc,-1.));vec3 n=toRest(d);float D=shift(dot(n,uHead));
 // 銀河貼圖用赤道座標：赤經往左增加
 float ra=atan(n.y,n.x)/TAU;vec3 c=textureLod(uSky,vec2(fract(.5-ra),.5-asin(clamp(n.z,-1.,1.))/PI),clamp(1.+log2(D),0.,4.)).rgb;float g=dot(c,vec3(.3,.5,.2));c=mix(vec3(g),c,.9);
 float T=4700.,k=vis(clamp(T*D,800.,40000.))/vis(T);vec3 tint=mix(vec3(1.25,.55,.22),vec3(.52,.76,1.5),smoothstep(.55,1.9,D));c*=mix(vec3(.72,.86,1.45),tint,smoothstep(0.,.35,uBeta))*min(k,7.)*.62;
 vec2 s=p-uSunP;float r=length(s);c+=vec3(1.,.86,.62)*(exp(-r*r/(uSun*uSun+1e-5))*9.*step(.0001,uSun)+uGlow*(.012/(r*r+.012)));o=vec4(c,1.);}`, BEAM);
const speed = (q) => (q < .30 ? .1 * smooth(.08, .26, q) : q < .55 ? mix(.1, .5, smooth(.34, .50, q)) : mix(.5, .9, smooth(.58, .76, q)));   // 光速的幾倍
const flight = {
  cost: 1,
  live: (q) => speed(q).toFixed(2),
  async build(env) {
    const { g } = env, [bg, st, sky, raw] = await Promise.all([g.program('飛行星空', FULL_VS, FLY_BG), g.program('亮星', FLY_VS, STAR_FS), env.tex('sky'), fetch(env.url('stars.bin')).then((r) => { if (!r.ok) throw new Error('stars.bin'); return r.arrayBuffer(); })]);
    const n = raw.byteLength / 8, D = new DataView(raw), A = new Float32Array(n * 5); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) A[i * 5 + k] = D.getInt16(i * 8 + k * 2, true) / 32767; A[i * 5 + 3] = D.getUint8(i * 8 + 6) / 255; A[i * 5 + 4] = D.getUint8(i * 8 + 7) / 255; }
    const m = g.mesh(A, 5, [[0, 4, 0], [1, 1, 4]]), ra = rad(219.9), de = rad(-60.83), head = [Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de)];
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1;
        const beta = speed(q), end = smooth(.86, 1, q);
        const off = [tall ? 0 : -.16, tall ? -.10 : 0], f = norm(add(add(head, [0, 0, 1], (v.ptr[1] * .10 + off[1])), norm(cross(head, [0, 0, 1])), (v.ptr[0] * .16 + off[0]))), cam = look(f, [0, 0, 1], .35 + t * .004), foc = 1.02;
        const h = [dot(head, cam.slice(0, 3)), dot(head, cam.slice(3, 6)), -dot(head, cam.slice(6, 9))], sp = [h[0] / h[2] * foc, h[1] / h[2] * foc];
        g.bind(0, sky.tex); bg.use({ ...base, uSky: 0, uCam: cam, uFoc: foc, uBeta: beta, uHead: head, uSun: mix(0, .30, end ** 3), uGlow: .10 * smooth(.6, .85, q) + end * 1.6, uSunP: sp }); g.tri(); g.add();
        st.use({ uBeta: beta, uHead: head, uCam: cam, uFoc: foc, uAsp: asp, uPx: v.px, uTime: t, uGain: 1 - end * .7 }); m.points(); g.solid();
        return { bloom: .62, spread: .85, streak: .10 + .08 * end, exposure: 1.05 + end * 1.2, vignette: .6, ca: .02 + .08 * smooth(.4, .8, q) };
      }, free() { m.free(); }
    };
  }
};

/* ── 燈籠湖 ── */
const LAKE_SKY = `uniform sampler2D uSky;
vec3 heaven(vec3 d){vec3 e=d;e.xy*=rot(-.55);e.yz*=rot(.95);e.xz*=rot(.05+uTime*.0025);vec3 c=textureLod(uSky,vec2(.5-atan(e.z,e.x)/TAU,.5-asin(clamp(e.y,-1.,1.))/PI),.6).rgb;float g=dot(c,vec3(.3,.5,.2));c=mix(vec3(g),c,.85)*mix(vec3(.55,.80,1.8),vec3(1.05,.86,.95),smoothstep(.02,.45,g))*.92;
 float h=max(d.y,0.);c*=smoothstep(-.02,.30,h);c+=vec3(.020,.045,.16)*exp(-h*3.2)+vec3(.40,.14,.06)*exp(-h*13.)*.42;c+=starDust(d,.08)*smoothstep(.03,.25,h)*1.1;return c;}
float ridge(float x,float k){return .030+.055*vn(vec2(x*2.1+k,k))+.028*vn(vec2(x*6.3+k,3.))+.008*vn(vec2(x*23.,k));}
vec3 view(vec3 d){vec3 c=heaven(d);float x=d.x/max(-d.z,.2),y=d.y/max(-d.z,.2);float a=ridge(x,4.)*1.5,b=ridge(x*1.4,9.)*.85;c=mix(c,vec3(.010,.018,.055)+vec3(.05,.025,.03)*exp(-y*24.),smoothstep(.0035,-.0035,y-a));c=mix(c,vec3(.004,.007,.022),smoothstep(.0035,-.0035,y-b));return c;}
`;
const LAKE_BACK = FS(`uniform float uFoc,uHor,uFlip;void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-vec2(0.,uHor);if(uFlip>.5)p.y=-p.y;vec3 d=normalize(vec3(p/uFoc,-1.));o=vec4(d.y>-.002?view(d):vec3(0.),1.);}`, LAKE_SKY);
const LAKE_WATER = FS(`uniform sampler2D uR;uniform float uFoc,uHor,uH,uPulse;uniform vec2 uHit;
float wave(vec2 p){float t=uTime;return .50*vn(p*vec2(.9,1.7)+vec2(t*.22,t*.35))+.30*vn(p*vec2(2.1,3.9)+vec2(-t*.40,t*.52))+.16*vn(p*vec2(5.2,9.1)+vec2(t*.7,-t*.6))+.07*vn(p*vec2(12.,20.)-t*.9);}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-vec2(0.,uHor);if(p.y>=0.)discard;float z=uH*uFoc/max(-p.y,.0015);vec2 P=vec2(p.x*z/uFoc,z);float e=.03+z*.004;
 vec2 n=vec2(wave(P+vec2(e,0.))-wave(P-vec2(e,0.)),wave(P+vec2(0.,e))-wave(P-vec2(0.,e)))/(2.*e);
 // 點一下湖面，漣漪往外走
 vec2 q=P-uHit;float r=length(q),w=r-uPulse*2.6;n+=q/max(r,.01)*sin(w*9.)*exp(-w*w*2.6)*exp(-uPulse*.7)*1.1*step(.001,uPulse);
 float amp=1./(1.+z*.13);vec2 uv=vUv;vec3 c=vec3(0.);float s=0.;for(int i=0;i<9;i++){float k=(float(i)-4.+ign(gl_FragCoord.xy)-.5)/4.;vec2 o2=vec2(n.x*.030,(n.y*.060+k*.045*(.35+.65*abs(n.y)*3.))*(.35+.65*amp))*mix(1.,.55,smoothstep(4.,30.,z));float g=exp(-k*k*1.2);c+=min(textureLod(uR,clamp(uv+o2,vec2(.001),vec2(.999,uHor*.5+.499)),1.).rgb,vec3(6.))*g;s+=g;}c/=s;
 float ct=uH/sqrt(uH*uH+z*z),F=.02+.98*pow(1.-ct,5.);c*=mix(.30,.96,F);c+=vec3(.004,.012,.050)*(1.-F)+vec3(.02,.05,.15)*pow(max(n.y*.5+.35,0.),3.)*.10;c+=vec3(.55,.70,1.)*pow(max(n.x*.6+n.y*.8-.35,0.),7.)*.05*amp;
 o=vec4(c,1.);}`);
/* 燈籠：照封面插畫的樣子，木框、菱格紙窗，裡面一盞火 */
const LAN_VS = VS(`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform float uFoc,uAsp,uHor,uH,uTime,uLift,uFlip,uPull;uniform vec2 uSway;out vec2 vP;out vec4 vK;out float vZ;
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float z=a.z,fl=b.x,up=0.;vec3 P=vec3(a.x+sin(uTime*.05+a.w*9.)*.35+uTime*.012*(b.y-.5),0.,z);
 // b.z 是輪到它升起的時間；升起來以後一邊飄一邊晃
 float go=max(uLift*1.25-b.z,0.);if(fl>.5){up=fract(b.z+uTime*.0085*(.6+b.y))*15.-1.;go=1.;}else up=go*go*(5.+6.*b.y);P.y=up+a.y*(.5+.5*0.)+.02*sin(uTime*(.9+b.y)+a.w*20.);P.x+=sin(uTime*.3+a.w*12.)*.25*min(up,3.);
 float rise=clamp(up*3.,0.,1.);if(uFlip>.5)P.y=-P.y;float y=P.y-uH;vec2 c=vec2(P.x+uSway.x*.35,y)/z*uFoc;float s=a.y*2.6/z*uFoc;float tl=.10*sin(uTime*.7+a.w*15.)*rise+.03*sin(uTime+a.w*7.);vec2 q=k;q=mat2(cos(tl),sin(tl),-sin(tl),cos(tl))*q;
 gl_Position=vec4((c+q*s+vec2(0.,uHor))/vec2(uAsp,1.),0.,1.);if(fl>.5&&P.y*(uFlip>.5?-1.:1.)<.3)gl_Position=vec4(2.);vP=k*2.6;if(uFlip>.5)vP.y=-vP.y;vK=vec4(a.w,b.y,rise,fl);vZ=z;}`);
const LAN_FS = VS(`in vec2 vP;in vec4 vK;in float vZ;uniform float uTime,uGlow;out vec4 o;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){float f=.80+.13*sin(uTime*(2.3+vK.y)+vK.x*40.)+.07*sin(uTime*(5.1+vK.y*2.)+vK.x*17.);vec2 p=vP;float r=length(p*vec2(1.,.92)),far=exp(-vZ*.020);
 vec3 glow=vec3(1.,.36,.07)*(exp(-r*2.1)*.42+exp(-r*.95)*.05)*(1.-smoothstep(1.9,2.6,r))*f*uGlow;
 float w=.56+.05*p.y,body=bx(p-vec2(0.,-.02),vec2(w,.60)),roof=max(bx(p-vec2(0.,.70),vec2(.74-.55*max(p.y-.64,0.)*3.2,.09)),-1.),base=bx(p-vec2(0.,-.68),vec2(.72,.055)),knob=length(p-vec2(0.,.90))-.06;
 float px=fwidth(p.y)*1.2+.001,A=1.-smoothstep(-px,px,min(min(body,roof),min(base,knob)));
 vec2 g=p-vec2(0.,-.10);float lit=exp(-dot(g*vec2(1.1,.95),g*vec2(1.1,.95))*1.7);vec3 paper=mix(vec3(.95,.20,.025),vec3(1.,.62,.20),lit)*(.35+1.9*lit)+vec3(1.,.86,.55)*exp(-dot(g,g)*12.)*1.6;
 // 直柱與菱格
 float bars=min(min(abs(abs(p.x)-w+.035)-.040,abs(abs(p.x)-.20)-.018),abs(abs(p.y+.02)-.56)-.040),d1=abs(fract((p.x+p.y)*2.6)-.5)/2.6*1.4,d2=abs(fract((p.x-p.y)*2.6)-.5)/2.6*1.4;float lat=min(d1,d2)-.010;
 float ink=max(1.-smoothstep(-px,px,bars),(1.-smoothstep(-px,px,lat))*.62)*(1.-smoothstep(-px,px,body));vec3 wood=vec3(.055,.022,.010)+vec3(.55,.20,.05)*lit*.35;vec3 c=mix(paper*f,wood,ink);float solid=1.-smoothstep(-px,px,body);c=mix(vec3(.060,.026,.012)+vec3(.8,.30,.07)*exp(-abs(p.y)*2.)*.30*f,c,solid);
 o=vec4((c*A+glow*(1.-A*.6))*mix(vec3(.55,.62,1.),vec3(1.),far)*mix(.45,1.,far),A);}`);
const lake = {
  cost: .8,
  async build(env) {
    const { g, low } = env, { gl } = g, [back, water, lan, sky] = await Promise.all([g.program('夜空', FULL_VS, LAKE_BACK), g.program('湖水', FULL_VS, LAKE_WATER), g.program('燈籠', LAN_VS, LAN_FS), env.tex('sky')]);
    const r = seeded(4404), L = [], n = low ? 90 : 190, s = low ? 26 : 60;
    for (let i = 0; i < n; i++) { const z = 3.4 + 62 * r() ** 1.7, side = r() < .5 ? -1 : 1; L.push([side * (.9 + r() * (3 + z * .62)), .17 + .12 * r(), z, r(), 0, r(), .05 + .95 * r(), 0]); }
    for (let i = 0; i < s; i++) { const z = 7 + 50 * r() ** 1.3; L.push([(r() - .5) * z * 1.7, .20 + .10 * r(), z, r(), 1, r(), r(), 0]); }
    L.sort((a, b) => b[2] - a[2]); const m = g.mesh(new Float32Array(L.flat()), 8, [[0, 4, 0, 1], [1, 4, 4, 1]]); let R = null, hitT = -99, hit = [0, 6];
    return {
      draw(v) {
        const { base, asp, q, t, w, h } = v, W = Math.max(2, w >> 1), H = Math.max(2, h >> 1); if (!R || R.w !== W || R.h !== H) { R?.free(); R = g.target(W, H, { min: gl.LINEAR_MIPMAP_LINEAR }); }
        const hor = mix(-.10, -.26, smooth(0, .8, q)) + v.ptr[1] * .03 + (asp < 1 ? -.04 : 0), foc = 1.5, u = { uFoc: foc, uHor: hor, uH: .82 }, lift = v.lift ?? 0, sway = [v.ptr[0] * .8 + q * .4, 0];
        if (v.click) { const [x, y] = v.click, yy = y - hor; if (yy < -.02) { const z = .82 * foc / -yy; hit = [x * asp * z / foc, z]; hitT = t; } }
        gl.bindFramebuffer(gl.FRAMEBUFFER, R.fbo); gl.viewport(0, 0, W, H); g.bind(0, sky.tex); back.use({ ...base, ...u, uSky: 0, uFlip: 1 }); g.tri(); g.over();
        const l = { ...u, uAsp: asp, uTime: t, uLift: lift, uSway: sway }; lan.use({ ...l, uFlip: 1, uGlow: 1 }); m.quads(); g.solid(); g.bind(1, R.tex); gl.generateMipmap(gl.TEXTURE_2D);
        v.bindMain(); g.bind(0, sky.tex); back.use({ uFlip: 0 }); g.tri(); g.bind(1, R.tex); water.use({ ...base, ...u, uR: 1, uPulse: clamp(t - hitT, 0, 9), uHit: hit }); g.tri(); g.over(); lan.use({ ...l, uFlip: 0, uGlow: 1 }); m.quads(); g.solid();
        return { bloom: .50, spread: .88, streak: .04, exposure: 1.1, vignette: .8, ca: .015 };
      }, free() { m.free(); R?.free(); }
    };
  }
};

/* ── 回頭望向地球：白天與夜間影像都是 NASA 衛星資料，大氣用單次散射算 ── */
const HOME = FS(`uniform sampler2D uSky,uDay,uNight,uAsia,uCloud;uniform vec3 uRo,uSun;uniform mat3 uCam;uniform float uFoc,uNear,uGlare,uLod;
const float RA=1.028;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),h=b*b-dot(o,o)+r*r;return h<0.?vec2(1e9,-1e9):vec2(-b-sqrt(h),-b+sqrt(h));}
vec2 dens(float h){return exp(-max(h,0.)/vec2(.0032,.00095));}
vec2 sunDepth(vec3 p){vec2 s=sph(p,uSun,1.);if(s.x>0.&&s.x<1e8)return vec2(1e3);float t=sph(p,uSun,RA).y,dt=t/5.;vec2 a=vec2(0.);for(int i=0;i<5;i++)a+=dens(length(p+uSun*dt*(float(i)+.5))-1.)*dt;return a;}
const vec3 BR=vec3(5.8,13.5,33.1)*6.4,OZ=vec3(1.2,2.6,.12)*4.2;const float BM=26.;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);vec3 rd=uCam*normalize(vec3(p/uFoc,-1.)),ro=uRo;vec2 e=sph(ro,rd,1.),a=sph(ro,rd,RA);bool hit=e.x>0.&&e.x<1e8;vec3 c=vec3(0.);
 if(!hit){vec3 d=rd;d.yz*=rot(.4);c=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),.6).rgb*vec3(.62,.80,1.4)*.55+starDust(rd,.075)*1.2;c*=1.-uGlare*.8;float sd=dot(rd,uSun);c+=vec3(1.,.95,.86)*(smoothstep(.99990,.99996,sd)*60.+pow(sat(sd),1800.)*3.);}
 else{vec3 P=ro+rd*e.x,N=P;float lon=atan(-P.z,P.x),lat=asin(clamp(P.y,-1.,1.));vec2 u=vec2(lon/TAU+.5,.5-lat/PI);float mu=dot(N,uSun),fw=uLod+log2(max(e.x,.02));
  vec3 day=textureLod(uDay,u,max(fw,0.)).rgb,ni=textureLod(uNight,u,max(fw,0.)).rgb;vec2 as=(vec2(degrees(lon)-106.,41.-degrees(lat)))/vec2(36.,32.);vec2 ed=min(as,1.-as);float in1=smoothstep(0.,.06,min(ed.x,ed.y));if(in1>0.)ni=mix(ni,textureLod(uAsia,as,max(fw+1.6,0.)).rgb,in1);
  float cl=textureLod(uCloud,u+vec2(uTime*.00002,0.),max(fw-1.,0.)).r;cl=smoothstep(.10,.95,cl);
  float land=smoothstep(.02,.10,day.r-.55*day.b+.03),lit=smoothstep(-.04,.25,mu)*max(mu,.0);vec3 tr=exp(-vec3(.045,.100,.245)/max(mu+.09,.05));
  c=pow(day,vec3(1.05))*lit*tr*mix(3.6,1.9,uNear);vec3 h=normalize(uSun-rd);c+=vec3(1.,.82,.6)*pow(sat(dot(N,h)),90.)*(1.-land)*.55*step(0.,mu)*tr;c=mix(c,vec3(.95)*(lit*tr*mix(1.9,1.35,uNear)+.0015),cl*mix(.95,.8,uNear));
  float dark=smoothstep(.06,-.10,mu);vec3 L=max(ni-vec3(.035,.032,.060),0.);float il=dot(L,vec3(.4,.4,.2));c+=dark*(vec3(1.,.60,.24)*pow(il,1.45)*4.6+vec3(1.,.90,.74)*pow(il,3.)*4.)*(1.-cl*.55)+dark*(ni*vec3(.10,.16,.34)*.55+vec3(.010,.016,.040)*cl);}
 // 大氣：從鏡頭一路走，累加陽光被空氣散射過來的部分
 if(a.y>0.&&a.x<1e8){float t0=max(a.x,0.),t1=hit?e.x:a.y,n=22.,dt=(t1-t0)/n;vec2 od=vec2(0.);vec3 R=vec3(0.),M=vec3(0.),G=vec3(0.);float j=ign(gl_FragCoord.xy);for(float i=0.;i<22.;i++){vec3 P=ro+rd*(t0+dt*(i+j));float h=length(P)-1.;vec2 d=dens(h)*dt;od+=d;vec2 s=sunDepth(P);vec3 k=exp(-(BR*(od.x+s.x)+BM*1.1*(od.y+s.y)+OZ*(od.x+s.x)*.5));R+=k*d.x;M+=k*d.y;
   G+=(vec3(.10,.60,.22)*exp(-sq((h-.0150)*900.))+vec3(.42,.12,.05)*exp(-sq((h-.0215)*420.))*.35)*dt;}
  float c1=dot(rd,uSun),g=.80,ph=.0597*(1.+c1*c1),pm=.1194*((1.-g*g)*(1.+c1*c1))/((2.+g*g)*pow(1.+g*g-2.*g*c1,1.5));vec3 T=exp(-(BR*od.x+BM*1.1*od.y));c=c*(hit?mix(vec3(1.),T,.75):T)+(R*BR*ph+M*BM*pm)*mix(3.4,19.,uNear)+G*.32;}
 o=vec4(c,1.);}`);
const place = (lat, lon) => { const a = rad(lat), o = rad(lon); return [Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)]; };
const home = {
  cost: .75,
  async build(env) {
    const { g } = env, [p, sky, day, night, asia, cloud] = await Promise.all([g.program('地球', FULL_VS, HOME), ...['sky', 'day', 'night', 'asia', 'cloud'].map((k) => env.tex(k))]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, far = smooth(.02, .50, q), land = smooth(.34, .66, q), rise = smooth(.60, .97, q);
        // 從很遠的一個光點，落到台灣西南方上空約七百公里，往東北看
        const over = norm(add(place(23.7, 121).map((x) => x * mix(1, .35, land)), place(16.6, 114.6), land)), dist = 1.112 + 430 * Math.pow(1 - far, 5) * (1 - land) + 2.6 * (1 - land) * far, ro = over.map((x) => x * dist);
        const tw = place(23.8, 121), east = norm(cross([0, 1, 0], over)), north = cross(over, east), ahead = norm(add(add(east.map((x) => x * .74), north, .67), over, -.415 + v.ptr[1] * .03 + (tall ? -.05 : 0))), down = over.map((x) => -x), aim = norm(add(down.map((x) => x * (1 - land)), ahead, land)), side = norm(cross(aim, land > .5 ? over : north));
        const f = norm(add(add(aim, side, v.ptr[0] * .06 * land), east, 0)), up = norm(add(north.map((x) => x * (1 - land)), over, land)), cam = look(f, up, .02);
        // 太陽從東偏南的地平線升起
        const az = norm(add(east.map((x) => x * .80), north, .52)), el = -Math.acos(1 / dist) + mix(-.30, mix(-.115, .040, rise), land), sun = norm(add(az.map((x) => x * Math.cos(el)), over, Math.sin(el))), back = norm(add(add(east.map((x) => x * .72), over, .34), north, -.2)), S = norm(add(back.map((x) => x * (1 - smooth(.30, .55, q))), sun, smooth(.30, .55, q)));
        const foc = mix(1.7, tall ? 1.7 : 2.15, land), sc = [dot(sun, cam.slice(0, 3)), dot(sun, cam.slice(3, 6)), -dot(sun, cam.slice(6, 9))], out = smooth(.88, .97, q), lod = Math.log2(4096 / 6.283 / (foc * v.h / 2)) ;
        [sky, day, night, asia, cloud].forEach((x, i) => g.bind(i, x.tex));
        p.use({ ...base, uSky: 0, uDay: 1, uNight: 2, uAsia: 3, uCloud: 4, uRo: ro, uSun: S, uCam: cam, uFoc: foc, uNear: land, uGlare: rise, uLod: lod }); g.tri();
        return { bloom: mix(.42, .85, rise), spread: mix(.85, 1.02, rise), streak: .5 * rise, exposure: mix(1.15, 1.25, rise) + out * 5, vignette: .7 * (1 - out), ca: .02, paper: smooth(.915, .975, q) };
      }, free() {}
    };
  }
};
export { flight, lake, home };
