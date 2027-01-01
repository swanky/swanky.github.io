/* 把一張劇照變成走得進去的場景：照遠近圖分出前後，鏡頭推進時近的動得多、遠的動得少。
   每一幕自己的事（塔傳錯字、螢幕一台台變紅……）寫在 films.js 的 fx 裡。 */
import { FULL_VS, seeded, clamp, mix } from '../../universe/gl.js';
import { FS, VS, DOT_FS } from '../../universe/glsl.js';

const IA = 1.5;                                                        // 劇照多半是 3:2；比較寬的在 films.js 用 ia 說明
/* 鏡頭：keys＝[[進度, …數值], …]，到每個關鍵點稍微慢下來。
   top（可省略）＝畫面上緣最多可以超出劇照多少（負數）：頭頂或光環太靠上緣時，讓它露在網站選單下面
   rim（可省略）＝鏡頭離劇照邊緣至少留多少
   edge（可省略）＝[[進度, 畫面右邊最多看到哪裡, 左邊最少從哪裡開始（可省略）], …]：人只會露出一截的時候，用它把人整個留在畫面外 */
export const track = (keys, q) => {
  let i = 0; while (i < keys.length - 2 && q > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], t = clamp((q - a[0]) / (b[0] - a[0])), s = mix(t, t * t * (3 - 2 * t), .8);
  return a.slice(1).map((x, k) => x + (b[k + 1] - x) * s);
};

const LIB = `uniform sampler2D uImg,uDep;uniform vec4 uView,uCamP;uniform vec2 uVp,uDof;uniform float uQ,uTall;
/* 稍微超出劇照邊緣的地方，照鏡子折回來，才不會拉出一條一條的線 */
vec2 fold(vec2 p){return 1.-abs(1.-abs(p));}
float D(vec2 p){return textureLod(uDep,clamp(fold(p),.001,.999),0.).r;}
vec3 pic(vec2 p,float l){return textureLod(uImg,clamp(fold(p),.0015,.9985),l).rgb;}
/* 放大時用三次內插，邊緣比較銳利 */
vec3 sharp(vec2 uv){vec2 R=vec2(textureSize(uImg,0)),s=uv*R,c=floor(s-.5)+.5,f=s-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,o=w2/w,a=(c-1.)/R,b=(c+o)/R,d=(c+2.)/R;
 vec4 r=vec4(pic(vec2(b.x,a.y),0.),1.)*(w.x*w0.y)+vec4(pic(vec2(a.x,b.y),0.),1.)*(w0.x*w.y)+vec4(pic(b,0.),1.)*(w.x*w.y)+vec4(pic(vec2(d.x,b.y),0.),1.)*(w3.x*w.y)+vec4(pic(vec2(b.x,d.y),0.),1.)*(w.x*w3.y);return max(r.rgb/r.a,0.);}
/* 失焦：離焦點越遠越糊 */
vec3 shot(vec2 p,float d){float r=abs(d-uDof.x)*uDof.y,l0=max(0.,log2(uView.z*float(textureSize(uImg,0).x)/uRes.x));if(r<.0014)return l0>.05?pic(p,l0):sharp(p);
 vec3 s=vec3(0.);float w=0.,l=max(l0,log2(r*float(textureSize(uImg,0).x)*.5)),j=ign(gl_FragCoord.xy)*TAU;for(int i=0;i<14;i++){float k=sqrt((float(i)+.5)/14.),a=float(i)*2.39996+j;vec2 q=p+vec2(cos(a),sin(a)*AR)*k*r;vec3 c=pic(q,l);float h=1.+5.*smoothstep(.45,1.,max(c.r,c.b));s+=c*h;w+=h;}return s/w;}
/* 沿著視線找第一個擋住的東西，近的會遮住遠的 */
vec2 para(vec2 u,out float d){vec2 s=uCamP.xy+(u-uVp)*uCamP.z;float h=1.,ph=1.,pd=0.;vec2 p=u-s*(1.-uCamP.w);d=D(p);if(dot(s,s)<1e-8)return p;
 for(int i=0;i<14;i++){if(d>=h)break;ph=h;pd=d;h-=1./14.;p=u-s*(h-uCamP.w);d=D(p);}
 float a=d-h,b=ph-pd,k=a+b>1e-4?clamp(a/(a+b),0.,1.):0.;h=mix(h,ph,k);p=u-s*(h-uCamP.w);d=D(p);return p;}
float box(vec2 p,vec4 b,float s){return smoothstep(b.x-s,b.x+s,p.x)*(1.-smoothstep(b.z-s,b.z+s,p.x))*smoothstep(b.y-s,b.y+s,p.y)*(1.-smoothstep(b.w-s,b.w+s,p.y));}
float oval(vec2 p,vec2 c,vec2 r){p=(p-c)/r;return 1.-smoothstep(.55,1.,length(p));}
/* 一盞燈照在畫裡的人身上：L＝位置（x、y、遠近），r＝照得到的距離 */
float lamp(vec2 p,float d,vec3 n,vec3 L,float r){vec3 v=vec3((L.xy-p)*vec2(AR,1.),(L.z-d)*.55);float q=dot(v,v);return sat(.22+.78*dot(n,v/sqrt(q+1e-5)))/(1.+q*q/(r*r*r*r)+q/(r*r));}
float reds(vec3 c){return sat((c.r-max(c.g,c.b)*1.25)*2.2);}
float blues(vec3 c){return sat((c.b-max(c.r,c.g*.8))*2.);}
vec3 toRed(vec3 c,float k){float l=max(c.r,max(c.g,c.b));return mix(c,vec3(l*1.1,l*.05,l*.08),sat(k));}
vec3 toGold(vec3 c,float k){float l=max(c.r,max(c.g,c.b));return mix(c,vec3(l*1.05,l*.62,l*.17),sat(k));}
/* 電弧：兩點之間一條抖動的亮線 */
float bolt(vec2 p,vec2 a,vec2 b,float amp,float seed){p.x*=AR;a.x*=AR;b.x*=AR;vec2 e=b-a;float L=length(e);e/=L;float t=dot(p-a,e)/L;if(t<-.02||t>1.02)return 0.;float o=0.,f=5.,k=amp;for(int i=0;i<4;i++){o+=(vn(vec2(t*f+seed*17.3,seed*3.1+floor(uTime*22.)*1.7))-.5)*k;f*=2.2;k*=.55;}float w=dot(p-a,vec2(-e.y,e.x))-o*L*sqrt(sat(t*(1.-t)*4.));return exp(-w*w*9e5)+.22*exp(-abs(w)*190.);}
`;
/* haze＝手機上劇照下方那一片空白，留多少劇照底部的餘光 */
const MAIN = (fx, haze = .16) => `void fx(inout vec3 c,vec2 p,vec2 u,float d,vec3 n){${fx}}
void main(){vec2 u=uView.xy+(vUv-.5)*vec2(1.,-1.)*uView.zw;float d;vec2 p=para(u,d);
#ifdef WARP
 p=warp(p,d);
#endif
 vec3 c=shot(p,d);vec2 e=1.5/vec2(textureSize(uDep,0));vec3 n=normalize(vec3(D(p-vec2(e.x,0.))-D(p+vec2(e.x,0.)),D(p-vec2(0.,e.y))-D(p+vec2(0.,e.y)),.030));
 fx(c,p,u,d,n);
 if(uTall>.5){float k=smoothstep(.76,1.,u.y);vec3 z=pic(vec2(u.x,.985-.25*max(u.y-1.,0.)),6.)*${haze.toFixed(3)}*exp(-max(u.y-1.,0.)*2.6)+vec3(.0042,.0062,.014);c=mix(c,z,k);}
 o=vec4(max(c,0.),1.);}`;
/* 光點：塵、雪、火花。vs 要給 P（x、y、遠近；遠近大於 1 就在最前面）、S（大小）、C（顏色） */
const DOTS = (body, extra) => VS(`layout(location=0) in vec4 a;uniform sampler2D uDep;uniform vec4 uView,uCamP;uniform vec2 uVp;uniform float uTime,uPx,uQ,uN;out vec4 vC;out float vS;
#define sat(x) clamp(x,0.,1.)
${extra || ''}void main(){vec3 P=vec3(0.),C=vec3(1.);float S=2.,hide=1.;${body}
 vec2 s=uCamP.xy+(P.xy-uVp)*uCamP.z,u=P.xy+s*(P.z-uCamP.w),c=(u-uView.xy)/uView.zw*2.;float oc=P.z>1.?1.:step(textureLod(uDep,clamp(P.xy,.001,.999),0.).r,P.z+.015)*hide;
 gl_Position=oc<.5||S<=0.?vec4(2.,2.,0.,1.):vec4(c.x,-c.y,0.,1.);gl_PointSize=max(S*uPx,1.);vS=S*uPx;vC=vec4(C,1.);}`);

export const film = (o) => ({
  cost: o.cost || .9, ease: o.ease ?? .8, live: o.live,
  async build(env) {
    const { g } = env, ia = o.ia || IA, src = o.src ? env.base + o.src : env.url(o.img + '.webp');
    const [img, dep, main, ...rest] = await Promise.all([g.image(src), g.image(env.url(o.img + '-d.webp'), { srgb: false, mip: false }), g.program(o.img, FULL_VS, FS(MAIN(o.fx, o.haze), `\n#define AR ${ia.toFixed(5)}\n` + LIB + (o.lib || ''))),
      ...(o.dots || []).map((d) => g.program(o.img + '的光點', DOTS(d.vs, d.lib), DOT_FS)), ...(o.also || []).map((f) => f(env))]);
    const nd = (o.dots || []).length, prog = rest.slice(0, nd), also = rest.slice(nd), R = seeded(7);
    const pts = (o.dots || []).map((d) => { const n = env.low ? Math.round(d.n * .5) : d.n; return g.mesh(Float32Array.from({ length: n * 4 }, R), 4, [[0, 4, 0]]); });
    const st = {};
    return {
      draw(v) {
        const { q, t, asp, ptr } = v, tall = asp < 1, K = o.view ? [0] : track(tall ? o.p : o.l, q); let par = o.par ?? .020; const m = o.rim ?? .010, t0 = o.top ?? m;
        let vw, vh, cx = K[0], cy;
        if (o.view) { let k; [cx, cy, vw, vh, k] = o.view(q, tall, asp); par *= k; }
        else if (tall) { vh = Math.min(1 / K[1], .976 * ia / asp); /* 畫面接近正方形時，最多只退到看得到整張畫，再退邊上就會多出半個人 */ vw = asp / ia * vh; cy = (.5 - (K[2] || 0)) * vh; cx = clamp(cx, vw / 2 + .012, 1 - vw / 2 - .012); }
        else { const z = K[2]; if (asp >= ia) { vw = 1 / z; vh = ia / asp / z; } else { vh = 1 / z; vw = asp / ia / z; } cx = vw + m * 2 > 1 ? .5 : clamp(cx, vw / 2 + m, 1 - vw / 2 - m); cy = vh + t0 + m > 1 ? (o.top ? vh / 2 + t0 : .5) : clamp(K[1], vh / 2 + t0, 1 - vh / 2 - m); }
        if (o.edge) { const [r, l = .01] = track(o.edge, q); cx = Math.max(vw / 2 + l, Math.min(cx, r - vw / 2)); }
        const sx = -(ptr[0] * .62 + .30 * Math.sin(t * .23)) * par, sy = (ptr[1] * .45 + .18 * Math.cos(t * .19)) * par, dolly = o.dolly ? track(o.dolly, q)[0] : mix(-.015, .05, q);
        const cam = { uView: [cx, cy, vw, vh], uCamP: [sx, sy, dolly, o.hold ?? .35], uVp: [cx, cy] }, dof = o.dof ? track(o.dof, q) : [0, 0], my = o.set?.(v, st, also) || {};
        g.bind(0, img.tex); g.bind(1, dep.tex); if (o.bind) o.bind(g, also, env);
        main.use({ ...v.base, ...cam, uImg: 0, uDep: 1, uDof: [dof[0], dof[1] * (tall ? .6 : 1)], uQ: q, uTall: tall ? 1 : 0, ...my }); g.tri();
        if (nd) { g.add(); g.bind(1, dep.tex); prog.forEach((p, i) => { p.use({ ...cam, uDep: 1, uTime: t, uPx: v.px * (tall ? 1.15 : 1), uQ: q, uN: pts[i].count, ...my }); pts[i].points(); }); g.solid(); }
        o.after?.(v, { g, cam, also, st, my });
        return { tone: 0, flat: .82, soft: .015, bloom: .20, spread: .8, exposure: 1.04, vignette: .7, ca: .012, grain: .020, ...(o.look?.(v, my) || {}) };
      },
      free() { pts.forEach((m) => m.free()); also.forEach((x) => x?.free?.()); }
    };
  }
});
/* 幾乎每一幕都有的：光裡慢慢飄的灰塵 */
export const dust = (n, color = '1.,.78,.45', k = 1) => ({ n, vs: `float y=fract(a.y+uTime*(.004+.006*a.w));P=vec3(fract(a.x+.02*sin(uTime*.2+a.z*40.)+uTime*.0025*(a.w-.5)),y,.25+a.z*.9);S=mix(1.6,5.,a.z*a.z)*(.7+.6*a.w);C=vec3(${color})*${k.toFixed(2)}*(.10+.16*a.w)*(.5+.5*sin(uTime*(.5+a.x)+a.y*30.));` });
/* 用畫布畫一張小貼圖（字、記號），放在第 2 格 */
export const ink = (w, h, draw) => async (env) => {
  const { g } = env, { gl } = g, c = document.createElement('canvas'); c.width = w; c.height = h; await document.fonts?.ready; draw(c.getContext('2d'), w, h);
  const tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); g.sampler(gl.TEXTURE_2D, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, g.EDGE);
  return { tex, free() { gl.deleteTexture(tex); } };
};
/* 摩斯電碼 → 一格一格的亮暗 */
export const code = (s) => { const b = []; s.split(' ').forEach((w) => { [...w].forEach((x) => { b.push(...(x === '-' ? [1, 1, 1] : [1]), 0); }); b.push(0, 0); }); b.push(0, 0, 0, 0); return { uBits: Float32Array.from({ length: 40 }, (_, i) => b[i] || 0), uBitN: b.length }; };
