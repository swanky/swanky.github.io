// city.js — 技術專欄的夜景（WebGL2）：一棟樓是一個主題，一扇亮著的窗是一篇文章，窗裡是那篇的封面。
// 窗由下往上排，舊的在下面；最上面空著的一格只有框，留給下一篇。y 軸朝上，地面是 y = 0。
// 文章變多不用重做：樓會長高；快頂到上面的字或圖時，layout() 讓整座城縮小一點，或改成一排三扇、四扇窗。
const WIN = [1.6, 0.9]; const GAP = [0.2, 0.26]; const POD = 0.95; const DEEP = 2.9; const LOT = 5.7; const ROW = WIN[1] + GAP[1];
const broad = (cols) => WIN[0] * cols + GAP[0] * (cols + 1); const tall = (count, cols) => POD + Math.ceil((count + 1) / cols) * ROW + GAP[1];
// 排法：窗先求大。counts＝每棟幾篇，room＝每棟最高可以到幾像素，unit＝不縮小時一個單位幾像素；回傳一排幾扇窗（cols）、縮多少（k）
export function layout(counts, room, unit) {
  let best = { cols: 2, k: 0 };
  for (let cols = 2; cols <= 9; cols++) { const k = Math.min(1, (LOT * 0.845) / broad(cols), ...counts.map((n, i) => room[i] / (tall(n, cols) * unit))); if (k > best.k * 1.001) best = { cols, k }; }
  return { ...best, high: counts.map((n) => tall(n, best.cols) * unit * best.k) };
}
const TEX = [256, 144]; const LEVELS = 9; const FOV = 0.42;

const BOX_VS = `#version 300 es
precision highp float; in vec3 aP, aN; in vec4 aT; uniform mat4 uM; uniform float uFlip, uW; out vec3 vL, vN; out float vI, vT;
void main() { vec3 p = aP*vec3(uW, aT.z, ${DEEP.toFixed(3)}); vL = p; vN = aN; vI = aT.w; vT = aT.z; gl_Position = uM*vec4(p.x+aT.x, p.y*uFlip, p.z+aT.y, 1.); }`;
const BOX_FS = `#version 300 es
precision highp float; in vec3 vL, vN; in float vI, vT; uniform vec3 uTone[12]; uniform float uFlip, uW, uDim[12]; out vec4 o;
void main() {
  int i = int(vI+.5); vec3 tone = uTone[i]; float k = uDim[i], up = vL.y/vT;
  vec3 c = mix(vec3(.022, .05, .105), vec3(.05, .105, .21), up)*(vN.z > .5 ? 1. : vN.y > .5 ? 1.9 : .5);
  float side = uW*.5-abs(vL.x), roof = vT-vL.y;
  if (vN.z > .5) c += tone*(exp(-side*side*520.)*.5+exp(-roof*roof*300.)*.95+exp(-pow(vL.y-.42, 2.)*60.)*.10);
  else if (vN.y < .5) { float f = abs(fract((vL.y-${POD.toFixed(2)})/${ROW.toFixed(3)})-.5); c += tone*(smoothstep(.47, .5, f)*.05+exp(-roof*roof*300.)*.5); }
  c *= mix(.42, 1., k); float a = 1.;
  if (uFlip < 0.) a = .5*exp(-vL.y*.3);
  o = vec4(c*a, a);
}`;
const WIN_VS = `#version 300 es
precision highp float; in vec2 aQ; in vec4 aW; in vec4 aS; uniform mat4 uM; uniform float uFlip, uPad; out vec2 vQ; flat out float vK; out vec4 vS; out float vY;
void main() {
  vec2 s = vec2(${(WIN[0] / 2).toFixed(3)}, ${(WIN[1] / 2).toFixed(3)})*(1.+.09*aS.z)+uPad; vec3 p = vec3(aW.x+aQ.x*s.x, aW.y+aQ.y*s.y, aW.z+.02+aS.z*.16);
  vQ = aQ*s/vec2(${(WIN[0] / 2).toFixed(3)}, ${(WIN[1] / 2).toFixed(3)}); vK = aW.w; vS = aS; vY = p.y; gl_Position = uM*vec4(p.x, p.y*uFlip, p.z, 1.);
}`;
const WIN_FS = `#version 300 es
precision highp float; precision highp sampler2DArray; in vec2 vQ; flat in float vK; in vec4 vS; in float vY; uniform sampler2DArray uT; uniform float uFlip, uHalo; out vec4 o;
void main() {
  float light = vS.x, pic = vS.y, hot = vS.z, k = vS.w; vec3 img = texture(uT, vec3(vQ.x*.5+.5, .5-vQ.y*.5, max(vK, 0.))).rgb;
  if (uHalo > 0.) { vec3 g = mix(vec3(.36, .52, .95), textureLod(uT, vec3(.5, .5, vK), 6.).rgb, pic); vec2 q = max(abs(vQ)-vec2(.82), 0.)*vec2(1., .5625); o = vec4(g*exp(-dot(q, q)*4.2)*light*k*(.20+.14*hot), 0.); return; }
  vec2 e = 1.-abs(vQ/(1.+.09*hot)), w = fwidth(vQ); float edge = min(e.x/w.x, e.y/w.y);
  if (vK < 0.) { float a = (1.-smoothstep(1., 2.2, edge))*.34*light*k; o = vec4(vec3(.6, .72, 1.)*a, a); return; }
  vec3 plain = mix(vec3(.30, .42, .78), vec3(.72, .82, 1.), .5+.5*vQ.y)*.62;
  vec3 mean = textureLod(uT, vec3(.5, .5, vK), 7.).rgb; float gain = clamp(.44/max(dot(mean, vec3(.3, .59, .11)), .02), 1., 2.7);
  vec3 c = mix(plain, img*gain*1.06+vec3(.05, .07, .13)*(gain-1.), pic)*mix(.13, 1., k);
  c = mix(c, vec3(1., .79, .24), clamp(hot, 0., 1.)*(1.-smoothstep(2.4, 3.4, edge)));
  float a = clamp(edge, 0., 1.)*light;
  if (uFlip < 0.) a *= .34*exp(-vY*.26);
  o = vec4(c*a, a);
}`;
const LAND_VS = `#version 300 es
precision highp float; in vec2 aQ; uniform mat4 uM; out vec2 vP; void main() { vP = vec2(aQ.x*110., aQ.y*70.-32.); gl_Position = uM*vec4(vP.x, 0., vP.y, 1.); }`;
const LAND_FS = `#version 300 es
precision highp float; in vec2 vP; out vec4 o;
void main() {
  vec2 p = vP*.16; p += vec2(.6*sin(p.y*.9+1.3), .6*sin(p.x*.7+.4)); float h = sin(p.x*.8+p.y*.5)+.6*sin(p.y*1.5-p.x*.7+1.9)+.35*sin(p.x*2.1+p.y*1.7);
  float f = h*3.2, w = max(fwidth(f), 1e-4), line = (1.-smoothstep(.3, 1.4, abs(fract(f+.5)-.5)/w))*smoothstep(.6, .14, w);
  float far = smoothstep(-96., -8., vP.y)*smoothstep(38., 16., vP.y)*smoothstep(100., 46., abs(vP.x)); float a = .66*far;
  o = vec4(vec3(.022, .05, .105)*a+vec3(.22, .42, .86)*line*.30*far, a);
}`;

const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((n) => n / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mix = (a, b, t) => (Array.isArray(a) ? a.map((n, i) => n + (b[i] - n) * t) : a + (b - a) * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

// 視角矩陣；anchor（世界座標）會落在 place（畫面比例 0～1）的位置
function camera({ eye, at, anchor, place }, ratio) {
  const f = norm([at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]]); const s = norm(cross(f, [0, 1, 0])); const u = cross(s, f);
  const t = 1 / Math.tan(FOV / 2); const n = 1; const r = Math.max(260, Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]) * 1.6); const a = (r + n) / (n - r); const b = (2 * r * n) / (n - r);
  const v = [s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -dot(s, eye), -dot(u, eye), dot(f, eye), 1];
  const m = new Float32Array(16); for (let c = 0; c < 4; c++) { const [x, y, z, w] = v.slice(c * 4, c * 4 + 4); m.set([(x * t) / ratio, y * t, z * a + w * b, -z], c * 4); }
  const q = (k) => m[k] * anchor[0] + m[4 + k] * anchor[1] + m[8 + k] * anchor[2] + m[12 + k]; const dx = place[0] * 2 - 1 - q(0) / q(3); const dy = 1 - place[1] * 2 - q(1) / q(3);
  for (let c = 0; c < 4; c++) { m[c * 4] += dx * m[c * 4 + 3]; m[c * 4 + 1] += dy * m[c * 4 + 3]; } return m;
}

function program(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return { p, u: (name) => gl.getUniformLocation(p, name), a: (name) => gl.getAttribLocation(p, name) };
}

export class City {
  // towers：[{ tone: '#5b9bff', wins: [第幾篇, …（舊到新）] }]；frame()：回傳 { pad, base, fx, fy, fh }（畫面比例）和 room（每棟最高可以到幾像素）
  constructor(box, towers, frame) {
    this.box = box; this.frame = frame; this.n = towers.length; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.at = -1; this.seen = true; this.after = [];
    this.towers = towers.map((t) => ({ ...t })); this.wins = []; this.of = new Map(); this.cols = 0; this.k = 0; this.many = Math.max(0, ...towers.flatMap((t) => t.wins)) + 1;
    this.cv = document.createElement('canvas'); this.cv.setAttribute('aria-hidden', 'true'); box.prepend(this.cv); this.boot();
    this.cv.addEventListener('webglcontextlost', () => { this.gl = null; this.m = null; this.fly = null; box.classList.add('is-flat'); box.dispatchEvent(new Event('webglgone')); });
    new ResizeObserver(() => this.fit()).observe(box); this.fit(); this.cam = this.aim(-1);
    new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; this.run(); }, { rootMargin: '40px' }).observe(box);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.run(); }); this.look = [0, 0]; this.lean = [0, 0];
    if (!this.still && matchMedia('(hover: hover)').matches) box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); this.look = [((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2]; });
  }

  boot() {
    const gl = this.cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) throw new Error('no webgl2'); this.gl = gl;
    this.pBox = program(gl, BOX_VS, BOX_FS); this.pWin = program(gl, WIN_VS, WIN_FS); this.pLand = program(gl, LAND_VS, LAND_FS);
    const buf = (data, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), use); return b; };
    const link = (loc, size, stride, off, div) => { if (loc < 0) return; gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off); if (div) gl.vertexAttribDivisor(loc, 1); };
    // 只畫看得到的面：正面、左右、屋頂
    const face = (a, b, c, d, n) => [a, b, c, a, c, d].flatMap((v) => [...v, ...n]); const L = -0.5; const R = 0.5;
    const cube = [...face([L, 0, 0], [R, 0, 0], [R, 1, 0], [L, 1, 0], [0, 0, 1]), ...face([L, 0, -1], [L, 0, 0], [L, 1, 0], [L, 1, -1], [-1, 0, 0]), ...face([R, 0, 0], [R, 0, -1], [R, 1, -1], [R, 1, 0], [1, 0, 0]), ...face([L, 1, 0], [R, 1, 0], [R, 1, -1], [L, 1, -1], [0, 1, 0])];
    this.vBox = gl.createVertexArray(); gl.bindVertexArray(this.vBox); buf(cube); link(this.pBox.a('aP'), 3, 24, 0); link(this.pBox.a('aN'), 3, 24, 12); this.bBox = buf([]); link(this.pBox.a('aT'), 4, 0, 0, 1);
    const quad = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1];
    this.vWin = gl.createVertexArray(); gl.bindVertexArray(this.vWin); buf(quad); link(this.pWin.a('aQ'), 2, 0, 0); this.bPos = buf([]); link(this.pWin.a('aW'), 4, 0, 0, 1);
    this.bWin = buf([], gl.DYNAMIC_DRAW); link(this.pWin.a('aS'), 4, 0, 0, 1);
    this.vLand = gl.createVertexArray(); gl.bindVertexArray(this.vLand); buf(quad); link(this.pLand.a('aQ'), 2, 0, 0); gl.bindVertexArray(null);
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tex); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, LEVELS, gl.RGBA8, TEX[0], TEX[1], this.deep = Math.min(this.many, gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS)));
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fine = gl.getExtension('EXT_texture_filter_anisotropic'); if (fine) gl.texParameterf(gl.TEXTURE_2D_ARRAY, fine.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
  }

  // 決定排法並擺好每扇窗；排法沒變就什麼都不做。原本亮著的窗、貼好的封面都留著
  plan() {
    const f = this.frame(); const { cols, k } = layout(this.towers.map((t) => t.wins.length), f.room, ((1 - f.pad * 2) * this.w) / (this.n * LOT)); if (cols === this.cols && Math.abs(k - this.k) < 0.002) return false;
    const was = this.of; const spare = this.wins.filter((w) => w.id < 0); this.cols = cols; this.k = k; this.wins = []; this.of = new Map();
    this.towers.forEach((t, i) => {
      t.x = (i - (this.n - 1) / 2) * LOT / k; t.h = tall(t.wins.length, cols); const blank = spare.find((w) => w.tower === i);
      [...t.wins, ...Array(cols - (t.wins.length % cols)).fill(-1)].forEach((id, j) => {
        const from = was.get(id) || (blank && { s: [...blank.s], g: [...blank.g], wait: blank.wait }) || { s: [0, 0, 0, 1], g: [0, 0, 0, 1], wait: 0 };
        const w = { ...from, id, tower: i, x: t.x + ((j % cols) - (cols - 1) / 2) * (WIN[0] + GAP[0]), y: POD + Math.floor(j / cols) * ROW + GAP[1] + WIN[1] / 2 }; this.wins.push(w); if (id >= 0) this.of.set(id, w);
      });
    });
    this.data = new Float32Array(this.wins.length * 4); const { gl } = this; if (gl) for (const [b, d, use] of [[this.bBox, new Float32Array(this.towers.flatMap((t, i) => [t.x, 0, t.h, i])), gl.STATIC_DRAW], [this.bPos, new Float32Array(this.wins.flatMap((w) => [w.x, w.y, 0, w.id])), gl.STATIC_DRAW], [this.bWin, this.data, gl.DYNAMIC_DRAW]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, use); }
    return true;
  }

  // 一張封面到了就貼進那扇窗（src：256×144 的圖）
  picture(id, src) { const { gl } = this; const w = this.of.get(id); if (!gl || !w || id >= this.deep) return; gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tex); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, id, TEX[0], TEX[1], 1, gl.RGBA, gl.UNSIGNED_BYTE, src); this.stale = true; w.g[1] = 1; this.run(true); }

  // 開燈：ids 依先後排好，span 秒內依序亮起；空著的框最後亮
  light(ids, span) { const N = ids.length; ids.forEach((id, k) => { const w = this.of.get(id); w.g[0] = 1; w.wait = this.still ? 0 : (k / N) * span; }); this.wins.forEach((w) => { if (w.id < 0) { w.g[0] = 1; w.wait = this.still ? 0 : span + 0.2; } }); this.run(true); }

  hot(ids) { this.wins.forEach((w) => { w.g[2] = ids.includes(w.id) ? 1 : 0; }); this.run(true); }

  aim(t) {
    const f = this.frame(); const tan = Math.tan(FOV / 2);
    if (t < 0) { const ppu = ((1 - f.pad * 2) * this.w * this.k) / (this.n * LOT); const d = this.h / 2 / tan / ppu; return { eye: [0, d * 0.10 + 3, d], at: [0, 3.2, 0], anchor: [0, 0, 0], place: [0.5, f.base] }; }
    const { x, h } = this.towers[t]; const ppu = Math.min((this.h * f.fh) / (h + 0.8), f.fw * this.w / broad(this.cols)); const d = this.h / 2 / tan / ppu; const yaw = f.yaw;
    return { eye: [x + Math.sin(yaw) * d, h * 0.42 + d * 0.05, Math.cos(yaw) * d], at: [x, h * 0.48, -0.6], anchor: [x, h / 2, 0], place: [f.fx, f.fy] };
  }

  focus(t) { if (t === this.at) return; this.at = t; this.wins.forEach((w) => { w.g[3] = t < 0 || w.tower === t ? 1 : 0; }); this.move(); }

  move(cut) { const to = this.aim(this.at); if (this.still || cut) { this.cam = to; this.fly = null; } else this.fly = { from: { ...this.cam }, to, t: 0, long: 1.15 }; this.run(true); }

  fit() { const w = this.box.clientWidth; const h = this.box.clientHeight; if (!w || !h) return; const dpr = Math.min(devicePixelRatio || 1, w > 900 ? 1.75 : 2); const same = this.w === w && this.h === h && this.dpr === dpr; if (!same) { Object.assign(this, { w, h, dpr }); this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); } if ((this.plan() || !same) && this.cam) this.move(true); }

  spot(x, y, z) { const m = this.m; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * this.w, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5) * this.h]; }

  // 游標底下是哪一扇窗（沒有就 -1）；rect 回傳那扇窗在畫面上的位置
  rect(w) { const a = this.spot(w.x - WIN[0] / 2, w.y + WIN[1] / 2, 0); const b = this.spot(w.x + WIN[0] / 2, w.y - WIN[1] / 2, 0); return { l: Math.min(a[0], b[0]), t: Math.min(a[1], b[1]), r: Math.max(a[0], b[0]), b: Math.max(a[1], b[1]) }; }

  hit(px, py) { if (!this.m) return -1; for (const w of this.of.values()) { if (this.at >= 0 && w.tower !== this.at) continue; const r = this.rect(w); const m = 3; if (px > r.l - m && px < r.r + m && py > r.t - m && py < r.b + m) return w.id; } return -1; }

  run(now) { if (this.gl && !this.on && this.w && (this.seen || now)) { this.on = true; requestAnimationFrame((t) => this.tick(t)); } }

  tick(now) {
    this.on = false; const { gl } = this; if (!gl) return; const dt = Math.min(0.05, (now - (this.last || now)) / 1000 || 0.016); this.last = now; this.time = (this.time || 0) + dt; let busy = false;
    if (this.fly) { const f = this.fly; f.t = Math.min(1, f.t + dt / f.long); const e = ease(f.t); const c = {}; for (const k of ['eye', 'at', 'anchor', 'place']) c[k] = mix(f.from[k], f.to[k], e); c.eye[2] += Math.sin(Math.PI * f.t) * Math.abs(f.to.anchor[0] - f.from.anchor[0]) * 0.5; this.cam = c; busy = true; if (f.t === 1) this.fly = null; }
    this.wins.forEach((w, i) => { if (w.wait > 0) { w.wait -= dt; busy = true; } else for (let k = 0; k < 4; k++) { const d = w.g[k] - w.s[k]; if (Math.abs(d) < 0.004 || this.still) w.s[k] = w.g[k]; else { w.s[k] += d * Math.min(1, dt * (k === 0 ? 7 : k === 1 ? 4 : 10)); busy = true; } } this.data.set(w.s, i * 4); });
    this.dim ||= this.towers.map(() => 1); this.towers.forEach((_, i) => { const g = this.at < 0 || this.at === i ? 1 : 0; const d = g - this.dim[i]; if (Math.abs(d) < 0.004 || this.still) this.dim[i] = g; else { this.dim[i] += d * Math.min(1, dt * 6); busy = true; } });
    this.lean = this.lean.map((v, i) => v + (this.look[i] - v) * Math.min(1, dt * 3)); this.draw(); this.after.forEach((fn) => fn(this));
    if (this.stale) busy = true;
    if (busy || (!this.still && this.seen && !document.hidden)) this.run(busy);
  }

  draw() {
    const { gl, cam } = this; const sway = this.still ? 0 : Math.sin(this.time * 0.22) * 0.5; const dx = this.at < 0 ? this.lean[0] * 2.4 + sway : this.lean[0] * 0.7 + sway * 0.4; const dy = this.at < 0 ? -this.lean[1] * 1.1 : -this.lean[1] * 0.4;
    const k = this.at < 0 ? 1 : 0; const view = { ...cam, eye: [cam.eye[0] + dx, cam.eye[1] + dy, cam.eye[2]], at: [cam.at[0] + dx * k, cam.at[1], cam.at[2]] }; this.m = camera(view, this.w / this.h);
    gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tex); if (this.stale && now() - (this.mips || 0) > 160) { gl.generateMipmap(gl.TEXTURE_2D_ARRAY); this.mips = now(); this.stale = false; }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bWin); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.data);
    const boxes = (flip) => { const p = this.pBox; gl.useProgram(p.p); gl.uniformMatrix4fv(p.u('uM'), false, this.m); gl.uniform1f(p.u('uFlip'), flip); gl.uniform1f(p.u('uW'), broad(this.cols)); gl.uniform3fv(p.u('uTone'), this.towers.flatMap((t) => rgb(t.tone))); gl.uniform1fv(p.u('uDim'), this.dim); gl.bindVertexArray(this.vBox); gl.drawArraysInstanced(gl.TRIANGLES, 0, 24, this.n); };
    const panes = (flip, halo) => { const p = this.pWin; gl.useProgram(p.p); gl.uniformMatrix4fv(p.u('uM'), false, this.m); gl.uniform1f(p.u('uFlip'), flip); gl.uniform1f(p.u('uHalo'), halo); gl.uniform1f(p.u('uPad'), halo ? 1.1 : 0); gl.uniform1i(p.u('uT'), 0); gl.bindVertexArray(this.vWin); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.wins.length); };
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); boxes(-1); panes(-1, 0); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.useProgram(this.pLand.p); gl.uniformMatrix4fv(this.pLand.u('uM'), false, this.m); gl.bindVertexArray(this.vLand); gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.enable(gl.DEPTH_TEST); boxes(1); panes(1, 0); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); panes(1, 1); gl.depthMask(true); gl.bindVertexArray(null);
  }
}
const now = () => performance.now();
