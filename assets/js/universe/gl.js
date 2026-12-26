/* WebGL2 小工具：編譯著色器、貼圖、畫布、3D 雜訊。沒有外部函式庫。
   用在〈從金木水火土到電，AI 能帶我們走向星際嗎？〉的動畫（見 main.js 檔頭）。 */
export const HEAD = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;
`;
export const FULL_VS = HEAD + 'out vec2 vUv;void main(){vUv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(vUv*2.-1.,0.,1.);}';

export function openGL(canvas, { force = false } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  // 沒有顯示卡、靠處理器硬畫的電腦會卡住整頁，改看靜態圖；內建顯示卡從低一點的畫質開始
  let gpu = String(gl.getParameter(gl.RENDERER)); if (/^WebKit/.test(gpu)) { const x = gl.getExtension('WEBGL_debug_renderer_info'); if (x) gpu = String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)); }
  if (!force && /SwiftShader|llvmpipe|softpipe|Basic Render/i.test(gpu)) return null;
  const slow = /Intel|Radeon(\(TM\))? (Graphics|Vega)|Mali|Adreno|PowerVR/i.test(gpu);
  const par = gl.getExtension('KHR_parallel_shader_compile');
  const full = gl.getExtension('EXT_color_buffer_float'), half = gl.getExtension('EXT_color_buffer_half_float');
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const HDR = full || half ? gl.RGBA16F : gl.RGBA8, HDRT = full || half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const empty = gl.createVertexArray();
  const frame = () => new Promise(requestAnimationFrame);
  /* 大量計算時每隔幾毫秒讓一次路，捲動才不會卡；貼圖也排隊，一格只上傳一張 */
  let mark = 0, turn = Promise.resolve();
  const rest = async () => { if (performance.now() - mark > 6) { await frame(); mark = performance.now(); } }, next = () => (turn = turn.then(frame));

  /* 編譯交給瀏覽器的背景執行緒，好了才用，捲動不會卡住 */
  async function program(name, vs, fs) {
    const p = gl.createProgram(), parts = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([t, src]) => { const h = gl.createShader(t); gl.shaderSource(h, src); gl.compileShader(h); gl.attachShader(p, h); return h; });
    gl.linkProgram(p);
    if (par) for (let i = 0; i < 1800 && !gl.isContextLost() && !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR); i++) await frame();
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      if (gl.isContextLost()) throw new Error('顯示卡中斷');
      throw new Error(`${name}: ${gl.getProgramInfoLog(p) || ''}\n${parts.map((h) => gl.getShaderInfoLog(h)).join('\n')}`);
    }
    parts.forEach((h) => gl.deleteShader(h));
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = [gl.getUniformLocation(p, a.name), a.type, null]; }
    return {
      use(v) {
        gl.useProgram(p);
        for (const k in v) {                                      // 沒變的參數不重送
          const z = u[k]; if (!z) continue; const x = v[k], o = z[2];
          if (o !== null && (typeof x === 'number' ? o === x : o.length === x.length && o.every((y, i) => y === x[i]))) continue;
          z[2] = typeof x === 'number' ? x : Array.from(x);
          switch (z[1]) {
            case gl.FLOAT: x.length ? gl.uniform1fv(z[0], x) : gl.uniform1f(z[0], x); break;
            case gl.FLOAT_VEC2: gl.uniform2fv(z[0], x); break; case gl.FLOAT_VEC3: gl.uniform3fv(z[0], x); break; case gl.FLOAT_VEC4: gl.uniform4fv(z[0], x); break;
            case gl.FLOAT_MAT3: gl.uniformMatrix3fv(z[0], false, x); break; case gl.FLOAT_MAT4: gl.uniformMatrix4fv(z[0], false, x); break;
            default: gl.uniform1i(z[0], x);
          }
        }
        return this;
      }
    };
  }

  const sampler = (target, min, mag, wrap) => { for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, mag], [gl.TEXTURE_WRAP_S, wrap[0]], [gl.TEXTURE_WRAP_T, wrap[1] || wrap[0]], ...(target === gl.TEXTURE_3D ? [[gl.TEXTURE_WRAP_R, wrap[0]]] : [])]) gl.texParameteri(target, k, v); };
  const EDGE = [gl.CLAMP_TO_EDGE], TILE = [gl.REPEAT], MIRROR = [gl.MIRRORED_REPEAT];

  /* 圖檔 → 貼圖。sRGB 圖交給顯示卡換成線性光 */
  async function image(src, { srgb = true, mip = true, wrap = EDGE, max = 0 } = {}) {
    const get = async () => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(src, { signal: c.signal }); if (!r.ok) throw new Error(`${r.status} ${src}`); return await r.blob(); } finally { clearTimeout(t); } };
    const blob = await get().catch(get); let img = await createImageBitmap(blob);
    const lim = Math.min(max || 1e9, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    if (Math.max(img.width, img.height) > lim) { const k = lim / Math.max(img.width, img.height), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); img.close(); img = c; }
    await next(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    sampler(gl.TEXTURE_2D, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR, gl.LINEAR, wrap);
    if (mip && aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    const r = { tex: t, w: img.width, h: img.height }; img.close?.(); return r;
  }

  /* 可以畫上去的貼圖。同一種格式只檢查一次：每次都問，主執行緒就得停下來等顯示卡回話 */
  const fits = new Set();
  function target(w, h, { fmt = HDR, type = HDRT, min = gl.LINEAR, mag = gl.LINEAR, wrap = EDGE, data = null } = {}) {
    const tex = gl.createTexture(), fbo = gl.createFramebuffer(), base = fmt === gl.R11F_G11F_B10F ? gl.RGB : gl.RGBA;
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, fmt, w, h, 0, base, type, data); sampler(gl.TEXTURE_2D, min, mag, wrap);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (!fits.has(fmt)) { if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('畫布建不起來'); fits.add(fmt); }
    return { tex, fbo, w, h, free() { gl.deleteTexture(tex); gl.deleteFramebuffer(fbo); } };
  }

  const bind = (slot, tex, kind = gl.TEXTURE_2D) => { gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(kind, tex); };
  const tri = () => { gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const bindEmpty = () => gl.bindVertexArray(empty);
  const add = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); }, over = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }, solid = () => gl.disable(gl.BLEND);

  /* 一組頂點資料：attrs＝[[位置, 幾個數, 位移, 每個實例一次?]]，stride 以 float 計 */
  function mesh(data, stride, attrs, usage = gl.STATIC_DRAW) {
    const vao = gl.createVertexArray(), buf = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    for (const [loc, n, off, inst] of attrs) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride * 4, off * 4); if (inst) gl.vertexAttribDivisor(loc, 1); }
    gl.bindVertexArray(null);
    return { vao, buf, count: data.length / stride, set(d, n) { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, n); }, points(n = this.count) { gl.bindVertexArray(vao); gl.drawArrays(gl.POINTS, 0, n); }, quads(n = this.count) { gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }, free() { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); } };
  }

  /* 可以無縫重複的 3D 雜訊，火、煙、雲、星雲都從這裡取。R、G 兩份平滑的，B 是泡泡狀的，A 比較細碎 */
  async function noise3() {
    const N = 64, p = await program('雜訊', FULL_VS, HEAD + `uniform float uZ;in vec2 vUv;out vec4 o;
      vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
      float gn(vec3 p,float per,float s){vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;
        for(int k=0;k<8;k++){vec3 c=vec3(k&1,(k>>1)&1,k>>2),w=mix(1.-u,u,c);r+=w.x*w.y*w.z*dot(normalize(h33(mod(i+c,per)+s)*2.-1.+1e-4),f-c);}return r;}
      float wo(vec3 p,float per,float s){vec3 i=floor(p),f=fract(p);float d=9.;for(int k=0;k<27;k++){vec3 c=vec3(k%3,(k/3)%3,k/9)-1.;vec3 q=c+h33(mod(i+c,per)+s)-f;d=min(d,dot(q,q));}return sqrt(d);}
      void main(){vec3 p=vec3(vUv,uZ);
        float r=gn(p*4.,4.,1.)+.5*gn(p*8.,8.,2.)+.25*gn(p*16.,16.,3.),g=gn(p*4.,4.,17.)+.5*gn(p*8.,8.,18.)+.25*gn(p*16.,16.,19.);
        float b=1.-(.62*wo(p*4.,4.,5.)+.26*wo(p*8.,8.,6.)+.12*wo(p*16.,16.,7.)),a=.6*gn(p*8.,8.,31.)+.5*gn(p*16.,16.,32.)+.35*gn(p*24.,24.,33.);
        o=vec4(r*.62+.5,g*.62+.5,b,a*.62+.5);}`);
    const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_3D, t);
    gl.texStorage3D(gl.TEXTURE_3D, 1, HDR, N, N, N); sampler(gl.TEXTURE_3D, gl.LINEAR, gl.LINEAR, TILE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, N, N); solid();
    for (let z = 0; z < N; z++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t, 0, z); p.use({ uZ: (z + .5) / N }); tri(); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); return t;
  }

  return { gl, gpu, slow, HDR, HDRT, canFloat: !!full, program, image, target, bind, bindEmpty, tri, add, over, solid, mesh, noise3, sampler, frame, rest, EDGE, TILE, MIRROR };
}

/* 固定順序的亂數：每次開頁都一樣，截圖才能比對 */
export const seeded = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
