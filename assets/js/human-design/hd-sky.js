// hd-sky.js — 人類圖首頁首屏的天空：表單填的生日一改，26 個星體位置就轉到那一刻，
// 照亮所在的閘門；兩端都亮就接成通道，通道接起來的中心跟著亮。
// 只負責畫和動：計算用 hd-engine、座標用 hd-geometry-v2，兩邊都不改。
// 頁面上每個 [data-sky] 畫一份；data-sky="lite" 是手機標題旁的小張（不畫數字和星塵）。
import { computeChart } from './hd-engine.js';
import { matchCity } from './hd-cities.js';
import { PLANETS } from './hd-data-texts.js';
import { GATE_ORDER, START_LON, GATE_DEG, lonToGateLine } from './hd-mandala.js';
import {
  CENTER_SHAPES2, CENTER_DRAW_ORDER2, GATE_ANCHORS2, CHANNEL_PATHS2, GATE_TO_CENTER2,
  channelFullD2, channelHalfDs2, centerPathD2,
} from './hd-geometry-v2.js';

const EXT = 540;        // 畫布範圍：中心 0,0，四邊各 540
const RIM = 500;        // 外圈
const RIM_IN = 462;
const ORBIT = [438, 412]; // 星體所在的兩圈：出生那一刻、出生前約 88 天
const S = 0.64;         // 身體圖放進圈內的縮放
const INK = { p: '#fff3d4', d: '#ff6b5c', gold: '#ffc94d', line: '168,192,255' };
const N = PLANETS.length;

const spot = (lon, r) => { const a = Math.PI + (lon * Math.PI) / 180; return [Math.cos(a) * r, -Math.sin(a) * r]; };
const place = ([x, y]) => [(x - 500) * S, (y - 700) * S];
const ease = (t) => 1 - (1 - t) ** 3;
const ANCHOR = Object.fromEntries(Object.entries(GATE_ANCHORS2).map(([g, p]) => [g, place(p)]));

const CHANNELS = Object.values(CHANNEL_PATHS2).map((ch) => {
  const [a, b] = channelHalfDs2(ch);
  return { a: ch.gateA, b: ch.gateB, full: new Path2D(channelFullD2(ch)), half: [new Path2D(a), new Path2D(b)] };
});
const CENTERS = CENTER_DRAW_ORDER2.map((id) => {
  const s = CENTER_SHAPES2[id];
  const box = s.kind === 'rect' ? [s.x, s.y, s.x + s.w, s.y + s.h]
    : [Math.min(...s.points.map((p) => p[0])), Math.min(...s.points.map((p) => p[1])), Math.max(...s.points.map((p) => p[0])), Math.max(...s.points.map((p) => p[1]))];
  return { id, path: new Path2D(centerPathD2(s)), box };
});

// 一組黃經 → 哪些閘門、通道、中心亮著（規則同 hd-judge：兩端閘門都亮，通道才接通）
export function lit(lons) {
  const gate = new Uint8Array(65); // 1＝出生那一刻、2＝出生前、3＝兩者
  const at = lons.map((lon, i) => { const g = lonToGateLine(lon).gate; gate[g] |= i < N ? 1 : 2; return g; });
  const centers = new Set();
  let channels = 0;
  for (const ch of CHANNELS) if (gate[ch.a] && gate[ch.b]) { channels += 1; centers.add(GATE_TO_CENTER2[ch.a]); centers.add(GATE_TO_CENTER2[ch.b]); }
  return { gate, at, centers, channels };
}

function sprite(color, size = 64) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); const h = size / 2;
  const r = g.createRadialGradient(h, h, 0, h, h, h);
  r.addColorStop(0, `rgba(${color},1)`); r.addColorStop(0.22, `rgba(${color},.55)`); r.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = r; g.fillRect(0, 0, size, size);
  return c;
}
const GLOW = { p: sprite('255,240,200'), d: sprite('255,100,86'), gold: sprite('255,196,70') };

export class Sky { // 自我探索首頁也用它畫小張
  constructor(box) {
    this.lite = box.dataset.sky === 'lite';
    this.box = box;
    this.cv = box.appendChild(document.createElement('canvas'));
    this.g = this.cv.getContext('2d');
    this.lons = null;
    this.gateOn = new Float32Array(65); this.centerOn = Object.fromEntries(CENTERS.map((c) => [c.id, 0]));
    this.lineOn = 0; this.seen = true; this.born = 0;
    this.dust = Array.from({ length: this.lite ? 0 : 34 }, () => ({ x: (Math.random() - 0.5) * 760, y: Math.random(), v: 0.03 + Math.random() * 0.05, r: 5 + Math.random() * 9, w: Math.random() * 6 }));
    new ResizeObserver(() => this.fit()).observe(box);
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { this.seen = es[0].isIntersecting; if (this.seen) this.run(); }, { rootMargin: '80px' }).observe(box);
    this.fit();
  }

  fit() {
    const w = this.box.clientWidth; if (!w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.w === w && this.dpr === dpr) return;
    this.w = w; this.dpr = dpr; this.cv.width = this.cv.height = Math.round(w * dpr); this.k = this.cv.width / (EXT * 2);
    this.base = document.createElement('canvas'); this.base.width = this.base.height = this.cv.width;
    this.drawBase(this.base.getContext('2d'));
    if (this.lons) this.run(true);
  }

  drawBase(g) {
    g.setTransform(this.k, 0, 0, this.k, this.cv.width / 2, this.cv.height / 2);
    const veil = g.createRadialGradient(0, 0, 60, 0, 0, RIM); veil.addColorStop(0, 'rgba(4,9,44,.62)'); veil.addColorStop(0.82, 'rgba(4,9,44,.46)'); veil.addColorStop(1, 'rgba(4,9,44,.2)');
    g.fillStyle = veil; g.beginPath(); g.arc(0, 0, RIM, 0, 7); g.fill();
    const ring = (r, a, w) => { g.strokeStyle = `rgba(255,201,77,${a})`; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); };
    ring(RIM, 0.85, this.lite ? 5 : 2.2); ring(RIM_IN, 0.42, this.lite ? 3 : 1.2);
    ORBIT.forEach((r) => { g.strokeStyle = `rgba(${INK.line},.16)`; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); });
    g.strokeStyle = 'rgba(255,201,77,.4)'; g.lineWidth = this.lite ? 2 : 1.1; g.beginPath();
    for (let i = 0; i < 64; i += this.lite ? 2 : 1) { const l = START_LON + i * GATE_DEG; const [a, b] = spot(l, RIM_IN); const [c, d] = spot(l, RIM); g.moveTo(a, b); g.lineTo(c, d); }
    g.stroke();
    if (!this.lite) {
      g.fillStyle = `rgba(${INK.line},.5)`; g.font = '600 14.5px Lato, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      GATE_ORDER.forEach((n, i) => { const [x, y] = spot(START_LON + (i + 0.5) * GATE_DEG, (RIM + RIM_IN) / 2); g.fillText(n, x, y + 0.5); });
    }
    g.save(); g.scale(S, S); g.translate(-500, -700); g.lineCap = 'round';
    for (const ch of CHANNELS) { g.strokeStyle = `rgba(${INK.line},.3)`; g.lineWidth = 13; g.stroke(ch.full); g.strokeStyle = '#0a1444'; g.lineWidth = 9.5; g.stroke(ch.full); }
    for (const c of CENTERS) { g.fillStyle = 'rgba(12,22,78,.94)'; g.fill(c.path); g.strokeStyle = `rgba(${INK.line},.62)`; g.lineWidth = this.lite ? 5 : 2.6; g.stroke(c.path); }
    if (!this.lite) { g.strokeStyle = `rgba(${INK.line},.4)`; g.lineWidth = 1.8; for (const [x, y] of Object.values(GATE_ANCHORS2)) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.stroke(); } }
    g.restore();
  }

  // 轉到新的時刻；第一次從遠處轉進來
  go(lons, still) {
    const from = this.lons || lons.map((l, i) => l - 150 - (i % 5) * 34);
    this.from = from; this.to = lons.map((l, i) => from[i] + (this.lons ? ((l - from[i] + 540) % 360 + 360) % 360 - 180 : l - from[i]));
    this.t0 = performance.now(); this.len = still ? 0 : (this.lons ? 1100 : 2100); this.still = still;
    if (!this.lons) this.born = this.t0;
    this.lons = still ? this.to.slice() : from.slice();
    this.run(true);
  }

  run(now) { if (!this.on && this.lons && (this.seen || now)) { this.on = true; requestAnimationFrame((t) => this.tick(t)); } }

  tick(t) {
    this.on = false; if (!this.w) return;
    const dt = Math.min(0.05, (t - (this.last || t)) / 1000); this.last = t;
    const p = this.len ? Math.min(1, Math.max(0, (t - this.t0) / this.len)) : 1; const e = ease(p);
    this.lons = this.from.map((a, i) => a + (this.to[i] - a) * e);
    const s = lit(this.lons); const f = this.still ? 1 : 1 - Math.exp(-dt * (p < 1 ? 16 : 6));
    for (let i = 1; i < 65; i++) this.gateOn[i] += ((s.gate[i] ? 1 : 0) - this.gateOn[i]) * f;
    for (const c of CENTERS) this.centerOn[c.id] += ((s.centers.has(c.id) ? 1 : 0) - this.centerOn[c.id]) * (this.still ? 1 : f * 0.6);
    this.lineOn += ((p < 1 ? 0.35 : 1) - this.lineOn) * f;
    this.draw(s, t / 1000);
    if (!this.still && this.seen && !document.hidden) this.run();
    else if (this.still && p < 1) this.run(true);
  }

  draw(s, sec) {
    const { g, k } = this; const half = this.cv.width / 2; const lite = this.lite;
    const born = this.still ? 1 : Math.min(1, (performance.now() - this.born) / 900);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.globalAlpha = born; g.drawImage(this.base, 0, 0);
    g.setTransform(k, 0, 0, k, half, half); g.lineCap = 'round';
    const dot = (img, x, y, r, a) => { g.globalAlpha = a * born; g.drawImage(img, x - r, y - r, r * 2, r * 2); };
    const stars = this.lons.map((lon, i) => spot(lon, ORBIT[i < N ? 0 : 1]));
    const bend = stars.map(([x, y], i) => { const [gx, gy] = ANCHOR[s.at[i]]; return [(x * 0.42 + gx * 0.58) * 1.02, (y * 0.42 + gy * 0.58) * 1.02, gx, gy]; });
    // 星光牽到閘門
    g.lineWidth = lite ? 3 : 1.5;
    stars.forEach(([x, y], i) => { const b = bend[i]; g.globalAlpha = 0.34 * this.lineOn * born; g.strokeStyle = i < N ? INK.p : INK.d; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(b[0], b[1], b[2], b[3]); g.stroke(); });
    // 中心
    g.globalCompositeOperation = 'lighter';
    for (const c of CENTERS) { const v = this.centerOn[c.id]; if (v < 0.02) continue; const [x, y] = place([(c.box[0] + c.box[2]) / 2, (c.box[1] + c.box[3]) / 2]); dot(GLOW.gold, x, y, 118, 0.42 * v * (0.9 + 0.1 * Math.sin(sec * 1.4 + x))); }
    g.globalCompositeOperation = 'source-over';
    g.save(); g.scale(S, S); g.translate(-500, -700);
    for (const c of CENTERS) {
      const v = this.centerOn[c.id]; if (v < 0.02) continue;
      const fill = g.createLinearGradient(0, c.box[1], 0, c.box[3]); fill.addColorStop(0, '#ffdc7d'); fill.addColorStop(1, '#eda61c');
      g.globalAlpha = v * born; g.fillStyle = fill; g.fill(c.path);
    }
    // 通道：接通的整條亮，只有一端亮的伸到一半
    for (const ch of CHANNELS) {
      const whole = s.gate[ch.a] && s.gate[ch.b];
      [ch.a, ch.b].forEach((n, i) => {
        const v = this.gateOn[n]; if (v < 0.03) return; const who = s.gate[n] || this.lastGate?.[n] || 1; const a = (whole ? 1 : 0.62) * v * born;
        const ink = who === 2 ? INK.d : INK.p;
        g.globalAlpha = a * (whole ? 0.26 : 0.12); g.strokeStyle = ink; g.lineWidth = lite ? 40 : 27; g.stroke(ch.half[i]);
        g.globalAlpha = a; g.lineWidth = lite ? 17 : 9.5; g.stroke(ch.half[i]);
        if (who === 3) { g.strokeStyle = INK.d; g.lineWidth = lite ? 7 : 4; g.stroke(ch.half[i]); }
      });
    }
    g.restore(); this.lastGate = s.gate;
    // 閘門
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 16.5px Lato, sans-serif';
    for (let n = 1; n < 65; n++) {
      const v = this.gateOn[n]; if (v < 0.04) continue; const [x, y] = ANCHOR[n]; const who = s.gate[n] || 1;
      g.globalAlpha = v * born; g.fillStyle = who === 2 ? INK.d : INK.p; g.beginPath(); g.arc(x, y, (lite ? 11 : 13) * (0.7 + 0.3 * v), 0, 7); g.fill();
      if (who === 3) { g.fillStyle = INK.d; g.beginPath(); g.arc(x, y, lite ? 11 : 13, -Math.PI / 2, Math.PI / 2); g.fill(); }
      if (!lite) { g.fillStyle = '#10164a'; g.fillText(n, x, y + 1); }
    }
    // 外圈亮起的閘門號碼
    if (!lite) { g.font = '700 17px Lato, sans-serif'; GATE_ORDER.forEach((n, i) => { const v = this.gateOn[n]; if (v < 0.05) return; const [x, y] = spot(START_LON + (i + 0.5) * GATE_DEG, (RIM + RIM_IN) / 2); g.globalAlpha = v * born; g.fillStyle = '#ffdf8f'; g.fillText(n, x, y + 0.5); }); }
    // 星體與流動的光
    g.globalCompositeOperation = 'lighter';
    stars.forEach(([x, y], i) => dot(i < N ? GLOW.p : GLOW.d, x, y, lite ? 34 : 22, 0.9));
    if (!this.still) stars.forEach(([x, y], i) => {
      const t = (sec * 0.2 + i * 0.382) % 1; const u = 1 - t; const b = bend[i];
      dot(i < N ? GLOW.p : GLOW.d, u * u * x + 2 * u * t * b[0] + t * t * b[2], u * u * y + 2 * u * t * b[1] + t * t * b[3], lite ? 20 : 12, Math.sin(Math.PI * t) * 0.95 * this.lineOn);
    });
    for (const d of this.still ? [] : this.dust) { const y = (d.y + sec * d.v) % 1; dot(GLOW.gold, d.x * (1 - y * 0.35) + Math.sin(sec * 0.7 + d.w) * 10, 520 - y * 620, d.r, Math.sin(Math.PI * y) * 0.5); }
    g.globalCompositeOperation = 'source-over';
    stars.forEach(([x, y], i) => { g.globalAlpha = born; g.fillStyle = i < N ? '#fffdf4' : '#ffb0a6'; g.beginPath(); g.arc(x, y, lite ? 9 : 5, 0, 7); g.fill(); });
    g.globalAlpha = 1;
  }
}

const $ = (n) => document.getElementById(`hd-${n}`);

// 照表單現在填的內容算；地點還沒選就先用台灣時間
function readForm() {
  const v = (n) => Number($(n)?.value || 0);
  const noon = !!$('unknown-time')?.checked;
  const manual = $('manual-tz')?.value; const city = matchCity($('city-search')?.value || '');
  const link = new URLSearchParams(location.hash.slice(1)).get('tz'); // 從分享連結打開：時區在網址裡
  const tz = city ? city.tz : (manual ? { offsetMinutes: Number(manual) } : link || 'Asia/Taipei');
  return { input: { year: v('year'), month: v('month'), day: v('day'), hour: noon ? 12 : v('hour'), minute: noon ? 0 : v('minute'), tz }, noon, guess: !city && !manual && !link };
}

function start() {
  const boxes = [...document.querySelectorAll('[data-sky]')]; if (!boxes.length || !$('year')?.value || !window.Astronomy) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skies = boxes.map((b) => new Sky(b));
  let key = '';
  const update = () => {
    const f = readForm(); const k = JSON.stringify(f); if (k === key) return; key = k;
    let c; try { c = computeChart(f.input); } catch { return; }
    const lons = [...PLANETS.map((p) => c.personality[p.id].lon), ...PLANETS.map((p) => c.design[p.id].lon)];
    skies.forEach((s) => s.go(lons, still));
    const i = f.input; const two = (x) => String(x).padStart(2, '0');
    const when = `${i.year} 年 ${i.month} 月 ${i.day} 日${f.noon ? '正午' : ` ${two(i.hour)}:${two(i.minute)} `}`;
    document.querySelectorAll('[data-sky-say]').forEach((el) => {
      el.innerHTML = `<b>${when}的天空</b><span>點亮 ${Object.keys(c.gateActivations).length} 個閘門、${c.definedChannels.length} 條通道、${c.definedCenters.length} 個中心${f.guess ? '<i>（先用台灣時間算）</i>' : ''}</span>`;
    });
    document.dispatchEvent(new CustomEvent('hd:sky', { detail: { chart: c, when } }));
  };
  const card = document.querySelector('#hd-form .hd-form-card');
  ['change', 'input', 'click'].forEach((ev) => card?.addEventListener(ev, () => setTimeout(update, 40)));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) skies.forEach((s) => s.run()); });
  // 分享連結打開時，表單由 hd-ui 填好，這裡跟著它走
  (document.fonts?.ready || Promise.resolve()).then(() => { skies.forEach((s) => { s.w = 0; s.fit(); }); update(); });
}

// 等 hd-ui 把年月日的選單填好、星曆也載入完
if (document.readyState === 'complete') start(); else document.addEventListener('DOMContentLoaded', start);
