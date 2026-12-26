/* 關於「還是不是同一個人」的三幕：兩扇窗、一顆一顆換掉的神經元、看見與摸到的時間差 */
import { FULL_VS, seeded, clamp, mix, smooth } from './gl.js';
import { FS, VS } from './glsl.js';

const SKY = `uniform sampler2D uSky;
vec3 milky(vec3 d,float l){vec3 k=textureLod(uSky,vec2(.5-atan(d.z,d.x)/TAU,.5-asin(clamp(d.y,-1.,1.))/PI),l).rgb;float g=dot(k,vec3(.3,.5,.2));return mix(vec3(g),k,.85)*mix(vec3(.60,.80,1.7),vec3(1.05,.88,.95),smoothstep(.02,.45,g));}
`;

/* ── 兩扇窗：用文章裡的插畫，讓雨真的打在玻璃上，讓火星的風真的吹。
   鏡頭先停在兩封一樣的信，再抬頭看窗外 ── */
const PANES = FS(`uniform sampler2D uPic;uniform float uLook,uTall,uRain;uniform vec2 uZoom;
const vec2 S=vec2(1672.,941.);
float box(vec2 p,vec2 a,vec2 b,float r){vec2 c=(a+b)*.5,h=(b-a)*.5-r,q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
/* 玻璃上的水珠：一欄一欄往下滑，後面拖一串小的 */
vec3 drops(vec2 u,float t,float n){vec2 a=vec2(5.,1.),g=u*a*n;float col=h11(floor(g.x)*7.3+n);g.y+=t*(.55+.35*col)+col*9.;vec2 i=floor(g),f=fract(g)-vec2(.5,0.);vec3 r=h32(i*1.7+n*3.);if(r.x>.62)return vec3(0.);
 float ti=fract(t*.55+r.z),fall=smoothstep(0.,.85,ti)*smoothstep(1.,.85,ti);float x=(r.x*1.6-.5)*.55,wob=sin(u.y*n*9.+sin(u.y*n*5.))*(.5-abs(x))*.18;x+=wob;float y=(fall-.5)*.9+.5;
 vec2 p=(f-vec2(x,y))*a.yx*vec2(1.,1.)/vec2(1.,1.);p.y/=1.;p*=vec2(1.,a.x/a.y*.2);float d=length(p),m=smoothstep(.135,.05,d);
 float trail=smoothstep(.05,.0,abs(f.x-x)-.012)*smoothstep(y-.02,y+.04,f.y)*(1.-f.y);vec2 q=vec2((f.x-x)*1.,(fract(f.y*8.)-.5)*.125);float dq=length(q),mq=smoothstep(.052*(1.-f.y)+.004,.0,dq)*trail*2.;
 vec2 nrm=p*m*9.+q*mq*14.;return vec3(nrm,max(m,mq*.6));}
vec3 scene(vec2 q,float l){return textureLod(uPic,q/S,l).rgb;}
void main(){vec2 v=vUv,L;float side;if(uTall>.5){side=step(v.y,.5);L=vec2(v.x,side>.5?v.y*2.:v.y*2.-1.);}else{side=step(.5,v.x);L=vec2(side>.5?v.x*2.-1.:v.x*2.,v.y);}
 // 每一格的長寬比不同時，用裁切補滿，不拉伸
 float pa=uTall>.5?uAsp*2.:uAsp*.5,ia=834./941.;vec2 fit=pa>ia?vec2(1.,ia/pa):vec2(pa/ia,1.);vec2 k=vec2(L.x-.5,.5-L.y)*fit*uZoom.x;vec2 ctr=mix(vec2(.520,.835),vec2(.5+.0*side,.5),uLook);vec2 lim=.5-fit*uZoom.x*.5;ctr=clamp(ctr,.5-lim,.5+lim);
 vec2 P=(ctr+k)*vec2(834.,941.)+vec2(side*836.,0.);P.x=side>.5?max(P.x,838.):min(P.x,832.);float px=941.*uZoom.x*fit.y/(uRes.y*(uTall>.5?.5:1.)),lod=max(log2(px),0.);
 vec3 c;float T=uTime;vec2 par=uPtr*vec2(9.,-5.);
 if(side<.5){float g1=box(P,vec2(177.,-40.),vec2(834.+60.,655.),2.),g2=min(box(P,vec2(-40.,-40.),vec2(92.,232.),2.),box(P,vec2(-40.,285.),vec2(92.,640.),2.)),g=min(g1,g2),m=smoothstep(1.5,-1.5,g);c=scene(P,lod);
  if(m>0.){vec2 u=P/300.;vec3 d=drops(u,T*.55,2.2)*1.+drops(u*1.0+3.7,T*.8,3.6)*.7+drops(u+9.1,T*1.05,5.4)*.42;d*=uRain;
   // 靜靜黏在玻璃上的小水點
   {vec2 g3=u*30.,i=floor(g3),f=fract(g3)-.5;vec3 r=h32(i);float a=sat(sin(T*.35+r.z*TAU)*.6+.4);vec2 o2=f-(r.xy-.5)*.6;float s=smoothstep(.22*r.x+.02,.0,length(o2))*step(.55,r.z)*a*uRain;d+=vec3(o2*s*5.,s*.6);}
   vec2 Q=P+par-d.xy*62.;Q=vec2(clamp(Q.x,P.x>140.?182.:4.,P.x>140.?830.:88.),clamp(Q.y,3.,P.x>140.?650.:634.));vec3 w=scene(Q,mix(lod+.6*uRain,lod,sat(d.z*2.)));w*=1.+d.z*.35;w+=vec3(.75,.85,1.)*pow(sat(d.z*(1.-length(d.xy-vec2(-.25,-.30))*1.6)),3.)*.55;
   // 玻璃外的雨絲
   for(int i=0;i<3;i++){float z=1.+float(i)*.8;vec2 r=vec2(P.x*.022*z+P.y*.0022,P.y*.0032*z-T*(3.4+z*.7));float k2=h11(floor(r.x)+float(i)*31.),q=fract(r.y+k2*7.);w+=vec3(.42,.58,1.)*smoothstep(.06,.0,abs(fract(r.x)-.5)-.0)*step(.72,k2)*smoothstep(.0,.35,q)*smoothstep(.60,.35,q)*.075/z*uRain;}
   // 遠處的悶雷，七八秒一次，只有雲裡亮一下
   float n=floor(T/7.7),f=fract(T/7.7)*7.7-.8,b=f>0.?exp(-f*4.)+.5*exp(-max(f-.22,0.)*6.)*step(.22,f):0.;w+=vec3(.30,.36,.75)*b*.34*smoothstep(330.,60.,P.y)*smoothstep(.25,.7,vn(P*.006+n*5.))*step(P.y,420.);c=mix(c,w,m);}
  c+=vec3(1.,.50,.16)*smoothstep(690.,900.,P.y)*.03*(sin(T*5.)+sin(T*8.3))*.5*c.r;}
 else{float g=box(P,vec2(928.,11.),vec2(1642.,648.),118.),m=smoothstep(2.,-2.,g);c=scene(P,lod);
  if(m>0.){vec2 Q=P+par;Q=vec2(clamp(Q.x,934.,1637.),clamp(Q.y,16.,642.));float far=smoothstep(330.,300.,Q.y),hzn=smoothstep(520.,330.,Q.y);
   // 熱氣與沙塵
   Q+=vec2(vn(Q*vec2(.02,.05)+vec2(-T*1.1,0.))-.5,vn(Q*vec2(.03,.06)+vec2(-T*.9,4.))-.5)*vec2(2.2,1.6)*hzn*(1.-far);vec3 w=scene(Q,lod);float y=Q.y;
   float d1=fbm2(vec2(P.x*.0052-T*.22,P.y*.021+sin(P.x*.006+T*.12)*.5)),d2=fbm2(vec2(P.x*.012-T*.55,P.y*.045+d1*2.));float band=smoothstep(300.,345.,y)*smoothstep(600.,380.,y);w=mix(w,vec3(1.,.40,.13)*.62,smoothstep(.42,.80,d1*.6+d2*.5)*band*.62);w+=vec3(1.,.38,.10)*smoothstep(.50,.85,fbm2(vec2(P.x*.0035-T*.045,P.y*.010+7.)))*far*.10;
   // 火星的夕陽旁邊是藍的
   vec2 s=P+par*.4-vec2(1135.,318.);float r=length(s*vec2(1.,1.15));w+=(vec3(.16,.42,1.)*exp(-r*.021)*.55+vec3(.65,.85,1.)*exp(-r*r*.0065)*1.6)*(.9+.1*sin(T*.7))*smoothstep(332.,322.,P.y+par.y*.4)+vec3(.10,.26,.62)*exp(-r*.0085)*.12;
   vec2 gr=vec2(P.x*.05-T*2.6,P.y*.11+sin(P.x*.02+T)*.3),i=floor(gr);float k=h12(i);w+=vec3(1.,.62,.32)*step(.93,k)*smoothstep(.16,.0,length(fract(gr)-.5))*band*.55;c=mix(c,w,m);}
  c+=vec3(1.,.50,.16)*smoothstep(690.,900.,P.y)*.03*(sin(T*5.)+sin(T*8.3))*.5*c.r;}
 // 兩封信同時亮起來：封蠟旁有一圈一樣的光
 vec2 e=P-vec2(442.+side*836.,783.);c*=1.+.0*e.x;c+=vec3(1.,.30,.12)*exp(-dot(e,e)*.0011)*(.10+.10*sin(T*1.6))*(1.-uLook);
 float seam=uTall>.5?abs(v.y-.5)*uRes.y:abs(v.x-.5)*uRes.x;c*=smoothstep(.5,2.2,seam);o=vec4(c*mix(.92,1.05,uLook),1.);}`);
const windows = {
  cost: 1,
  async build(env) {
    const { g } = env, [p, pic] = await Promise.all([g.program('雙窗', FULL_VS, PANES), g.image(`${env.base}/assets/img/technical/ai-god-universe-control-plane/two-windows.jpg`)]);
    return {
      draw(v) {
        const { base, q } = v, look = smooth(.28, .66, q);
        g.bind(0, pic.tex); p.use({ ...base, uPic: 0, uLook: look, uTall: v.asp < 1 ? 1 : 0, uRain: .25 + .75 * smooth(.35, .7, q), uZoom: [mix(.50, .985, look), 0] }); g.tri();
        return { bloom: .22, spread: .8, streak: 0, tone: .25, exposure: 1.02, vignette: .45, ca: .008, flat: .6 };
      }, free() {}
    };
  }
};

/* ── 神經元：金色是原來的細胞，鈷藍是換上去的元件。訊號全程沒有停 ── */
const CAM = `uniform mat3 uR3;uniform vec3 uAt;uniform float uFoc,uAsp,uPx,uTime;uniform vec2 uOff;
vec3 cam(vec3 p){return uR3*p+uAt;}
const vec3 BIO=vec3(1.,.36,.10),PINK=vec3(1.,.20,.36),ART=vec3(.09,.30,1.),ICE=vec3(.35,.80,1.);
`;
const AXON_VS = VS(CAM + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec4 k;uniform float uSwap;out vec3 vP;out vec4 vK;out vec3 vW;
void main(){vec3 sw=vec3(sin(uTime*.31+a.y*1.3),cos(uTime*.27+a.x*1.1),sin(uTime*.23+a.z))*.035,P=cam(a.xyz+sw*k.y),Q=cam(b.xyz+sw*k.z);vP=vec3(0.);vK=vec4(0.);vW=vec3(1.);gl_Position=vec4(2.,2.,0.,1.);float n=-.12;if(P.z>n&&Q.z>n)return;if(P.z>n)P=mix(Q,P,(Q.z-n)/(Q.z-P.z));if(Q.z>n)Q=mix(P,Q,(P.z-n)/(P.z-Q.z));
 vec2 p=P.xy/-P.z*uFoc,q=Q.xy/-Q.z*uFoc,D=q-p;float L=max(length(D),1e-5);vec2 u=D/L,m=vec2(-u.y,u.x);float wa=a.w/-P.z*uFoc,wb=b.w/-Q.z*uFoc,g=3.2,ea=wa*g+.0026,eb=wb*g+.0026;vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float t=c.x*.5+.5,e=mix(ea,eb,t);vec2 o=mix(p,q,t)+m*c.y*e+uOff;gl_Position=vec4(o/vec2(uAsp,1.),0.,1.);
 float z=mix(-P.z,-Q.z,t);vP=vec3(mix(k.y,k.z,t),c.y,mix(wa/ea,wb/eb,t));float s=smoothstep(k.x-.012,k.x+.022,uSwap);vK=vec4(s,k.w,exp(-max(z-3.,0.)*.17)*smoothstep(.15,1.2,z),smoothstep(0.,.04,uSwap-k.x)*(1.-smoothstep(.04,.13,uSwap-k.x)));vW=vec3(z,mix(wa,wb,t)*uPx*450.,0.);}`);
const AXON_FS = VS(`in vec3 vP;in vec4 vK;in vec3 vW;uniform float uTime;out vec4 o;
const vec3 BIO=vec3(1.,.36,.10),PINK=vec3(1.,.20,.36),ART=vec3(.09,.30,1.),ICE=vec3(.35,.80,1.);
void main(){float w=max(vP.z,.02),d=abs(vP.y),r=d/w,core=1.-smoothstep(.75,1.05,r),rim=core*pow(clamp(r,0.,1.),2.2),gl=exp(-max(d-w,0.)*5.5)*(1.-smoothstep(.7,1.,d))*.10,thin=min(vW.y*1.3,1.);
 // 換成元件以後，枝幹變成一節一節
 float seg=smoothstep(.30,.36,abs(fract(vP.x*9.)-.5)*1.4+.10),sg=mix(1.,.35+.75*seg,vK.x);
 float x=vP.x*1.35-uTime*.62-vK.y*5.,f=fract(x),id=floor(x),on=step(.30,fract(sin(id*17.3+vK.y*91.)*437.5)),pul=(exp(-(1.-f)*24.)+exp(-(1.-f)*5.)*.20)*on;
 vec3 A=mix(BIO,PINK,smoothstep(.2,1.6,vP.x)),c=mix(A,ART,vK.x),h=mix(vec3(1.,.80,.50),ICE,vK.x);float bias=mix(1.,1.45,vK.x);
 vec3 k=c*(core*.16+rim*.62)*sg*bias+c*gl*1.1+h*pul*(core*2.6+exp(-d*3.)*(1.-d)*.55)+vec3(.62,.82,1.)*vK.w*(core*.42+gl*1.3);o=vec4(k*vK.z*thin,0.);}`);
const SOMA_VS = VS(CAM + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform float uSwap;out vec2 vQ;out vec4 vK;out float vS;
void main(){vec3 P=cam(a.xyz);vQ=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vS=b.y;if(P.z>-.2){gl_Position=vec4(2.,2.,0.,1.);return;}vec2 p=P.xy/-P.z*uFoc+vQ*a.w*2.6/-P.z*uFoc+uOff;gl_Position=vec4(p/vec2(uAsp,1.),0.,1.);float s=smoothstep(b.x-.012,b.x+.022,uSwap);vK=vec4(s,b.y,exp(-max(-P.z-3.,0.)*.17)*smoothstep(.4,1.6,-P.z),smoothstep(0.,.04,uSwap-b.x)*(1.-smoothstep(.04,.15,uSwap-b.x)));}`);
const SOMA_FS = FS(`in vec2 vQ;in vec4 vK;in float vS;
void main(){vec2 q=vQ*2.6;float r=length(q),a=atan(q.y,q.x);vec3 n0=vec3(q,0.);float lum=0.;vec3 c=vec3(0.);float bump=.10*sin(a*5.+vS*20.)+.07*sin(a*3.-vS*9.),R=mix(1.+bump,1.,vK.x);
 const vec3 BIO=vec3(1.,.36,.10),ART=vec3(.09,.30,1.),ICE=vec3(.35,.80,1.);float beat=pow(.5+.5*sin(uTime*3.9-vS*31.),8.);
 if(r<R){float z=sqrt(max(1.-sq(r/R),0.));vec3 n=vec3(q/R,z);float t=texture(uN3,n*.55+vS*3.+uTime*.01).r,t2=texture(uN3,n*1.5+vS).a;float rim=pow(1.-z,2.4);vec3 bio=BIO*(.10+.5*smoothstep(.45,.75,t)*t2+rim*1.25)+vec3(1.,.72,.36)*exp(-dot(q-vec2(.10,.08),q-vec2(.10,.08))*6.)*(.9+2.2*beat);
  // 元件：一顆有格線的水晶球
  vec3 m=n;m.xz*=rot(uTime*.25+vS*6.);m.xy*=rot(.4);vec2 g=vec2(atan(m.z,m.x)*12./TAU,asin(clamp(m.y,-1.,1.))*8./PI);vec2 f=abs(fract(g)-.5);float ln=max(smoothstep(.42,.49,f.x),smoothstep(.42,.49,f.y));vec3 art=ART*(.09+rim*1.5)+mix(ART,ICE,.5)*ln*(.35+.75*z)+ICE*exp(-dot(q,q)*5.)*(.8+2.4*beat);c=mix(bio,art,vK.x);}
 float e=max(r-R,0.);c+=mix(BIO,ART,vK.x)*exp(-e*3.6)*(.12+.20*beat)*(1.-smoothstep(1.7,2.5,r));c+=vec3(.55,.80,1.)*vK.w*(exp(-sq((r-1.-vK.w*.9)*6.))*.55+exp(-r*2.)*.6);o=vec4(c*vK.z,0.);}`);
const DUST_BG = FS(`uniform vec3 uTint;void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);float n=texture(uN3,vec3(p*.22+uPtr*.02,uTime*.008)).r,m=texture(uN3,vec3(p*.55+4.,uTime*.014)).g;vec3 c=vec3(.004,.006,.014)+uTint*smoothstep(.40,.90,n)*smoothstep(.25,.85,m)*.16;c+=starDust(normalize(vec3(p,-1.6)),.05)*.35;o=vec4(c,1.);}`);
const orbit = (yaw, pit) => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pit), d = Math.sin(pit); return [a, b * d, -b * c, 0, c, d, b, -a * d, a * c]; };
const neuron = {
  cost: .9,
  async build(env) {
    const { g, low } = env, [ax, so, bg] = await Promise.all([g.program('神經纖維', AXON_VS, AXON_FS), g.program('細胞本體', SOMA_VS, SOMA_FS), g.program('底色', FULL_VS, DUST_BG)]);
    const r = seeded(302), seg = [], body = [], N = low ? 20 : 34, C = [[0, 0, 0]], dir = () => { const z = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - z * z); return [s * Math.cos(a), z, s * Math.sin(a)]; };
    for (let tries = 0; C.length < N && tries < 4000; tries++) { const p = [(r() - .5) * 13, (r() - .5) * 7.4, (r() - .5) * 11]; if (C.every((c) => Math.hypot(c[0] - p[0], c[1] - p[1], c[2] - p[2]) > 2.1)) C.push(p); }
    // 換的順序：亂數，中間最大的那顆留到最後
    const order = C.map((_, i) => i).slice(1).sort(() => r() - .5); order.push(0); const when = []; order.forEach((i, k) => { when[i] = k === order.length - 1 ? .955 : .03 + .86 * k / (order.length - 1); });
    for (const [i, c] of C.entries()) {
      await g.rest(); const R = i ? .13 + .08 * r() : .30, seed = r(); body.push(...c, R, when[i], seed, 0, 0);
      const grow = (p, d, w, len, dist, depth) => { const n = depth ? 5 : 7; for (let k = 0; k < n; k++) { const t = dir(); d = d.map((x, j) => x + t[j] * .30); const l = Math.hypot(...d); d = d.map((x) => x / l); const s = len / n, q = p.map((x, j) => x + d[j] * s), w2 = w * (depth > 1 && k > n - 3 ? .72 : .88); seg.push(...p, w, ...q, w2, when[i], dist, dist + s, seed); p = q; w = w2; dist += s; } if (depth < (low ? 2 : 3)) { const m = 2 + (r() < .3 ? 1 : 0); for (let k = 0; k < m; k++) { const t = dir(); let e = d.map((x, j) => x + t[j] * .85); const l = Math.hypot(...e); grow(p, e.map((x) => x / l), w * .78, len * (.55 + .3 * r()), dist, depth + 1); } } };
      const arms = i ? 5 : 8; for (let k = 0; k < arms; k++) { const d = dir(); grow(c.map((x, j) => x + d[j] * R * .75), d, R * (i ? .26 : .22), i ? .85 + .5 * r() : 1.25 + .5 * r(), .05, 0); }
    }
    // 連到別顆的長纖維
    for (let i = 0; i < C.length; i++) { const near = C.map((c, j) => [Math.hypot(...c.map((x, k) => x - C[i][k])), j]).sort((a, b) => a[0] - b[0]).slice(1, 3); for (const [L, j] of near) { let p = C[i]; const n = 16, bend = dir().map((x) => x * L * .16), sd = r(); for (let k = 1; k <= n; k++) { const t = k / n, q = C[i].map((x, m) => x + (C[j][m] - x) * t + bend[m] * Math.sin(Math.PI * t) + (k < n ? (r() - .5) * .05 : 0)); seg.push(...p, .016, ...q, .016, when[i], (k - 1) / n * L, t * L, sd); p = q; } } }
    const m = g.mesh(new Float32Array(seg), 12, [[0, 4, 0, 1], [1, 4, 4, 1], [2, 4, 8, 1]]), b = g.mesh(new Float32Array(body), 8, [[0, 4, 0, 1], [1, 4, 4, 1]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, sw = clamp((q - .10) / .78) * 1.02, last = smooth(.84, .97, q), R = orbit(t * .035 + q * 1.5 + v.ptr[0] * .35, .12 + v.ptr[1] * .25), u = { uR3: R, uAt: [0, 0, mix(-6.4, -3.6, last) * (tall ? 1.25 : 1)], uFoc: 1.6, uAsp: asp, uPx: v.px, uTime: t, uSwap: sw, uOff: tall ? [0, .24 * last] : [Math.min(asp * .24, .46) * mix(.5, 1, last), 0] };
        bg.use({ ...base, uTint: [mix(.55, .05, sw), mix(.16, .16, sw), mix(.10, .60, sw)] }); g.tri(); g.add(); ax.use(u); m.quads(); so.use({ ...base, ...u }); b.quads(); g.solid();
        return { bloom: .60, spread: .92, streak: .08, exposure: 1.05, vignette: .8, ca: .018 };
      }, free() { m.free(); b.free(); }
    };
  }
};

/* ── 身體的感覺：眼前那具身體被碰到時，自己也同時被碰，兩個輪廓就靠攏；時間錯開，就分開。
   最後鏡頭升到高處，看見躺著看不到的那張圖 ── */
const BODY_VS = VS(CAM + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform float uWho,uSep,uHit,uFlip,uDry,uLie;uniform vec3 uTintA,uTintB;out vec4 vC;out float vS;
void main(){vec3 p=a.xyz;float br=sin(uTime*1.35+uWho*.0)*.010;p.z+=br*smoothstep(.35,.0,abs(p.y-1.25));vec3 d=vec3(sin(a.w*40.+uTime*.6+p.y*3.),cos(a.w*31.+uTime*.5),sin(a.w*23.-uTime*.55))*(.004+.028*pow(b.x,6.));p+=d;
 // 往上飄的一點點光
 float up=step(.965,b.y)*fract(b.x*7.+uTime*.10*(.5+b.z));p+=vec3(sin(uTime*.6+a.w*30.)*.10,1.,cos(uTime*.5+a.w*20.)*.10)*up*.9;
 float w=length(p-vec3(0.,1.08,.12)),hit=exp(-sq2(w-uHit*1.1)*90.)*exp(-uHit*1.5)*step(0.,uHit)*.95+exp(-w*w*60.)*exp(-uHit*4.)*step(0.,uHit)*1.3;
 p.x+=uSep*(uWho*2.-1.);if(uFlip>.5)p.y=-p.y;vec3 q=cam(p);if(q.z>-.2){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}vec2 s=q.xy/-q.z*uFoc+uOff;gl_Position=vec4(s/vec2(uAsp,1.),0.,1.);float S=(1.5+2.2*b.z*b.z)*uPx*4.6/-q.z;gl_PointSize=max(S,1.3);vS=1.;
 vec3 nrm=uR3*b.xyz*0.+uR3*normalize(vec3(p.x-uSep*(uWho*2.-1.),0.,p.z)+1e-4);float rim=.26+1.05*pow(1.-abs(b.w),1.5);vec3 c=mix(uTintA,uTintB,uWho);vC=vec4((c*(.24+.5*b.y)*rim+mix(c,vec3(1.),.6)*hit)*(1.-up)*(uFlip>.5?.20*exp(-abs(p.y)*1.1):1.)*min(1.,S*S/1.7),1.);}`.replace('void main()', 'float sq2(float x){return x*x;}\nvoid main()'));
const BODY_FS = VS(`in vec4 vC;in float vS;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;o=vec4(vC.rgb*exp(-d*4.)*(1.-d)*1.3,0.);}`);
const STAGE_FS = FS(`uniform mat3 uR3;uniform vec3 uAt;uniform float uFoc,uSep,uH1,uH2,uCard;uniform vec2 uOff;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.)-uOff;vec3 rd=normalize(vec3(p/uFoc,-1.))*uR3,ro=-uAt*uR3;vec3 c=milky(rd,.7)*.55*smoothstep(-.05,.25,rd.y)+starDust(rd,.07)*smoothstep(0.,.1,rd.y)*.8;
 if(rd.y<0.){float t=-ro.y/rd.y;vec3 P=ro+rd*t,r=reflect(rd,normalize(vec3((vn(P.xz*5.+uTime*.2)-.5)*.05,1.,(vn(P.zx*5.-uTime*.17)-.5)*.05)));float F=.04+.96*pow(1.-abs(rd.y),5.);c=vec3(.003,.005,.013)+milky(r,2.)*.5*F;
  vec2 a=P.xz-vec2(-uSep,0.),b=P.xz-vec2(uSep,0.);c+=vec3(1.,.44,.12)*exp(-dot(a,a)*4.5)*.07+vec3(.10,.32,1.)*exp(-dot(b,b)*4.5)*.09;for(int i=0;i<2;i++){float h=i==0?uH1:uH2;vec2 q=i==0?a:b;if(h>=0.){float w=length(q)-h*1.5;c+=(i==0?vec3(1.,.52,.18):vec3(.16,.42,1.))*(exp(-w*w*420.)+.45*exp(-sq(w+.16)*620.))*exp(-h*1.5)*(1.-.7*uCard)*.8;}}c*=exp(-max(t-6.,0.)*.07);}
 // 放在高處的圖：從下面看只有一片暗，從上面才看得到
 if(uCard>.01){float t=(2.62-ro.y)/rd.y;vec3 P=ro+rd*t;vec2 q=P.xz-vec2(0.,-.1);if(t>0.&&max(abs(q.x)-.62,abs(q.y)-.42)<0.){if(rd.y>0.)c=mix(c,vec3(.010,.013,.022),uCard);else{float r=length(q),an=atan(q.y,q.x),sp=abs(fract(r*7.-an/TAU+uTime*.05)-.5)*2.;float g=smoothstep(.55,.25,sp)*smoothstep(.40,.34,r);vec3 k=vec3(.05,.10,.20)+mix(vec3(1.,.62,.20),vec3(.35,.80,1.),r*2.4)*g*1.7;c=mix(c,k,uCard);}}
  vec2 e=vec2(max(abs(q.x)-.62,0.),max(abs(q.y)-.42,0.));float ed=abs(max(abs(q.x)-.62,abs(q.y)-.42));if(t>0.)c+=vec3(1.,.72,.36)*(exp(-ed*ed*9000.)*.7*step(max(abs(q.x)-.62,abs(q.y)-.42),.02)+(rd.y<0.?exp(-length(e)*7.)*.10:0.))*uCard;}
 o=vec4(c,1.);}`, SKY);
const soul = {
  cost: .9,
  async build(env) {
    const { g, low } = env, [st, bo, sky] = await Promise.all([g.program('地面', FULL_VS, STAGE_FS), g.program('人形', BODY_VS, BODY_FS), env.tex('sky')]), r = seeded(567);
    // 一個站著的成人（單位：公尺）：每段有兩端的粗細，彼此平滑相接，再把亂數點推到表面上
    const J = [[[0, 1.665, .012], [0, 1.605, .022], .083, .066], [[0, 1.55, .004], [0, 1.45, -.006], .050, .056], [[-.125, 1.415, -.006], [.125, 1.415, -.006], .056, .056], [[-.062, 1.31, .006], [.062, 1.31, .006], .094, .094], [[-.048, 1.16, .008], [.048, 1.16, .008], .082, .082], [[-.062, 1.02, 0], [.062, 1.02, 0], .094, .094], [[-.060, .93, -.008], [.060, .93, -.008], .096, .096],
      ...[-1, 1].flatMap((s) => [[[s * .176, 1.395, -.006], [s * .212, 1.14, -.022], .047, .036], [[s * .212, 1.14, -.022], [s * .222, .90, .022], .035, .025], [[s * .222, .885, .026], [s * .219, .775, .046], .027, .017], [[s * .086, .90, 0], [s * .094, .50, .010], .078, .049], [[s * .094, .50, .008], [s * .100, .10, -.018], .050, .030], [[s * .100, .045, -.032], [s * .118, .032, .118], .036, .026]])];
    const field = (x, y, z) => { let d = 9; for (const [a, b, R, Q] of J) { const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], h = Math.min(1, Math.max(0, (px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez))), e = Math.hypot(px - ex * h, py - ey * h, pz - ez * h) - (R + (Q - R) * h), k = Math.max(.045 - Math.abs(d - e), 0) / .045; d = Math.min(d, e) - k * k * .045 * .25; } return d; };
    const n = low ? 9000 : 22000, D = new Float32Array(n * 8);
    for (let i = 0, last = performance.now(); i < n;) {
      let x = (r() - .5) * .58, y = r() * 1.78, z = (r() - .5) * .34, d = field(x, y, z); if (Math.abs(d) > .05) continue;
      let nx = 0, ny = 0, nz = 0; for (let k = 0; k < 2; k++) { const h = .004; nx = field(x + h, y, z) - d; ny = field(x, y + h, z) - d; nz = field(x, y, z + h) - d; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; x -= nx * d; y -= ny * d; z -= nz * d; if (!k) d = field(x, y, z); }
      D.set([x, y, z, r(), r(), r(), r(), nz], i++ * 8);
      if (!(i & 255) && performance.now() - last > 7) { await g.frame(); last = performance.now(); }                    // 分批算，頁面不會卡
    }
    const m = g.mesh(D, 8, [[0, 4, 0], [1, 4, 4]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, apart = smooth(.30, .46, q) * (1 - smooth(.66, .80, q)), sep = mix(.04, .78, apart) * (tall ? .62 : 1), rise = smooth(.80, 1, q), P = 2.6, h1 = (t % P), h2 = ((t - .95 * apart + P) % P);
        const pit = mix(.05, .92, rise) - v.ptr[1] * .12, yaw = v.ptr[0] * .35 + Math.sin(t * .1) * .12 + .25 - q * .5, R = orbit(yaw, pit), dist = mix(tall ? 4.6 : 3.3, tall ? 5.2 : 3.9, rise), T = [0, mix(1.0, 2.05, rise), 0], at = [0, 1, 2].map((i) => -(R[i] * T[0] + R[i + 3] * T[1] + R[i + 6] * T[2])); at[2] -= dist;
        const u = { uR3: R, uAt: at, uFoc: 1.75, uAsp: asp, uPx: v.px, uTime: t, uOff: tall ? [0, .22] : [Math.min(asp * .25, .48), 0] };
        g.bind(0, sky.tex); st.use({ ...base, ...u, uSky: 0, uSep: sep, uH1: h1, uH2: h2, uCard: smooth(.70, .86, q) }); g.tri(); g.add();
        const lum = mix(.60, 1, apart) * mix(1, .62, rise), b = { ...u, uSep: sep, uTintA: [1, .42, .10].map((x) => x * lum), uTintB: [.10, .34, 1].map((x) => x * lum) }; /* 兩個人重疊時光會加倍，先調暗 */ for (const flip of [1, 0]) for (const who of [0, 1]) { bo.use({ ...b, uWho: who, uFlip: flip, uHit: who ? h2 : h1 }); m.points(); } g.solid();
        return { bloom: .55, spread: .9, streak: .05, exposure: 1.1, vignette: .8, ca: .015 };
      }, free() { m.free(); }
    };
  }
};
export { windows, neuron, soul };
