// pillars.js — 八字的儀器：四根會轉的干支柱。
// 外圈是十二個節氣，太陽停在出生那一刻的位置（月柱就是看它）；八個字的光流進五行，圓越大占得越多。
// 只負責畫：四柱用 computePillars、比例用 analyzeChart，都不在這裡算。
import { Stage, RIM, SERIF, GOLD, LINE, WUXING_INK as INK, ease, mod } from './stage.js';
import { GAN, ZHI, GAN_WUXING, ZHI_WUXING, WUXING, ZHI_HIDDEN, HIDDEN_WEIGHT } from '../bazi/bazi-ganzhi.js';
import { JIE_LON, JIE_NAME } from '../bazi/bazi-solar.js';

const KEYS = ['year', 'month', 'day', 'hour'];
const NAMES = ['年柱', '月柱', '日柱', '時柱'];
const X = [-231, -77, 77, 231];
const TOP = -268, BOTTOM = 14, CY = { gan: -194, zhi: -60 }; // 玻璃柱上下緣、天干與地支的中心
const ORB = [[-272, 252], [-138, 288], [0, 300], [138, 288], [272, 252]];
const RIM_IN = 446, ORBIT = 414;
const DEG = Math.PI / 180;
const phi = (lon) => lon * DEG - Math.PI; // 春分在左、夏至在上，順時針走一年
const at = (lon, r) => [Math.cos(phi(lon)) * r, Math.sin(phi(lon)) * r];
const curve = (x0, y0, x1, y1) => [x0 + (x1 - x0) * 0.12, y0 + (y1 - y0) * 0.62];
const along = (a, c, b, t) => { const u = 1 - t; return u * u * a + 2 * u * t * c + t * t * b; };

export class Pillars extends Stage {
  constructor(box, opt) {
    super(box, opt);
    this.reel = X.map(() => ({ gan: { from: 0, to: 0 }, zhi: { from: 0, to: 0 }, t0: 0, len: 0, on: 0 }));
    this.pct = [0, 0, 0, 0, 0]; this.seg = new Float32Array(12); this.sun = null;
  }

  base(g) {
    const big = this.lite || this.small;
    this.veil(g, 0.66);
    const ring = (r, a, w, c = GOLD) => { g.strokeStyle = `rgba(${c},${a})`; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); };
    ring(RIM, 0.85, big ? 5 : 2.2); ring(RIM_IN, 0.42, big ? 3 : 1.2); ring(ORBIT, 0.2, 1, LINE);
    for (let i = 0; i < 24; i++) { // 二十四節氣：長的是換月的節，短的是月中的氣
      const jie = i % 2 === 0; const lon = 315 + i * 15; const [a, b] = at(lon, jie ? RIM_IN : RIM - 14); const [c, d] = at(lon, RIM);
      g.strokeStyle = `rgba(${GOLD},${jie ? 0.62 : 0.4})`; g.lineWidth = big ? 2.6 : 1.3; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
    }
    if (!big) { g.fillStyle = `rgba(${LINE},.62)`; g.font = `600 23px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; JIE_LON.forEach((lon, i) => { const [x, y] = at(lon + 15, (RIM + RIM_IN) / 2); g.fillText(JIE_NAME[i], x, y + 1); }); }
  }

  set(chart, analysis) {
    const first = !this.data; const now = performance.now();
    KEYS.forEach((key, i) => {
      const p = chart.pillars[key]; const r = this.reel[i]; r.has = !!p; if (!p) return;
      const old = this.still ? 1 : ease((now - r.t0) / (r.len || 1)); let moved = false;
      for (const [part, n] of [['gan', 10], ['zhi', 12]]) {
        const w = r[part]; const cur = Math.round(w.from + (w.to - w.from) * old); const step = mod(p[part] - cur + n / 2, n) - n / 2; // 走比較近的那一邊
        if (first) { w.to = p[part]; w.from = p[part] - n * 2 - i * 3; } else if (step || w.to !== cur) { w.from = w.from + (w.to - w.from) * old; w.to = cur + step; } else continue;
        moved = true;
      }
      if (moved) { r.t0 = now + (first ? 150 + i * 170 : i * 60); r.len = first ? 1700 : 1000; }
    });
    const lines = [];
    KEYS.forEach((key, i) => {
      const p = chart.pillars[key]; if (!p) return;
      lines.push({ i, y: CY.gan, w: WUXING.indexOf(GAN_WUXING[p.gan]), n: 1 });
      ZHI_HIDDEN[p.zhi].forEach((h, k) => lines.push({ i, y: CY.zhi, w: WUXING.indexOf(GAN_WUXING[h]), n: HIDDEN_WEIGHT[k] }));
    });
    const lon = chart.meta.sunLon; if (this.sun == null) this.sun = lon - 120;
    this.data = { lines, pct: WUXING.map((w) => analysis.wuxing.percent[w] || 0), lon: this.sun + (mod(lon - this.sun + 180, 360) - 180), seg: Math.floor(mod(lon - 315, 360) / 30) };
    this.flow = 0; this.wake();
  }

  drum(g, x, cy, w, p, names, kind, a) {
    const n = names.length; const pos = w.from + (w.to - w.from) * p; const near = Math.round(pos);
    g.save(); g.beginPath(); g.rect(x - 62, cy - 66, 124, 132); g.clip();
    for (let k = near - 1; k <= near + 1; k++) {
      const th = (k - pos) * 1.18; const c = Math.cos(th); if (c < 0.08) continue; const id = mod(k, n);
      g.save(); g.translate(x, cy + Math.sin(th) * 82); g.scale(1, c); g.globalAlpha = a * (k === near ? 1 : c ** 2.4 * (1 - p ** 6)); // 停下來就只剩一個字
      g.fillStyle = `rgb(${INK[kind[id]]})`; g.fillText(names[id], 0, 5); g.restore();
    }
    g.restore();
  }

  frame(g, dt, sec) {
    const { data: d, lite } = this; const now = performance.now(); const big = lite || this.small; const show = this.show;
    this.sun = this.to(this.sun, d.lon, 2.6, dt); this.flow = this.to(this.flow, 1, 1.6, dt);
    for (let i = 0; i < 12; i++) this.seg[i] = this.to(this.seg[i], i === d.seg ? 1 : 0, 5, dt);
    for (let i = 0; i < 5; i++) this.pct[i] = this.to(this.pct[i], d.pct[i], 3, dt);
    const roll = this.reel.map((r) => { r.on = this.to(r.on, r.has ? 1 : 0, 6, dt); return this.still ? 1 : ease((now - r.t0) / (r.len || 1)); });

    // 太陽所在的節氣
    this.seg.forEach((v, i) => {
      if (v < 0.03) return; const mid = (RIM + RIM_IN) / 2; g.globalAlpha = 0.34 * v * show; g.strokeStyle = `rgb(${GOLD})`; g.lineCap = 'butt'; g.lineWidth = RIM - RIM_IN; g.beginPath(); g.arc(0, 0, mid, phi(JIE_LON[i]), phi(JIE_LON[i] + 30)); g.stroke(); g.lineCap = 'round';
      if (lite) return; const [x, y] = at(JIE_LON[i] + 15, mid); g.globalAlpha = v * show; g.fillStyle = '#fff0c4'; g.font = `600 ${big ? 48 : 25}px ${SERIF}`; g.fillText(JIE_NAME[i], x, y + 1);
    });

    g.save(); if (lite) { g.translate(0, 172); g.scale(1.36, 1.36); }
    const [sx, sy] = at(this.sun, lite ? ORBIT / 1.36 : ORBIT); const sunAt = lite ? [sx, sy - 172 / 1.36] : [sx, sy];
    // 太陽牽到月柱的地支
    const link = { x: X[1], y: BOTTOM }; const lc = [(sunAt[0] + link.x) / 2, (sunAt[1] + link.y) / 2 + 90];
    if (!lite) { g.globalAlpha = 0.3 * this.flow * show; g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(...sunAt); g.quadraticCurveTo(...lc, link.x, link.y); g.stroke(); }

    // 玻璃柱
    this.reel.forEach((r, i) => {
      const x = X[i]; const day = i === 2; const a = 0.35 + 0.65 * r.on;
      const lit = g.createLinearGradient(0, BOTTOM, 0, TOP); lit.addColorStop(0, `rgba(${day ? GOLD : LINE},${day ? 0.26 : 0.17})`); lit.addColorStop(1, 'rgba(12,24,72,.5)');
      g.globalAlpha = a * show; g.fillStyle = lit; g.beginPath(); g.roundRect(x - 64, TOP, 128, BOTTOM - TOP, 20); g.fill();
      g.strokeStyle = `rgba(${LINE},.42)`; g.lineWidth = big ? 3 : 1.5; if (!r.has) g.setLineDash([9, 9]); g.stroke(); g.setLineDash([]);
      g.strokeStyle = `rgba(${LINE},.2)`; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 46, (CY.gan + CY.zhi) / 2); g.lineTo(x + 46, (CY.gan + CY.zhi) / 2); g.stroke();
      if (day) { g.globalAlpha = show; g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = big ? 6 : 3; g.beginPath(); g.roundRect(x - 64, TOP, 128, 142, 20); g.stroke(); }
    });

    // 八個字的光流進五行；小畫布的字比較大，圓球往上移，讓出太陽的軌道
    const lift = big ? 34 : 6;
    if (!lite) {
      d.lines.forEach((l, j) => {
        const x0 = X[l.i]; const y0 = l.y === CY.gan ? CY.gan + 58 : BOTTOM - 4; const x1 = ORB[l.w][0]; const y1 = ORB[l.w][1] - lift; const [cx, cy] = curve(x0, y0, x1, y1); const ink = INK[WUXING[l.w]]; const on = this.reel[l.i].on;
        g.globalAlpha = (0.16 + 0.2 * l.n) * this.flow * on * show; g.strokeStyle = `rgb(${ink})`; g.lineWidth = 0.8 + 2 * l.n; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
        if (this.still) return; const t = (sec * 0.24 + j * 0.382) % 1; g.globalCompositeOperation = 'lighter'; this.dot(ink, along(x0, cx, x1, t), along(y0, cy, y1, t), (big ? 24 : 15) * (0.6 + 0.4 * l.n), Math.sin(Math.PI * t) * this.flow * on); g.globalCompositeOperation = 'source-over';
      });
      ORB.forEach(([x, y0], i) => {
        const y = y0 - lift; const v = this.pct[i]; const r = 21 + (big ? 4.6 : 5.4) * Math.sqrt(v); const ink = INK[WUXING[i]]; const none = d.pct[i] < 0.5;
        g.globalCompositeOperation = 'lighter'; if (v > 0.5) this.dot(ink, x, y, r * 2, 0.34 + 0.05 * Math.sin(sec * 1.3 + i)); g.globalCompositeOperation = 'source-over';
        g.globalAlpha = 0.94 * show; g.fillStyle = 'rgba(8,16,52,.92)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = `rgba(${ink},${none ? 0.45 : 1})`; g.lineWidth = big ? 4 : 2.2; if (none) g.setLineDash([5, 6]); g.stroke(); g.setLineDash([]);
        if (v > 0.5) { g.globalAlpha = 0.26 * show; g.fillStyle = `rgb(${ink})`; g.fill(); }
        g.globalAlpha = (none ? 0.6 : 1) * show; g.fillStyle = `rgb(${ink})`; g.font = `600 ${Math.max(big ? 40 : 28, r * 0.92)}px ${SERIF}`; g.fillText(WUXING[i], x, y + 2);
        g.fillStyle = '#eaf0ff'; g.font = `700 ${big ? 38 : 24}px Lato, sans-serif`; g.fillText(`${Math.abs(v - d.pct[i]) < 0.6 ? Math.round(d.pct[i] * 10) / 10 : Math.round(v)}%`, x, y + r + (big ? 30 : 22));
      });
    }

    // 天干地支
    this.reel.forEach((r, i) => {
      const x = X[i]; if (!r.has && r.on < 0.05) { g.globalAlpha = 0.6 * show; g.fillStyle = `rgb(${LINE})`; g.font = `600 84px ${SERIF}`; g.fillText('？', x, (CY.gan + CY.zhi) / 2); return; }
      g.globalCompositeOperation = 'lighter'; const done = roll[i] > 0.98 ? 1 : 0.4;
      this.dot(INK[GAN_WUXING[mod(Math.round(r.gan.to), 10)]], x, CY.gan, 96, 0.26 * done * r.on); this.dot(INK[ZHI_WUXING[mod(Math.round(r.zhi.to), 12)]], x, CY.zhi, 96, 0.26 * done * r.on); g.globalCompositeOperation = 'source-over';
      g.font = `600 104px ${SERIF}`; this.drum(g, x, CY.gan, r.gan, roll[i], GAN, GAN_WUXING, r.on * show); this.drum(g, x, CY.zhi, r.zhi, roll[i], ZHI, ZHI_WUXING, r.on * show);
    });
    if (!lite) NAMES.forEach((t, i) => { g.globalAlpha = (0.5 + 0.5 * this.reel[i].on) * show; g.fillStyle = i === 2 ? `rgb(${GOLD})` : '#d5defc'; g.font = `600 ${big ? 46 : 27}px ${SERIF}`; g.fillText(big ? t[0] : t, X[i], TOP - (big ? 34 : 24)); });

    // 太陽
    g.globalCompositeOperation = 'lighter'; this.dot('255,214,120', ...sunAt, lite ? 66 : 52, 0.95); this.dot('255,240,200', ...sunAt, lite ? 34 : 26, 1);
    if (!lite && !this.still) { const t = (sec * 0.3) % 1; this.dot(GOLD, along(sunAt[0], lc[0], link.x, t), along(sunAt[1], lc[1], link.y, t), big ? 24 : 15, Math.sin(Math.PI * t) * this.flow); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = show; g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(...sunAt, lite ? 17 : 11, 0, 7); g.fill();
    g.restore(); this.motes(sec);
  }
}
