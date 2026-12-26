// hub.js — 自我探索首頁的儀器。
// Armillary：天球儀，轉到出生那一刻、在出生地看到的天空。四套系統都從這片天空取一部分去讀。
// Zodiac：星座用的小張（八字、紫微、人類圖的小張各在自己的檔案）。
// 天體的黃經由星座引擎給；這裡只算它們在地平線上的方位再投影，沒有另外排盤。月亮和行星都畫在黃道上（不計黃緯）。
import { Stage, RIM, SERIF, GOLD, LINE, ease, mod } from './stage.js';
import { SIGNS } from '../astrology/astro-chart.js';

const D = Math.PI / 180; const [CE, SE] = [Math.cos(23.4393 * D), Math.sin(23.4393 * D)];

// 地方恆星時（度）＝格林威治恆星時＋出生地經度
export const siderealTime = (utcMs, lon) => mod(280.46061837 + 360.98564736629 * (utcMs / 86400000 - 10957.5) + lon, 360);

// 赤道直角座標 → [東, 北, 天頂]
export function horizon([x, y, z], lst, lat) {
  const t = lst * D; const s = Math.sin(lat * D); const c = Math.cos(lat * D); const m = x * Math.cos(t) + y * Math.sin(t);
  return [y * Math.cos(t) - x * Math.sin(t), z * c - m * s, z * s + m * c];
}
const equ = (ra, dec) => [Math.cos(dec * D) * Math.cos(ra * D), Math.cos(dec * D) * Math.sin(ra * D), Math.sin(dec * D)];
export function ecl(lon, lat = 0) { // 黃道 → 赤道直角座標
  const x = Math.cos(lat * D) * Math.cos(lon * D); const y = Math.cos(lat * D) * Math.sin(lon * D); const z = Math.sin(lat * D);
  return [x, y * CE - z * SE, y * SE + z * CE];
}

// 亮星（J2000，赤經用小時）；北斗與獵戶座連線
const DIPPER = [[11.062, 61.75], [11.031, 56.38], [11.897, 53.69], [12.257, 57.03], [12.9, 55.96], [13.399, 54.93], [13.792, 49.31]];
const ORION = [[5.919, 7.41], [5.679, -1.94], [5.604, -1.2], [5.533, -0.3], [5.418, 6.35], [5.533, -0.3], [5.242, -8.2], [5.796, -9.67], [5.679, -1.94]];
const LONE = [[6.752, -16.72], [6.399, -52.7], [14.261, 19.18], [18.616, 38.78], [5.278, 46], [7.655, 5.22], [19.846, 8.87], [4.599, 16.51], [16.49, -26.43], [13.42, -11.16], [7.755, 28.03], [22.961, -29.62], [20.69, 45.28], [10.139, 11.97], [2.53, 89.26]];
const vec = (a) => a.map(([ra, dec]) => equ(ra * 15, dec));
const STARS = { dipper: vec(DIPPER), orion: vec(ORION), lone: vec(LONE) };

const loop = (n, f) => Array.from({ length: n + 1 }, (_, i) => f((i * 360) / n));
const EQUATOR = loop(90, (a) => equ(a, 0)); const TROPICS = [23.44, -23.44].map((d) => loop(72, (a) => equ(a, d)));
const BELT = 7.5; const BAND = [loop(120, (a) => ecl(a, BELT)), loop(120, (a) => ecl(a, -BELT))];
const HORIZON = loop(90, (a) => [Math.sin(a * D), Math.cos(a * D), 0]); const MERIDIAN = loop(90, (a) => [0, Math.cos(a * D), Math.sin(a * D)]);
const PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn']; const PLANET_INK = { mercury: '200,210,230', venus: '255,240,205', mars: '255,140,110', jupiter: '255,214,160', saturn: '226,206,150' };
export const TINT = { hd: '255,138,120', astro: '140,190,255', bazi: '255,206,96', ziwei: '208,190,255' };

export class Armillary extends Stage {
  fit() {
    super.fit(); const { w } = this; if (!w) return;
    this.pins = [...this.box.querySelectorAll('[data-pin]')].filter((el) => el.offsetParent && getComputedStyle(el).position === 'absolute').map((el) => ({ key: el.dataset.pin, x: ((el.offsetLeft + el.offsetWidth / 2) / w - 0.5) * 1080, y: ((el.offsetTop + (el.offsetTop < w / 2 ? el.offsetHeight + 4 : -4)) / w - 0.5) * 1080 }));
    this.R = this.pins.length ? 300 : 420;
  }

  base(g) {
    const R = this.box.querySelector('[data-pin]')?.offsetParent && getComputedStyle(this.box.querySelector('[data-pin]')).position === 'absolute' ? 300 : 420;
    const v = g.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R * 1.02); v.addColorStop(0, 'rgba(46,72,190,.5)'); v.addColorStop(0.7, 'rgba(12,20,96,.62)'); v.addColorStop(0.96, 'rgba(60,92,220,.42)'); v.addColorStop(1, 'rgba(90,130,255,0)');
    g.fillStyle = v; g.beginPath(); g.arc(0, 0, R * 1.02, 0, 7); g.fill();
  }

  // sky：{ lst, lat, lons:{sun,moon,…}, asc }
  set(sky) {
    const near = (from, to) => from + mod(to - from + 180, 360) - 180; const now = performance.now();
    if (!this.data) { this.cur = { lst: sky.lst - 200, lat: sky.lat, lons: { ...sky.lons } }; }
    const c = this.now(now); this.old = c; this.goal = { lst: near(c.lst, sky.lst), lat: sky.lat, lons: Object.fromEntries(Object.entries(sky.lons).map(([k, v]) => [k, near(c.lons[k], v)])) };
    this.t0 = now + (this.data ? 0 : 200); this.len = this.data ? 1300 : 2600; this.data = sky; this.flow = 0; this.wake();
  }

  now(t) {
    if (!this.goal) return this.cur; const p = this.still ? 1 : ease((t - this.t0) / this.len); const mix = (a, b) => a + (b - a) * p; const { old: a, goal: b } = this;
    return { lst: mix(a.lst, b.lst), lat: mix(a.lat, b.lat), lons: Object.fromEntries(Object.keys(b.lons).map((k) => [k, mix(a.lons[k], b.lons[k])])), p };
  }

  frame(g, dt, sec) {
    const { R, show, lite } = this; const big = lite || this.small; const s = this.now(performance.now()); this.flow = this.flowTo(dt, s.p);
    const A = (119 + (this.still ? 0 : 5 * Math.sin(sec * 0.21))) * D; const E = 17 * D; const [sa, ca, se, ce] = [Math.sin(A), Math.cos(A), Math.sin(E), Math.cos(E)];
    // 從東南東、略高處往下看：東方在右前方，剛升起的星座才看得到
    const cam = ([e, n, u]) => { const h = e * sa + n * ca; return [(-e * ca + n * sa) * R, -(u * ce - h * se) * R, h * ce + u * se]; };
    const sky = (v) => cam(horizon(v, s.lst, s.lat));
    const halves = (pts) => { const out = [new Path2D(), new Path2D()]; let was = -1; pts.forEach(([x, y, z], i) => { const f = z >= 0 ? 1 : 0; if (f !== was) { const q = i ? pts[i - 1] : [x, y]; out[f].moveTo(q[0], q[1]); was = f; } out[f].lineTo(x, y); }); return out; };
    const ring = (pts, ink, w, back, front) => { const h = halves(pts); return (f) => { g.globalAlpha = (f ? front : back) * show; g.strokeStyle = `rgb(${ink})`; g.lineWidth = w; g.stroke(h[f]); }; };
    const thick = big ? 2.2 : 1;
    const eq = ring(EQUATOR.map(sky), LINE, 1.7 * thick, 0.18, 0.5); const tro = big ? [] : TROPICS.map((t) => ring(t.map(sky), LINE, 1.1, 0.08, 0.22));
    const mer = [1, 1.07].map((r) => ring(MERIDIAN.map((p) => cam(p.map((v) => v * r))), GOLD, 3.2 * thick, 0.42, 1));
    const hor = [1, 1.13].map((r) => ring(HORIZON.map((p) => cam(p.map((v) => v * r))), GOLD, 3 * thick, 0.46, 1));
    const up = BAND[0].map(sky); const lo = BAND[1].map(sky); const edge = [up, lo].map((e) => ring(e, GOLD, 2.8 * thick, 0.34, 1)); const sun = mod(s.lons.sun, 360); const sign = Math.floor(sun / 30); const rise = this.data.asc == null ? -1 : Math.floor(this.data.asc / 30);
    const seg = (i, f) => { // 黃道帶一格三度
      const a = [up[i], up[i + 1], lo[i + 1], lo[i]]; if ((a[0][2] + a[2][2] >= 0 ? 1 : 0) !== f) return; const k = Math.floor(i / 10); const hot = k === sign ? 0.5 : k === rise ? 0.46 : 0.2;
      g.globalAlpha = hot * (f ? 1 : 0.45) * show; g.fillStyle = `rgb(${k === sign ? GOLD : k === rise ? TINT.astro : LINE})`; g.beginPath(); a.forEach((p, j) => (j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
    };
    const tick = (f) => { g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 2 * thick; g.globalAlpha = (f ? 0.9 : 0.26) * show; g.beginPath(); for (let i = 0; i < 120; i += 10) if ((up[i][2] >= 0 ? 1 : 0) === f) { g.moveTo(up[i][0], up[i][1]); g.lineTo(lo[i][0], lo[i][1]); } g.stroke(); };
    const stars = (f) => {
      const put = (v, r) => { const [x, y, z] = sky(v); if ((z >= 0 ? 1 : 0) !== f) return; g.globalCompositeOperation = 'lighter'; this.dot('220,230,255', x, y, r * 3.4 * thick, f ? 0.7 : 0.3); g.globalCompositeOperation = 'source-over'; g.globalAlpha = (f ? 1 : 0.4) * show; g.fillStyle = '#f4f7ff'; g.beginPath(); g.arc(x, y, r * 0.62 * thick, 0, 7); g.fill(); };
      const join = (list) => { g.strokeStyle = `rgb(${LINE})`; g.lineWidth = 1.2 * thick; g.globalAlpha = (f ? 0.5 : 0.16) * show; g.beginPath(); list.map(sky).forEach((p, i, a) => { if (i && (p[2] >= 0 ? 1 : 0) === f) { g.moveTo(a[i - 1][0], a[i - 1][1]); g.lineTo(p[0], p[1]); } }); g.stroke(); };
      join(STARS.dipper); join(STARS.orion); STARS.dipper.forEach((v) => put(v, 3)); STARS.orion.slice(0, 8).forEach((v) => put(v, 3)); STARS.lone.forEach((v) => put(v, 3.4));
    };
    const at = Object.fromEntries(Object.entries(s.lons).map(([k, l]) => [k, sky(ecl(l))]));
    const bodies = (f) => {
      const vis = (k) => at[k] && (at[k][2] >= 0 ? 1 : 0) === f; const dim = f ? 1 : 0.5;
      if (!big) for (const k of PLANETS) if (vis(k)) { this.dot(PLANET_INK[k], at[k][0], at[k][1], 17, 0.8 * dim); g.globalAlpha = dim * show; g.fillStyle = `rgb(${PLANET_INK[k]})`; g.beginPath(); g.arc(at[k][0], at[k][1], 4.6, 0, 7); g.fill(); }
      if (vis('moon')) { const [x, y] = at.moon; const r = big ? 25 : 15; g.globalCompositeOperation = 'lighter'; this.dot('214,224,255', x, y, r * 3.4, 0.6 * dim); g.globalCompositeOperation = 'source-over'; this.moon(x, y, r, mod(s.lons.moon - s.lons.sun, 360), dim); }
      if (vis('sun')) { const [x, y] = at.sun; g.globalCompositeOperation = 'lighter'; this.dot('255,214,120', x, y, big ? 120 : 74, 0.95 * dim); this.dot('255,244,214', x, y, big ? 56 : 34, dim); g.globalCompositeOperation = 'source-over'; g.globalAlpha = dim * show; g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x, y, big ? 24 : 14, 0, 7); g.fill(); }
    };

    // 底座
    if (!lite) { const y1 = R * 1.52; const post = g.createLinearGradient(-9, 0, 9, 0); post.addColorStop(0, '#8a5a10'); post.addColorStop(0.45, '#ffe3a0'); post.addColorStop(1, '#8a5a10'); g.globalAlpha = 0.9 * show; g.fillStyle = post; g.fillRect(-7, R * 1.05, 14, y1 - R * 1.05); g.fillRect(-15, R * 1.05, 30, 9); g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 3 * thick; g.beginPath(); g.ellipse(0, y1, 62, 15, 0, 0, 7); g.stroke(); g.globalAlpha = 0.3 * show; g.fillStyle = `rgb(${GOLD})`; g.fill(); }
    // 後半
    stars(0); tro.forEach((r) => r(0)); eq(0); for (let i = 0; i < 120; i++) seg(i, 0); edge.forEach((r) => r(0)); tick(0); mer.forEach((r) => r(0)); hor.forEach((r) => r(0)); bodies(0);
    // 地平面：上面是看得見的天空，下面在地平線以下
    const flat = R * se; g.globalAlpha = 0.5 * show; g.fillStyle = '#020826'; g.beginPath(); g.ellipse(0, 0, R, flat, 0, 0, Math.PI); g.arc(0, 0, R, Math.PI, 0, true); g.fill();
    g.globalAlpha = 0.42 * show; g.fillStyle = '#2f5be0'; g.beginPath(); g.ellipse(0, 0, R, flat, 0, 0, 7); g.fill();
    g.globalCompositeOperation = 'lighter'; this.dot(GOLD, 0, 0, big ? 60 : 40, 0.8); g.globalCompositeOperation = 'source-over'; g.globalAlpha = show; g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(0, 0, big ? 9 : 5.5, 0, 7); g.fill();
    // 前半
    tro.forEach((r) => r(1)); eq(1); for (let i = 0; i < 120; i++) seg(i, 1); edge.forEach((r) => r(1)); tick(1); hor.forEach((r) => r(1)); mer.forEach((r) => r(1)); stars(1); 
    if (!big) SIGNS.forEach((n, i) => { const [x, y, z] = sky(ecl(i * 30 + 15)); if (z < 0.16) return; g.globalAlpha = Math.min(1, (z - 0.16) * 5) * show; g.font = `600 ${i === sign || i === rise ? 34 : 29}px ${SERIF}`; g.lineWidth = 7; g.strokeStyle = 'rgba(5,14,70,.85)'; g.strokeText(n, x, y + 1); g.fillStyle = i === sign ? '#ffe39a' : i === rise ? '#bfe0ff' : '#dfe8ff'; g.fillText(n, x, y + 1); });
    bodies(1);

    // 東方升起的那一點，圈起來（圖例的藍圈）
    if (this.data.asc != null && s.p > 0.98 && !this.lite) { const [x, y] = sky(ecl(this.data.asc)); g.globalAlpha = this.flow * show; g.strokeStyle = `rgb(${TINT.astro})`; g.lineWidth = big ? 8 : 3; g.beginPath(); g.arc(x, y, (big ? 26 : 11) + 2 * Math.sin(sec * 2.4), 0, 7); g.stroke(); }
    // 四套各從哪裡取資料：上升點、太陽、月亮
    if (this.pins.length) {
      const from = { hd: at.sun, bazi: at.sun, ziwei: at.moon, astro: this.data.asc == null ? at.sun : sky(ecl(this.data.asc)) };
      this.pins.forEach((p, i) => {
        const [x, y] = from[p.key]; const cx = (x + p.x) / 2 + (p.x > 0 ? 50 : -50); const cy = (y + p.y * 1.2) / 2; g.globalAlpha = 0.5 * this.flow * show; g.strokeStyle = `rgb(${TINT[p.key]})`; g.lineWidth = 1.7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(cx, cy, p.x, p.y); g.stroke();
        if (this.still) return; const t = (sec * 0.28 + i * 0.25) % 1; const u = 1 - t; g.globalCompositeOperation = 'lighter'; this.dot(TINT[p.key], u * u * x + 2 * u * t * cx + t * t * p.x, u * u * y + 2 * u * t * cy + t * t * p.y, 18, Math.sin(Math.PI * t) * this.flow); g.globalCompositeOperation = 'source-over';
      });
    }
    this.motes(sec);
  }

  flowTo(dt, p) { return this.still ? 1 : p < 0.9 ? 0 : this.flow + (1 - this.flow) * (1 - Math.exp(-dt * 3)); }

  // 月相：離太陽多遠，就亮多少
  moon(x, y, r, phase, dim) {
    const { g, show } = this; const k = Math.cos(phase * D); const wax = phase < 180 ? 1 : -1; g.globalAlpha = dim * show; g.fillStyle = '#31407c'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#f3f6ff'; g.beginPath();
    g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, wax < 0); g.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, (k > 0) === (wax > 0)); g.fill();
  }
}

// 星座小張：上升在左邊，太陽所在的星座亮金色
export class Zodiac extends Stage {
  base(g) { this.veil(g, 0.7); const w = this.lite ? 5 : 2.2; for (const r of [RIM, 392]) { g.strokeStyle = `rgba(${GOLD},${r === RIM ? 0.9 : 0.5})`; g.lineWidth = r === RIM ? w : w * 0.6; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } }

  set({ lons, asc }) { const near = (a, b) => a + mod(b - a + 180, 360) - 180; const turn = asc == null ? 0 : asc; this.turn = this.turn == null ? turn - 160 : this.turn; this.cur ||= { ...lons }; this.data = { lons: Object.fromEntries(Object.entries(lons).map(([k, v]) => [k, near(this.cur[k], v)])), turn: near(this.turn, turn), asc, sign: SIGNS[Math.floor(mod(lons.sun, 360) / 30)] }; this.wake(); }

  frame(g, dt, sec) {
    const { data: d, show } = this; this.turn = this.to(this.turn, d.turn, 2.6, dt); for (const k of Object.keys(d.lons)) this.cur[k] = this.to(this.cur[k], d.lons[k], 2.6, dt);
    const ang = (lon) => Math.PI - (lon - this.turn) * D; const at = (lon, r) => [Math.cos(ang(lon)) * r, Math.sin(ang(lon)) * r];
    const slice = (i, ink, a) => { g.globalAlpha = a * show; g.strokeStyle = `rgb(${ink})`; g.lineCap = 'butt'; g.lineWidth = RIM - 392; g.beginPath(); g.arc(0, 0, (RIM + 392) / 2, ang(i * 30 + 30), ang(i * 30)); g.stroke(); g.lineCap = 'round'; };
    if (d.asc != null) slice(Math.floor(mod(d.asc, 360) / 30), TINT.astro, 0.42); slice(Math.floor(mod(this.cur.sun, 360) / 30), GOLD, 0.62);
    g.globalAlpha = 0.6 * show; g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i < 12; i++) { const [a, b] = at(i * 30, 392); const [c, e] = at(i * 30, RIM); g.moveTo(a, b); g.lineTo(c, e); } g.stroke();
    g.globalAlpha = 0.24 * show; g.strokeStyle = `rgb(${LINE})`; g.lineWidth = 3; g.beginPath(); const pts = Object.values(this.cur).map((l) => at(l, 318)); pts.forEach(([x, y]) => { g.moveTo(pts[0][0], pts[0][1]); g.lineTo(x, y); }); g.stroke();
    g.globalCompositeOperation = 'lighter'; for (const [k, l] of Object.entries(this.cur)) { const [x, y] = at(l, 318); this.dot(k === 'sun' ? '255,214,120' : k === 'moon' ? '214,224,255' : PLANET_INK[k] || LINE, x, y, k === 'sun' ? 92 : k === 'moon' ? 74 : 46, 0.95); } g.globalCompositeOperation = 'source-over';
    for (const [k, l] of Object.entries(this.cur)) { const [x, y] = at(l, 318); g.globalAlpha = show; g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x, y, k === 'sun' ? 26 : k === 'moon' ? 21 : 12, 0, 7); g.fill(); }
    g.globalAlpha = show; g.fillStyle = `rgb(${GOLD})`; g.font = `600 168px ${SERIF}`; g.fillText(d.sign, 0, 8); void sec;
  }
}
