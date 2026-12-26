/* 十一張資料圖與示意圖。數值一律從原本的 SVG 讀，不另外抄一份，所以動畫和圖不會對不起來。 */
import { C, TAU, beam, clamp, flow, haze, lerp, line, near, num, points, rng, smooth, star } from './figs-kit.js';

const all = (n, s) => [...n.querySelectorAll(s)], out3 = (k) => 1 - (1 - clamp(k)) ** 3, FONT = '"Noto Sans TC","Microsoft JhengHei UI","Microsoft JhengHei","PingFang TC",sans-serif';

/* ── 星系旋轉：把 43 個測點放回星系。藍點照觀測速率、金點照預測速率，同時出發 ── */
export function orbit(F, svg) {
  const wide = F.el.clientWidth > 700, w = wide ? 520 : 340, h = wide ? 380 : 262, P = F.layer(F.el.querySelector('svg'), { panel: { w, h, name: 'uf-disc' } }); F.stage = P.node;
  const cap = F.add('p', 'uf-cap', '把 43 個測點放回星系，斜斜地看。藍點照觀測速率轉，金點照預測速率轉，尾巴愈長，轉得愈快。模擬經過 <b>0.0</b> 億年。', P.node), clock = cap.querySelector('b');
  const obs = all(svg, 'g[fill="#125b81"] circle').map((n) => [num(n, 'cx'), num(n, 'cy')]), fit = svg.querySelector('[data-fit]').points, base = +svg.dataset.base, per = svg.dataset.rise / svg.dataset.max, sx = (obs[42][0] - obs[19][0]) / (44.08 - 6.43), x0 = obs[42][0] - 44.08 * sx;
  const r = obs.map(([x]) => (x - x0) / sx), v = obs.map(([, y]) => (base - y) / per), GYR = 1.0227, S = (w * .445) / 44.08, K = wide ? .54 : .52, cx = w / 2, cy = h * .5;
  const speed = (q) => { let i = r.findIndex((x) => x >= q); if (i < 0) return v[42]; if (!i) return v[0] * q / r[0]; return lerp(v[i - 1], v[i], (q - r[i - 1]) / (r[i] - r[i - 1])); };
  const R = rng(44), dust = Array.from({ length: F.low ? 620 : 1700 }, () => { const q = Math.min(-Math.log(1 - R() * .985) * 9.5 + .4, 45), a = R() * TAU; return { q, a, o: speed(q) / q * GYR, s: 1 + R() ** 4 * 3.2, c: q < 7 ? C.gold : R() < .3 ? C.violet : C.blue, k: .26 + .5 * R() }; });
  let T = 0, blue = r.map(() => 0), gold = r.map(() => 0); const A0 = -.5, at = (q, a) => [cx + q * S * Math.cos(a), cy + q * S * K * Math.sin(a)];
  return (dt, k) => {
    const go = k > 0 ? dt : 0, d = go * .05; T += d; if (T > .62) { T = 0; blue.fill(0); gold.fill(0); }
    r.forEach((q, i) => { blue[i] += v[i] / q * GYR * d; gold[i] += (base - fit.getItem(i).y) / per / q * GYR * d; });
    const c = P.begin(), show = smooth(0, 1.2, k), life = show * smooth(0, .03, T) * smooth(.62, .585, T);
    c.save(); c.translate(cx, cy); c.scale(1, K); haze(c, 0, 0, w * .54, C.deep, .8 * show); haze(c, 0, 0, w * .34, C.violet, .45 * show); c.restore(); haze(c, cx, cy, w * .13, C.amber, .9 * show); haze(c, cx, cy, w * .06, C.gold, .8 * show);
    for (const s of dust) { s.a += s.o * d; const [x, y] = at(s.q, A0 + s.a); star(c, x, y, s.s * (1 + .3 * Math.sin(A0 + s.a)), s.c, s.k * show); }
    for (const [i, name] of [[19, '內圈'], [42, '外圈']]) { const p = new Path2D(); p.ellipse(cx, cy, r[i] * S, r[i] * S * K, 0, 0, TAU); c.setLineDash([3, 5]); c.globalAlpha = .42 * show; c.lineWidth = 1; c.strokeStyle = `rgb(${C.white})`; c.stroke(p); c.setLineDash([]); if (i === 42) { c.globalAlpha = .85 * show; c.fillStyle = `rgb(${C.white})`; c.font = `600 ${wide ? 14 : 12}px ${FONT}`; c.textAlign = 'center'; c.fillText(name, cx, cy - r[i] * S * K - 7); } }
    // 尾巴的長度就是速率
    for (const [ang, rgb, sp] of [[gold, C.gold, (i) => (base - fit.getItem(i).y) / per], [blue, C.blue, (i) => v[i]]]) r.forEach((q, i) => {
      const len = Math.min(sp(i) * .062 / q, 2.4), a = A0 + ang[i], big = i === 19 || i === 42, n = big ? 16 : 7;
      c.strokeStyle = `rgb(${rgb})`; c.lineCap = 'round'; for (let j = 0; j < n; j++) { const e = a - len * j / n; c.globalAlpha = life * (big ? .9 : .5) * (1 - j / n) ** 1.5; c.lineWidth = (big ? 3 : 1.5) * (1 - j / n * .7); c.beginPath(); c.ellipse(cx, cy, q * S, q * S * K, 0, e - len / n, e); c.stroke(); }
      const [x, y] = at(q, a); star(c, x, y, big ? 12 : 4.6, rgb, life * (big ? 1 : .85));
    });
    const y = (T * 10).toFixed(1); if (clock.textContent !== y) clock.textContent = y;
  };
}

/* ── 星盤傾斜：每顆星都用同樣的速率繞，顏色只看它朝我們靠近還是遠離 ── */
export function tilt(F, svg) {
  const L = F.layer(svg), rings = all(svg, 'ellipse'), discs = rings.filter((e) => num(e, 'rx') > 70), R = rng(73), texts = all(svg, 'text'), bars = all(svg, 'line[stroke="#e5a300"]'), knobs = all(svg, 'circle[fill="#855500"]'), tone = (k) => { const a = k > 0 ? [255, 186, 66] : [64, 164, 255], m = Math.min(1, Math.abs(k) * 1.5); return [240, 246, 255].map((x, i) => Math.round(lerp(x, a[i], m))).join(','); }, tones = Array.from({ length: 13 }, (_, i) => tone((i - 6) / 6));
  const set = discs.map((e, i) => ({ x: num(e, 'cx'), y: num(e, 'cy'), r: num(e, 'rx'), inc: [0, 30, 73][i] * TAU / 360, stars: Array.from({ length: F.low ? 150 : 270 }, () => ({ q: .07 + .93 * Math.sqrt(R()), a: R() * TAU, s: 1.9 + R() ** 3 * 3.6, k: .5 + .5 * R() })) }));
  return (dt, k) => {
    const c = L.begin(), e = smooth(.3, 2.1, k), late = smooth(1.7, 2.5, k);
    rings.forEach((n) => { const d = set.find((q) => Math.abs(q.x - num(n, 'cx')) < 1 && Math.abs(q.y - num(n, 'cy')) < 1); F.css(n, { transformOrigin: `${d.x}px ${d.y}px`, transform: `scaleY(${(Math.cos(d.inc * e) / Math.cos(d.inc)).toFixed(4)})`, vectorEffect: 'non-scaling-stroke' }); });
    texts.forEach((n) => { if (n.getAttribute('fill') === '#855500') F.css(n, { opacity: late }); }); bars.forEach((n) => F.css(n, { transformOrigin: `${num(n, 'x1')}px 0`, transform: `scaleX(${late})` })); knobs.forEach((n) => { const x0 = Math.min(...all(svg, 'line[stroke="#e0dbcc"]').filter((b) => num(b, 'y1') === num(n, 'cy') && num(b, 'x1') <= num(n, 'cx') + 1).map((b) => num(n, 'cx') - num(b, 'x1'))); F.css(n, { transform: `translateX(${(-x0 * (1 - late)).toFixed(1)}px)` }); });
    for (const d of set) {
      const inc = d.inc * e, ci = Math.cos(inc), si = Math.sin(inc); haze(c, d.x, d.y, d.r * .62, C.gold, .30); haze(c, d.x + d.r * .55, d.y, d.r * .8, C.amber, .5 * si); haze(c, d.x - d.r * .55, d.y, d.r * .8, C.deep, .6 * si);
      for (const s of d.stars) { s.a += dt * 40 / (s.q * d.r); const x = Math.cos(s.a), y = Math.sin(s.a), los = x * si; star(c, d.x + x * s.q * d.r, d.y + y * s.q * d.r * ci, s.s * (1 + .5 * y * si), tones[Math.round(los * 6) + 6], s.k * (1 + .35 * y * si)); }
      haze(c, d.x, d.y, 15, C.white, .9); const w = new Path2D(`M${d.x - d.r - 6} ${d.y}H${d.x + d.r + 6}`); c.globalAlpha = .25; c.lineWidth = 1; c.strokeStyle = `rgb(${C.white})`; c.stroke(w); star(c, d.x + d.r, d.y, 13, si > .1 ? C.gold : C.white, .8); star(c, d.x - d.r, d.y, 13, si > .1 ? C.blue : C.white, .8);
    }
  };
}

/* ── 68 個星系裡能比的 44 個：從一座旋臂裡一顆顆飛到自己的位置 ── */
export function paired(F, svg) {
  const L = F.layer(svg), dots = all(svg, '[data-star]'), focus = all(svg, '[data-mark="focus"]'), pos = dots.map((n) => [num(n, 'cx'), num(n, 'cy')]), axis = all(svg, 'line').map((n) => [num(n, 'x1'), num(n, 'y1'), num(n, 'x2'), num(n, 'y2')]), X0 = Math.min(...axis.map((a) => a[0])), Y0 = Math.max(...axis.map((a) => a[1])), X1 = Math.max(...axis.map((a) => a[2])), Y1 = Math.min(...axis.map((a) => a[1])), mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2, eq = new Path2D(`M${X0} ${Y0}L${X1} ${Y1}`);
  let t = 0, fx = num(focus[0], 'cx'), fy = num(focus[0], 'cy'), ping = 0; const trail = [];
  const spiral = (i, k) => { const a = i * .42 + t * 1.5, q = (14 + i * 2.6) * (1 - .15 * k); return [mx + Math.cos(a) * q, my + Math.sin(a) * q * .62]; };
  return (dt, k) => {
    t += dt; const c = L.begin(), end = .7 + dots.length * .045 + 1.15; flow(c, eq, C.white, 1.5, 24, t * 26, .55);
    if (k < end) haze(c, mx, my, 90, C.gold, .7 * smooth(end * .75, .2, k));
    dots.forEach((n, i) => {
      const s = (k - .7 - i * .045) / 1.15; if (s >= 1) { F.css(n, { opacity: '' }); const late = clamp(1 - (s - 1) * 1.4); if (late) star(c, ...pos[i], 9 + late * 15, C.white, late); star(c, ...pos[i], 9, C.blue, .42 + .22 * Math.sin(t * 1.7 + i * 1.9)); return; }
      F.css(n, { opacity: 0 }); for (let j = 0; j < 9; j++) { const q = out3(s - j * .022), a = spiral(i, q); star(c, lerp(a[0], pos[i][0], q), lerp(a[1], pos[i][1], q), 8 - j * .7, j ? C.blue : C.white, (1 - j / 9) * smooth(0, .5, k)); if (s <= 0) break; }
    });
    const gx = num(focus[0], 'cx'), gy = num(focus[0], 'cy'), on = smooth(end - .6, end, k); focus.forEach((n) => F.css(n, { opacity: on })); if (Math.hypot(gx - fx, gy - fy) > 3) trail.push([fx, fy, 1]); fx = near(fx, gx, 9, dt); fy = near(fy, gy, 9, dt); ping = (ping + dt * .55) % 1;
    for (const p of trail) { p[2] -= dt * 1.7; star(c, p[0], p[1], 15, C.gold, p[2] * .5); } while (trail.length && trail[0][2] <= 0) trail.shift();
    c.setLineDash([3, 5]); c.globalAlpha = .7 * on; c.strokeStyle = `rgb(${C.gold})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X0, fy); c.lineTo(fx - 11, fy); c.moveTo(fx, fy + 11); c.lineTo(fx, Y0); c.stroke(); c.setLineDash([]);
    star(c, fx, fy, 24, C.gold, .95 * on); const p = new Path2D(); p.arc(fx, fy, 10 + ping * 30, 0, TAU); beam(c, p, C.gold, 1.4, (1 - ping) * .8 * on);
  };
}

/* ── 核融合能量帳：電變成光、光打出能量、能量再變回電。每一關漏掉多少，就散掉多少 ── */
export function budget(F, svg) {
  const L = F.layer(svg), bars = ['supply', 'light', 'yield', 'return'].map((k) => svg.querySelector(`[data-mark="bar-${k}"]`)), nums = ['supply', 'light', 'yield', 'return'].map((k) => svg.querySelector(`[data-mark="n-${k}"]`)), base = +bars[0].dataset.base, unit = bars[0].dataset.span / 220, ys = bars.map((b) => num(b, 'y1')), gap = ys[1] - ys[0], tall = gap > 90, R = rng(41), hot = []; let t = 0;
  const x100 = base + 100 * unit, mark = tall ? new Path2D(ys.map((y) => `M${x100} ${y - 14}V${y + 14}`).join('')) : new Path2D(`M${x100} 69V335`);
  const pipe = (x, i) => { const y = ys[i], a = tall ? 28 : gap / 2, q = tall ? 9 : 11, l = base - (tall ? 9 : 12); return new Path2D(`M${x} ${y}h4q${q} 0 ${q} ${q}V${y + a - q}q0 ${q} ${-q} ${q}H${l + q}q${-q} 0 ${-q} ${q}V${ys[i + 1] - q}q0 ${q} ${q} ${q}H${base}`); };
  return (dt, k) => {
    t += dt; const c = L.begin(), xs = bars.map((b) => num(b, 'x2')), val = xs.map((x) => (x - base) / unit), e = [0, 1, 2, 3].map((i) => out3((k - .25 - i * 1.05) / .8)), rgb = [C.blue, C.ice, C.amber, C.gold], even = val[3] >= 100;
    bars.forEach((b, i) => { F.css(b, { transformOrigin: `${base}px 0`, transform: `scaleX(${e[i]})` }); F.css(nums[i], { opacity: smooth(.6, 1, e[i]) }); const x = lerp(base, xs[i], e[i]); if (x - base < 2) return; c.save(); c.beginPath(); c.rect(base, ys[i] - 9.5, x - base, 19); c.clip(); for (const [o, s] of [[-5, 74], [0, 96], [5, 62]]) flow(c, new Path2D(`M${base} ${ys[i] + o}H${x}`), i ? C.white : C.ice, 2, 17, t * s + o * 7, .85); c.restore(); haze(c, x, ys[i], 26, rgb[i], .95); const p = new Path2D(`M${x} ${ys[i] - 9}v18`); beam(c, p, rgb[i], 2, .95); });
    // 兩關之間的光：粗細就是傳下去的量
    [val[1], val[1], val[3]].forEach((n, i) => { const on = smooth(.9, 1, e[i]) * smooth(0, .25, e[i + 1] + (k > .25 + i * 1.05 + .8 ? .25 : 0)); if (!on || n < .2) return; const p = pipe(xs[i], i), w = .7 + n * .042; beam(c, p, i === 1 ? C.ice : i ? C.gold : C.blue, w, .62 * on); flow(c, p, C.white, w + .7, 15, t * 92, .9 * on); });
    // 沒傳下去的，變成熱散掉
    if (dt) { for (const [i, lost] of [[0, val[0] - val[1]], [2, val[2] - val[3]]]) if (e[i] > .95 && R() < Math.max(lost, 0) * dt * .75) hot.push({ x: xs[i] + R() * 5, y: ys[i] + (R() - .5) * 16, u: 13 + R() * 34, v: (R() - .5) * 26, a: 1, s: 2.5 + R() * 4 }); }
    if (e[2] > .03) star(c, base + 3, ys[2], 20 + 7 * Math.sin(t * 9) + 40 * (1 - e[2]), C.amber, .9);
    for (const p of hot) { p.x += p.u * dt; p.y += p.v * dt - 9 * dt; p.a -= dt * .85; star(c, p.x, p.y, p.s, C.red, p.a * .75); } while (hot.length && hot[0].a <= 0) hot.shift();
    beam(c, mark, even ? C.gold : C.white, even ? 2.2 : 1, even ? .75 + .25 * Math.sin(t * 5) : .35); if (even) haze(c, xs[3], ys[3], 60, C.gold, .8);
  };
}

/* ── AI 設計流程：三張卡依序亮。中間那張一直在試不同的曲線 ── */
export function design(F, svg) {
  const L = F.layer(svg), cards = all(svg, ':scope > g').map((g) => { const r = g.querySelector('rect'), i = g.querySelector('g'), a = g.querySelector(':scope > path'), [, ix, iy] = i.getAttribute('transform').match(/\(([\d.]+) ([\d.]+)/).map(Number); return { g, x: num(r, 'x'), y: num(r, 'y'), w: num(r, 'width'), h: num(r, 'height'), ix, iy, arrow: a && a.getAttribute('d').match(/M([\d.]+) ([\d.]+)([hv])([\d.]+)/) }; }), R = rng(8); let t = 0, tries = [], n = 0;
  const frame = (q) => { const p = new Path2D(); p.roundRect(q.x, q.y, q.w, q.h, 14); return p; };
  return (dt, k) => {
    t += dt; const c = L.begin(), cyc = Math.max(0, k - 1.9) % 7.2, on = [smooth(0, .3, cyc) * smooth(2.1, 1.7, cyc), smooth(1.9, 2.3, cyc) * smooth(5.1, 4.7, cyc), smooth(4.9, 5.3, cyc) * smooth(7.2, 6.9, cyc)];
    cards.forEach((q, i) => {
      const e = out3((k - .15 - i * .5) / .7); F.css(q.g, { opacity: e, transform: `translateY(${((1 - e) * 16).toFixed(1)}px)` }); const a = Math.max(on[i], clamp(1 - Math.abs(k - .5 - i * .5) * 2) * .8); if (e < .5) return;
      const p = frame(q), rgb = i === 1 ? C.gold : C.blue; beam(c, p, rgb, 1.6, a); c.save(); c.clip(p); haze(c, q.x + q.w / 2, q.y + q.h / 2, q.w * .62, rgb, a * .5); c.restore();
      // 一道光繞著卡片邊緣走
      if (a > .05) { const len = 2 * (q.w + q.h) - 24; c.setLineDash([26, len - 26]); c.lineDashOffset = -t * 240; beam(c, p, C.white, 1.6, a * .8); c.setLineDash([]); }
      if (i === 0 && a > .05) { const s = (t * .5) % 1, x = q.ix - 20 + 36 * s, y = q.iy + 12 - 22 * Math.sin(s * Math.PI); star(c, x, y, 11, C.gold, a); haze(c, q.ix, q.iy, 40, C.blue, a * .7); }
      if (i === 1 && a > .05) {
        if (dt) { n += dt * 34; while (n > 1) { n--; const m = R() * 6, f = 1 + R() * 2; tries.push({ a: 1, p: line(Array.from({ length: 15 }, (_, j) => [q.ix - 28 + j * 4, q.iy + 9 - j * 1.45 - Math.sin(j / 14 * Math.PI * f + m) * (3 + R() * 1.5) * (1 - j / 26)])) }); } }
        for (const z of tries) { z.a -= dt * 2.1; c.globalAlpha = Math.max(0, z.a) * a * .8; c.lineWidth = .8; c.strokeStyle = `rgb(${C.ice})`; c.stroke(z.p); } tries = tries.filter((z) => z.a > 0); haze(c, q.ix, q.iy, 46, C.gold, a * .7);
      }
      if (i === 2 && a > .05) { const s = (t * .8) % 1, z = new Path2D(); z.arc(q.ix, q.iy, 34 - 28 * s, 0, TAU); beam(c, z, C.ice, 1.4, a * s); star(c, q.ix, q.iy, 12 + 12 * a, C.white, a); }
      if (q.arrow) { const [, x, y, dir, l] = q.arrow, s = clamp((cyc - [1.7, 4.7][i]) / .55), h = dir === 'h'; if (s > 0 && s < 1) for (let j = 0; j < 7; j++) { const d = lerp(-14, +l + 16, s) - j * 5; star(c, +x + (h ? d : 0), +y + (h ? 0 : d), 11 - j, C.gold, 1 - j / 7); } }
    });
  };
}

/* ── 兩張 0/1 對照表：一格一格打出來，最後只有第一列最後一格不一樣 ── */
export function bits(F, el) {
  const rows = all(el, 'tbody tr'), half = rows.length / 2, marks = all(el, 'mark'), cells = []; rows.forEach((tr, i) => { const r = i % half; [...tr.querySelector('td').children].forEach((n, j) => cells.push([n, .25 + r * .42 + j * .055, 0])); cells.push([tr.querySelector('th'), .25 + r * .42 + .40, 1]); }); let done = 0;
  return (dt, k) => {
    if (done) return; let left = 0;
    for (const [n, at, big] of cells) { const s = clamp((k - at) / .5); if (s < 1) left++; F.css(n, s >= 1 ? { opacity: '', textShadow: '' } : { opacity: s ? 1 : 0, textShadow: `0 0 ${(1 - s) * 18}px rgb(${big ? C.gold : C.blue}),0 0 ${(1 - s) * 5}px #fff` }); }
    if (!left && k > .1) { done = 1; if (!F.calm) marks.forEach((n) => n.animate([{ boxShadow: '0 0 0 0 rgba(255,200,97,0)', transform: 'scale(1)' }, { boxShadow: '0 0 26px 7px rgba(255,200,97,.95)', transform: 'scale(1.7)' }, { boxShadow: '0 0 0 0 rgba(255,200,97,0)', transform: 'scale(1)' }], { duration: 1000, iterations: 3, easing: 'ease-in-out' })); marks.forEach((n) => F.css(n, { display: 'inline-block' })); }
  };
}

/* ── 距離加倍：同樣 64 顆光，原來擠在一格，散開以後平分到 4 格或 8 格 ── */
export function spread(F, svg) {
  const L = F.layer(svg), flat = all(svg, 'rect').map((n) => ({ n, x: num(n, 'x') + 32.5, y: num(n, 'y') + 32.5, g: n.getAttribute('fill') === '#e5a300', cube: 0 })), cubes = all(svg, 'g[transform]').map((n) => { const [, x, y] = n.getAttribute('transform').match(/\(([\d.]+) ([\d.]+)/).map(Number); return { n, x: x + 22, y: y + 13, g: n.getAttribute('stroke') === '#855500', cube: 1 }; }), R = rng(64), sums = all(svg, 'text[fill="#855500"]'); let t = 0;
  const sets = [flat, cubes].map((cells) => { const home = cells.find((q) => q.g); return { cells, home, light: Array.from({ length: 64 }, (_, i) => { const q = cells[i % cells.length], w = () => { if (!q.cube) return [(R() - .5) * 52, (R() - .5) * 52]; for (;;) { const x = (R() - .5) * 40, y = (R() - .5) * 46; if (Math.abs(y) < 23 - Math.abs(x) * .52) return [x, y]; } }; return { q, a: w(), b: w(), d: R() * .7, s: 3.2 + R() * 3, w: R() * TAU }; }) }; });
  return (dt, k) => {
    t += dt; const c = L.begin(), cyc = Math.max(0, k - .4) % 8.2, go = (d) => smooth(1.5 + d, 2.7 + d, cyc) * smooth(8.1, 7.3, cyc);
    sets.forEach(({ cells, home, light }) => {
      const open = go(.35); F.css(home.n, { fillOpacity: lerp(.85, .30, open).toFixed(3) }); cells.forEach((q) => { if (!q.g) F.css(q.n, { opacity: lerp(.22, 1, open).toFixed(3) }); }); haze(c, home.x, home.y, 70, C.gold, .95 * (1 - open)); cells.forEach((q) => haze(c, q.x, q.y, 46, C.blue, .34 * open));
      const pulse = clamp((cyc - 1.5) / 1.3); if (pulse > 0 && pulse < 1) { const p = new Path2D(); p.arc(home.x, home.y, 20 + pulse * 130, 0, TAU); beam(c, p, C.gold, 1.4, (1 - pulse) * .6); }
      for (const s of light) { const g = go(s.d), arc = Math.sin(g * Math.PI) * 14, x = lerp(home.x + s.a[0], s.q.x + s.b[0], g) + Math.cos(t * 1.7 + s.w) * 1.6, y = lerp(home.y + s.a[1], s.q.y + s.b[1], g) + Math.sin(t * 1.4 + s.w) * 1.6 - arc; star(c, x, y, s.s, g > .5 && !s.q.g ? C.ice : C.gold, .95); }
    });
    sums.forEach((n) => F.css(n, { opacity: k < 3.2 ? smooth(2.4, 3.2, k) : '' }));
  };
}

/* ── 台北與火星：兩封信同時亮起，飄出一模一樣的光點；過了窗台，一邊變成雨，一邊變成沙 ── */
export function twins(F, img) {
  const L = F.layer(img, { w: 1672 }), R = rng(101), rain = Array.from({ length: F.low ? 90 : 190 }, () => ({ x: R() * 900, y: R() * 1000, v: 1100 + R() * 1200, l: 22 + R() * 46, a: .14 + R() * .34 })), drops = Array.from({ length: 34 }, () => ({ x: 182 + R() * 646, y: R() * 640, v: 0, s: 2.6 + R() * 3.6, w: R() * 4 })), lamps = [[291, 456], [328, 456], [272, 514], [303, 514], [328, 514], [742, 571], [777, 571], [290, 604], [325, 604], [553, 637], [528, 377], [50, 490], [445, 507], [767, 408], [767, 447]].map(([x, y]) => [x, y, R() * TAU, .5 + R() * 2]), dust = Array.from({ length: F.low ? 70 : 150 }, () => ({ x: 930 + R() * 720, y: 300 + R() * 340, v: 30 + R() * 120, s: 1.5 + R() ** 3 * 6, a: .15 + R() * .4 })), motes = Array.from({ length: 34 }, () => ({ x: (R() - .5) * 330, d: R() * 1.6, w: R() * TAU, s: 5 + R() * 9, top: 330 + R() * 210 }));
  const left = new Path2D('M178 0H833V655H178ZM0 0H92V232H0ZM0 285H92V640H0Z'), right = new Path2D(); right.roundRect(932, 13, 710, 634, 128); let t = 0, bolt = -1;
  return (dt, k) => {
    t += dt; const c = L.begin(), show = smooth(0, 1.2, k), cyc = Math.max(0, k - .6) % 7, beat = smooth(0, .5, cyc) * smooth(2.4, 1.1, cyc);
    c.save(); c.clip(left); if (dt && R() < dt / 9) bolt = 1; if (bolt > 0) { c.globalAlpha = bolt * .20; c.fillStyle = `rgb(${C.ice})`; c.fillRect(0, 0, 833, 655); haze(c, 420, 120, 420, C.ice, bolt * .7); bolt -= dt * 1.5; }
    for (const [x, y, p, s] of lamps) haze(c, x, y, 44 + 8 * Math.sin(t * s + p), C.gold, show * (.36 + .16 * Math.sin(t * s * 1.7 + p))); haze(c, 633, 110, 90, C.gold, .5 * show);
    c.lineCap = 'round'; c.strokeStyle = `rgb(${C.ice})`; for (const d of rain) { d.y += d.v * dt; if (d.y > 700) { d.y = -60 - R() * 200; d.x = R() * 900; } c.globalAlpha = d.a * show; c.lineWidth = 1.7; c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - d.l * .07, d.y - d.l); c.stroke(); }
    for (const d of drops) { d.w -= dt; if (d.w < 0) { d.v = 40 + R() * 250; d.w = .4 + R() * 3.4; if (R() < .45) d.v = 0; } d.y += d.v * dt; if (d.y > 650) { d.y = -10; d.x = 182 + R() * 646; } if (d.v) { c.globalAlpha = .3 * show; c.lineWidth = d.s * .8; c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x, d.y - d.v * .28); c.stroke(); } star(c, d.x, d.y, d.s * 2.6, C.ice, .6 * show); } c.restore();
    c.save(); c.clip(right); const breathe = .8 + .2 * Math.sin(t * .8); haze(c, 1135, 316, 250, C.blue, .55 * breathe * show); haze(c, 1135, 318, 90, C.ice, .9 * breathe * show); c.globalAlpha = .5 * breathe * show; const ray = new Path2D('M960 319H1330'); beam(c, ray, C.ice, 1.5, .5 * breathe * show);
    for (const d of dust) { d.x -= d.v * dt; d.y += Math.sin(t * 1.3 + d.x * .02) * dt * 9; if (d.x < 910) { d.x = 1660; d.y = 300 + R() * 340; } haze(c, d.x, d.y, d.s * 2.6, C.gold, d.a * show); } for (let i = 0; i < 4; i++) { const x = 1700 - ((t * 46 + i * 260) % 900); haze(c, x, 420 + i * 46, 210, C.amber, .15 * show); } c.restore();
    // 兩封信：左右用同一組數字，所以一模一樣
    for (const [side, x0] of [[0, 442], [1, 1277]]) {
      haze(c, x0, 782, 130, C.red, beat * .95); star(c, x0, 782, 44, C.gold, beat * .9);
      for (const m of motes) { const s = cyc - .3 - m.d; if (s < 0) continue; const rise = (770 - m.top) / 120, up = 770 - Math.min(s, rise) * 120, x = x0 + m.x * smooth(0, 1.4, s) + Math.sin(Math.min(s, rise) * 1.9 + m.w) * 14, turn = smooth(640, m.top + 30, up), after = Math.max(0, s - rise), on = smooth(0, .4, s); if (turn < .02) { star(c, x, up, m.s, C.gold, on); continue; } star(c, x, up, m.s, C.gold, on * (1 - turn) * (after ? 0 : 1)); if (side) { const q = after * 150 * (1 + after); if (after < 2) star(c, x - q, up + Math.sin(after * 4 + m.w) * 16, m.s * 1.1, C.amber, on * turn * smooth(2, .7, after)); } else { const y = up + after * after * 520; if (y < 648) { c.globalAlpha = on * turn; c.strokeStyle = `rgb(${C.ice})`; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 8 - after * 90); c.stroke(); star(c, x, y, m.s, C.blue, on * turn); } } }
    }
    if (beat > .02) { const p = new Path2D('M480 782C700 846 1020 846 1240 782'); beam(c, p, C.gold, 1.6, beat * .5); flow(c, p, C.gold, 4, 34, t * 60, beat * .8); flow(c, p, C.gold, 4, 34, -t * 60, beat * .8); }
  };
}

/* ── 瀕死經驗研究的人數：567 個光點先全部亮起，其餘慢慢暗下，53 位移到右邊，再分成三組 ── */
export function cohort(F, svg) {
  const L = F.layer(svg), group = (k) => svg.querySelector(`[data-cohort="${k}"]`), read = (k) => group(k).getAttribute('d').split('M').slice(1).map((s) => { const [x, y] = s.match(/-?[\d.]+/g).map(Number); return [x + 4, y]; }), other = read('other'), survived = read('survived'), talk = read('interview'), circles = all(svg, 'circle'), big = circles.filter((n) => num(n, 'r') === 9), legend = circles.filter((n) => num(n, 'r') === 8), texts = all(svg, 'text'), R = rng(567), when = [...other, ...survived, ...talk].map(() => R() * 1.5);
  const kind = (n) => (n.getAttribute('fill') === '#e5a300' ? C.gold : n.getAttribute('fill') === '#1b729b' ? C.blue : C.ice), solid = big.filter((n) => n.getAttribute('fill') !== '#fffdf9'), open = big.filter((n) => n.getAttribute('fill') === '#fffdf9'), move = [...talk.map((p, i) => [p, solid[i]]), ...survived.map((p, i) => [p, open[i]])]; let t = 0;
  return (dt, k) => {
    t += dt; const c = L.begin(), out = smooth(2.2, 3.7, k), end = smooth(6.4, 7.2, k); F.css(group('other'), { opacity: smooth(2.8, 3.8, k) }); for (const q of ['survived', 'interview']) F.css(group(q), { opacity: smooth(3.2, 4, k) });
    other.forEach((p, i) => { const on = smooth(when[i], when[i] + .5, k); star(c, ...p, 7.5, C.gold, on * (1 - out) * .9); });
    move.forEach(([p, n], i) => { const on = smooth(when[i + other.length], when[i + other.length] + .5, k), s = smooth(4 + i * .028, 5 + i * .028, k), x1 = num(n, 'cx'), y1 = num(n, 'cy'), land = smooth(.96, 1, s), rgb = kind(n); if (k < 7.4) star(c, ...p, 7.5 + 4 * out, C.gold, on * (1 - s)); if (s > 0 && s < 1) for (let j = 0; j < 6; j++) { const q = clamp(s - j * .025); star(c, lerp(p[0], x1, q), lerp(p[1], y1, q) - Math.sin(q * Math.PI) * 34, 13 - j * 1.5, j ? C.gold : C.white, 1 - j / 6); } F.css(n, { opacity: land }); if (land) { const flash = clamp(1 - (k - 5 - i * .028) * 1.2); star(c, x1, y1, 16 + flash * 14, rgb, (rgb === C.gold ? .62 + .3 * Math.sin(t * 2 + i) : .3) + flash); } });
    legend.forEach((n) => F.css(n, { opacity: end })); texts.forEach((n, i) => { if (i) F.css(n, { opacity: i === 1 ? smooth(3.9, 4.6, k) : end }); });
  };
}

/* ── 猜中的機率：曲線邊畫邊長，光點跟著人數走 ── */
export function chance(F, svg) {
  const L = F.layer(svg), curve = all(svg, 'path').sort((a, b) => b.getAttribute('d').length - a.getAttribute('d').length)[0], pt = points(curve.getAttribute('d')), dot = svg.querySelector('[data-mark="point"]'), guide = svg.querySelector('[data-mark="guide"]'), full = line(pt), Y0 = num(guide, 'y1'); let t = 0, x = num(dot, 'cx'), y = num(dot, 'cy');
  const at = (q) => { const i = pt.findIndex((p) => p[0] >= q); return i < 0 ? pt[pt.length - 1][1] : i ? lerp(pt[i - 1][1], pt[i][1], (q - pt[i - 1][0]) / (pt[i][0] - pt[i - 1][0])) : pt[0][1]; };
  return (dt, k) => {
    t += dt; const c = L.begin(), e = smooth(.3, 2.5, k), hx = lerp(pt[0][0], pt[pt.length - 1][0], e), on = smooth(2.3, 2.9, k); F.css(curve, { opacity: 0 }); F.css(dot, { opacity: on }); F.css(guide, { opacity: on }); x = near(x, num(dot, 'cx'), 14, dt); y = at(x);
    c.save(); c.beginPath(); c.rect(0, 0, hx, 999); c.clip(); const g = c.createLinearGradient(0, pt[pt.length - 1][1], 0, Y0); g.addColorStop(0, `rgba(${C.blue},.42)`); g.addColorStop(1, `rgba(${C.blue},.02)`); const fill = new Path2D(full); fill.lineTo(pt[pt.length - 1][0], Y0); fill.lineTo(pt[0][0], Y0); fill.closePath(); c.globalAlpha = .55; c.fillStyle = g; c.fill(fill); beam(c, full, C.blue, 3, 1); flow(c, full, C.white, 2.2, 30, t * 40, .7); c.restore();
    if (on > 0) { c.save(); c.beginPath(); c.rect(pt[0][0], 0, x - pt[0][0], 999); c.clip(); c.globalAlpha = .30 * on; const w = c.createLinearGradient(0, y, 0, Y0); w.addColorStop(0, `rgb(${C.gold})`); w.addColorStop(1, `rgba(${C.gold},.05)`); c.fillStyle = w; c.fill(fill); c.restore(); beam(c, new Path2D(`M${x} ${Y0}V${y}`), C.gold, 1.4, .7 * on); flow(c, new Path2D(`M${x} ${Y0}V${y}`), C.gold, 2.6, 13, t * 40, .9 * on); star(c, x, y, 28 + 4 * Math.sin(t * 3), C.gold, on); }
    if (e < 1 && k > .3) for (let j = 0; j < 12; j++) { const q = hx - j * 5; if (q > pt[0][0]) star(c, q, at(q), 19 - j * 1.4, j ? C.blue : C.white, 1 - j / 12); }
  };
}

/* ── 兩個鐘：同一段航程，船上的鐘走得比較慢。快慢由滑桿的船速決定，公式和曲線同一條 ── */
export function clocks(F, svg) {
  const wide = F.el.clientWidth > 700, w = wide ? 500 : 400, h = wide ? 392 : 318, P = F.layer(F.el.querySelector('svg'), { panel: { w, h, name: 'uf-clocks' } }), L = F.layer(svg), input = F.el.querySelector('input'), R = rng(12), sky = Array.from({ length: 150 }, () => [R() * w, R() * h, .5 + R() ** 4 * 1.8, R()]); F.stage = P.node;
  const curves = all(svg, 'path').map((n) => ({ n, pt: points(n.getAttribute('d')), rgb: n.getAttribute('stroke') === '#1b729b' ? C.blue : n.getAttribute('stroke') === '#b27600' ? C.gold : C.white })).filter((q) => q.pt.length > 20), marks = ['photo', 'ship', 'earth'].map((k) => [svg.querySelector(`[data-mark="${k}"]`), k === 'ship' ? C.blue : k === 'photo' ? C.gold : C.white]), cursor = svg.querySelector('[data-mark="cursor"]');
  const Lx = wide ? 44 : 32, Rx = w - Lx, Ty = wide ? 62 : 48, rad = wide ? 84 : 66, cy = wide ? 226 : 180, cA = w * .262, cB = w * .738; let t = 0, trip = 0, curX = num(cursor, 'x1');
  const say = (c, s, x, y, size, col, weight = 600) => { c.font = `${weight} ${size}px ${FONT}`; c.fillStyle = col; c.fillText(s, x, y); };
  function dial(c, x, years, f, rgb, stop) {
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const g = c.createRadialGradient(x, cy - rad * .3, 0, x, cy, rad); g.addColorStop(0, `rgba(${rgb},.20)`); g.addColorStop(1, 'rgba(6,12,26,.92)'); c.fillStyle = g; c.beginPath(); c.arc(x, cy, rad, 0, TAU); c.fill(); c.globalCompositeOperation = 'lighter';
    const p = new Path2D(); p.arc(x, cy, rad, 0, TAU); beam(c, p, rgb, 1.8, stop ? 1 : .72); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, m = i % 5 ? 4 : 10; c.globalAlpha = i % 5 ? .4 : .9; c.lineWidth = i % 5 ? 1 : 2; c.strokeStyle = `rgb(${C.white})`; c.beginPath(); c.moveTo(x + Math.cos(a) * (rad - 7), cy + Math.sin(a) * (rad - 7)); c.lineTo(x + Math.cos(a) * (rad - 7 - m), cy + Math.sin(a) * (rad - 7 - m)); c.stroke(); }
    const a = years * f * TAU - TAU / 4, sweep = stop ? 0 : Math.min(years * f * TAU, 1.5); for (let i = 0; i < 18 && sweep; i++) { c.globalAlpha = .15 * (1 - i / 18); c.fillStyle = `rgb(${rgb})`; c.beginPath(); c.moveTo(x, cy); c.arc(x, cy, rad - 12, a - sweep * (i + 1) / 18, a - sweep * i / 18); c.fill(); }
    const tip = [x + Math.cos(a) * (rad - 20), cy + Math.sin(a) * (rad - 20)], hand = new Path2D(`M${x} ${cy}L${tip[0]} ${tip[1]}`); beam(c, hand, rgb, 3, 1); star(c, ...tip, 13, rgb, 1); star(c, x, cy, 11, C.white, 1);
  }
  return (dt, k) => {
    t += dt; const beta = +input.value / 100, Te = 4 / beta, total = Te + 4, slow = Math.sqrt(1 - beta * beta), hold = 2.6, run = 8.5; if (k > .5) trip = (trip + dt) % (run + hold); const e = Math.min(trip / run, 1), now = e * total, there = now >= Te, ship = Math.min(now, Te) * slow, f = 4 / total, c = P.begin();
    for (const [x, y, s, q] of sky) star(c, x, y, s * 1.9, q < .2 ? C.gold : C.white, .25 + .4 * q); haze(c, cA, cy, rad * 1.9, C.deep, .3); haze(c, cB, cy, rad * 1.9, C.violet, .24);
    // 航程：四光年，一格一光年
    const lane = new Path2D(`M${Lx} ${Ty}H${Rx}`); c.setLineDash([2, 6]); c.globalAlpha = .6; c.lineWidth = 1.3; c.strokeStyle = `rgb(${C.white})`; c.stroke(lane); c.setLineDash([]); for (let i = 1; i < 4; i++) { const x = lerp(Lx, Rx, i / 4); c.beginPath(); c.moveTo(x, Ty - 5); c.lineTo(x, Ty + 5); c.stroke(); }
    haze(c, Lx, Ty, 40, C.blue, 1); star(c, Lx, Ty, 19, C.blue, 1); haze(c, Rx, Ty, 40, C.amber, 1); star(c, Rx, Ty, 19, C.amber, 1);
    const sx = lerp(Lx, Rx, Math.min(now / Te, 1)); if (!there) { for (let i = 0; i < 22; i++) star(c, Math.max(Lx, sx - i * (2 + beta * 5)), Ty, 12 - i * .45, i ? C.violet : C.white, (1 - i / 22) * .9); } else { const px = lerp(Rx, Lx, clamp((now - Te) / 4)); beam(c, new Path2D(`M${Rx} ${Ty}H${px}`), C.gold, 1.3, .6); for (let i = 0; i < 20; i++) star(c, Math.min(Rx, px + i * 5), Ty, 13 - i * .5, C.gold, 1 - i / 20); }
    dial(c, cA, now, f, C.gold, e >= 1); dial(c, cB, ship, f, C.blue, there);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.textAlign = 'center'; const z = wide ? 15 : 14, yy = cy + rad + (wide ? 30 : 25), n = (q, fin) => (fin ? String(+q.toFixed(2)) : q.toFixed(1)) + ' 年';
    say(c, '地球', Lx + 2, Ty + (wide ? 34 : 30), z - 2, '#c3d4e8', 500); say(c, '目的地', Rx - 4, Ty + (wide ? 34 : 30), z - 2, '#c3d4e8', 500); say(c, '四光年', w / 2, Ty + (wide ? 34 : 30), z - 2, '#c3d4e8', 500); { const mx = there ? lerp(Rx, Lx, clamp((now - Te) / 4)) : sx, s = e >= 1 ? '地球收到照片' : there ? '照片' : '船'; say(c, s, clamp(mx, Lx + (e >= 1 ? 26 : 4), Rx - 4), Ty - 17, z - 1, there ? '#ffd58a' : '#d9ccff'); }
    say(c, '地球的鐘', cA, yy, z, '#ffd58a'); say(c, n(now, e >= 1), cA, yy + (wide ? 34 : 29), wide ? 27 : 23, '#fff', 700); say(c, '船上的鐘', cB, yy, z, '#9ed8ff'); say(c, n(ship, there), cB, yy + (wide ? 34 : 29), wide ? 27 : 23, '#fff', 700);
    // 曲線：邊畫邊長，三個點跟著船速走
    const o = L.begin(), g = smooth(.2, 2.4, k), x0 = curves[0].pt[0][0], x1 = curves[0].pt[curves[0].pt.length - 1][0], hx = lerp(x0, x1, g); for (const q of curves) { F.css(q.n, { clipPath: g < 1 ? `inset(-9px ${((1 - g) * 100).toFixed(1)}% -9px -9px)` : '' }); q.path ??= line(q.pt); o.save(); o.beginPath(); o.rect(0, 0, hx, 999); o.clip(); if (q.rgb !== C.white) beam(o, q.path, q.rgb, 2.2, .75); flow(o, q.path, C.white, 1.7, 34, t * 30, q.rgb === C.white ? .3 : .6); o.restore(); if (g > 0 && g < 1) { const i = Math.min(q.pt.length - 1, Math.round(g * (q.pt.length - 1))); star(o, ...q.pt[i], 17, q.rgb, 1); } }
    const on = smooth(2.2, 2.8, k); curX = near(curX, num(cursor, 'x1'), 16, dt); F.css(cursor, { opacity: on }); beam(o, new Path2D(`M${curX} ${num(cursor, 'y1')}V${num(cursor, 'y2')}`), C.white, 1, .45 * on); for (const [n2, rgb] of marks) { F.css(n2, { opacity: on }); star(o, num(n2, 'cx'), num(n2, 'cy'), 19, rgb, on); }
  };
}
