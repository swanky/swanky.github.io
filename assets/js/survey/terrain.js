// terrain.js — 技術顧問線共用的即時等高線地形（WebGL2）。
// 兩種用法：沙盤（disc，從上往下看的圓盤）與山谷（長條，站在路口往遠方看）。
// 高度＝緩波＋一排可以長高的山；JS 和 GLSL 用同一條式子，山頭的標籤才會貼準。z 軸朝上。
const MAX = 16;
const FIELD = `
uniform vec4 uHill[${MAX}]; uniform float uDeep[${MAX}]; uniform float uAmp, uDisc, uRough;
vec2 warp(vec2 p) { return p + vec2(.10*sin(3.1*p.y+1.3)+.04*sin(7.3*p.y+2.1*p.x), .10*sin(2.7*p.x+.4)+.04*sin(6.7*p.x-2.3*p.y+1.)); }
float land(vec2 p) {
  vec2 q = warp(p);
  float h = uAmp*(.5+.5*(.5*sin(1.7*q.x+.6*q.y+.3)+.32*sin(-.9*q.x+2.3*q.y+1.9)+.16*sin(3.3*q.x+2.9*q.y+4.1)+.07*sin(6.1*q.x-4.7*q.y+.7))), m = 0.;
  vec2 g = q*uRough;
  for (int i = 0; i < ${MAX}; i++) {
    if (uHill[i].z == 0.) continue;
    vec2 d = (q-uHill[i].xy)/vec2(uHill[i].w, uDeep[i]); float r = length(d), t = atan(d.y, d.x), k = float(i);
    r *= 1.+min(1., r*2.2)*(.13*sin(3.*t+k*1.7)+.09*sin(5.*t+k*2.9)+.05*sin(9.*t+k*.8));
    m += uHill[i].z*exp(-1.55*(sqrt(r*r+.06)-.245));
  }
  h += m*(.74+.2*(1.-abs(sin(5.1*g.x+2.3*g.y+.4)))+.13*(1.-abs(sin(-3.7*g.x+6.3*g.y+1.7)))+.07*(1.-abs(sin(11.*g.x+8.3*g.y+.6))));
  if (uDisc > 0.) h *= smoothstep(uDisc, uDisc*.7, length(p));
  return h;
}`;
const VS = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uM; uniform vec2 uLo, uHi; uniform float uBend; uniform vec3 uEye; out vec2 vP; out float vH, vD;
${FIELD}
void main() { vec2 p = mix(uLo, uHi, vec2(aP.x, pow(aP.y, uBend))); float h = land(p); vP = p; vH = h; vD = distance(vec3(p, h), uEye); gl_Position = uM*vec4(p, h, 1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 vP; in float vH, vD; uniform vec3 uA, uB, uNight; uniform float uLv, uDisc, uTop, uShow, uTime, uRim; uniform vec2 uFog, uLo, uHi; out vec4 o;
void main() {
  float r = length(vP); if (uDisc > 0. && r > uDisc) discard;
  float f = vH*uLv, w = max(fwidth(f), 1e-4), thin = 1.-smoothstep(.2, 1.35, abs(fract(f+.5)-.5)/w), thick = 1.-smoothstep(.5, 2.1, abs(fract(f/5.+.5)-.5)*5./w);
  float open = smoothstep(.62, .16, w), up = clamp(vH/uTop, 0., 1.);
  vec3 tone = mix(uA, uB, uDisc > 0. ? smoothstep(-.16, .2, vP.x+.05*sin(vP.y*4.)) : 0.);
  float ring = uDisc > 0. ? exp(-pow((r-uDisc*.985)*70., 2.)) : 0.;
  float scan = exp(-pow((fract(uTime*.05)*1.5-.2-up)*16., 2.))*.5;
  float glow = (thin*.42*open+thick*.75*smoothstep(1.3, .4, w))*(.34+.9*up+scan)+ring*uRim;
  float far = 1.-smoothstep(uFog.x, uFog.y, vD);
  float side = uDisc > 0. ? 1. : smoothstep(uLo.x, uLo.x+1.4, vP.x)*smoothstep(uHi.x, uHi.x-1.4, vP.x);
  vec3 P = vec3(vP, vH), n = normalize(cross(dFdx(P), dFdy(P))); n *= sign(n.z); float lit = clamp(dot(n, normalize(vec3(-.62, -.3, .55))), 0., 1.);
  vec3 body = mix(uNight, tone, .03+(.05+.42*lit*lit)*smoothstep(.02, .5, up)); float a = uDisc > 0. ? .46+.34*up : 1.;
  vec3 c = mix(body, tone*1.08+.1, clamp(glow, 0., 1.)); a = clamp(a+glow, 0., 1.)*far*side*uShow;
  o = vec4(c*a, a);
}`;
const RVS = `#version 300 es
precision highp float; in vec4 aP; in vec2 aS; out vec2 vS; void main() { vS = aS; gl_Position = aP; }`;
const RFS = `#version 300 es
precision highp float; in vec2 vS; uniform vec3 uC; uniform float uGo, uTime, uLen, uShow; out vec4 o;
void main() {
  float d = abs(vS.x), done = smoothstep(uGo+.004, uGo-.004, vS.y), core = 1.-smoothstep(.10, .2, d), halo = exp(-d*d*7.)*.5;
  float run = exp(-pow((fract(uTime*.22)*(uGo+.08)-vS.y)*uLen*1.4, 2.))*done;
  float dash = (1.-smoothstep(.07, .13, d))*step(.45, fract(vS.y*uLen*2.6))*.5*(1.-done);
  float a = clamp((core+halo*(1.+run*1.6))*done+dash, 0., 1.)*uShow; vec3 c = mix(uC, vec3(1.), clamp(core*.62+run*.5, 0., 1.)*done);
  o = vec4(c*a, a*.75);
}`;

export const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((n) => n / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function camera(eye, at, fov, ratio) {
  const f = norm([at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]]); const s = norm(cross(f, [0, 0, 1])); const u = cross(s, f);
  const t = 1 / Math.tan(fov / 2); const n = 0.05; const r = 40; const a = (r + n) / (n - r); const b = (2 * r * n) / (n - r);
  const v = [s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -dot(s, eye), -dot(u, eye), dot(f, eye), 1];
  const m = new Float32Array(16); for (let c = 0; c < 4; c++) { const [x, y, z, w] = v.slice(c * 4, c * 4 + 4); m.set([(x * t) / ratio, y * t, z * a + w * b, -z], c * 4); }
  return m;
}

function program(gl, vs, fs) {
  const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const loc = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const { name } = gl.getActiveUniform(p, i); loc[name.replace('[0]', '')] = gl.getUniformLocation(p, name); }
  return { p, loc };
}

export class Terrain {
  constructor(box, opt) {
    this.box = box; this.o = { amp: 0.16, rough: 1, rim: 0.9, levels: 20, top: 1, disc: 0, lo: [-1, -1], hi: [1, 1], bend: 1, fog: [30, 40], night: '#07111f', tone: ['#5b9bff', '#5b9bff'], grid: [190, 190], sway: 0.05, lift: 0.012, ...opt }; // lift＝路線浮在地面上多高（格子粗的時候要高一點，不然會被地面蓋掉一段一段）
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.hills = Array.from({ length: MAX }, (_, i) => ({ x: 0, y: 0, a: 0, w: 1, d: 1, ...(this.o.hills[i] || {}) })); this.hills.forEach((h) => { h.goal = h.a; });
    this.path = []; this.go = 0; this.goal = 0; this.look = [0, 0]; this.aim = [0, 0]; this.show = 0; this.seen = false; this.marks = [];
    this.cv = document.createElement('canvas'); this.cv.setAttribute('aria-hidden', 'true'); box.prepend(this.cv);
    try { this.boot(); } catch (e) { this.flat(); }
    new ResizeObserver(() => this.fit()).observe(box); this.fit();
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; this.run(); }, { rootMargin: '60px' }).observe(box); else this.seen = true;
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.run(); });
    if (!this.still && matchMedia('(hover: hover)').matches) (this.o.stage || box).addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); this.aim = [((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2]; });
    if (this.gl) this.cv.addEventListener('webglcontextlost', () => this.flat());
  }

  // 沒有 WebGL2（或中途被收回）：底圖改用 CSS 的平面等高線，路線畫在一般畫布上
  flat() { this.gl = null; this.box.classList.add('is-flat'); const cv = this.cv.cloneNode(); this.cv.replaceWith(cv); this.cv = cv; this.c2 = cv.getContext('2d'); this.run(true); }

  boot() {
    const gl = this.cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) throw new Error('no webgl2'); this.gl = gl;
    this.land = program(gl, VS, FS); this.road = program(gl, RVS, RFS); const [nx, ny] = this.o.grid; const pts = new Float32Array((nx + 1) * (ny + 1) * 2); const idx = new Uint32Array(nx * ny * 6); let k = 0;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { pts[k++] = i / nx; pts[k++] = j / ny; } k = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; const b = a + nx + 1; idx.set([a, a + 1, b, b, a + 1, b + 1], k); k += 6; }
    this.count = k; this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
    const at = gl.getAttribLocation(this.land.p, 'aP'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    this.rvao = gl.createVertexArray(); gl.bindVertexArray(this.rvao); this.rbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.rbuf);
    const ap = gl.getAttribLocation(this.road.p, 'aP'); const as = gl.getAttribLocation(this.road.p, 'aS'); gl.enableVertexAttribArray(ap); gl.enableVertexAttribArray(as); gl.vertexAttribPointer(ap, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(as, 2, gl.FLOAT, false, 24, 16); gl.bindVertexArray(null);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  // 和 GLSL 的 land() 同一條式子
  height(x, y) {
    const { sin } = Math; const qx = x + 0.1 * sin(3.1 * y + 1.3) + 0.04 * sin(7.3 * y + 2.1 * x); const qy = y + 0.1 * sin(2.7 * x + 0.4) + 0.04 * sin(6.7 * x - 2.3 * y + 1);
    let m0 = 0; let h = this.o.amp * (0.5 + 0.5 * (0.5 * sin(1.7 * qx + 0.6 * qy + 0.3) + 0.32 * sin(-0.9 * qx + 2.3 * qy + 1.9) + 0.16 * sin(3.3 * qx + 2.9 * qy + 4.1) + 0.07 * sin(6.1 * qx - 4.7 * qy + 0.7)));
    this.hills.forEach((m, i) => { if (!m.a) return; const dx = (qx - m.x) / m.w; const dy = (qy - m.y) / m.d; let r = Math.hypot(dx, dy); const t = Math.atan2(dy, dx); r *= 1 + Math.min(1, r * 2.2) * (0.13 * sin(3 * t + i * 1.7) + 0.09 * sin(5 * t + i * 2.9) + 0.05 * sin(9 * t + i * 0.8)); m0 += m.a * Math.exp(-1.55 * (Math.sqrt(r * r + 0.06) - 0.245)); });
    const gx = qx * this.o.rough; const gy = qy * this.o.rough; const rid = (v) => 1 - Math.abs(sin(v)); h += m0 * (0.74 + 0.2 * rid(5.1 * gx + 2.3 * gy + 0.4) + 0.13 * rid(-3.7 * gx + 6.3 * gy + 1.7) + 0.07 * rid(11 * gx + 8.3 * gy + 0.6));
    if (this.o.disc) { const e = Math.min(1, Math.max(0, (Math.hypot(x, y) - this.o.disc) / (this.o.disc * -0.3))); h *= e * e * (3 - 2 * e); }
    return h;
  }

  summit(i) { const { x: hx, y: hy } = this.hills[i]; let x = hx; let y = hy; for (let k = 0; k < 12; k++) { const wx = x + 0.1 * Math.sin(3.1 * y + 1.3) + 0.04 * Math.sin(7.3 * y + 2.1 * x); const wy = y + 0.1 * Math.sin(2.7 * x + 0.4) + 0.04 * Math.sin(6.7 * x - 2.3 * y + 1); x += hx - wx; y += hy - wy; } return [x, y]; }

  fit() {
    const w = this.box.clientWidth; const h = this.box.clientHeight; if (!w || !h) return; const dpr = Math.min(window.devicePixelRatio || 1, w > 900 ? 1.6 : 2);
    if (this.w === w && this.h === h && this.dpr === dpr) return; this.w = w; this.h = h; this.dpr = dpr; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); if (this.m) this.draw((this.last || 0) / 1000); this.run(true); // 改了大小畫布會清空，當場補畫一次才不會閃
  }

  // 路線：一串 [x, y]，補成平滑的細點；go(0～1) 是走到哪裡
  route(pts, keep) {
    const out = []; const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))]; const S = 14;
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < S; j++) { const t = j / S; const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); }
    if (pts.length) out.push(pts[pts.length - 1]); this.path = out; if (!keep) this.go = this.still ? this.goal : 0; this.run(true);
  }

  walk(t) { this.goal = t; if (this.still) this.go = t; this.run(true); }

  raise(i, a) { this.hills[i].goal = a; if (this.still) this.hills[i].a = a; this.run(true); }

  // 地圖座標 → 畫面座標（CSS 像素）
  spot(x, y, lift = 0) { const z = this.height(x, y) + lift; const m = this.m; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return { x: ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * this.w, y: (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5) * this.h, w }; }

  // 這一點有沒有被前面的山擋住：沿著鏡頭到這一點的直線抽樣
  behind(x, y, lift = 0.05) { const e = this.eye; if (!e) return false; const z = this.height(x, y) + lift; for (let i = 5; i < 23; i++) { const t = i / 24; if (this.height(e[0] + (x - e[0]) * t, e[1] + (y - e[1]) * t) > e[2] + (z - e[2]) * t) return true; } return false; }

  run(now) { if (!this.on && this.w && (this.seen || now)) { this.on = true; requestAnimationFrame((t) => this.tick(t)); } }

  tick(t) {
    this.on = false; const dt = Math.min(0.05, Math.max(0, (t - (this.last || t)) / 1000)); this.last = t; const k = (s) => 1 - Math.exp(-dt * s); let busy = false;
    if (this.still) this.show = 1; else this.show += (1 - this.show) * k(2.2);
    for (const h of this.hills) { const d = h.goal - h.a; if (Math.abs(d) > 0.002) { h.v = (h.v || 0) + (d * 46 - (h.v || 0) * 9.5) * dt; h.a += h.v * dt; busy = true; } else { h.a = h.goal; h.v = 0; } }
    this.go += (this.goal - this.go) * (this.still ? 1 : k(2.6)); this.look = this.look.map((v, i) => v + (this.aim[i] - v) * k(2.4));
    this.draw(t / 1000); this.marks.forEach((f) => f(this)); if ((!this.still || busy) && this.seen && !document.hidden) this.run();
  }

  draw(sec) {
    const { gl, o } = this; const c = typeof o.cam === 'function' ? o.cam(this.w / this.h, this.w) : o.cam; const s = this.still ? 0 : Math.sin(sec * 0.16) * o.sway + this.look[0] * o.sway; const up = this.still ? 0 : this.look[1] * o.sway * 0.6;
    const [ex, ey, ez] = [c.eye[0] - c.at[0], c.eye[1] - c.at[1], c.eye[2] - c.at[2]]; const eye = [c.at[0] + ex * Math.cos(s) - ey * Math.sin(s), c.at[1] + ex * Math.sin(s) + ey * Math.cos(s), c.at[2] + ez * (1 - up)];
    this.eye = eye; this.m = camera(eye, c.at, c.fov, this.w / this.h); if (c.shift) { for (let i = 0; i < 4; i++) { this.m[i * 4] += this.m[i * 4 + 3] * c.shift[0]; this.m[i * 4 + 1] += this.m[i * 4 + 3] * c.shift[1]; } } if (!gl) { this.trail(); return; }
    gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const { p, loc: u } = this.land; gl.useProgram(p); gl.uniformMatrix4fv(u.uM, false, this.m); gl.uniform3fv(u.uEye, eye); gl.uniform4fv(u.uHill, this.hills.flatMap((h) => [h.x, h.y, h.a, h.w])); gl.uniform1fv(u.uDeep, this.hills.map((h) => h.d));
    gl.uniform1f(u.uAmp, o.amp); gl.uniform1f(u.uRough, o.rough); gl.uniform1f(u.uRim, o.rim); gl.uniform1f(u.uDisc, o.disc); gl.uniform2fv(u.uLo, o.lo); gl.uniform2fv(u.uHi, o.hi); gl.uniform1f(u.uBend, o.bend); gl.uniform1f(u.uLv, o.levels); gl.uniform1f(u.uTop, o.top); gl.uniform2fv(u.uFog, o.fog); gl.uniform1f(u.uShow, this.show); gl.uniform1f(u.uTime, this.still ? 0 : sec);
    gl.uniform3fv(u.uA, rgb(o.tone[0])); gl.uniform3fv(u.uB, rgb(o.tone[1])); gl.uniform3fv(u.uNight, rgb(o.night)); gl.bindVertexArray(this.vao); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_INT, 0);
    if (this.path.length > 1) this.ribbon(sec);
  }

  trail() {
    const g = this.c2; if (!g) return; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, this.w, this.h); let q = this.path.slice(0, Math.round(this.go * (this.path.length - 1)) + 1).map(([x, y]) => this.spot(x, y, this.o.lift));
    if (this.o.deep) q = q.slice(q.findLastIndex((a) => a.w < 0.35) + 1); if (q.length < 2) return; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = this.o.roadTone || '#ffd36a';
    for (const [w, a] of [[17, 0.2], [4.5, 1]]) { g.lineWidth = w; g.globalAlpha = a * this.show; g.beginPath(); q.forEach((s, i) => g[i ? 'lineTo' : 'moveTo'](s.x, s.y)); g.stroke(); } g.globalAlpha = 1;
  }

  // 走進山谷時（deep）：鏡頭後面的路段不畫，近的寬、遠的細
  ribbon(sec) {
    const { gl } = this; const { deep } = this.o; const all = this.path.length - 1; const road = (this.o.road || 15) * (this.w < 700 ? 0.8 : 1); const m = this.m; let len = 0;
    let q = this.path.map(([x, y], i) => { const s = this.spot(x, y, this.o.lift); const z = this.height(x, y) + this.o.lift; return { ...s, z: m[2] * x + m[6] * y + m[10] * z + m[14], t: i / all }; });
    if (deep) q = q.slice(q.findLastIndex((a) => a.w < 0.35) + 1); const n = q.length; if (n < 2) return; q.forEach((a, i) => { if (i) len += Math.hypot(a.x - q[i - 1].x, a.y - q[i - 1].y); });
    const v = new Float32Array(n * 12); q.forEach((a, i) => { const b = q[Math.max(0, i - 1)]; const c = q[Math.min(n - 1, i + 1)]; const l = Math.hypot(c.x - b.x, c.y - b.y) || 1; const wide = deep ? road * Math.min(2.6, deep / a.w) : road; const nx = (-(c.y - b.y) / l) * wide; const ny = ((c.x - b.x) / l) * wide; [1, -1].forEach((s, j) => { v.set([(((a.x + nx * s) / this.w) * 2 - 1) * a.w, (1 - ((a.y + ny * s) / this.h) * 2) * a.w, a.z - 0.02 * a.w, a.w, s, a.t], (i * 2 + j) * 6); }); });
    const { p, loc: u } = this.road; gl.useProgram(p); gl.bindVertexArray(this.rvao); gl.bindBuffer(gl.ARRAY_BUFFER, this.rbuf); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW); gl.uniform3fv(u.uC, rgb(this.o.roadTone || '#ffd36a')); gl.uniform1f(u.uGo, this.go); gl.uniform1f(u.uTime, this.still ? 0 : sec); gl.uniform1f(u.uLen, deep ? all / 5 : len / 26); gl.uniform1f(u.uShow, this.show); gl.depthMask(false); gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2); gl.depthMask(true);
  }
}
