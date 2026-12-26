/* 暗物質四幕：真實星系的重力透鏡、NGC 3198 的旋轉、星系團相撞、宇宙網 */
import { FULL_VS, seeded, clamp, mix, smooth } from './gl.js';
import { FS, VS, DOT_FS } from './glsl.js';

/* ── 透鏡：背景是哈伯超深空的真實影像；每個像素依引力偏折量，回頭找光原本從哪裡來 ── */
const LENS = FS(`uniform sampler2D uH;uniform vec4 uM;uniform vec2 uPan;uniform float uZoom,uMap,uText;
const int N=24;
vec4 mem(int i){vec3 h=h33(vec3(float(i)*1.71+.3,4.1,9.2));float r=i<2?float(i)*.13:.09+.80*pow(h.x,1.35),a=h.y*TAU*3.;return vec4(r*cos(a)*1.3,r*sin(a)*.80,i<2?.052-.012*float(i):mix(.010,.034,pow(h.z,3.)),h.z);}
vec2 pie(vec2 d,float b,float s,float q,float a){mat2 R=rot(a);vec2 e=d*R;float w=sqrt(s*s+q*q*e.x*e.x+e.y*e.y);return (R*vec2(q*q*e.x,e.y))*b/w;}
vec2 bend(vec2 p){vec2 d=p-uM.xy;vec2 a=pie(d,.40,.070,.80,.35)+pie(d-vec2(.62,.24),.135,.05,.9,1.2)+pie(d+vec2(.50,.36),.105,.045,.85,-.4);for(int i=0;i<10;i++){vec4 m=mem(i);vec2 e=d-m.xy;a+=e*m.z*.55/sqrt(dot(e,e)+.0009);}return a*uM.z;}
float sigma(vec2 p){vec2 d=p-uM.xy;d=d*rot(.35)*vec2(.86,1.);vec2 d2=p-uM.xy;return .20/sqrt(.012+dot(d,d))+.067/sqrt(.007+dot(d2-vec2(.62,.24),d2-vec2(.62,.24)))+.052/sqrt(.006+dot(d2+vec2(.50,.36),d2+vec2(.50,.36)));}
/* 幾個比較大的藍色背景星系，落在焦散線附近才會拉成長弧 */
vec3 src(vec2 s,vec2 c,float R,float inc,float rt,vec3 k,float sd){vec2 e=(s-c)*rot(rt);e.y/=inc;float r=length(e)/R;if(r>5.)return vec3(0.);float a=atan(e.y,e.x),arm=.55+.45*sin(a*2.-log(r+.08)*3.6+sd);float kn=pow(vn(e/R*5.+sd*9.),3.)*2.6;return k*exp(-r*1.7)*(.35+arm*.9+kn*arm)+vec3(1.,.82,.6)*exp(-r*7.)*1.1;}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.),s=p-bend(p);vec2 u=s*uZoom+uPan;vec3 c=texture(uH,vec2(u.x,1.-u.y)).rgb;c=max(c-.010,0.)*4.0;
 vec2 S=s-uM.xy;c+=src(S,vec2(.055,.045),.050,.55,.7,vec3(.42,.66,1.5),1.)*1.25+src(S,vec2(-.115,.10),.036,.5,2.1,vec3(.55,.60,1.5),2.6)+src(S,vec2(.19,-.16),.034,.45,1.2,vec3(1.5,.55,.45),4.)*.9+src(S,vec2(-.26,-.05),.030,.6,.3,vec3(.40,.95,1.3),5.5)*.9+src(S,vec2(.02,-.26),.030,.4,2.6,vec3(1.1,.75,1.3),7.)*.8;
 vec2 d=p-uM.xy;float on=smoothstep(0.,.6,uM.z);for(int i=0;i<N;i++){vec4 m=mem(i);vec2 e=(d-m.xy)*rot(m.w*9.);e.y*=1.+.5*m.w;float r=length(e)/m.z;if(r<9.){vec3 k=mix(vec3(1.,.66,.30),vec3(1.,.84,.58),m.w);c+=k*on*(exp(-3.1*(sqrt(r+.02)-.12))*1.5+exp(-r*r*7.)*1.2);}}
 c+=vec3(1.,.62,.34)*on*.030*exp(-length(d*vec2(.8,1.))*2.6);
 float sg=sigma(p)*uM.z,map=smoothstep(.18,1.5,sg);vec3 blue=vec3(.035,.15,.80)*map*map*.62+vec3(.16,.07,.62)*smoothstep(.12,.6,sg)*.05;blue+=vec3(.30,.62,1.)*(1.-smoothstep(0.,1.6,abs(fract(log2(sg*3.)*2.6)-.5)/fwidth(log2(sg*3.)*2.6)))*.30*smoothstep(.12,.3,sg);
 c=c*(1.-.35*uMap*map)+blue*uMap*uMap;c*=mix(1.,smoothstep(-1.05,-.10,p.x/uAsp+.35*max(-p.y,0.)),uText);
 o=vec4(c,1.);}`);

const lens = {
  cost: 1,
  async build(env) {
    const { g } = env, [p, h] = await Promise.all([g.program('透鏡', FULL_VS, LENS), env.tex('hudf')]);
    const at = [0, 0];
    return {
      draw(v) {
        const { asp, base, q, t } = v, tall = asp < 1, on = smooth(.10, .42, q), free = smooth(.40, .50, q);
        const home = tall ? [0, .22] : [Math.min(asp * .34, .62), .02], enter = [-asp * 1.25, .35];
        const tx = mix(enter[0], home[0], on) + free * (v.ptr[0] * asp * .34 + .05 * Math.sin(t * .23)), ty = mix(enter[1], home[1], on) + free * (v.ptr[1] * .42 + .035 * Math.sin(t * .31));
        const k = v.dt > 0 && v.steps === undefined ? 1 - Math.exp(-v.dt * 4.5) : 1; at[0] += (tx - at[0]) * k; at[1] += (ty - at[1]) * k;
        g.bind(0, h.tex);
        p.use({ ...base, uH: 0, uM: [at[0], at[1], smooth(.05, .3, q), 0], uPan: [.46 + t * .0011, .52 - q * .05], uZoom: mix(.30, .235, q), uMap: smooth(.62, .82, q), uText: tall ? 0 : .8 }); g.tri();
        return { bloom: .42, streak: .10, spread: .8, exposure: 1.05, vignette: .7, ca: .03 };
      }, free() {}
    };
  }
};

/* ── 宇宙網：先算出一個高斯亂數場，再照 Zel'dovich 近似把每顆粒子推到它該去的地方 ── */
function fft3(re, im, N, inv) {
  const bits = Math.log2(N), rev = new Uint16Array(N), cs = new Float32Array(N / 2), sn = new Float32Array(N / 2);
  for (let i = 0; i < N; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); rev[i] = r; }
  for (let i = 0; i < N / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / N); sn[i] = (inv ? 1 : -1) * Math.sin(2 * Math.PI * i / N); }
  const a = new Float32Array(N), b = new Float32Array(N), strides = [1, N, N * N];
  return function* () {
    for (const [d, st] of strides.entries()) {
      const [o1, o2] = strides.filter((_, i) => i !== d);
      for (let y = 0; y < N; y++) {
        for (let z = 0; z < N; z++) {
          const off = y * o1 + z * o2; for (let i = 0; i < N; i++) { const k = off + rev[i] * st; a[i] = re[k]; b[i] = im[k]; }
          for (let len = 2; len <= N; len <<= 1) { const h = len >> 1, step = N / len; for (let i = 0; i < N; i += len) for (let j = 0, w = 0; j < h; j++, w += step) { const p = i + j, q = p + h, xr = a[q] * cs[w] - b[q] * sn[w], xi = a[q] * sn[w] + b[q] * cs[w]; a[q] = a[p] - xr; b[q] = b[p] - xi; a[p] += xr; b[p] += xi; } }
          for (let i = 0; i < N; i++) { const k = off + i * st; re[k] = a[i]; im[k] = b[i]; }
        }
        if ((y & 7) === 7) yield;                                   // 分段算，不卡住捲動
      }
    }
  };
}
async function cosmos(g, N) {
  const n3 = N ** 3, r = seeded(20261), re = new Float32Array(n3), im = new Float32Array(n3), run = async (f) => { let t = performance.now(); for (const _ of f()) if (performance.now() - t > 7) { await g.frame(); t = performance.now(); } };
  for (let i = 0; i < n3; i++) { if (!(i & 4095)) await g.rest(); re[i] = Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.2831853 * r()); }
  await run(fft3(re, im, N, false));
  const xr = new Float32Array(n3), xi = new Float32Array(n3), zr = new Float32Array(n3), zi = new Float32Array(n3), f = (i) => (i < N / 2 ? i : i - N);
  for (let z = 0, i = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    if (!(i & 2047)) await g.rest();
    const kx = f(x), ky = f(y), kz = f(z), k2 = kx * kx + ky * ky + kz * kz; if (k2 < 1.5) continue;
    const k = Math.sqrt(k2), T = Math.pow(k, -1.22) * Math.exp(-(k * k) / (N * N * .075)), c = T / (k2 * 2 * Math.PI), A = re[i], B = im[i];
    // ψ＝i·k/k²·δ；x 和 y 兩個分量疊在一次反轉換裡
    xr[i] = -B * kx * c - A * ky * c; xi[i] = A * kx * c - B * ky * c; zr[i] = -B * kz * c - B * T; zi[i] = A * kz * c + A * T;
  }
  await run(fft3(xr, xi, N, true)); await run(fft3(zr, zi, N, true));
  let s = 0; for (let i = 0; i < n3; i++) s += zi[i] * zi[i]; s = 1 / Math.sqrt(s / n3);
  const out = new Float32Array(n3 * 4); for (let i = 0; i < n3; i++) { if (!(i & 8191)) await g.rest(); out[i * 4] = xr[i] * s; out[i * 4 + 1] = xi[i] * s; out[i * 4 + 2] = zr[i] * s; out[i * 4 + 3] = zi[i] * s; }
  const { gl } = g, t = gl.createTexture(); g.bind(6, t, gl.TEXTURE_3D); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA16F, N, N, N, 0, gl.RGBA, gl.FLOAT, out); g.sampler(gl.TEXTURE_3D, gl.LINEAR, gl.LINEAR, g.TILE);
  return t;
}
const WEB_VS = VS(`uniform sampler3D uP;uniform float uD,uN,uPx,uFoc,uAsp,uTime,uGain,uE,uFade;uniform vec3 uCam;uniform vec2 uTurn;out vec4 vC;out float vS;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
void main(){int id=gl_VertexID,n=int(uN);vec3 i=vec3(id%n,(id/n)%n,id/(n*n)),h=h33(i+.5),q=(i+h)/uN;vec3 s=textureLod(uP,q,0.).xyz;
 vec3 a=textureLod(uP,q+vec3(uE,0,0),0.).xyz-textureLod(uP,q-vec3(uE,0,0),0.).xyz,b=textureLod(uP,q+vec3(0,uE,0),0.).xyz-textureLod(uP,q-vec3(0,uE,0),0.).xyz,c=textureLod(uP,q+vec3(0,0,uE),0.).xyz-textureLod(uP,q-vec3(0,0,uE),0.).xyz;
 float det=abs(determinant(mat3(1.)+uD*mat3(a,b,c)/(2.*uE))),rho=1./(det+.022);
 vec3 p=fract(q+uD*s-uCam)-vec3(.5,.5,0.);p.z=1.-p.z;float fog=smoothstep(.0,.09,p.z)*(1.-smoothstep(.62,1.,p.z))*(1.-smoothstep(.40,.5,max(abs(p.x),abs(p.y))));
 float cx=cos(uTurn.x),sx=sin(uTurn.x),cy=cos(uTurn.y),sy=sin(uTurn.y);p.xz=vec2(p.x*cx-(p.z-.35)*sx,p.x*sx+(p.z-.35)*cx+.35);p.yz=vec2(p.y*cy-(p.z-.35)*sy,p.y*sy+(p.z-.35)*cy+.35);
 if(p.z<.02||fog<=0.){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}
 gl_Position=vec4(p.xy/p.z*uFoc/vec2(uAsp,1.),0.,1.);float S=uFoc*450.*uPx/uN/p.z*pow(rho,-.36)*2.3,m=clamp(S,1.6,16.*uPx);gl_PointSize=m;vS=1.;
 float l=log2(rho+1.);vec3 k=mix(vec3(.030,.055,.34),vec3(.42,.10,.80),smoothstep(.7,2.0,l));k=mix(k,vec3(1.,.34,.16),smoothstep(1.9,3.4,l));k=mix(k,vec3(1.,.80,.52),smoothstep(3.3,5.2,l));
 float star=step(h.x,.012)*smoothstep(3.6,5.,l);if(star>0.)gl_PointSize=max(m,4.5*uPx);vC=vec4((k*uGain*(uPx*uPx)/(m*m)*(.45+.55*min(l,3.))+vec3(.75,.86,1.)*star*1.6)*fog*uFade,1.);}`);

const web = {
  cost: .8, ease: .38,
  async build(env) {
    const { g, low } = env, { gl } = g, N = low ? 32 : 64, [p, psi] = await Promise.all([g.program('宇宙網', WEB_VS, DOT_FS), cosmos(g, N)]);
    const grid = low ? [72, 64, 56, 48] : [112, 96, 80, 64];             // 慢的顯示卡點少一點、每點亮一點
    return {
      draw(v) {
        const { asp, q, t } = v; g.gl.clearColor(.0012, .0016, .0055, 1); gl.clear(gl.COLOR_BUFFER_BIT); g.add(); g.bind(6, psi, gl.TEXTURE_3D);
        const D = mix(.06, 1.42, smooth(0, .74, q)), z = t * .0045 + q * .55, k = v.quality ?? 1, n = grid[k > .9 ? 0 : k > .62 ? 1 : k > .38 ? 2 : 3], count = n ** 3;
        p.use({ uP: 6, uD: D, uN: n, uE: 1 / N, uPx: v.px, uFoc: asp < 1 ? 1.05 : 1.25, uAsp: asp, uTime: t, uCam: [.31 + .012 * Math.sin(t * .05), .62, -z], uTurn: [v.ptr[0] * .22 + .05 * Math.sin(t * .07), -v.ptr[1] * .16], uGain: 1.9 * (112 / n) ** 2.3, uFade: 1 });
        gl.bindVertexArray(null); g.bindEmpty(); gl.drawArrays(gl.POINTS, 0, count); g.solid();
        return { bloom: .62, spread: .95, exposure: 1.0, streak: .05, vignette: .8, ca: .03 };
      }, free() { gl.deleteTexture(psi); }
    };
  }
};

/* ── 旋轉的星系：速率照 NGC 3198 的實測曲線；拿掉看不見的質量，外圈的星星留不住 ── */
/* 半徑（kpc）與速率（km/s）：觀測值，以及質光比 1 時只算氣體和恆星盤的值（與文中圖表同一份資料的節錄） */
const CURVE = { r: [0, 1.3, 2.7, 4, 5.4, 6.7, 8, 10.7, 13.4, 16.1, 20.1, 26.8, 34.9, 44.1], obs: [0, 78, 120, 142, 152, 157, 156, 154, 152, 150, 148, 148, 150, 149], bar: [0, 82, 124, 142, 146, 143, 137, 124, 113, 105, 97, 89, 83, 78] };
const at = (key, r) => { const { r: x } = CURVE, y = CURVE[key]; let i = 1; while (i < x.length - 1 && x[i] < r) i++; return mix(y[i - 1], y[i], clamp((r - x[i - 1]) / (x[i] - x[i - 1]))); };
const STAR_VS = VS(`layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec4 c;uniform float uT,uFly,uPx,uFoc,uAsp,uHalo;uniform mat3 uR;uniform vec3 uAt;out vec4 vC;out float vS;
void main(){float r=a.x,w=a.z,ph=a.y+uT*w;vec3 p=vec3(cos(ph)*r,a.w,sin(ph)*r),tv=vec3(-sin(ph),0.,cos(ph));float loose=smoothstep(1.05,2.0,b.w)*uFly;p+=tv*w*r*loose*4.4*(.7+.6*b.y)+vec3(p.x,0.,p.z)/max(r,.01)*loose*loose*.10*b.w;p.y+=(b.y-.5)*loose*.5;
 vec3 q=uR*p+uAt;if(q.z>-.12){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}gl_Position=vec4(q.xy/-q.z*uFoc/vec2(uAsp,1.),0.,1.);float S=b.z*uPx*2.6/-q.z,m=max(S,1.35);gl_PointSize=min(m,40.);vS=S;
 vC=vec4(c.rgb*c.a*min(1.,S*S/(m*m))*(1.-.35*loose),1.);}`);
const DISC = FS(`uniform mat3 uR;uniform vec3 uAt;uniform float uFoc,uT,uFly,uHalo;uniform sampler2D uSky;
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);vec3 rd=normalize(vec3(p/uFoc,-1.)),ro=vec3(0.);mat3 I=transpose(uR);vec3 O=I*(ro-uAt),D=I*rd;vec3 c=starDust(rd,.05)*.7;
 // 一疊薄薄的星盤：螺旋臂、塵埃帶、粉紅的恆星工廠
 float th=.030;vec3 L=vec3(0.);float T=1.;for(int i=0;i<9;i++){float y=mix(th,-th,float(i)/8.)*sign(O.y),t=(y-O.y)/D.y;if(t<0.)continue;vec3 q=O+D*t;float r=length(q.xz);if(r>1.35)continue;float a=atan(q.z,q.x),sp=a-uT*.62,w=log(r+.035)*3.35;
  vec2 pr=q.xz*rot(uT*.62);float n=texture(uN3,vec3(pr*2.6,.2)).r,n2=texture(uN3,vec3(pr*7.,.6)).a,arm=pow(.5+.5*cos(2.*(sp-w)+(n-.5)*3.4),2.2),lane=pow(.5+.5*cos(2.*(sp-w)+.95+(n-.5)*3.4),5.);
  float d=exp(-r*3.4)*(.30+1.7*arm)*(.55+.9*n2)*(1.-smoothstep(.95,1.3,r))*(1.-.8*uFly*smoothstep(.25,.7,r));vec3 k=mix(vec3(1.,.60,.26),vec3(.24,.46,1.35),smoothstep(.05,.36,r));k+=vec3(1.7,.12,.34)*pow(n2,5.)*arm*9.*smoothstep(.1,.25,r);
  float v=abs(y)/th,dust=lane*smoothstep(.05,.16,r)*smoothstep(1.1,.5,r)*(.4+1.2*n2)*(1.-v*v);L+=T*k*d*.17*(1.-v*.6);T*=exp(-dust*.62);}
 float m=length(cross(O,D));vec3 near=O-D*dot(O,D);c=c*T+L*1.25;c+=vec3(1.,.76,.46)*(exp(-m*13.)*.62+exp(-m*42.)*1.6);
 // 看不見的質量：一團比星盤大得多的藍色暈
 float hr=length(near*vec3(1.,1.1,1.)),sh=0.;for(int i=0;i<10;i++){float t=dot(-O,D)+(float(i)-4.5+ign(gl_FragCoord.xy)-.5)*.34;vec3 q=O+D*t;float r=length(q);sh+=1./(1.+r*r*3.2)*smoothstep(2.3,.7,r)*(.55+.9*texture(uN3,q*.34+vec3(0.,uTime*.006,0.)).r);}
 c+=(vec3(.05,.16,.95)*sh*.060*smoothstep(2.4,.9,hr))*uHalo;o=vec4(c,1.);}`);

const galaxy = {
  cost: .75,
  async build(env) {
    const { g, low } = env, [s, d] = await Promise.all([g.program('星點', STAR_VS, DOT_FS), g.program('星盤', FULL_VS, DISC)]), n = low ? 26000 : 90000, r = seeded(3198), A = new Float32Array(n * 12), K = 1 / 34, gauss = () => (r() + r() + r() - 1.5) * .8;
    for (let i = 0; i < n; i++) {
      if (!(i & 511)) await g.rest();
      const outer = r() < .30, R = outer ? .42 + .84 * r() ** .8 : Math.min(1.25, -Math.log(1 - r() * .985) * .27 + .012), kpc = R / K, vo = at('obs', Math.min(kpc, 44)), vb = at('bar', Math.min(kpc, 44)), spin = vo / Math.max(kpc, .8) * .0205;
      const arm = r() < .74 && R > .07, turn = Math.log(R + .035) * 3.35, ph = arm ? turn + (r() < .5 ? 0 : Math.PI) + gauss() * (.34 + .16 * R) : r() * 6.283, o = i * 12, hot = arm && r() < .30, big = r();
      A.set([R, ph, spin, gauss() * .030 * (R < .15 ? 3.2 * (1 - R / .2) + .4 : 1), r(), r(), .8 + 5.2 * big ** 14, (vo / vb) ** 2], o);
      const k = R < .16 ? [1, .66, .32] : hot ? (r() < .22 ? [1.5, .20, .42] : [.32, .56, 1.5]) : [.86, .80, .92]; A.set([...k, (.10 + 1.3 * r() ** 5) * (outer ? 1.25 : 1)], o + 8);
    }
    const m = g.mesh(A, 12, [[0, 4, 0], [1, 4, 4], [2, 4, 8]]);
    return {
      draw(v) {
        const { base, asp, q, t } = v, tall = asp < 1, fly = smooth(.34, .60, q) * (1 - smooth(.68, .86, q)), halo = smooth(.70, .92, q), foc = 1.75, px = .92 - .25 * q + v.ptr[1] * .12, yaw = .4 + t * .012 + v.ptr[0] * .22 + q * .4;
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(px), sx = Math.sin(px), tl = .22, ct = Math.cos(tl), st = Math.sin(tl);
        // 先繞盤面轉，再把盤面傾斜，最後側一點頭（欄優先）
        const a = [cy, 0, -sy, 0, 1, 0, sy, 0, cy], b = [1, 0, 0, 0, cx, sx, 0, -sx, cx], c = [ct, st, 0, -st, ct, 0, 0, 0, 1], mul = (x, y) => { const o = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) o.push(x[i] * y[j * 3] + x[i + 3] * y[j * 3 + 1] + x[i + 6] * y[j * 3 + 2]); return o; }, R = mul(c, mul(b, a));
        const at3 = [tall ? 0 : Math.min(asp * .30, .55), tall ? .42 : .04, -mix(2.15, 2.75, halo) - (tall ? 1.6 : 0)], T = t * .30;
        d.use({ ...base, uR: R, uAt: at3, uFoc: foc, uT: T, uFly: fly, uHalo: halo }); g.tri(); g.add();
        s.use({ uR: R, uAt: at3, uFoc: foc, uT: T, uFly: fly, uHalo: halo, uPx: v.px * 1.25, uAsp: asp }); m.points(Math.floor(n * clamp(v.quality ?? 1, .4, 1))); g.solid();
        return { bloom: .55, spread: .9, exposure: 1.05, vignette: .7, ca: .02 };
      }, free() { m.free(); }
    };
  }
};

/* ── 兩團星系相撞：粉紅是會互相拖住的熱氣體，藍色是由透鏡推出來的質量分布 ── */
const BULLET = FS(`uniform sampler2D uH;uniform float uQ,uShift;
vec2 lag(float t){float x=mix(-2.3,1.02,t);return vec2(x,x<0.?x:x*.36);}
void main(){vec2 p=(vUv*2.-1.)*vec2(uAsp,1.);p.x-=uShift;p.y-=uAsp<1.?.28:0.;p*=uAsp<1.?1.75:1.;vec3 ro=vec3(0.,0.,4.6),rd=normalize(vec3(p/2.35,-1.));float hit=smoothstep(.50,.80,uQ),x=mix(-1.75,.98,uQ),g2=x<0.?x:x*.60,g1=x<0.?-x:-x*.22;
 vec2 u=vUv;u.x=(u.x-.5)*uAsp*.42+.5;u.y=(u.y-.5)*.42+.44;
 vec2 dm1=vec2(-x*1.25,-.12),dm2=vec2(x*1.42,.14);vec2 bd=vec2(0.);{vec2 a=p-dm1*.511,b=p-dm2*.511;bd=a*.055/sqrt(dot(a,a)+.02)+b*.032/sqrt(dot(b,b)+.012);}
 vec3 bg=max(texture(uH,vec2(u.x,1.-u.y)-bd*vec2(1.,-1.)).rgb-.012,0.)*2.7;
 // 兩團東西都在鏡頭前 z＝±1.4 之間，只走這一段
 float iz=-1./rd.z,st=2.8*iz/30.,t=3.2*iz+st*ign(gl_FragCoord.xy);vec3 c=vec3(0.);float T=1.;
 for(int i=0;i<30;i++){vec3 q=ro+rd*t;t+=st;vec4 N=textureLod(uN3,q*.58+vec3(-uTime*.006,uTime*.008,0.),0.);vec3 w=q+.40*(N.gbr-vec3(.5,.42,.5));float n=N.r;
  vec3 a=w-vec3(g1,-.06,0.);a.x*=mix(1.,.80,hit);float e1=exp(-dot(a,a)*mix(6.,4.6,hit)),gas=e1*(.10+1.9*smoothstep(.36,.72,n))*.72;gas+=exp(-dot(a,a)*20.)*.55;
  // 子彈：前緣銳利，後面拖出一條尾巴
  vec3 b=w-vec3(g2,.10,0.);float back=max(-b.x,0.),wd=.085+back*mix(.10,.60,hit),r2=dot(b.yz,b.yz),body=exp(-r2/(wd*wd))*smoothstep(.10,-.05,b.x-.10*(1.-hit))*exp(-back*mix(5.5,1.9,hit));if(body>.004)gas+=body*(.7+1.6*smoothstep(.35,.7,textureLod(uN3,q*1.7+vec3(uTime*.01),0.).a))*.85;
  float bow=b.x-.27+r2*1.5;gas+=exp(-sq(bow*13.))*exp(-r2*2.6)*.42*hit;
  vec3 d1=q-vec3(dm1,0.),d2=q-vec3(dm2,0.);float dm=.95/(1.+dot(d1,d1)*7.5)*smoothstep(1.4,.2,length(d1))+.75/(1.+dot(d2,d2)*12.)*smoothstep(1.1,.15,length(d2));
  float hot=sat(e1*.8+body);vec3 k=mix(vec3(1.,.055,.30),vec3(1.,.50,.62),smoothstep(.45,1.7,gas));c+=T*(k*gas*.74+vec3(.050,.16,1.)*dm*1.75)*st;T*=exp(-(gas*.55+dm*.25)*st);}
 c+=bg*T;
 // 星系：跟著藍色走，彼此穿過去
 for(int i=0;i<34;i++){vec3 h=h33(vec3(float(i),2.3,7.7));bool s=i<20;vec2 o=(h.xy-.5)*vec2(1.05,.78)*(s?1.05:.62)*(.35+h.z);vec2 z=(s?dm1:dm2)+o;float m=mix(.008,.028,pow(h.z,4.)),r=length((p*4.6/2.35-z)*vec2(1.,1.+h.x*.7)*rot(h.y*6.))/m;c+=mix(vec3(1.,.66,.34),vec3(1.,.86,.66),h.x)*exp(-3.2*(sqrt(r+.02)-.12))*1.3;}
 o=vec4(c,1.);}`);
const bullet = {
  cost: .55, ease: .5,
  async build(env) {
    const { g } = env, [p, h] = await Promise.all([g.program('相撞', FULL_VS, BULLET), env.tex('hudf')]);
    return { draw(v) { g.bind(0, h.tex); p.use({ ...v.base, uH: 0, uQ: smooth(.02, .92, v.q) + .004 * Math.sin(v.t * .4), uShift: (v.asp < 1 ? 0 : .10) + v.ptr[0] * .05 }); g.tri(); return { bloom: .45, spread: .9, exposure: 1.1, vignette: .8, ca: .02 }; }, free() {} };
  }
};

export { lens, web, galaxy, bullet };
