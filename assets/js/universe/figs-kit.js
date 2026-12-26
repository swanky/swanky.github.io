/* 說明圖動畫共用的小工具：光點、光束、沿著線走的光、以及每張圖的畫布與出場狀態。 */
import { clamp, smooth } from './gl.js';
export { clamp, smooth };

export const TAU = Math.PI * 2;
export const lerp = (a, b, k) => a + (b - a) * k;
export const near = (now, goal, rate, dt) => now + (goal - now) * (1 - Math.exp(-dt * rate));
export const C = { blue: '92,188,255', deep: '46,132,255', ice: '196,234,255', gold: '255,194,84', amber: '255,142,44', white: '240,247,255', violet: '168,128,255', red: '255,104,72' };
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── 光點：先把漸層畫成小圖，之後只貼圖 ── */
const made = new Map();
function sprite(rgb, hot) {
  const key = rgb + hot; if (made.has(key)) return made.get(key);
  const n = 96, k = document.createElement('canvas'); k.width = k.height = n; const c = k.getContext('2d'), g = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  for (const [p, col, a] of hot ? [[0, '255,255,255', 1], [.09, '255,255,255', .96], [.19, rgb, .74], [.42, rgb, .2], [1, rgb, 0]] : [[0, rgb, .62], [.3, rgb, .3], [.65, rgb, .07], [1, rgb, 0]]) g.addColorStop(p, `rgba(${col},${a})`);
  c.fillStyle = g; c.fillRect(0, 0, n, n); made.set(key, k); return k;
}
const paste = (hot) => (c, x, y, r, rgb, a = 1) => { if (a < .004 || r <= 0) return; c.globalAlpha = Math.min(a, 1); c.drawImage(sprite(rgb, hot), x - r, y - r, r * 2, r * 2); };
export const star = paste(1), haze = paste(0);

/* ── 光束：同一條線畫三次，外圈寬而淡 ── */
export function beam(c, path, rgb, w = 2, a = 1) {
  if (a < .005) return; c.strokeStyle = `rgb(${rgb})`; c.lineCap = c.lineJoin = 'round';
  for (const [m, k] of [[5.5, .10], [2.5, .24], [1, .95]]) { c.globalAlpha = Math.min(a * k, 1); c.lineWidth = w * m; c.stroke(path); }
}
/* 一串沿著線走的光點。off 增加就往前走 */
export function flow(c, path, rgb, w, gap, off, a = 1) {
  if (a < .005) return; c.strokeStyle = `rgb(${rgb})`; c.lineCap = 'round'; c.setLineDash([.01, gap]); c.lineDashOffset = -off;
  c.globalAlpha = Math.min(a * .3, 1); c.lineWidth = w * 2.6; c.stroke(path); c.globalAlpha = Math.min(a, 1); c.lineWidth = w; c.stroke(path); c.setLineDash([]);
}
export const line = (pts) => new Path2D('M' + pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L'));
export const points = (d) => (d.match(/-?[\d.]+/g) || []).map(Number).reduce((o, n, i) => (i % 2 ? o[o.length - 1].push(n) : o.push([n]), o), []);
export const num = (n, a) => +n.getAttribute(a);

/* ── 一層畫布：座標跟著底下那張 SVG 走，所以光一定對得到圖 ── */
class Layer {
  constructor(fig, host, { under = false, panel = null, w = 0 } = {}) {
    this.fig = fig; this.host = host; this.panel = panel; this.w = panel?.w || w; const n = this.node = document.createElement('canvas'); this.c = n.getContext('2d');
    n.setAttribute('aria-hidden', 'true'); n.className = panel ? 'uf-panel' : under ? 'uf-c uf-under' : 'uf-c';
    if (panel) { n.style.aspectRatio = `${panel.w}/${panel.h}`; if (panel.name) n.classList.add(panel.name); host.before(n); } else if (under) host.before(n); else host.after(n);
  }
  fit() {
    const n = this.node, h = (this.panel ? n : this.host).getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); if (!h.width) return;
    if (!this.panel) { const f = this.fig.el.getBoundingClientRect(), e = this.fig.el; Object.assign(n.style, { left: `${h.left - f.left - e.clientLeft}px`, top: `${h.top - f.top - e.clientTop}px`, width: `${h.width}px`, height: `${h.height}px` }); }
    const W = Math.round(h.width * dpr), H = Math.round(h.height * dpr); if (n.width !== W || n.height !== H) { n.width = W; n.height = H; }
    const m = !this.panel && this.host.getScreenCTM?.(); this.m = m ? [m.a * dpr, (m.e - h.left) * dpr, (m.f - h.top) * dpr] : [W / (this.w || h.width), 0, 0];
  }
  begin(mode = 'lighter') { const c = this.c, [s, x, y] = this.m; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.node.width, this.node.height); c.setTransform(s, 0, 0, s, x, y); c.globalCompositeOperation = mode; c.globalAlpha = 1; return c; }
}

/* ── 一張圖 ── */
export class Fig {
  constructor(el, make) { Object.assign(this, { el, make, k: 0, seen: false, near: false, dead: false, layers: [], extra: [], touched: new Set(), cur: null }); el.classList.add('uf'); this.play = el.querySelector('[data-play]'); this.label = this.play?.textContent; this.low = innerWidth < 820; }
  /* 桌機、手機各有一張 SVG，取看得到的那張 */
  view() { const all = [...this.el.querySelectorAll('svg')]; return all.find((s) => s.getClientRects().length) || all[0] || this.el.querySelector('img') || this.el; }
  mount() { const v = this.view(); if (v !== this.cur) { this.unmount(); this.cur = v; this.run = this.make(this, v); } this.fit(); }
  fit() { for (const l of this.layers) l.fit(); }
  layer(host, o) { const l = new Layer(this, host, o); this.layers.push(l); l.fit(); return l; }
  add(tag, name, inner, after) { const n = document.createElement(tag); n.className = name; n.innerHTML = inner; after.after(n); this.extra.push(n); return n; }
  css(node, props) { this.touched.add(node); Object.assign(node.style, props); }
  unmount() { this.layers.forEach((l) => l.node.remove()); this.extra.forEach((n) => n.remove()); this.layers = []; this.extra = []; this.touched.forEach((n) => { n.style.cssText = ''; }); this.touched.clear(); this.cur = null; }
  quit() { this.dead = true; this.unmount(); this.el.classList.remove('uf', 'uf-seen'); delete this.el.dataset.auto; }
  /* 暫停時才捲到的圖：直接快轉到演完的樣子，不會停在還沒出場的空白 */
  settle() {
    if (this.dead) return; if (!this.cur) this.mount(); if (this.seen) { this.run(0, this.k); return; }
    this.seen = this.calm = true; this.el.classList.add('uf-seen'); for (let i = 0; i < 90; i++) { this.k += .1; this.run(.1, this.k); } this.calm = false; this.rest = 0;
  }
  step(dt) {
    if (this.dead) return; if (!this.cur) this.mount();
    if (!this.seen) { const r = (this.stage || this.cur).getBoundingClientRect(), h = innerHeight; if (r.top < h * .74 && r.bottom > h * .2) { this.seen = true; this.el.classList.add('uf-seen'); this.rest = 0; } }
    if (this.seen) this.k += dt;
    // 有「播放」按鈕的圖自己先演；讀者一碰按鈕或拉桿，就交給讀者
    if (this.play && this.seen && dt && this.el.dataset.auto && this.play.textContent === this.label) { this.rest -= dt; if (this.rest <= 0) { this.rest = this.gap ?? 2.4; this.play.click(); } }
    this.run(dt, this.k);
  }
}
