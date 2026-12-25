/* 活的插畫：一張插畫＋一張景深圖。畫面跟著滑鼠有遠近，光沿著畫裡的線流過去，往下捲時鏡頭往前推。
   <figure class="la" data-la data-depth="景深.webp" data-focus="0.66 0.5" data-lines='[{"c":"#4aa3ff","w":1,"p":"x,y x,y …"}]'><img …></figure>
   座標是圖上的比例（0～1）。沒有 WebGL、使用者要求減少動態、省流量模式：什麼都不做，<img> 原樣顯示。 */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData) || /[?&]nogl=1/.test(location.search);
  const els = [...document.querySelectorAll('[data-la]')];
  if (!els.length || still) return;

  const HEAD = 'precision highp float;';
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
  const FS = `${HEAD}varying vec2 v;uniform sampler2D I,D;uniform vec2 fit,pos,cam,px,mouse,tx;uniform float t,intro,amp,lamp,dim;
float dep(vec2 p){return texture2D(D,p).r;}
float lum(vec2 p){return dot(texture2D(I,p).rgb,vec3(.3,.59,.11));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
  vec2 uv=(v-.5)*fit+pos,dir=cam*amp;float h=1.,d=0.,d0=0.;vec2 p=uv;const float N=20.;
  for(int i=0;i<20;i++){p=uv+dir*(h-.42);d=dep(p);if(d>=h)break;d0=d;h-=1./N;}
  float h0=h+1./N,k=clamp((d-h)/max(.0001,(d-h)+(h0-d0)),0.,1.);p=uv+dir*(mix(h,h0,k)-.42);d=dep(p);
  vec3 c=texture2D(I,p).rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),em=smoothstep(.55,1.,hi)*smoothstep(.2,.62,hi-lo);
  c*=1.+em*.2*sin(t*1.6+noise(p*vec2(9.,6.))*12.);                              // 霓虹慢慢呼吸，每一區節奏不同
  float w=mod(t*.13,2.3)-.25,vis=smoothstep(.015,.16,hi),b=exp(-pow((d-w)/.05,2.))*vis;c+=b*(vec3(.16,.4,1.)*.12+c*em*.5);   // 一道光從遠處掃到眼前
  float r=length((v-mouse)*vec2(px.y/px.x,1.));c*=1.+lamp*.3*smoothstep(.42,0.,r);           // 滑鼠像一盞燈
  if(intro<1.){vec2 e=1.4*tx;float g=abs(lum(p+vec2(e.x,0.))-lum(p-vec2(e.x,0.)))+abs(lum(p+vec2(0.,e.y))-lum(p-vec2(0.,e.y)));   // 開場：先是線稿，光走到哪裡才上色
    vec3 ink=vec3(.018,.03,.08)+vec3(.22,.48,1.)*smoothstep(.07,.45,g)*.8;float f=intro*1.5-.2,m=smoothstep(f+.08,f-.08,d),ed=exp(-pow((d-f)/.035,2.));c=mix(ink,c,m)+vec3(.45,.68,1.)*ed*.6*(1.-intro)*vis;}
  gl_FragColor=vec4(c*dim,1.);}`;
  /* 發光帶：a＝位置、b＝法線、c＝(左右 -1～1, 走了多少 0～1, 深度, 半寬)、e＝顏色 */
  const VR = `attribute vec2 a,b;attribute vec4 c;attribute vec3 e;uniform vec2 fit,pos,cam;uniform float amp,asp;varying vec4 q;varying vec3 col;varying vec2 z;
void main(){vec2 n=vec2(b.x/asp,b.y)*c.x*c.w;z=a+n;vec2 u=(z-cam*amp*(c.z-.42)-pos)/fit;gl_Position=vec4(u.x*2.,-u.y*2.,0.,1.);q=c;col=e;}`;
  const FR = `${HEAD}varying vec4 q;varying vec3 col;varying vec2 z;uniform sampler2D D;uniform float t,intro,ph,dim,rep;
void main(){if(z.y<1.&&texture2D(D,z).r>q.z+.07)discard;float s=abs(q.x),edge=1.-smoothstep(.55,1.,s),core=exp(-pow(s/.13,2.)),halo=exp(-s*2.8)*edge;
  float run=fract(q.y*rep-t*.34+ph+s*s*.07),tail=pow(run,7.)*smoothstep(1.,.9,run)*1.7,head=intro*1.25;
  float show=smoothstep(head,head-.05,q.y),tip=exp(-pow((q.y-head)/.035,2.))*step(intro,.999);
  float g=(tail*(core*1.3+halo*.75)+halo*.05)*show+tip*(core*2.+halo);gl_FragColor=vec4(mix(col,vec3(1.),core*tail*.55)*g*dim,0.);}`;
  const VP = 'attribute vec4 a;uniform vec2 fit,pos,cam;uniform float t,amp,dpr;varying vec3 z;varying float o;void main(){vec2 p=a.xy;p.y=fract(p.y-t*.012*(.4+a.z));p.x+=sin(t*.3+a.w*6.283)*.008;vec2 u=(p-cam*amp*(a.z-.42)-pos)/fit;gl_Position=vec4(u.x*2.,-u.y*2.,0.,1.);gl_PointSize=dpr*(1.6+a.z*4.5);z=vec3(p,a.z);o=.35+.65*abs(sin(t*.8+a.w*6.283));}';
  const FP = 'precision mediump float;varying vec3 z;varying float o;uniform sampler2D D;uniform float intro,dim;void main(){if(texture2D(D,z.xy).r>z.z+.02)discard;float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.8,.42)*smoothstep(.5,.05,r)*o*.5*intro*dim,0.);}';

  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  /* 幾個點連成平滑曲線，再切成等距的小段 */
  const curve = (pts, asp) => {
    const out = []; const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < 16; s++) { const t = s / 16, [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t))); }
    out.push(pts[pts.length - 1]); const len = [0]; for (let i = 1; i < out.length; i++) len.push(len[i - 1] + Math.hypot((out[i][0] - out[i - 1][0]) * asp, out[i][1] - out[i - 1][1]));
    return out.map((p, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], x = (b[0] - a[0]) * asp, y = b[1] - a[1], l = Math.hypot(x, y) || 1; return { p, n: [-y / l, x / l], s: len[i] / len[len.length - 1] }; });
  };

  async function start(el) {
    const img = el.querySelector('img'); if (!img.complete) await new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); });
    const cv = document.createElement('canvas'); cv.className = 'la__cv'; cv.setAttribute('aria-hidden', 'true');
    const gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
    const [pic, dep] = await Promise.all([load(img.currentSrc || img.src), load(el.dataset.depth)]), asp = pic.width / pic.height;
    const mk = (vs, fs, names) => {
      const p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
      names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}; for (let i = 0, c = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < c; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); } return { p, u };
    };
    const A = mk(VS, FS, ['a']), R = mk(VR, FR, ['a', 'b', 'c', 'e']), B = mk(VP, FP, ['a']);
    [pic, dep].forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, x]) => gl.texParameteri(gl.TEXTURE_2D, k, x)); });
    const buf = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); return b; };
    const quad = buf([-1, -1, 3, -1, -1, 3]);
    /* 深度取在線的正中央，線才會跟著地面一起移動 */
    const dc = document.createElement('canvas'); dc.width = dep.width; dc.height = dep.height; const dx = dc.getContext('2d', { willReadFrequently: true }); dx.drawImage(dep, 0, 0); const dd = dx.getImageData(0, 0, dc.width, dc.height).data;
    const depthAt = (x, y) => dd[(Math.min(dc.height - 1, Math.max(0, Math.round(y * dc.height))) * dc.width + Math.min(dc.width - 1, Math.max(0, Math.round(x * dc.width)))) * 4] / 255;
    const ribbons = JSON.parse(el.dataset.lines || '[]').map((L, i) => {
      const pts = curve(L.p.trim().split(/\s+/).map((s) => s.split(',').map(Number)), asp), col = rgb(L.c), v = [];
      const ds = pts.map(({ p }) => depthAt(p[0], p[1])); const sm = ds.map((_, j) => { let s = 0, n = 0; for (let k = Math.max(0, j - 6); k <= Math.min(ds.length - 1, j + 6); k++) { s += ds[k]; n++; } return s / n; });
      pts.forEach(({ p, n, s }, j) => { const w = (L.w || 1) * (0.018 + 0.085 * sm[j]); [-1, 1].forEach((side) => v.push(p[0], p[1], n[0], n[1], side, s, sm[j], w, ...col)); });
      return { b: buf(v), n: pts.length * 2, ph: L.ph ?? i * 0.37, rep: L.r || 2.6 };
    });
    const N = innerWidth < 768 ? 36 : 90, dust = buf(Array.from({ length: N * 4 }, (_, i) => (i % 4 === 2 ? 0.12 + Math.random() * 0.85 : Math.random())));
    const attr = (i, n, stride, off) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, off * 4); };
    const small = matchMedia('(max-width: 900px)'); const focus = () => ((small.matches && el.dataset.focusSmall) || el.dataset.focus || '0.5 0.5').split(' ').map(Number);
    const dolly = Number(el.dataset.dolly || 0);
    let W = 0, H = 0, dpr = 1, on = false, raf = 0, t0 = 0, last = 0, born = 0, lamp = 0, lampTo = 0, push = 0, slow = 0, q = 1; const cam = [0, 0], aim = [0, 0], mouse = [0.5, 0.5];
    const size = () => { const r = el.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, innerWidth < 768 ? 1.5 : 1.5) * q; W = cv.width = Math.max(2, Math.round(r.width * dpr)); H = cv.height = Math.max(2, Math.round(r.height * dpr)); };
    const frame = (now) => {
      raf = on ? requestAnimationFrame(frame) : 0; const raw = (now - last) / 1000 || 0, dt = Math.min(0.05, raw); last = now; t0 += dt;
      if (t0 > 1 && raw > 0.03) { if (++slow > 40 && q > 0.6) { q *= 0.75; slow = 0; size(); } } else if (slow) slow--;      // 跟不上就降解析度，不降流暢度
      if (!born) born = now; const intro = Math.min(1, (now - born) / 2600), ease = 1 - Math.pow(1 - intro, 2);
      const idle = lampTo ? 0 : 1, tx = aim[0] + idle * Math.sin(t0 * 0.35) * 0.55, ty = aim[1] + idle * Math.cos(t0 * 0.27) * 0.3;
      cam[0] += (tx - cam[0]) * Math.min(1, dt * 3.2); cam[1] += (ty - cam[1]) * Math.min(1, dt * 3.2); lamp += (lampTo - lamp) * Math.min(1, dt * 4);
      if (dolly) { const r = el.getBoundingClientRect(), to = Math.min(1, Math.max(0, -r.top / r.height)); push += (to - push) * Math.min(1, dt * 9); }
      const box = W / H, z = 0.955 - push * dolly, fit = box > asp ? [z, (z * asp) / box] : [(z * box) / asp, z], f = focus(), m = 0.018;
      const pos = [0, 1].map((i) => { const want = f[i] + (i ? push * dolly * 0.55 : 0); return Math.min(1 - fit[i] / 2 - m, Math.max(fit[i] / 2 + m, want)); });
      const amp = 0.02 + push * dolly * 0.05, dim = 1 - push * 0.55 * (dolly ? 1 : 0);
      const set = (P) => { gl.useProgram(P.p); const u = P.u; gl.uniform1i(u.D, 1); gl.uniform2f(u.fit, fit[0], fit[1]); gl.uniform2f(u.pos, pos[0], pos[1]); gl.uniform2f(u.cam, cam[0], cam[1]); gl.uniform1f(u.t, t0); gl.uniform1f(u.amp, amp); gl.uniform1f(u.intro, ease); gl.uniform1f(u.dim, dim); };
      gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); set(A); gl.bindBuffer(gl.ARRAY_BUFFER, quad); [1, 2, 3].forEach((i) => gl.disableVertexAttribArray(i)); attr(0, 2, 2, 0);
      gl.uniform1i(A.u.I, 0); gl.uniform2f(A.u.tx, 1 / pic.width, 1 / pic.height); gl.uniform2f(A.u.px, W, H); gl.uniform2f(A.u.mouse, mouse[0], mouse[1]); gl.uniform1f(A.u.lamp, lamp); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      if (ribbons.length) { set(R); gl.uniform1f(R.u.asp, asp); ribbons.forEach((s) => { gl.bindBuffer(gl.ARRAY_BUFFER, s.b); attr(0, 2, 11, 0); attr(1, 2, 11, 2); attr(2, 4, 11, 4); attr(3, 3, 11, 8); gl.uniform1f(R.u.ph, s.ph); gl.uniform1f(R.u.rep, s.rep); gl.drawArrays(gl.TRIANGLE_STRIP, 0, s.n); }); [1, 2, 3].forEach((i) => gl.disableVertexAttribArray(i)); }
      set(B); gl.bindBuffer(gl.ARRAY_BUFFER, dust); attr(0, 4, 4, 0); gl.uniform1f(B.u.dpr, dpr); gl.drawArrays(gl.POINTS, 0, N);
      if (!el.classList.contains('is-live')) { el.classList.add('is-live'); el.dispatchEvent(new CustomEvent('la:live', { bubbles: true })); }
    };
    const run = (v) => { if (v === on) return; on = v; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    let seen = false; new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(seen && !document.hidden); }, { threshold: 0.02 }).observe(el);
    document.addEventListener('visibilitychange', () => run(seen && !document.hidden));
    addEventListener('pointermove', (e) => { if (!seen || e.pointerType === 'touch') return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, inside = x > 0 && x < 1 && y > 0 && y < 1; lampTo = inside ? 1 : 0; if (inside) { mouse[0] = x; mouse[1] = y; aim[0] = (x - 0.5) * 2; aim[1] = (y - 0.5) * 1.3; } else { aim[0] = aim[1] = 0; } }, { passive: true });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); run(false); cv.remove(); el.classList.remove('is-live'); });
    new ResizeObserver(size).observe(el); size(); img.after(cv);
  }
  const go = () => els.forEach((el) => start(el).catch((e) => console.warn('living-art', e)));
  (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(go, { timeout: 1200 });
})();
