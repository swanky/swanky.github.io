/* 六張可以操作的圖。位置、刻度和文字都由原本的程式算，這裡讀 SVG 目前的狀態，再把光加上去。 */
import { C, TAU, beam, clamp, flow, haze, lerp, line, near, num, rng, smooth, star } from './figs-kit.js';

const shift = (n, i = 0) => { const m = (n.getAttribute('transform') || '').match(/-?[\d.]+/g); return m ? +m[i] : 0; };

/* ── 01 磁鐵與線圈：磁力線跟著磁鐵走，穿過線圈的愈多愈亮；磁鐵在動，線圈和電線才有光 ── */
export function coil(F, svg) {
  const L = F.layer(svg), bar = svg.querySelector('[data-bar]'), P = [103, 94], M = [6, 94], field = []; F.gap = 1.6;
  for (const deg of [5, 15, 26, 38, 52, 68, 88, 112, 142]) for (const s of [-1, 1]) {
    let x = P[0] + 5 * Math.cos(deg * TAU / 360), y = P[1] + s * 5 * Math.sin(deg * TAU / 360); const d = [[x, y]];
    for (let i = 0; i < 460; i++) {
      const a = x - P[0], b = y - P[1], e = x - M[0], f = y - M[1], p = (a * a + b * b) ** -1.5, m = (e * e + f * f) ** -1.5, u = a * p - e * m, v = b * p - f * m, n = Math.hypot(u, v);
      x += u / n * 4; y += v / n * 4; d.push([x, y]); if (e * e + f * f < 30 || x < -460 || x > 620 || y < -330 || y > 520) break;
    }
    field.push(line(d));
  }
  const out = new Path2D('M246 126V157H383V103'), back = new Path2D('M350 66V32H184V62'), turns = [184, 194, 204, 214, 224, 234, 244].map((x) => new Path2D(`M${x} 58a12 36 0 0 1 0 72`));
  // 磁通量：兩個磁極各張開多大的角度，磁鐵裡面再補上自己的磁化
  const open = (s) => Math.sign(s) * (1 - Math.abs(s) / Math.hypot(s, 36)), flux = (x) => { const a = 214 - x - P[0], b = 214 - x - M[0]; return open(a) - open(b) + (a < 0 && b > 0 ? 2 : 0); };
  let x = shift(bar), last = flux(x), u = 0, run = 0, t = 0, tilt = 0;
  return (dt) => {
    t += dt; x = near(x, shift(bar), 20, dt); const f = flux(x); if (dt) u = near(u, clamp((f - last) / dt * 1.5, -1, 1), 9, dt); last = f; run += u * dt * 210; tilt = near(tilt, Math.abs(u) > .08 ? Math.sign(u) * 38 : 0, 12, dt);
    const c = L.begin(), a = Math.min(1, Math.abs(u) * 1.35);
    c.save(); c.translate(x, 0); c.lineWidth = 1; for (const p of field) { c.strokeStyle = `rgb(${C.blue})`; c.globalAlpha = .34; c.lineWidth = .9; c.stroke(p); flow(c, p, C.ice, 1.7, 19, t * 24, .62); }
    haze(c, P[0], P[1], 34, C.gold, .8); haze(c, M[0], M[1], 34, C.blue, .8); c.restore();
    c.save(); c.beginPath(); c.rect(172, 58, 84, 72); c.clip(); c.translate(x, 0); for (const p of field) beam(c, p, C.gold, 1.3, clamp(f * .5)); c.restore();
    for (const p of turns) { beam(c, p, C.amber, 3.2, .16 + a * .75); flow(c, p, C.white, 2.2, 17, run, a); }
    haze(c, 214, 94, 96, C.amber, a * .85);
    for (const p of [out, back]) { beam(c, p, C.gold, 2.2, a); flow(c, p, C.white, 3, 22, run, a); }
    const r = tilt * TAU / 360, nx = 363 + 52 * Math.sin(r), ny = 119 - 52 * Math.cos(r); haze(c, 363, 96, 70, C.blue, .22); star(c, nx, ny, 9 + a * 9, C.gold, .55 + a * .45);
  };
}

/* ── 02 重力透鏡：畫面上每一點先算出光從後面哪裡來，再去取那裡的顏色。兩道弧和光環都是算出來的 ── */
export function lens(F, svg) {
  const under = F.layer(svg, { under: true }), L = F.layer(svg), dot = svg.querySelector('[data-star]'), marks = svg.querySelector('[data-images]'), ringNode = svg.querySelector('[data-ring]'), stars = svg.querySelector('g[fill="#e2f1fa"]');
  F.css(stars, { opacity: 0 }); F.css(marks, { opacity: .5 }); F.css(ringNode, { opacity: 0 }); F.gap = 2.2;
  const s = F.low ? 1.35 : 2, W = Math.round(440 * s), H = Math.round(192 * s), E = 59 * s, X = 220 * s, Y = 96 * s, sx = new Float32Array(W * H), sy = new Float32Array(W * H);
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const a = x + .5 - X, b = y + .5 - Y, f = 1 - E * E / Math.max(a * a + b * b, 1); sx[i] = a * f; sy[i] = b * f; }
  // 後面那座星系：亮核心、兩條旋臂
  const N = 144, tex = new Float32Array(N * N * 3), R = rng(17), lump = Array.from({ length: 90 }, () => [R() * TAU, .12 + R() * .75, .02 + R() * .045, .4 + R()]);
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 3) {
    const a = (x + .5) / N * 2 - 1, b = ((y + .5) / N * 2 - 1) * 1.55, r = Math.hypot(a, b), th = Math.atan2(b, a), arm = Math.pow(.5 + .5 * Math.cos(2 * (th - Math.log(r + .02) * 2.7)), 2.6), core = Math.exp(-r * r / .007) * 1.15 + Math.exp(-r / .10) * .62; let k = Math.exp(-r / .27) * (.16 + 1.15 * arm);
    for (const [q, d, w, g] of lump) { const e = (a - Math.cos(q) * d) ** 2 + (b - Math.sin(q) * d) ** 2; if (e < w * w * 6) k += g * .34 * Math.exp(-e / (w * w)) * arm; } k *= smooth(1, .72, r); const warm = smooth(.5, .05, r);
    tex[i] = core * 255 + k * lerp(205, 255, warm); tex[i + 1] = core * 214 + k * lerp(196, 205, warm); tex[i + 2] = core * 130 + k * lerp(255, 120, warm);
  }
  const buf = document.createElement('canvas'), bc = buf.getContext('2d'); buf.width = W; buf.height = H; const img = bc.createImageData(W, H), px = img.data, soft = document.createElement('canvas'), sc = soft.getContext('2d'); soft.width = Math.ceil(W / 6); soft.height = Math.ceil(H / 6);
  // 更遠的星星不動，先算好一次：每顆都有兩個像，愈靠近光環拉得愈長
  const far = document.createElement('canvas'), fc = far.getContext('2d'), z = F.low ? 2 : 3; far.width = 440 * z; far.height = 192 * z; fc.scale(z, z); fc.translate(220, 96); fc.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 760; i++) {
    const a = (R() * 2 - 1) * 4.2, b = (R() * 2 - 1) * 2.1, d = Math.hypot(a, b); if (d < .05) continue; const g = Math.atan2(b, a), k = R() ** 5, size = .34 + k * 1.05, col = R() < .22 ? C.gold : R() < .4 ? C.blue : C.white;
    for (const sg of [1, -1]) { const q = (d + sg * Math.sqrt(d * d + 4)) / 2, w = Math.min(Math.abs(q) / d, 16), h = 1 / (1 + q ** -4), px0 = Math.cos(g) * q * 59, py0 = Math.sin(g) * q * 59; if (Math.abs(px0) > 232 || Math.abs(py0) > 108) continue; fc.globalAlpha = (.35 + .6 * k) * (sg > 0 ? 1 : clamp(Math.abs(q) * 1.4)); fc.fillStyle = `rgb(${col})`; fc.beginPath(); fc.ellipse(px0, py0, size * Math.max(h, .35), size * w, g, 0, TAU); fc.fill(); }
  }
  let bx = num(dot, 'cx'), spin = 0, t = 0, flash = 0;
  return (dt) => {
    t += dt; spin += dt * .32; const goal = num(dot, 'cx'); bx = near(bx, goal, 26, dt); const B = bx * s, Q = E * .60, cs = Math.cos(spin), sn = Math.sin(spin), h = N / 2 / Q; px.fill(0);
    for (let i = 0, j = 0; i < sx.length; i++, j += 4) {
      const u = sx[i] - B; if (u > Q || u < -Q) continue; const v = sy[i]; if (v > Q || v < -Q) continue;
      const a = (u * cs + v * sn) * h + N / 2 - .5, b = (v * cs - u * sn) * h + N / 2 - .5; if (a < 0 || b < 0 || a >= N - 1 || b >= N - 1) continue;
      const x0 = a | 0, y0 = b | 0, fx = a - x0, fy = b - y0, o = (y0 * N + x0) * 3, w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy, q = o + N * 3;
      const r = tex[o] * w00 + tex[o + 3] * w10 + tex[q] * w01 + tex[q + 3] * w11, g = tex[o + 1] * w00 + tex[o + 4] * w10 + tex[q + 1] * w01 + tex[q + 4] * w11, l = tex[o + 2] * w00 + tex[o + 5] * w10 + tex[q + 2] * w01 + tex[q + 5] * w11, m = Math.max(r, g, l); if (m < 2) continue;
      px[j] = r / m * 255; px[j + 1] = g / m * 255; px[j + 2] = l / m * 255; px[j + 3] = m > 255 ? 255 : m;
    }
    bc.putImageData(img, 0, 0); sc.clearRect(0, 0, soft.width, soft.height); sc.imageSmoothingQuality = 'high'; sc.drawImage(buf, 0, 0, soft.width, soft.height);
    const c = under.begin(); c.globalAlpha = 1; c.drawImage(far, 0, 0, 440, 192);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + t * .05 * (i % 2 ? 1 : -1), r = 26 + 13 * Math.sin(t * .3 + i * 2.1); haze(c, 220 + Math.cos(a) * r, 96 + Math.sin(a) * r * .8, 74, i % 2 ? C.violet : C.deep, .17); }
    c.globalAlpha = 1; c.drawImage(buf, 0, 0, 440, 192); c.imageSmoothingQuality = 'high'; c.globalAlpha = .5; c.drawImage(soft, 0, 0, 440, 192); c.globalAlpha = .26; c.drawImage(soft, -14, -6, 468, 204);
    // 對準的那一刻
    const on = smooth(16, 0, Math.abs(bx)), o = L.begin(); flash = near(flash, on, 7, dt); if (flash > .01) { const ring = new Path2D(); ring.arc(220, 96, 59, 0, TAU); beam(o, ring, C.gold, 1.2, flash * .32); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * .5; star(o, 220 + 59 * Math.cos(a), 96 + 59 * Math.sin(a), 13, C.gold, flash * .5); } }
    F.css(marks, { opacity: String(.62 * (1 - on)) });
  };
}

/* ── 03 重力傳訊：重物和牆後的儀表之間拉著一束看不見的線，重物上下移，線就跟著斜。
      這是附近重物的拉力，不是重力波，所以不畫成往外擴散的波紋 ── */
export function weight(F, svg) {
  const L = F.layer(svg), load = svg.querySelector('[data-load]'), dial = svg.querySelector('[data-dial]'), input = F.el.querySelector('input'), R = rng(5), strands = Array.from({ length: 13 }, (_, i) => ({ a: (i / 12 - .5) * 44, b: (i / 12 - .5) * 9, w: R() * TAU, s: .7 + R() * .8 })); F.gap = 5;
  let y = shift(load, 1), t = 0, was = '', hit = 0, ang = shift(dial), letter = 0, done = '', seen = 0;
  return (dt) => {
    t += dt; y = near(y, shift(load, 1), 15, dt); ang = near(ang, shift(dial), 13, dt); hit = Math.max(0, hit - dt * 2.4); letter = Math.max(0, letter - dt * .8);
    const word = F.el.querySelector('[data-value][aria-pressed="true"]')?.dataset.value || 'Gravity', v = +input.value - 1, i = Math.floor(v / 7), j = v % 7, key = word + v; if (key !== was) { was = key; hit = 1; if (j === 6) { letter = 1; done = word[i]; } }
    const c = L.begin(), my = 104, up = 45 + y;
    haze(c, 97, up, 92, C.blue, .55); haze(c, 97, up, 46, C.ice, .5);
    for (const s of strands) {
      const x0 = 118, y0 = up + s.a * .55, x1 = 330, y1 = my + s.b, bow = 9 * Math.sin(t * s.s + s.w) + s.a * .55, p = new Path2D(); p.moveTo(x0, y0); p.bezierCurveTo(x0 + 74, y0 + bow, x1 - 74, y1 + bow * .7, x1, y1); const a = .20 + .09 * Math.sin(t * 1.3 + s.w) + hit * .3; beam(c, p, C.blue, .9, a); flow(c, p, C.ice, 1.5, 31, -t * 26 - s.w * 12, a * 1.7);
      const at = (k) => { const n = 1 - k; return n * n * n * y0 + 3 * n * n * k * (y0 + bow) + 3 * n * k * k * (y1 + bow * .7) + k * k * k * y1; }; for (const k of [.345, .53]) haze(c, x0 + 212 * k, at(k), 9 + hit * 7, C.amber, .32 + hit * .4);
    }
    haze(c, 338, 100, 62, C.gold, .22 + hit * .4); const r = ang * TAU / 360; star(c, 338 + 41 * Math.sin(r), 112 - 41 * Math.cos(r), 10 + hit * 7, C.gold, .9);
    // 牆這一邊：七格讀滿，湊成一個字母
    c.globalCompositeOperation = 'source-over'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 11px Consolas, monospace';
    for (let k = 0; k < 7; k++) { const x = 276 + k * 15.4, on = k <= j, bit = (word.charCodeAt(i) >> (6 - k)) & 1; c.globalAlpha = on ? 1 : .34; c.strokeStyle = `rgb(${k === j ? C.gold : C.blue})`; c.lineWidth = k === j ? 1.4 : .8; c.strokeRect(x, 168, 12.6, 14); if (on) { c.fillStyle = `rgb(${k === j ? C.gold : C.ice})`; c.fillText(String(bit), x + 6.4, 175.6); } }
    c.globalAlpha = j === 6 ? 1 : .3; c.fillStyle = `rgb(${C.gold})`; c.font = `700 ${15 + letter * 7}px Georgia, serif`; c.fillText(j === 6 ? word[i] : '?', 402, 175.4); if (letter > .02) { c.globalCompositeOperation = 'lighter'; haze(c, 402, 175, 34, C.gold, letter); }
  };
}

/* ── 04 旋轉太空站：左邊看它轉，右邊跟著站一起轉，所以換成窗外的星空在轉。角速度就是圖上那個轉速 ── */
export function wheel(F, svg) {
  const under = F.layer(svg, { under: true }), L = F.layer(svg), turn = svg.querySelector('[data-turn]'), input = F.el.querySelector('input'), R = rng(9), sky = Array.from({ length: 420 }, () => [Math.sqrt(R()) * 330, R() * TAU, .3 + R() ** 4 * 1.5, R()]), motes = Array.from({ length: 40 }, () => ({ h: R() * 1.7, x: R(), v: 0 })), body = new Path2D(); F.gap = 0;
  body.arc(317, 76, 14, 0, TAU); body.addPath(new Path2D('M-2 57H22L30 94L22 96L19 79V141H12L10 105L7 141H-2V79L-5 96L-12 94Z'), new DOMMatrix([1, 0, 0, 1, 307, 36]));
  F.css(svg.querySelector('g[fill="#e2f1fa"]'), { opacity: 0 });
  let base = 0, last = 0, t = 0, ang = 0;
  const cx = 317, cy = 92;
  return (dt) => {
    t += dt; const rad = +input.value, now = shift(turn); if (now < last - .001) base += last; last = now; ang = base + now; F.css(turn, { transform: `rotate(${ang.toFixed(3)}deg)`, transformOrigin: '0 0' });
    const w = Math.sqrt(9.80665 / rad), a = ang * TAU / 360, c = under.begin();
    // 左邊：站外的星空不動
    c.save(); c.beginPath(); c.rect(-60, -10, 288, 240); c.clip(); for (const [r, q, s, k] of sky) { const x = 122 + r * Math.cos(q), y = 105 + r * Math.sin(q); star(c, x, y, s * 2.2, k < .2 ? C.gold : C.white, .35 + .5 * k); } haze(c, 122, 105, 150, C.deep, .32); c.restore();
    // 右邊：站裡的人看出去，星空反著轉
    c.save(); c.beginPath(); c.roundRect(236, 5, 196, 174, 26); c.clip(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const g = c.createLinearGradient(236, 5, 432, 179); g.addColorStop(0, '#081226'); g.addColorStop(1, '#03060e'); c.fillStyle = g; c.fillRect(230, 0, 210, 190); c.globalCompositeOperation = 'lighter'; haze(c, 372, 40, 120, C.violet, .3); haze(c, 262, 150, 110, C.deep, .4);
    const len = Math.min(w * .055, .11); for (const [r, q, s, k] of sky) { const rr = r * .52, e = q - a; if (len * rr > 1.2) { c.globalAlpha = .28 + .5 * k; c.lineWidth = s; c.strokeStyle = `rgb(${k < .2 ? C.gold : C.white})`; c.beginPath(); c.arc(cx, cy, rr, e, e + len); c.stroke(); } else star(c, cx + rr * Math.cos(e), cy + rr * Math.sin(e), s * 2, k < .2 ? C.gold : C.white, .4 + .55 * k); }
    c.restore(); c.globalCompositeOperation = 'lighter'; const win = new Path2D(); win.roundRect(236, 5, 196, 174, 26); beam(c, win, C.blue, 1.1, .55);
    // 上面一層：站上的燈、腳重頭輕
    const o = L.begin(); for (let i = 0; i < 24; i++) { const e = a + (i + .5) / 24 * TAU, x = 122 + 88 * Math.cos(e), y = 105 + 88 * Math.sin(e); star(o, x, y, 7, i % 3 ? C.gold : C.ice, .62 + .25 * Math.sin(t * 1.4 + i * 2)); } haze(o, 122, 105, 34, C.blue, .8);
    const fa = a + TAU / 4; star(o, 122 + 92 * Math.cos(fa), 105 + 92 * Math.sin(fa), 17, C.gold, .95);
    for (const m of motes) { const pull = (rad - m.h) / rad; m.v += pull * 1.25 * dt; m.h -= m.v * dt; if (m.h < 0) { m.h = 1.7; m.v = 0; m.x = R(); } const y = 179 - m.h / 1.7 * 117, x = 250 + m.x * 38; o.globalAlpha = .8 * pull * smooth(1.7, 1.5, m.h); o.strokeStyle = `rgb(${C.gold})`; o.lineWidth = 1.5; o.beginPath(); o.moveTo(x, y); o.lineTo(x, y - 3 - m.v * 13); o.stroke(); }
    const head = Math.max(0, (rad - 1.7) / rad); const glow = o.createLinearGradient(0, 179, 0, 62); for (let i = 0; i <= 6; i++) glow.addColorStop(i / 6, `rgba(${C.gold},${(.92 * lerp(1, head, i / 6) ** 2.4).toFixed(3)})`); o.globalAlpha = 1; o.fillStyle = glow; o.fill(body); haze(o, 317, 172, 46, C.gold, .7); haze(o, 374, 62, 34, C.gold, head * .8); haze(o, 374, 173, 34, C.gold, .8);
  };
}

/* ── 05 切片：球穿過發光的紙面，碰到的那一圈最亮，紙面跟著起漣漪 ── */
export function slice(F, svg) {
  const under = F.layer(svg, { under: true }), L = F.layer(svg), orb = svg.querySelector('[data-orb]'), cut = svg.querySelector('[data-cut]'), disc = svg.querySelector('[data-disc]'), rip = []; F.gap = 1.1;
  const sheet = new Path2D('M10 158L51 94H217L176 158Z'), page = new Path2D('M249 44H417V208H249Z'); let y = num(orb, 'cy'), t = 0, next = 0, was = 0, R = rng(3), dust = Array.from({ length: 70 }, () => [R(), R(), R()]);
  // 紙面座標（u 左右、v 前後）換成左圖的位置
  const on = (u, v) => [113.5 + u * 83 - v * 20.5, 126 + v * 32];
  return (dt) => {
    t += dt; y = near(y, num(orb, 'cy'), 24, dt); const z = (126 - y) / 52, r = Math.sqrt(Math.max(0, 1 - z * z)), c = under.begin();
    for (const [a, b, k] of dust) { const q = (a + t * .012 * (.4 + k)) % 1; star(c, q * 440, b * 252, 1 + k * 1.6, C.blue, .22 + .3 * k); }
    haze(c, 115, y, 104, C.gold, .55); haze(c, 333, 126, 128, C.deep, .42);
    const o = L.begin(); beam(o, sheet, C.blue, 1.3, .8); beam(o, page, C.blue, 1.1, .5);
    // 球面的亮邊
    haze(o, 97, y - 19, 26, C.white, .5);
    if (r > .02 && was <= .02) next = 0; was = r; next -= dt; if (r > .02 && next <= 0 && dt) { rip.push({ r, k: 0 }); next = .42; }
    o.save(); o.clip(sheet); for (const w of rip) { w.k += dt * .62; const s = w.r + w.k * 1.1, a = (1 - w.k) * .7; if (a <= 0) continue; const p = new Path2D(); p.ellipse(115, 126, 52 * s, 15 * s, 0, 0, TAU); beam(o, p, C.ice, .9, a); } o.restore();
    o.save(); o.clip(page); for (const w of rip) { const s = w.r + w.k * 1.1, a = (1 - w.k) * .55; if (a <= 0) continue; const p = new Path2D(); p.arc(333, 126, 65 * s, 0, TAU); beam(o, p, C.ice, .9, a); } o.restore(); while (rip.length && rip[0].k >= 1) rip.shift();
    if (r > .02) {
      const e = new Path2D(), d = new Path2D(); e.ellipse(115, 126, Math.max(num(cut, 'rx'), 1.5), Math.max(num(cut, 'ry'), 1), 0, 0, TAU); d.arc(333, 126, Math.max(num(disc, 'r'), 1.5), 0, TAU); beam(o, e, C.gold, 2.4, 1); beam(o, d, C.gold, 2.2, .95);
      const p = new Path2D('M205 126H249'); flow(o, p, C.gold, 2.2, 11, t * 34, .95); haze(o, 333, 126, 65 * r + 26, C.amber, .4); if (r < .3) { star(o, 333, 126, 24, C.gold, 1 - r / .3); star(o, ...on(.018, 0), 20, C.gold, 1 - r / .3); }
    }
  };
}

/* ── 06 四十四年的照片：船拖著光走，照片是一顆用光速回頭的亮點 ── */
export function flight(F, svg) {
  const under = F.layer(svg, { under: true }), L = F.layer(svg), ship = svg.querySelector('[data-ship]'), mail = svg.querySelector('[data-mail]'), ans = svg.querySelector('[data-answer]'), R = rng(21), sky = Array.from({ length: 300 }, () => [R() * 480 - 20, R() * 200 - 6, .4 + R() ** 5 * 1.9, R()]), puff = []; F.gap = 4;
  F.css(svg.querySelector('g[fill="#e2f1fa"]'), { opacity: 0 }); let t = 0, sx = shift(ship), mx = shift(mail), ax = shift(ans), boom = 0, got = 0, went = sx;
  const tail = (c, x, y, len, dir, rgb, w, a) => { const n = 26; for (let i = 0; i < n; i++) { const k = i / n; star(c, x - dir * k * len, y, w * (1 - k * .8), rgb, a * (1 - k) ** 1.7); } };
  return (dt) => {
    t += dt; const s0 = shift(ship), m0 = shift(mail), a0 = shift(ans), shown = (n) => +(n.getAttribute('opacity') ?? 1) > .5; if (s0 > 378 && went <= 378) boom = 1; if (m0 < 56 && mx >= 56 && shown(mail)) got = 1; went = s0; sx = near(sx, s0, 26, dt); mx = Math.abs(mx - m0) > 90 ? m0 : near(mx, m0, 30, dt); ax = Math.abs(ax - a0) > 90 ? a0 : near(ax, a0, 30, dt); boom = Math.max(0, boom - dt * .7); got = Math.max(0, got - dt * .7);
    const c = under.begin(); for (const [x, y, s, k] of sky) star(c, x, y, s * 2, k < .18 ? C.gold : k > .8 ? C.blue : C.white, .3 + .5 * k * (.7 + .3 * Math.sin(t * (1 + k) + k * 40)));
    haze(c, 210, 40, 190, C.violet, .20); haze(c, 330, 160, 170, C.deep, .26); haze(c, 31, 94, 58, C.blue, .95 + got); haze(c, 405, 94, 64, C.amber, .85 + boom);
    const o = L.begin(); const moving = s0 > 56 && s0 < 378.5;
    // 船：引擎的火、拖在後面的光
    const wake = new Path2D(`M55 70H${sx.toFixed(1)}`); beam(o, wake, C.amber, 1.4, .8); flow(o, wake, C.gold, 1.6, 9, t * -30, moving ? .8 : .25); if (moving) { tail(o, sx - 9, 70, 76, 1, C.amber, 13, .7); star(o, sx - 11, 70, 15 + 3 * Math.sin(t * 38), C.gold, 1); if (dt) for (let i = 0; i < 2; i++) puff.push({ x: sx - 11, y: 70, a: 1, u: -30 - R() * 40, v: (R() - .5) * 17 }); }
    for (const p of puff) { p.x += p.u * dt; p.y += p.v * dt; p.a -= dt * 1.25; star(o, p.x, p.y, 3.4, C.amber, p.a * .8); } while (puff.length && puff[0].a <= 0) puff.shift();
    if (shown(mail)) { const p = new Path2D(`M379 94H${mx.toFixed(1)}`); beam(o, p, C.blue, 1.2, .55); if (mx > 56) tail(o, mx, 94, 120, -1, C.blue, 15, .8); haze(o, mx, 94, 32, C.ice, .85 + .3 * Math.sin(t * 5)); }
    if (shown(ans)) { const p = new Path2D(`M55 118H${ax.toFixed(1)}`); beam(o, p, C.gold, 1.2, .5); if (ax < 378) tail(o, ax, 118, 120, 1, C.gold, 14, .75); haze(o, ax, 118, 32, C.gold, .8); }
    for (const [k, x, y, rgb] of [[boom, 405, 94, C.gold], [got, 31, 94, C.ice]]) if (k > .01) { const q = 1 - k, p = new Path2D(); p.arc(x, y, 26 + q * 60, 0, TAU); beam(o, p, rgb, 1.6, k); star(o, x, y, 60 * k + 10, rgb, k); }
  };
}
