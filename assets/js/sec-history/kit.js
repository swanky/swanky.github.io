/*
 * kit.js：資安攻防史專欄的畫布底層
 *
 * 每張圖都是「第幾步、第幾秒」的函式，所以往回按、跳步、重播都不會亂。
 * 步驟、暫停、重播沿用 assets/js/article-fx.js，這裡只負責畫。
 * 看得到才畫；按暫停就停；系統設定「減少動態」時只畫最後一步的靜態圖。
 */
export const TAU = Math.PI * 2;
export const C = {
  bg0: '#060a18', bg1: '#0d1638', panel: '#111c44', ink: '#eef2ff', mute: '#a9b4d6', dim: '#6675a6', line: '#2b3a70',
  red: '#ff5a4e', redL: '#ff9a90', redD: '#7c2630', blue: '#5b8cff', blueL: '#a9c1ff', blueD: '#24397f', gold: '#ffc43d', goldL: '#ffe09a', goldD: '#86621a'
};
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, k) => a + (b - a) * k;
export const map = (x, a, b) => clamp((x - a) / (b - a || 1e-9));
export const E = {
  io: (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2),
  out: (k) => 1 - (1 - k) ** 3,
  in: (k) => k * k * k,
  sin: (k) => 0.5 - Math.cos(Math.PI * k) / 2,
  back: (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
  id: (k) => k
};
/* 固定種子的亂數：每次重播、每台電腦看到的排列都一樣 */
export const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hex = (c) => { if (c[0] === 'r') return c.match(/[\d.]+/g).slice(0, 3).map(Number); const s = c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); };
export const mix = (a, b, k) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], k))).join(',')})`; };
export const rgba = (c, a) => `rgba(${hex(c).join(',')},${a})`;

const FONT = '"Lato","PingFang TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif';
const MONO = 'Consolas,"Cascadia Mono","SFMono-Regular",Menlo,monospace';
const HEAD = '，。、；：？！）」』》〉…％';   /* 不能放在行首的標點；左引號、左括號不能放在行尾，斷行時和後一個字綁在一起 */

/* 中文斷行只斷在詞和詞中間。斷詞器不認得的名字和說法列在這裡；瀏覽器沒有斷詞器，就照舊逐字斷 */
const NAME = ['馬士基', '資安', '蓋茲', '中招', '幣安', '迦納', '電報員', '爬行者', '收割者', '軍情局', '情報局', '好蠕蟲', '零信任', '不發作', '連線中', '連著線'];
const SEG = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('zh-Hant', { granularity: 'word' }) : null, CUT = new Map(), LN = new Map();
const cuts = (t) => { let r = CUT.get(t); if (!r) { r = new Set(Array.from(SEG.segment(t), (q) => q.index)); for (const n of NAME) for (let i = t.indexOf(n); i >= 0; i = t.indexOf(n, i + 1)) for (let k = 1; k < n.length; k++) r.delete(i + k); if (CUT.size > 400) CUT.clear(); CUT.set(t, r); } return r; };
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => LN.clear());   /* 字型換上來，寬度就變了 */

const sprites = new Map();
function sprite(col) {
  if (col[0] === 'r') col = `rgb(${hex(col).map((v) => Math.min(255, Math.round(v / 24) * 24)).join(',')})`;   /* 混出來的顏色先收斂，光暈圖才不會越存越多 */
  if (sprites.has(col)) return sprites.get(col);
  const c = document.createElement('canvas'); c.width = c.height = 96;
  const g = c.getContext('2d'), r = g.createRadialGradient(48, 48, 0, 48, 48, 48);
  r.addColorStop(0, rgba(col, 0.95)); r.addColorStop(0.18, rgba(col, 0.55)); r.addColorStop(0.45, rgba(col, 0.16)); r.addColorStop(1, rgba(col, 0));
  g.fillStyle = r; g.fillRect(0, 0, 96, 96); sprites.set(col, c); return c;
}

/* 一枝筆：把常用的畫法收在一起，場景檔才讀得懂 */
export class Pen {
  constructor(ctx) { this.c = ctx; }
  /* 柔光（疊加） */
  glow(x, y, r, col, a = 1) {
    if (a <= 0.003 || r <= 0) return; const c = this.c;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= clamp(a); c.drawImage(sprite(col), x - r, y - r, r * 2, r * 2); c.restore();
  }
  dot(x, y, r, col, a = 1) { if (a <= 0 || r <= 0) return; const c = this.c, o = c.globalAlpha; c.globalAlpha = o * clamp(a); c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = o; }
  ring(x, y, r, col, w = 2, a = 1, from = 0, to = TAU) { if (a <= 0 || r <= 0) return; const c = this.c, o = c.globalAlpha; c.globalAlpha = o * clamp(a); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, from, to); c.stroke(); c.globalAlpha = o; }
  line(x0, y0, x1, y1, col, w = 2, a = 1, dash) {
    if (a <= 0) return; const c = this.c, o = c.globalAlpha; c.globalAlpha = o * clamp(a); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); if (dash) c.setLineDash([]); c.globalAlpha = o;
  }
  /* 折線或曲線的點列；k＝畫到幾成 */
  poly(pts, col, w = 2, a = 1, k = 1, dash) {
    if (a <= 0 || k <= 0 || pts.length < 2) return; const c = this.c, o = c.globalAlpha, n = (pts.length - 1) * clamp(k);
    c.globalAlpha = o * clamp(a); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); const m = Math.floor(n);
    for (let i = 1; i <= m; i++) c.lineTo(pts[i][0], pts[i][1]);
    if (m < pts.length - 1) { const f = n - m, p = pts[m], q = pts[m + 1]; c.lineTo(lerp(p[0], q[0], f), lerp(p[1], q[1], f)); }
    c.stroke(); if (dash) c.setLineDash([]); c.globalAlpha = o;
  }
  /* 點列上第 k 成的位置 */
  at(pts, k) { const n = (pts.length - 1) * clamp(k), i = Math.min(pts.length - 2, Math.floor(n)), f = n - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; }
  box(x, y, w, h, r, fill, stroke, lw = 1.5, a = 1) {
    if (a <= 0 || w <= 0 || h <= 0) return; const c = this.c, o = c.globalAlpha; c.globalAlpha = o * clamp(a); r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } c.globalAlpha = o;
  }
  font(s, w = 600, mono) { this.c.font = `${w} ${s}px ${mono ? MONO : FONT}`; }
  /* 斷行；算過的記起來，不必每一格畫面重算 */
  wrap(str, max) { const t = String(str), key = `${this.c.font}|${Math.round(max)}|${t}`; let r = LN.get(key); if (!r) { r = this.fit(t, max); if (LN.size > 600) LN.clear(); LN.set(key, r); } return r; }
  /* 先試只斷在詞中間的寫法：行數沒有變多、也沒有超出去才用。最後一行只剩一兩個字時，把每行縮短一點，讓各行長度接近 */
  fit(t, max) {
    const W = (x) => this.c.measureText(x).width, ok = (b, n, m) => b.length === n && b.every((l) => W(HEAD.includes(l.slice(-1)) ? l.slice(0, -1) : l) <= m + 1); let a = this.wrap1(t, max), word = false;
    if (SEG && a.length > 1) { const b = this.wrap1(t, max, true); if (ok(b, a.length, max)) { a = b; word = true; } } if (a.length < 2 || t.includes('\n')) return a;
    /* 剛好兩行的，優先在標點後面斷 */
    if (a.length === 2) { const q = [...t.matchAll(/[，；：、]/g)].map((m) => [t.slice(0, m.index + 1), t.slice(m.index + 1).trimStart()]).filter((r) => r[1] && W(r[0]) <= max && W(r[1]) <= max).sort((x, y) => Math.abs(W(x[0]) - W(x[1])) - Math.abs(W(y[0]) - W(y[1])))[0]; if (q) return q; }
    if (W(a[a.length - 1]) > max * 0.5) return a;
    const tot = W(t); for (let k = 1.04; k < 1.6; k += 0.06) { const m = Math.min(max, (tot / a.length) * k), b = this.wrap1(t, m, word); if (ok(b, a.length, m)) return b; } return a;
  }
  /* 英文與數字不拆，標點不放行首，左引號不放行尾；word＝詞也不拆，「600 個」也綁在一起 */
  wrap1(str, max, word) {
    const out = []; for (const para of String(str).split('\n')) {
      let tk = para.match(/[「『（《〈]+(?:[A-Za-z0-9.,%+\-–／/]+|.)?|[A-Za-z0-9.,%+\-–／/]+| |./gu) || [''], ln = '';
      if (word) { const can = cuts(para), q = []; let at = 0, free = true; tk.forEach((t, i) => { const num = t === ' ' && /\d$/.test(tk[i - 1] || '') && /^[\u4e00-\u9fff]/.test(tk[i + 1] || ''); if (q.length && (num || (!free && t !== ' ' && !can.has(at)) || free === null)) q[q.length - 1] += t; else q.push(t); free = num ? null : t === ' '; at += t.length; }); tk = q; }
      for (const t of tk) { if (ln && this.c.measureText(ln + t).width > max && !HEAD.includes(t)) { out.push(ln.trimEnd()); ln = t === ' ' ? '' : t; } else ln += t; }
      out.push(ln);
    } return out;
  }
  /* 文字：回傳佔用的高度。b: 'top'｜'middle'｜'bottom' 指整塊文字的對齊 */
  text(str, x, y, o = {}) {
    const { s = 15, c = C.ink, w = 600, al = 'center', b = 'middle', a = 1, max = 0, lh = 1.42, mono, halo } = o, g = this.c; if (a <= 0.01) return 0;
    this.font(s, w, mono); const ls = max ? this.wrap(str, max) : String(str).split('\n'), H = ls.length * s * lh, old = g.globalAlpha;
    let yy = (b === 'top' ? y : b === 'bottom' ? y - H : y - H / 2) + s * lh / 2; g.globalAlpha = old * clamp(a); g.textAlign = al; g.textBaseline = 'middle';
    for (const l of ls) { if (halo) { g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = halo; g.strokeText(l, x, yy); } g.fillStyle = c; g.fillText(l, x, yy); yy += s * lh; }
    g.globalAlpha = old; return H;
  }
  /* 小標籤：底色＋字，回傳寬度 */
  chip(str, x, y, o = {}) {
    const { s = 14, bg = C.panel, fg = C.ink, bd = null, a = 1, al = 'center', px = 10, h = s * 1.75, w = 700 } = o; if (a <= 0.01) return 0;
    this.font(s, w); const W = this.c.measureText(str).width + px * 2, X = al === 'center' ? x - W / 2 : al === 'right' ? x - W : x;
    this.box(X, y - h / 2, W, h, h / 2, bg, bd, 1.5, a); this.text(str, X + W / 2, y + 0.5, { s, c: fg, w, a }); return W;
  }
  /* 箭頭 */
  arrow(x0, y0, x1, y1, col, w = 2.5, a = 1, k = 1) {
    if (a <= 0 || k <= 0) return; const X = lerp(x0, x1, k), Y = lerp(y0, y1, k), t = Math.atan2(y1 - y0, x1 - x0), h = 5 + w * 1.7; this.line(x0, y0, X - Math.cos(t) * h * 0.7, Y - Math.sin(t) * h * 0.7, col, w, a);
    const c = this.c, o = c.globalAlpha; c.globalAlpha = o * clamp(a); c.fillStyle = col; c.beginPath(); c.moveTo(X, Y); c.lineTo(X - Math.cos(t - 0.5) * h, Y - Math.sin(t - 0.5) * h); c.lineTo(X - Math.cos(t + 0.5) * h, Y - Math.sin(t + 0.5) * h); c.closePath(); c.fill(); c.globalAlpha = o;
  }
  /* 打勾、打叉 */
  mark(x, y, r, ok, a = 1, col) {
    if (a <= 0) return; const cc = col || (ok ? C.blue : C.red); this.dot(x, y, r, cc, a); const w = Math.max(2, r * 0.22), i = ok ? '#fff' : '#fff';
    if (ok) this.poly([[x - r * 0.42, y + r * 0.02], [x - r * 0.1, y + r * 0.34], [x + r * 0.46, y - r * 0.32]], i, w, a); else { this.line(x - r * 0.34, y - r * 0.34, x + r * 0.34, y + r * 0.34, i, w, a); this.line(x + r * 0.34, y - r * 0.34, x - r * 0.34, y + r * 0.34, i, w, a); }
  }
  /* 醫生：白袍、聽診器。mood：0 輕鬆、1 忙、2 快不行、3 鬆一口氣（雨那張和樓梯那張共用） */
  doctor(x, y, u, mood, T, look = 0) {
    const g = this.c; g.save(); g.translate(x, y + (mood === 2 ? Math.sin(T * 9) * 0.8 : Math.sin(T * 1.8) * 1.2)); g.scale(u, u);
    g.fillStyle = '#f3f6ff'; g.beginPath(); g.moveTo(-46, 60); g.quadraticCurveTo(-46, 6, -18, 2); g.lineTo(18, 2); g.quadraticCurveTo(46, 6, 46, 60); g.closePath(); g.fill();
    g.fillStyle = '#5b8cff'; g.beginPath(); g.moveTo(-13, 1); g.lineTo(13, 1); g.lineTo(0, 30); g.closePath(); g.fill(); this.line(-13, 2, -4, 32, '#c3cdf0', 2.4); this.line(13, 2, 4, 32, '#c3cdf0', 2.4);
    this.poly([[-15, 4], [-20, 22], [-13, 36], [-6, 40]], '#2b3a70', 3); this.dot(-4, 41, 5, '#a9c1ff');
    this.dot(0, -26, 28, '#ffe2cd'); g.fillStyle = '#26315f'; g.beginPath(); g.arc(0, -28, 29, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(16, -40, 4, -42); g.quadraticCurveTo(-14, -42, -27, -24); g.closePath(); g.fill();
    const ex = look * 3.4, ey = mood === 3 ? 2 : 0; if (mood === 2) { for (const q of [-1, 1]) { this.line(q * 10 - 4, -28, q * 10 + 4, -20, '#26315f', 2.6); this.line(q * 10 + 4, -28, q * 10 - 4, -20, '#26315f', 2.6); } } else for (const q of [-1, 1]) this.dot(q * 10 + ex, -23 + ey, mood === 1 ? 3.8 : 3.1, '#26315f');
    this.dot(-17, -14, 4.4, '#ffb3a6', 0.7); this.dot(17, -14, 4.4, '#ffb3a6', 0.7); g.strokeStyle = '#a34a3c'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); if (mood === 0 || mood === 3) g.arc(0, -14, 5.6, 0.25, Math.PI - 0.25); else g.arc(0, -5, 5, Math.PI + 0.3, TAU - 0.3); g.stroke();
    if (mood === 1 || mood === 2) for (let i = 0; i < 2; i++) { const k = (T * 0.8 + i * 0.5) % 1, sx = (i ? 1 : -1) * 31, sy = -40 + k * 22; g.fillStyle = `rgba(143,190,255,${(1 - k).toFixed(3)})`; g.beginPath(); g.moveTo(sx, sy - 7); g.quadraticCurveTo(sx + 5, sy + 1, sx, sy + 3); g.quadraticCurveTo(sx - 5, sy + 1, sx, sy - 7); g.fill(); }
    g.restore();
  }
}

const defs = {};
export const scene = (name, def) => { defs[name] = def; };
export const has = (name) => !!defs[name];

const still = () => !document.documentElement.classList.contains('fx-js');

export class Stage {
  constructor(fig, def) {
    this.el = fig; this.def = def; this.box = fig.querySelector('.sh-cv'); this.d = {};
    const im = this.box.querySelector('img'); this.cv = document.createElement('canvas');
    this.cv.setAttribute('role', 'img'); this.cv.setAttribute('aria-label', im ? im.alt : (fig.querySelector('.fx-title') || {}).textContent || '動畫圖');
    this.box.querySelectorAll('picture,img').forEach((n) => n.remove()); this.box.appendChild(this.cv);
    this.g = this.cv.getContext('2d'); this.p = new Pen(this.g);
    this.lis = [...fig.querySelectorAll('.fx-notes > li')]; this.count = this.lis.length || 1;
    this.durs = this.lis.map((l) => Number(l.dataset.ms || fig.dataset.dur || 3200) / 1000); this.offs = []; this.durs.reduce((s, d, i) => (this.offs[i] = s) + d, 0);
    this.still = still(); this.step = this.still ? def.stillStep || this.count : 0; this.t = this.still ? 99 : 0; this.T = 0; this.free = 0; this.dt = 0; this.vis = false; this.last = 0;
    this.resize(); if (def.init) def.init(this); if (def.layout) def.layout(this); this.draw();
    fig.addEventListener('fx:step', (e) => this.onStep(e.detail.step, e.detail.prev));
    new ResizeObserver(() => { if (this.resize()) { if (def.layout) def.layout(this); this.draw(); } }).observe(this.box);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.draw());
    if (this.still) return;
    if (fig.fx) this.onStep(fig.fx.step, 0);
    new IntersectionObserver((es) => { this.vis = es[es.length - 1].isIntersecting; if (this.vis) this.wake(); else if (this.bgc) { this.bgc.width = 0; this.bgc = null; } /* 離開畫面就放掉底圖，手機才不會吃太多記憶體 */ }, { rootMargin: '40px' }).observe(this.box);
    if (def.pointer) this.hands();
  }
  get playing() { return !this.el.fx || this.el.fx.playing; }
  /* 從頭算起的秒數：前面幾步的長度加上這一步走到哪裡 */
  get abs() { return this.step < 1 ? 0 : this.offs[this.step - 1] + Math.min(this.t, this.step >= this.count ? 1e9 : this.durs[this.step - 1]); }
  /* 第 k 步裡從第 a 秒到第 b 秒的進度：還沒到是 0，過了是 1 */
  k(step, a = 0, b = a + 0.6, ease = E.io) { return this.step < step ? 0 : this.step > step ? 1 : ease(map(this.t, a, b)); }
  /* 只在第 a 到 b 步之間亮著，前後各淡入淡出 */
  on(a, b = 99, d = 0.5) { return this.k(a, 0, d) * (1 - this.k(b + 1, 0, d)); }
  onStep(step, prev) {
    this.prev = prev; this.step = step; this.t = 0; this.free = (this.durs[Math.max(0, step - 1)] || 3) + 2.4;
    if (this.def.step) this.def.step(this, step, prev); this.draw(); this.wake();
  }
  resize() {
    const r = this.box.getBoundingClientRect(), w = Math.round(this.box.clientWidth), h = Math.round(this.box.clientHeight); if (w < 60 || h < 60) return false; /* 收合或縮到極小時先不畫 */
    const dpr = Math.min(2, window.devicePixelRatio || 1); if (w === this.w && h === this.h && dpr === this.dpr) return false;
    this.w = w; this.h = h; this.dpr = dpr; this.mob = w < 560; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); this.bgc = null; this.rect = r; return true;
  }
  /* 底：深藍漸層＋細點格 */
  bg(kind) {
    if (!this.bgc) {
      const c = this.bgc = document.createElement('canvas'); c.width = this.cv.width; c.height = this.cv.height; const g = c.getContext('2d'); g.scale(this.dpr, this.dpr);
      const l = g.createLinearGradient(0, 0, 0, this.h); l.addColorStop(0, C.bg0); l.addColorStop(1, C.bg1); g.fillStyle = l; g.fillRect(0, 0, this.w, this.h);
      if (kind !== 'plain') { g.fillStyle = 'rgba(169,193,255,.10)'; for (let y = 14; y < this.h; y += 26) for (let x = 14; x < this.w; x += 26) g.fillRect(x, y, 1.2, 1.2); }
      if (this.def.backdrop) this.def.backdrop(this, g);
    }
    this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.globalAlpha = 1; this.g.globalCompositeOperation = 'source-over'; this.g.drawImage(this.bgc, 0, 0); this.g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }
  draw() { if (!this.w) return; this.bg(this.def.bg); this.def.draw(this, this.p, this.g); }
  /* 互動時多畫幾秒，不必等播放 */
  poke(sec = 3) { this.free = Math.max(this.free, sec); this.wake(); }
  wake() { if (this.raf || this.still) return; this.last = performance.now(); const f = (now) => { this.raf = 0; if (!this.vis) return; const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; const pl = this.playing; if (pl || this.free > 0) { if (!pl) this.free -= dt; this.dt = dt; this.t += dt; this.T += dt; this.draw(); this.raf = requestAnimationFrame(f); } else this.raf = setTimeout(() => { this.raf = 0; if (this.vis) this.wake(); }, 160); }; this.raf = requestAnimationFrame(f); }
  hands() {
    const pos = (e) => { const r = this.cv.getBoundingClientRect(); return [(e.clientX - r.left) * this.w / r.width, (e.clientY - r.top) * this.h / r.height]; }; let down = false;
    this.cv.addEventListener('pointerdown', (e) => { down = true; const [x, y] = pos(e); if (this.def.pointer(this, 'down', x, y, e) === 'grab') this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', (e) => { const [x, y] = pos(e); this.def.pointer(this, down ? 'drag' : 'move', x, y, e); });
    const up = (e) => { if (!down) return; down = false; const [x, y] = pos(e); this.def.pointer(this, 'up', x, y, e); }; this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
  }
}

export function mount(fig) {
  const def = defs[fig.dataset.scene]; if (!def || fig.sh) return null;
  try { fig.sh = new Stage(fig, def); fig.classList.add('sh-live'); } catch (e) { console.error('動畫圖沒畫出來', fig.dataset.scene, e); }
  return fig.sh;
}
