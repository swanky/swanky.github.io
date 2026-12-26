// stage.js — 觀星台儀器的共用底座：方形畫布、解析度、看得到才畫、光暈、飄塵。
// 子類別寫三件事：base(g) 畫不動的底圖（尺寸改變才重畫）、set(...) 收新資料、frame(g, dt, sec) 畫每一格。
// 座標：中心 0,0，四邊各 540。
export const EXT = 540;
export const RIM = 500;
export const SERIF = '"Obs Serif","Noto Serif TC",serif';
export const GOLD = '255,201,77';
export const LINE = '168,192,255';
export const WUXING_INK = { 木: '122,226,160', 火: '255,128,98', 土: '246,200,96', 金: '247,241,224', 水: '124,190,255' };

export const ease = (t) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
export const mod = (a, n) => ((a % n) + n) % n;

// 舊版瀏覽器沒有圓角矩形，退回直角
if (typeof CanvasRenderingContext2D !== 'undefined') CanvasRenderingContext2D.prototype.roundRect ||= function (x, y, w, h) { this.rect(x, y, w, h); };

const sprites = new Map();
function sprite(rgb) {
  if (!sprites.has(rgb)) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(0.22, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); sprites.set(rgb, c);
  }
  return sprites.get(rgb);
}

// 儀器上的字用自己的小字型，等它到了再畫，免得先用系統字畫一次又跳動
export const fontReady = () => (document.fonts?.load ? document.fonts.load('600 40px "Obs Serif"', '甲').catch(() => {}) : Promise.resolve());

export class Stage {
  constructor(box, { lite = box.dataset.obs === 'lite' } = {}) {
    this.box = box; this.lite = lite; this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.cv = box.appendChild(document.createElement('canvas')); this.g = this.cv.getContext('2d');
    this.seen = true; this.data = null; this.born = 0; this.show = 0;
    this.dust = Array.from({ length: lite || this.still ? 0 : 30 }, () => ({ x: (Math.random() - 0.5) * 760, y: Math.random(), v: 0.03 + Math.random() * 0.05, r: 5 + Math.random() * 9, w: Math.random() * 6 }));
    new ResizeObserver(() => this.fit()).observe(box);
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; this.run(); }, { rootMargin: '80px' }).observe(box);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.run(); });
  }

  fit() {
    const w = this.box.clientWidth; const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!w || (this.w === w && this.dpr === dpr)) return;
    this.w = w; this.dpr = dpr; this.cv.width = this.cv.height = Math.round(w * dpr); this.k = this.cv.width / (EXT * 2);
    this.small = w / (EXT * 2) < 0.4; // 畫布小於 430px：省略小字，留下的字放大
    this.floor = document.createElement('canvas'); this.floor.width = this.floor.height = this.cv.width;
    const g = this.floor.getContext('2d'); g.setTransform(this.k, 0, 0, this.k, this.cv.width / 2, this.cv.height / 2); this.base(g);
    this.run(true);
  }

  // 收到新資料後呼叫；第一次會從全暗亮起來
  wake() { if (!this.w) this.fit(); if (!this.born) this.born = performance.now(); this.run(true); }

  run(now) { if (!this.on && this.data && this.w && (this.seen || now)) { this.on = true; requestAnimationFrame((t) => this.tick(t)); } }

  tick(t) {
    this.on = false; const { g, k } = this; const half = this.cv.width / 2;
    const dt = Math.min(0.05, Math.max(0, (t - (this.last || t)) / 1000)); this.last = t;
    this.show = this.still ? 1 : Math.min(1, (t - this.born) / 900);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = this.show; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.floor, 0, 0);
    g.setTransform(k, 0, 0, k, half, half); g.lineCap = 'round'; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
    this.frame(g, dt, t / 1000);
    if (!this.still && this.seen && !document.hidden) this.run();
  }

  // 往目標靠近；關閉動態時直接到位
  to(now, goal, speed, dt) { return this.still ? goal : now + (goal - now) * (1 - Math.exp(-dt * speed)); }

  dot(rgb, x, y, r, a) { this.g.globalAlpha = Math.max(0, Math.min(1, a)) * this.show; this.g.drawImage(sprite(rgb), x - r, y - r, r * 2, r * 2); }

  motes(sec) {
    this.g.globalCompositeOperation = 'lighter';
    for (const d of this.dust) { const y = (d.y + sec * d.v) % 1; this.dot(GOLD, d.x * (1 - y * 0.35) + Math.sin(sec * 0.7 + d.w) * 10, 520 - y * 620, d.r, Math.sin(Math.PI * y) * 0.5); }
    this.g.globalCompositeOperation = 'source-over';
  }

  veil(g, alpha = 0.6) {
    const v = g.createRadialGradient(0, 0, 60, 0, 0, RIM); v.addColorStop(0, `rgba(4,9,40,${alpha})`); v.addColorStop(0.82, `rgba(4,9,40,${alpha * 0.72})`); v.addColorStop(1, `rgba(4,9,40,${alpha * 0.3})`);
    g.fillStyle = v; g.beginPath(); g.arc(0, 0, RIM, 0, 7); g.fill();
  }
}
