// press.js — 媒體報導頁的印刷滾筒。紙（#pr-web）貼著滾筒背面往上走，所以滾筒正面看到的是還沒印的字，而且是反的。
// 捲動多少，滾筒就轉多少：表面某一點對到紙上的位置＝接觸線的位置＋(at＋仰角)×半徑。沒有捲動就不重畫。
// at 照實算是 π（半圈）；fit() 把它改小，讓首屏的滾筒正面剛好是接下來要印的大字，不會空著。
// 滾筒表面的字與照片，讀頁面上 [data-ink] 與 .pp__i 的實際位置畫進貼圖；照片另外分四段疊色（CSS 的 --k），
// 手一停就把看得到的部分印完，印完的不再上色（--c 蓋住已經印好的那幾列），所以停下來讀的時候，照片一定是完整的。
const $ = (s, el = document) => el.querySelector(s); const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pr = $('#web'); const web = $('#pr-web'); const roll = $('#pr-roll'); const hit = $('.pr__hit', roll);
const still = matchMedia('(prefers-reduced-motion: reduce)'); const narrow = matchMedia('(max-width: 899px)');
const mix = (a, b, t) => a + (b - a) * t; const clamp = (v, a, b) => Math.max(a, Math.min(b, v)); const TILE = 480; const KEEP = 5;

/* ---------- 紙上有什麼 ---------- */
let runs = []; let pics = []; let paper = { w: 1, h: 1, l: 0 }; let size = { w: 0, h: 0, vh: 0 };
function scan() {
  pr.classList.add('is-scan'); const o = web.getBoundingClientRect(); const box = roll.getBoundingClientRect(); paper = { w: o.width, h: o.height, l: o.left - box.left }; runs = [];
  const c = document.createElement('canvas').getContext('2d'); const range = document.createRange();
  for (const el of $$('[data-ink]', web)) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode; const cs = getComputedStyle(node.parentElement); const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const tight = cs.letterSpacing !== 'normal' && cs.letterSpacing !== '0px'; c.font = font; const up = c.measureText('國').fontBoundingBoxAscent; let run = null;
      for (let i = 0; i < node.data.length; i++) {
        range.setStart(node, i); range.setEnd(node, i + 1); const r = range.getBoundingClientRect(); if (!r.width) continue;
        if (run && !tight && Math.abs(r.top - run.t) < 3 && Math.abs(r.left - run.r) < 2) { run.s += node.data[i]; run.r = r.right; } else runs.push(run = { s: node.data[i], font, x: r.left - o.left, t: r.top, r: r.right, y: r.top - o.top, h: r.height, up });
      }
    }
  }
  pics = $$('.pp__i', web).map((el, i) => { const r = el.getBoundingClientRect(); const old = pics[i]; return { el, img: $('img', el), plate: old && old.plate, x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height, k: null, got: old && old.h ? old.got * r.height / old.h : 0 }; });
  pr.classList.remove('is-scan');
}
// 照片做成網點版：越暗的地方綠色越亮，交給著色器換成大小不同的點
function plate(p) {
  if (p.plate || !p.img.complete || !p.img.naturalWidth) return !!p.plate; const v = document.createElement('canvas'); v.width = 480; v.height = Math.round(480 * p.h / p.w); const c = v.getContext('2d');
  try { c.drawImage(p.img, 0, 0, v.width, v.height); } catch (e) { return false; }
  c.globalCompositeOperation = 'difference'; c.fillStyle = '#fff'; c.fillRect(0, 0, v.width, v.height); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#0f0'; c.fillRect(0, 0, v.width, v.height); p.plate = v; return true;
}

/* ---------- 滾筒 ---------- */
const FRAG = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray t; uniform vec2 res; uniform float d, R, cy, Yc, L, W, H, tile, at; out vec4 o;
float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec2 ink(vec2 p) { if (p.y < 0. || p.y > H || p.x < 0. || p.x > W) return vec2(0); float i = floor(p.y / tile); return texture(t, vec3(p.x / W, p.y / tile - i, mod(i, ${KEEP}.))).rg; }
float dots(float k, vec2 p, float aa) { vec2 q = mat2(.707, -.707, .707, .707) * p / 6.5; float r = sqrt(clamp(k, 0., 1.)) * .66; return smoothstep(r + aa, r - aa, length(fract(q) - .5)) * step(.03, k); }
float lamp(float a, float at, float w, float f) { return smoothstep(w + f, w, abs(a - at)); }
vec3 env(vec3 r, float k) {
  float a = atan(r.y, r.z) + k;
  vec3 c = mix(vec3(.035, .05, .09), vec3(.15, .19, .28), smoothstep(-.5, 1.3, a));
  c += vec3(1., .96, .9) * 1.5 * lamp(a, 1.0, .1, .16) + vec3(1., .96, .9) * .7 * lamp(a, 1.36, .02, .05);
  c += vec3(1., .97, .92) * 1.2 * lamp(a, 1.98, .035, .12);
  c += vec3(.28, .44, .9) * .42 * lamp(a, .34, .1, .22);
  c += vec3(.95, .87, .72) * .72 * smoothstep(2.1, 2.85, a);
  return c;
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / d; float x = p.x - L; float side = max(-x, x - W); float up = cy - p.y;
  float rad = R; int part = 0; if (side > 9.) { part = 1; rad = R - 3.; } if (side > 31.) { part = 2; rad = R + 4.; } if (side > 63.) { part = 3; rad = R * .3; }
  float e = (rad - up) * d; float body = clamp(e + .5, 0., 1.);
  float g = max(up - R, 0.); float sh = side < 0. ? (.46 * exp(-g / 9.) + .2 * exp(-g / 40.)) * smoothstep(66., 26., g) : 0.;
  if (body <= 0.) { o = vec4(vec3(.09, .06, .02) * sh, sh); return; }
  float s = clamp(up / rad, -1., 1.); float th = asin(s); float cs = max(cos(th), .02); float Y = Yc + (at + th) * R; vec2 q = vec2(x, Y);
  vec3 N = vec3(0., s, cs), T = vec3(0., cs, -s); vec3 col; float px = 1. / d;
  float lathe = h1(floor(p.x * d)) - .5; vec3 n = N; vec3 r = reflect(vec3(0., 0., -1.), n);
  float worn = ns(q * vec2(.012, .03)) * .6 + ns(q * vec2(.05, .12)) * .4; float k0 = lathe * .008 + (worn - .5) * .035; float fres = pow(1. - cs, 4.);
  if (part == 0) {
    float sy = px / cs; vec2 k = vec2(0); for (int i = 0; i < 4; i++) k += ink(q + vec2(0., (float(i) - 1.5) * .25 * sy)); k *= .25;
    float aa = clamp(.1 / cs * .5 * px * 2., .06, .5); float e1 = max(1.1, px); vec2 gx = ink(q + vec2(e1, 0.)) - ink(q - vec2(e1, 0.)); vec2 gy = ink(q + vec2(0., e1)) - ink(q - vec2(0., e1));
    float word = smoothstep(.25, .75, k.r); float dot_ = dots(k.g, q, aa); vec3 n2 = normalize(n - (vec3(1., 0., 0.) * gx.r + T * gy.r) * .85);
    vec3 steel = vec3(.5, .59, .76) * (.86 + .28 * worn) * (1. + lathe * .12); vec3 brass = vec3(1., .74, .33) * (.86 + .28 * worn);
    vec3 a = env(r, k0) * mix(steel, vec3(1), fres); vec3 r2 = reflect(vec3(0., 0., -1.), n2); vec3 b = (env(r2, k0) * 1.05 + vec3(.4, .36, .3) * (.5 + .5 * s)) * mix(brass, vec3(1), fres * .6);
    col = mix(a, b, max(word, dot_ * .82)); float rim = clamp(length(vec2(gx.r, gy.r)) * .9, 0., 1.) * (1. - word); col *= 1. - rim * .55;
    float seam = abs(fract(Y / (6.2831853 * R)) - .5) * 6.2831853 * R; col *= mix(.35, 1., smoothstep(1.2, 2.6, seam)); col *= mix(.55, 1., smoothstep(9., -10., side));
  } else if (part == 1) {
    float m = mod(Y, 12.); float big = step(mod(Y, 60.), 1.8 / cs + .6); float tick = smoothstep(1.5 + px / cs, .7, min(m, 12. - m)) * step(side, mix(18., 27., big)); vec3 a = env(r, k0) * vec3(.9, .93, 1.) * (.9 + .2 * worn); col = mix(a, vec3(.02, .025, .04), tick * .85); col *= smoothstep(9., 12., side) * smoothstep(31., 28., side) * .9 + .1;
  } else if (part == 2) {
    float m = fract(Y / 15.); float top = smoothstep(.0, .1, m) * smoothstep(.56, .46, m); vec3 n3 = normalize(N + T * (smoothstep(.12, .0, m) - smoothstep(.44, .56, m) * step(m, .6)) * .9); vec3 a = env(reflect(vec3(0., 0., -1.), n3), 0.) * vec3(.95, .72, .4); col = mix(vec3(.012, .014, .022), a + vec3(.03, .022, .012), max(top, .12)); col *= smoothstep(31., 35., side) * smoothstep(63., 59., side);
  } else { col = env(r, 0.) * vec3(.3, .34, .42); }
  col *= mix(.55, 1., smoothstep(0., 7., R - up)); col = col / (1. + col * .28); col = pow(col, vec3(.86)); o = vec4(col * body, body);
}`;
let gl = null; let U = {}; let tex = null; let tw = 0; let th = 0; let ups = 1; const held = new Array(KEEP).fill(-1); const cv = document.createElement('canvas'); const pad = document.createElement('canvas'); let ctx = null;
function start() {
  gl = cv.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return false;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const g = gl.createProgram(); gl.attachShader(g, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(p, 0., 1.); }')); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(g); if (!gl.getProgramParameter(g, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(g));
  gl.useProgram(g); U = Object.fromEntries(['res', 'd', 'R', 'cy', 'Yc', 'L', 'W', 'H', 'tile', 'at'].map((n) => [n, gl.getUniformLocation(g, n)])); gl.bindVertexArray(gl.createVertexArray()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); ctx = pad.getContext('2d', { willReadFrequently: false }); return true;
}
function room() { // 貼圖大小跟著紙寬走
  const k = Math.min(clamp(devicePixelRatio || 1, 1.7, 2), 2048 / paper.w); ups = k; const w = Math.max(2, Math.round(paper.w * k)); const h = Math.round(TILE * k); held.fill(-1); if (w === tw && h === th) return; tw = w; th = h; pad.width = w; pad.height = h;
  if (tex) gl.deleteTexture(tex); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RG8, w, h, KEEP);
  for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, b);
}
// 下一塊先趁空檔畫好，捲到時就不用等
const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 400 }) : (f) => setTimeout(f, 60); let was = 0; let due = null;
function ahead(i) { if (due === null && !fresh(i)) { due = i; idle(() => { const n = due; due = null; if (gl) tile(n); }); } }
const fresh = (i) => i < 0 || i * TILE >= paper.h || held[i % KEEP] === i;
function tile(i) {
  if (!gl || fresh(i)) return; const n = i % KEEP; held[n] = i; const y0 = i * TILE; const y1 = y0 + TILE; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, tw, th); ctx.setTransform(ups, 0, 0, ups, 0, -y0 * ups); ctx.globalCompositeOperation = 'lighter';
  for (const p of pics) if (p.y < y1 && p.y + p.h > y0) { if (plate(p)) ctx.drawImage(p.plate, p.x, p.y, p.w, p.h); else if (!p.wait) { p.wait = true; p.img.addEventListener('load', () => { held.fill(-1); ask(); }, { once: true }); } }
  ctx.fillStyle = '#f00'; for (const r of runs) if (r.y < y1 && r.y + r.h > y0) { ctx.font = r.font; ctx.fillText(r.s, r.x, r.y + r.up); }
  gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, n, tw, th, 1, gl.RG, gl.UNSIGNED_BYTE, pad);
}

/* ---------- 每一格 ---------- */
let asked = 0; let marks = []; let bands = [0, 0, 0]; let rest = 100; let big = 200; let lastRh = -1; let at = 0.5;
let more = 0; function ask() { if (!asked) asked = requestAnimationFrame(draw); }
const moved = () => { more = 2; hot = performance.now(); ask(); }; // Safari 有時會晚一格才把畫布換上，停下來後多畫兩格
let hot = 0; let tick = 0; const DRY = 260; // 停手多久開始把照片印完（毫秒）
// 一張照片：edge 是從滾筒後面露出來的高度，got 是已經印完的高度。回傳還有沒有沒印完的
function ink(p, edge, sum, step) {
  const base = edge - sum; if (base > p.got) p.got = base; if (step) p.got = Math.min(Math.max(edge, p.got), p.got + step); const end = Math.min(edge, p.h); const v = edge < -40 || p.got >= p.h ? '' : `${Math.round(base)}px ${Math.round(Math.max(0, p.got - base))}px`;
  if (v !== p.k) { p.k = v; if (v) { const [k, c] = v.split(' '); p.el.style.setProperty('--k', k); p.el.style.setProperty('--c', c); } else { p.el.style.removeProperty('--k'); p.el.style.removeProperty('--c'); } }
  return edge > 0 && p.got < end;
}
function draw() {
  asked = 0; const vh = innerHeight; const box = roll.getBoundingClientRect(); const top = web.getBoundingClientRect().top; if (box.top > vh || box.bottom < 0) return;
  const s = still.matches ? 1 : clamp(scrollY / (vh * 0.7), 0, 1); const rh = Math.round(mix(big, rest, s * s * (3 - 2 * s)) * 2) / 2; const R = vh * (narrow.matches ? 0.24 : 0.34); const nip = box.bottom - rh;
  if (rh !== lastRh) { lastRh = rh; hit.style.height = `${rh}px`; if (marks.length) { const spot = [bands[0] / 2, bands[0] + bands[1] / 2, bands[0] + bands[1] + bands[2] / 2, bands[0] + bands[1] + bands[2] + 26]; marks.forEach((m, i) => { m.at = rh + spot[i]; m.style.transform = `translateY(${5 - m.at}px)`; }); } }
  const tail = top + paper.h - 12; for (const m of marks) { const my = box.bottom - m.at; const off = my > tail || my < top + 16; if (off !== m.off) { m.off = off; m.style.opacity = off ? 0 : 1; } }
  if (!still.matches) { const now = performance.now(); const step = now - hot > DRY ? Math.min(40, now - tick) * 0.3 : 0; tick = now; let wet = false; for (const p of pics) if (ink(p, nip - top - p.y, bands[0] + bands[1] + bands[2], step)) wet = true; if (wet) more = Math.max(more, 1); }
  if (gl) {
    const cy = box.height - rh + R; const Yc = box.top + cy - top; const lo = Yc + (at + Math.asin(clamp((R - rh) / R, -1, 1))) * R; const hi = Yc + (at + Math.PI / 2) * R;
    if (!still.matches) { const a = Math.floor(lo / TILE); const z = Math.floor(hi / TILE); for (let i = a; i <= z; i++) tile(i); ahead(Yc < was ? a - 1 : z + 1); was = Yc; }
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.res, cv.width, cv.height); gl.uniform1f(U.d, size.d); gl.uniform1f(U.R, R); gl.uniform1f(U.cy, cy); gl.uniform1f(U.Yc, still.matches ? 0 : Yc); gl.uniform1f(U.L, paper.l); gl.uniform1f(U.W, paper.w); gl.uniform1f(U.H, still.matches ? 0 : paper.h); gl.uniform1f(U.tile, TILE); gl.uniform1f(U.at, at); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  if (web.getAnimations && web.getAnimations().some((a) => a.playState === 'running' && a.currentTime >= 880)) { more = 2; hot = performance.now(); } if (more-- > 0) ask();
}
function fit() {
  const vh = innerHeight; const cs = getComputedStyle(pr); const box = roll.getBoundingClientRect(); const probe = (n) => { hit.style.height = `var(${n})`; return hit.offsetHeight; }; big = still.matches ? probe('--rest') : probe('--big'); rest = probe('--rest'); lastRh = -1; bands = ['--b1', '--b2', '--b3'].map((n) => parseFloat(cs.getPropertyValue(n)));
  scan(); const R = vh * (narrow.matches ? 0.24 : 0.34); const y0 = web.offsetTop + pr.offsetTop; const Yc = vh - big + R - y0; const next = runs.find((r) => r.y > Yc - R + 30 && r.h > (narrow.matches ? 34 : 90)); if (next) at = clamp((next.y + next.h / 2 - Yc) / R - Math.asin(clamp(1 - big * 0.52 / R, -1, 1)), -0.95, 1.2);
  if (gl) { const d = Math.max(1, Math.min(clamp(devicePixelRatio || 1, 1.7, 2), Math.sqrt(3.4e6 / (box.width * box.height)))); size = { w: box.width, h: box.height, vh, d }; const w = Math.round(box.width * d); const h = Math.round(box.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } room(); } ask();
}
try { if (start()) { roll.append(cv); cv.addEventListener('webglcontextlost', () => { gl = null; cv.remove(); roll.classList.remove('is-on'); }); } } catch (e) { gl = null; console.warn(e); }
if (!still.matches) { pr.classList.add('is-live'); marks = ['#00a5d8', '#d8188a', '#f0c400', '#1c1916'].map((c) => { const m = document.createElement('i'); m.className = 'pr__m'; m.style.setProperty('--c', c); roll.prepend(m); return m; }); }
// 等字型（最多 0.42 秒）→ 量位置 → 先畫好前四塊 → 紙開始走。程式再慢，CSS 也會在 0.9 秒後自己起跑
let hands = false; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, () => { hands = true; }, { once: true, passive: true });
let wait = 0; const later = (ms = 120) => { clearTimeout(wait); wait = setTimeout(fit, ms); }; const frame = () => new Promise((r) => { requestAnimationFrame(r); });
(async () => {
  await Promise.race([document.fonts.ready, new Promise((r) => { setTimeout(r, 420); })]); fit(); if (!still.matches) for (let i = 0; i < 4 && gl; i++) { await frame(); tile(i); }
  await frame(); roll.classList.add('is-on'); const a = web.getAnimations && web.getAnimations()[0]; if (a && a.currentTime < 900) a.currentTime = 900; ask(); await document.fonts.ready; later(2600);
  // 帶著 #某一則 進來的：字型換上後版面會變高，重新對準一次；人已經自己動手捲了就不動
  const e = location.hash && document.getElementById(location.hash.slice(1)); if (e && web.contains(e) && !hands) { await frame(); e.scrollIntoView({ behavior: 'instant', block: 'start' }); }
 
  new ResizeObserver(() => later()).observe(web); addEventListener('resize', () => { later(); ask(); }); addEventListener('scroll', moved, { passive: true }); addEventListener('pageshow', moved); still.addEventListener('change', () => location.reload());
})();

$('.pf__w').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && window.gtag) window.gtag('event', 'press_pick', { choice: a.hash.slice(1), from_page: location.pathname }); });
