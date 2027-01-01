/* 舞台（改寫自 universe/stage.js，那邊還在用，兩份分開）：把一幕畫到高動態範圍的畫布，加上光暈、變形鏡頭光、色調與顆粒，再輸出到畫面。
   哪一幕、捲到哪裡、滑鼠在哪，都由 main.js 決定；這裡只負責畫。 */
import { openGL, FULL_VS, HEAD, clamp } from '../../universe/gl.js';
import { FS } from '../../universe/glsl.js';
import { SCENES } from './scenes.js';

const DOWN = HEAD + `uniform sampler2D uT;uniform vec2 uPx;uniform float uFirst;in vec2 vUv;out vec4 o;
vec3 s(float x,float y){return texture(uT,vUv+uPx*vec2(x,y)).rgb;}float k(vec3 c){return 1./(1.+max(c.r,max(c.g,c.b)));}
void main(){vec3 a=s(-2.,2.),b=s(0.,2.),c=s(2.,2.),d=s(-2.,0.),e=s(0.,0.),f=s(2.,0.),g=s(-2.,-2.),h=s(0.,-2.),i=s(2.,-2.),j=s(-1.,1.),l=s(1.,1.),m=s(-1.,-1.),n=s(1.,-1.);
 if(uFirst>.5){vec3 A=(j+l+m+n)*.25,B=(a+b+d+e)*.25,C=(b+c+e+f)*.25,D=(d+e+g+h)*.25,E=(e+f+h+i)*.25;float ka=k(A)*.5,kb=k(B)*.125,kc=k(C)*.125,kd=k(D)*.125,ke=k(E)*.125;o=vec4(min((A*ka+B*kb+C*kc+D*kd+E*ke)/(ka+kb+kc+kd+ke),vec3(60.)),1.);}
 else o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+l+m+n)*.125,1.);}`;
const UP = HEAD + `uniform sampler2D uT;uniform vec2 uPx;uniform float uK;in vec2 vUv;out vec4 o;
void main(){vec3 c=texture(uT,vUv).rgb*4.;for(int i=0;i<4;i++){vec2 a=vec2(i&1,i>>1)*2.-1.,b=i<2?vec2(a.x*(i==0?1.:1.),0.):vec2(0.,a.x);c+=texture(uT,vUv+uPx*a).rgb+2.*texture(uT,vUv+uPx*b).rgb;}o=vec4(c/16.*uK,1.);}`;
const STREAK = HEAD + `uniform sampler2D uT;uniform vec2 uPx;uniform float uFirst;in vec2 vUv;out vec4 o;
void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)*.07);vec3 s=texture(uT,vUv+uPx*float(i)).rgb;if(uFirst>.5)s=max(s-1.4,0.);c+=s*k;w+=k;}o=vec4(c/w,1.);}`;
/* 輸出：uWin 是「幕」在畫面上的上下緣，外面是讀文字的地方，畫面要退後、變暗、變糊 */
const OUT = FS(`uniform sampler2D uS,uB,uK;uniform vec4 uMix;uniform vec2 uWin,uCol;uniform float uExp,uTone,uFade,uCa,uDim,uGrain,uBlack,uPaper;
vec3 aces(vec3 v){v=v*mat3(.59719,.35458,.04823,.07600,.90834,.01566,.02840,.13383,.83777);vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return sat((a/b)*mat3(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602));}
void main(){vec2 c=vUv-.5,ca=c*dot(c,c)*uCa;vec3 s;if(uCa>0.)s=vec3(texture(uS,vUv-ca).r,texture(uS,vUv).g,texture(uS,vUv+ca).b);else s=texture(uS,vUv).rgb;
 vec3 b=texture(uB,vUv).rgb,k=texture(uK,vUv).rgb;
 float px=gl_FragCoord.y,win=smoothstep(uWin.x-150.,uWin.x+10.,px)*(1.-smoothstep(uWin.y-10.,uWin.y+150.,px));
 float col=1.-smoothstep(uCol.y,uCol.y+.16,abs(vUv.x-uCol.x)*1.),read=1.-win;
 vec3 x=mix(s,b,uMix.x)+b*uMix.w+k*uMix.y*vec3(.55,.75,1.25);
 if(read>.001){vec3 q=b;for(int i=1;i<14;i++){float a=float(i)*2.39996,r=.013*sqrt(float(i)/13.);q+=texture(uB,vUv+vec2(cos(a)*r,sin(a)*r*uRes.x/uRes.y)).rgb;}x=mix(x,q*(.9/14.),read*.97);}
 float dim=mix(1.,mix(uDim*.9,uDim*.13,col),read);
 x*=uExp*uFade;
 vec3 y=mix(1.-exp(-x*1.02),aces(x*1.05),uTone);y=mix(y,min(x,1.),uMix.z*(1.-uTone));
 float vig=1.-dot(c,c)*uBlack*win;y*=vig*dim;
 y=mix(y*12.92,1.055*pow(max(y,1e-5),vec3(1./2.4))-.055,step(.0031308,y));
 vec2 gp=gl_FragCoord.xy;float n=ign(gp+floor(uTime*24.)*5.588)+ign(gp.yx+floor(uTime*24.)*3.77+91.)-1.;y+=n*(uGrain*(.35+.65*(1.-dot(y,vec3(.333))))+.7/255.);
 y=mix(y,vec3(.980,.976,.969),uPaper);
 o=vec4(y,1.);}`);

/* 地球用的貼圖：夜景、白天、雲、星空（NASA） */
const EARTH = '/assets/img/universe/', TILE = (e) => [e.g.gl.REPEAT, e.g.gl.CLAMP_TO_EDGE];
const SHARED = {
  sky: (e) => e.g.image(e.base + EARTH + 'sky-2k.webp', { wrap: TILE(e) }),
  day: (e) => e.g.image(e.base + EARTH + 'earth-day.webp', { wrap: TILE(e), max: e.low ? 2048 : 0 }),
  night: (e) => e.g.image(e.base + EARTH + 'earth-night.webp', { wrap: TILE(e), max: e.low ? 2048 : 0 }),
  cloud: (e) => e.g.image(e.base + EARTH + 'earth-cloud.webp', { srgb: false, wrap: TILE(e) })
};

export async function createStage(canvas, { base = '', low = false, dpr = 1, budget = 2.1e6, force = false } = {}) {
  const g = openGL(canvas, { force }); if (!g) return null;
  const { gl } = g, cache = new Map();
  const env = { g, base, low, n3: null, url: (p) => `${base}/assets/img/technical/cybersecurity-history/acts/${p}`, tex(k) { if (!cache.has(k)) cache.set(k, SHARED[k](env).catch((e) => { cache.delete(k); throw e; })); return cache.get(k); } };
  const [down, up, streak, out] = await Promise.all([g.program('縮小', FULL_VS, DOWN), g.program('放大', FULL_VS, UP), g.program('光條', FULL_VS, STREAK), g.program('輸出', FULL_VS, OUT)]);
  env.n3 = await g.noise3();
  const black = g.target(1, 1); gl.bindFramebuffer(gl.FRAMEBUFFER, black.fbo); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  let W = 0, H = 0, cw = 1, ch = 1, quality = 1;
  const built = new Map(), sizes = new Map();                       // 幕名 → Promise；大小 → 一組畫布
  const chain = (w, h) => {
    const key = `${w}x${h}`; if (sizes.has(key)) return sizes.get(key);
    if (sizes.size > 2) { const [k, v] = sizes.entries().next().value; v.free(); sizes.delete(k); }
    const main = g.target(w, h), mips = []; let a = w, b = h;
    for (let i = 0; i < 7 && Math.min(a, b) > 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); mips.push(g.target(a, b)); }
    const s = mips[2] || mips.at(-1), st = [g.target(s.w, s.h), g.target(s.w, s.h)];
    const c = { main, mips, st, free() { [main, ...mips, ...st].forEach((x) => x.free()); } }; sizes.set(key, c); return c;
  };
  const S = {
    g, env, canvas, scenes: SCENES, slow: g.slow,
    get size() { return [cw, ch]; },
    resize(w, h) {
      W = w; H = h; const k = Math.min(dpr, Math.sqrt(3.7e6 / (w * h))); cw = Math.max(2, Math.round(w * k)); ch = Math.max(2, Math.round(h * k));
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    },
    set quality(q) { quality = clamp(q, .35, 1); }, get quality() { return quality; },
    ready: (name) => built.get(name)?.done === true,
    load(name) {
      if (built.has(name)) return built.get(name);
      const p = SCENES[name].build(env).then((s) => { p.done = true; p.scene = s; return s; });
      built.set(name, p); return p;
    },
    drop(name) { const p = built.get(name); if (p) { built.delete(name); p.then((s) => s.free?.()).catch(() => {}); } },
    loaded: () => [...built.keys()],
    /* v：{ q 進度, t 秒, dt, ptr [x,y], win [上,下]（0～1，畫面由下往上）, dim, fade, read, paper } */
    render(name, v) {
      const p = built.get(name); if (!p?.done) return false;
      const def = SCENES[name], share = v.read ? .16 : 1;
      const k = Math.min(1, Math.sqrt((budget * (def.cost || 1) * quality * share) / (cw * ch))), w = Math.max(2, Math.round(cw * k)), h = Math.max(2, Math.round(ch * k)), c = chain(w, h);
      const base0 = { uRes: [w, h], uPtr: v.ptr, uTime: v.t, uA: 1, uAsp: w / h, uN3: 7 };
      g.bind(7, env.n3, gl.TEXTURE_3D); g.solid();
      const bindMain = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, c.main.fbo); gl.viewport(0, 0, w, h); }; bindMain();
      const look = p.scene.draw({ ...v, w, h, asp: w / h, base: base0, bindMain, out: c.main, low, px: h / 900 }) || {};
      g.solid(); gl.disable(gl.DEPTH_TEST);
      // 光暈：一路縮小再一路放大
      let src = c.main; c.mips.forEach((m, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, m.fbo); gl.viewport(0, 0, m.w, m.h); g.bind(0, src.tex); down.use({ uT: 0, uPx: [1 / src.w, 1 / src.h], uFirst: i ? 0 : 1 }); g.tri(); src = m; });
      const sk = look.streak || 0;
      if (sk) { let a = c.mips[2] || c.mips.at(-1); [1, 5, 22].forEach((step, i) => { const t = c.st[i & 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo); gl.viewport(0, 0, t.w, t.h); g.bind(0, a.tex); streak.use({ uT: 0, uPx: [step / t.w, 0], uFirst: i ? 0 : 1 }); g.tri(); a = t; }); }
      g.add(); for (let i = c.mips.length - 1; i > 0; i--) { const m = c.mips[i - 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, m.fbo); gl.viewport(0, 0, m.w, m.h); g.bind(0, c.mips[i].tex); up.use({ uT: 0, uPx: [1 / c.mips[i].w, 1 / c.mips[i].h], uK: look.spread ?? .85 }); g.tri(); }
      g.solid(); gl.bindFramebuffer(gl.FRAMEBUFFER, v.into || null); gl.viewport(0, 0, cw, ch);
      g.bind(0, c.main.tex); g.bind(1, c.mips[0].tex); g.bind(2, sk ? c.st[0].tex : black.tex);
      const win = v.win || [0, 1], norm = 1 / (1 + (look.spread ?? .85) * 2.2);
      out.use({ ...base0, uRes: [cw, ch], uS: 0, uB: 1, uK: 2, uMix: [look.soft ?? .04, sk, look.flat ?? 0, (look.bloom ?? .5) * norm], uWin: [win[0] * ch, win[1] * ch], uCol: v.col || [.5, .3], uExp: look.exposure ?? 1, uTone: look.tone ?? 1, uFade: v.fade ?? 1, uCa: v.read ? 0 : look.ca ?? .02, uDim: v.dim ?? .3, uGrain: look.grain ?? .022, uBlack: look.vignette ?? .75, uPaper: v.paper ?? look.paper ?? 0 });
      g.tri(); return true;
    },
    clear() { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cw, ch); gl.clearColor(.0137, .0157, .0275, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
  };
  return S;
}
