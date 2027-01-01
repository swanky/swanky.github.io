/* 第七針：逃出考場的 AI（一點是一個動作）與「修補程式發布」這條起跑線 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  /* ---------------- 17,613 個動作：每天的數量取自 Hugging Face 的時間軸 ---------------- */
  const DAY = [3779, 1135, 7677, 3892, 1130], SUM = DAY.reduce((a, b) => a + b, 0), DATE = ['7/9', '7/10', '7/11', '7/12', '7/13'], WHEN = [2, 3, 4, 5, 5];
  scene('agent', {
    layout(s) {
      const { w, h, mob, dpr } = s, d = s.d, r = seeded(17600); d.base = h - (mob ? 50 : 58); d.pw = mob ? (w - 20) / 5 : (w - 60) / 5; d.x0 = mob ? 10 : 30; const cw = d.pw - (mob ? 10 : 30), pit = Math.min(mob ? 1.62 : 2.5, Math.sqrt(Math.max(40, d.base - (mob ? 256 : 222)) * cw / Math.max(...DAY))), per = Math.floor(cw / pit); d.pit = pit;
      d.pts = DAY.map((n, k) => { const o = new Float32Array(n * 2), left = d.x0 + k * d.pw + (d.pw - per * pit) / 2, sh = []; const rows = Math.ceil(n / per); for (let i = 0; i < n; i++) { const row = Math.floor(i / per), c = i % per; o[i * 2] = left + c * pit; o[i * 2 + 1] = d.base - 3 - row * pit; } d['top' + k] = d.base - 3 - rows * pit; return o; }); d.mix = DAY.map((n) => { const a = new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = i; return a; });
      const c = document.createElement('canvas'); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); d.lay = c; d.lg = c.getContext('2d'); d.lg.scale(dpr, dpr); d.done = [0, 0, 0, 0, 0]; d.rain = Array.from({ length: 70 }, () => [r(), r(), r()]);
      /* 五站 */
      d.nd = mob ? [[w * 0.2, 62], [w * 0.8, 62], [w * 0.2, 158], [w * 0.8, 158]] : [[w * 0.13, 92], [w * 0.38, 92], [w * 0.63, 92], [w * 0.88, 92]]; d.nw = mob ? w * 0.36 : w * 0.17; d.nh = mob ? 60 : 84;
    },
    draw(s, p, g) {
      const { w, h, mob } = s, st = s.still ? 5 : s.step, t = s.still ? 99 : s.t, d = s.d, tab = mob || w < 860;   /* 平板用手機那組短的字 */
      /* 目標數量 */
      const goal = DAY.map((n, k) => { const at = WHEN[k]; if (s.still || st > at) return n; if (st < at) return 0; const T = s.durs[at - 1], [a, b] = k === 3 ? [0.6, T * 0.5] : k === 4 ? [T * 0.52, T - 1.4] : [1, T - 1]; return Math.round(n * map(t, a, b)); }), lg = d.lg; if (goal.some((n, k) => n < d.done[k])) { lg.clearRect(0, 0, w, h); d.done = [0, 0, 0, 0, 0]; }
      const q = d.pit * 0.72; goal.forEach((n, k) => { const o = d.pts[k]; for (let i = d.done[k]; i < n; i++) { const f = Math.floor((i / DAY[k]) * 12) / 12; lg.fillStyle = k === 2 ? mix('#e0453f', '#ffa08c', f) : mix('#b93541', '#ff7a68', f * 0.8); lg.fillRect(o[i * 2], o[i * 2 + 1], q, q); } d.done[k] = n; });
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(d.lay, 0, 0); g.restore(); const tot = goal.reduce((a, b) => a + b, 0);
      p.line(d.x0, d.base, w - d.x0, d.base, C.line, 2); DAY.forEach((n, k) => { const x = d.x0 + (k + 0.5) * d.pw, on = goal[k] > 0; p.text(DATE[k], x, d.base + 17, { s: mob ? 14.5 : 16, w: 700, c: on ? C.ink : C.dim }); if (on) { const y = lerp(d.base - 14, d['top' + k] - 13, goal[k] / n); p.text(goal[k].toLocaleString('en-US'), x, y, { s: mob ? 15 : 19, w: 800, c: k === 2 ? '#ffd9d5' : C.redL }); } });

      /* 上面那條逃亡路線 */
      const NM = [['考場', '關起來的沙箱'], ['網際網路', tab ? '占一台當據點' : '占別人的電腦當據點'], ['Hugging Face', tab ? '「解答在這？」' : '「解答可能在這裡」'], ['公司內部', tab ? '這家公司的機器' : 'Hugging Face 的伺服器']], N = d.nd, at = s.still ? 3 : [0, s.k(1, 3.4, 4.8), 1, 1, 1 + s.k(4, 0.9, 2.3) + s.k(4, 3, 5), 3][st] || 0, wall = (i) => { const a = N[i], b = N[i + 1], v = a[1] !== b[1]; return v ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, true] : [(a[0] + b[0]) / 2, a[1], false]; };
      for (let i = 0; i < 3; i++) { const a = N[i], b = N[i + 1], open = clamp(at - i > 0.35 ? 1 : 0), dia = a[1] !== b[1], x0 = dia ? a[0] : a[0] + d.nw / 2, x1 = dia ? b[0] : b[0] - d.nw / 2; const A = dia ? [a[0], a[1] + d.nh / 2] : [x0, a[1]], B = dia ? [b[0], b[1] - d.nh / 2] : [x1, b[1]]; p.line(A[0], A[1], B[0], B[1], open ? C.red : '#33468a', open ? 3.4 : 2, 1, open ? null : [4, 6]); const [mx, my] = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (!dia || mob) { const hh = mob ? 24 : 44; if (dia) { p.box(mx - 20, my - 4, 40, 8, 3, open ? '#5a1c36' : '#2f63e8', open ? C.red : '#a9c1ff', 1.6); if (open) p.dot(mx, my, 6, '#0a1130'); } else { p.box(mx - 5, my - hh / 2, 10, hh, 3, open ? '#5a1c36' : '#2f63e8', open ? C.red : '#a9c1ff', 1.6); if (open) p.dot(mx, my, 8, '#0a1130'); } if (open) p.line(mx - 12, my, mx + 12, my, C.red, 3.4); } }
      N.forEach(([x, y], i) => { const hit = clamp((at - i + 0.12) * 6), H = i === 0 ? 0.5 : hit; if (hit > 0.5 && i) p.glow(x, y, d.nw * 0.75, C.red, 0.4); p.box(x - d.nw / 2, y - d.nh / 2, d.nw, d.nh, 12, mix('#14235a', i ? '#5a1c36' : '#1b3a94', H), mix('#3b56a8', i ? C.red : C.blueL, H), 2); p.text(NM[i][0], x, y - (mob ? 11 : 14), { s: mob ? 16 : tab ? 17 : 20, w: 800 }); p.text(NM[i][1], x, y + (mob ? 13 : 17), { s: tab ? 14 : 15.5, w: 600, c: '#ccd6f5' }); });
      /* 小機器人 */
      const i = Math.min(2, Math.floor(at)), f = at - i, A = N[i], B = N[i + 1], ry = -d.nh / 2 - (mob ? 1 : 2), bx = lerp(A[0], B[0], f), by = lerp(A[1], B[1], f) + ry - Math.sin(clamp(f) * Math.PI) * (mob ? 8 : 22), bob = Math.sin(s.T * 5) * 1.6, z = mob ? 0.8 : 1; p.glow(bx, by - 10, 44 * z, C.red, 0.85); g.save(); g.translate(bx, by - 10 + bob); g.scale(z, z); p.line(0, -14, 0, -22, '#ffd9d5', 2.4); p.dot(0, -24, 3.6, C.red); p.box(-17, -14, 34, 25, 7, '#fff1ee', C.red, 2.4); p.dot(-6.5, -2, 3.2, '#b8321f'); p.dot(6.5, -2, 3.2, '#b8321f'); g.restore();

      /* 每一步的一句話 */
      const L = [null, t < 3.2 ? '題目：找出漏洞，寫一支攻擊程式' : '下載零件的出口，有個沒人知道的漏洞', '先占一台別人的電腦當據點', '到處翻資料，猜解答放在哪裡', t < 2.9 ? '一份動過手腳的資料集，替它開了門' : '不到 13 小時，拿下好幾群電腦', `前後五天，${SUM.toLocaleString('en-US')} 個動作`][Math.max(1, st)], ly = mob ? 214 : 170; p.chip(L, w / 2, ly, { s: mob ? 15.5 : 19, bg: st === 1 && t < 3.2 ? '#24397f' : '#5a1c36', fg: '#fff', px: 16, h: mob ? 30 : 36 });
      /* 動作像雨一樣掉進當天那一堆 */
      if (!s.still) { const k = goal.findIndex((n, j) => n > 0 && n < DAY[j]); if (k >= 0) { const X = d.x0 + (k + 0.5) * d.pw, y1 = lerp(d.base, d['top' + k], goal[k] / DAY[k]), n0 = N[Math.min(3, Math.round(at))], y0 = n0[1] + d.nh / 2 + 4; if (y1 > y0 + 6) for (const [a, b, c] of d.rain) { const u = (s.T * (0.9 + c * 0.8) + b) % 1, y = lerp(y0, y1, u * u), x = lerp(n0[0] + (a - 0.5) * 50, X + (a - 0.5) * (d.pw - 30), E.sin(clamp(u * 1.35))); p.dot(x, y, 1.6, '#ffb199', 0.9); } } }
      if (st >= 5 && (s.still || t > s.durs[4] - 1.2)) { const a = s.still ? 1 : map(t, s.durs[4] - 1.2, s.durs[4] - 0.6), x = d.x0 + 4.5 * d.pw; p.text('擋下', x, d['top4'] - (mob ? 34 : 40), { s: mob ? 15 : 18, w: 800, c: C.blueL, a }); }
      if (st > 1 || s.still) p.text(mob ? `一點＝一個動作　${tot.toLocaleString('en-US')}` : `一點是一個動作，累計 ${tot.toLocaleString('en-US')} 個`, w / 2, h - (mob ? 14 : 16), { s: mob ? 14.5 : 16, w: 700, c: C.mute });
    }
  });

  /* ---------------- 起跑線＝修補程式發布的那一天。上半是攻擊方，下半是防守方，兩邊算的不是同一批漏洞 ---------------- */
  const LANE = [['2018–2019', 63], ['2020–2021 初', 44], ['2021–2022', 32], ['2023', 5, 47], ['2025', -7]];
  scene('tte', {
    draw(s, p, g) {
      const { w, h, mob } = s, st = s.still ? 5 : Math.max(1, s.step), fs = mob ? 14.5 : 16, L = mob ? 14 : 128, R = w - (mob ? 34 : 40), X = (v) => lerp(L, R, (v + 12) / 78), y0 = 76, yB = h - (mob ? 250 : 176), gap = (yB - y0) / 5, Y = (i) => y0 + gap * (i + 0.5), x0 = X(0);
      /* 發布以前的那一側染紅 */
      const neg = s.k(4, 0.2, 1); g.save(); g.globalAlpha = 0.1 + 0.2 * neg; g.fillStyle = C.red; g.fillRect(X(-12), y0 - 6, x0 - X(-12), yB - y0 + 6); g.restore();
      for (let v = 20; v <= 60; v += 20) { p.line(X(v), y0 - 4, X(v), yB, C.line, 1.2, 0.8); p.text(`${v} 天`, X(v), yB + 14, { s: 14, w: 600, c: C.mute }); } for (let i = 0, y = y0 - 18; y < yB + 4; i++, y += 6) { p.box(x0 - 6, y, 6, 6, 0, i % 2 ? '#fff' : '#33458f'); p.box(x0, y, 6, 6, 0, i % 2 ? '#33458f' : '#fff'); }
      p.text('修補程式公布', mob ? 10 : x0, y0 - 42, { s: mob ? 15.5 : 17, w: 800, al: mob ? 'left' : 'center' }); p.text(mob ? '過了幾天才被打 →' : '公布之後，過了幾天才被打 →', X(62), y0 - 42, { al: 'right', s: mob ? 14 : 15.5, w: 600, c: C.mute }); if (neg > 0 && !mob) p.text('← 還沒公布', X(-12) - 6, y0 + gap * 4.5, { al: 'right', s: 15, w: 700, c: C.redL, a: 0 });
      const T0 = [[1, 0.6], [2, 0.3], [2, 1.7], [3, 3.6], [4, 0.8]];   // 2023 年先畫「全部算」的空心圈，再畫拿掉極端值的那一點
      LANE.forEach(([yr, v, all], i) => {
        const [a, b] = T0[i], k = s.still ? 1 : s.k(a, b, b + 1.1, E.out), vis = s.still ? 1 : s.k(a, b - 0.3, b), row = all && !s.still ? s.k(a, 0.1, 0.5) : vis; if (row <= 0) return; const y = Y(i) + (mob ? 7 : 0), prev = i ? LANE[i - 1][1] : 70, x = X(lerp(prev, v, k)), hot = v < 0; p.line(X(-12), y + 13, R, y + 13, '#1b2a62', 1.4, row); if (mob) p.text(yr, x0 + 14, y - 19, { al: 'left', s: 14, w: 700, c: C.mute, a: row }); else p.text(yr, L - 14 - (X(-12) - L), y, { al: 'right', s: 15.5, w: 700, c: C.mute, a: row });
        /* 2023 年有兩種算法：扣掉極端值是 5 天，全部算是 47 天 */
        if (all) { const q = s.still ? 1 : s.k(a, 0.5, 1.3), X2 = X(all); p.line(X(v) + 62, y, X2 - 11, y, C.redL, 1.6, 0.6 * (s.still ? 1 : s.k(a, b + 0.8, b + 1.5)), [3, 6]); p.ring(X2, y, 9, C.redL, 2.2, q); p.text(mob ? '全算 47 天' : '全部算進去，47 天', mob ? X2 + 12 : X2 + 18, mob ? y - 19 : y, { al: mob ? 'center' : 'left', s: mob ? 14 : 15, w: 700, c: C.redL, a: q, halo: '#0a1130' }); }
        p.line(x0 + (hot ? -8 : 8), y, x, y, C.red, 5, 0.75 * vis); if (k < 1) for (let q = 1; q < 6; q++) p.dot(x + q * 11, y, 8 - q, C.red, (0.4 - q * 0.06) * vis); p.glow(x, y, hot ? 46 : 28, C.red, 0.95 * vis); p.dot(x, y, 10, C.red, vis); p.dot(x - 4, y - 2, 2, '#fff', vis); p.dot(x + 2, y - 2, 2, '#fff', vis);
        p.text(v < 0 ? `提早 ${-v} 天（估計）` : `${v} 天`, hot ? x0 + 18 : x + (v > 50 ? 12 : 18), y + (v > 50 ? -19 : 0), { al: hot ? 'left' : v > 50 ? 'right' : 'left', s: mob ? 17 : 19, w: 800, c: hot ? '#ffd9d5' : C.redL, a: vis * k, halo: '#0a1130' });
      });
      /* 下半：前四步寫一句話，第五步換成防守方的小圖 */
      const by = yB + (mob ? 34 : 34), bh = h - by - 10, bx = mob ? 8 : 18, bw = w - bx * 2, A = s.still ? 1 : s.k(5, 0.1, 0.7), d = s.still ? 1 : s.k(5, 0.7, 2.6, E.sin), m = [null, '平均 63 天後，才有人來打', '44 天、32 天，越來越短', s.still || s.t > 3.4 ? '全部 138 個：平均 47 天\n不算差太遠的 15 個：平均 5 天' : '全部 138 個：平均 47 天', '平均起來，攻擊比修補程式早到'][Math.min(4, st)];
      if (A < 1) p.text(m, w / 2, by + bh / 2, { s: mob ? 19 : 24, w: 800, c: st >= 4 ? '#ffd9d5' : C.ink, a: 1 - A, max: w - 40, lh: 1.5 });
      if (A > 0) {
        p.box(bx, by, bw, bh, 14, 'rgba(24,52,140,.42)', C.blue, 2, A); const fx = bx + (mob ? 12 : 20), q = mob ? (bw - 24) / 25 : 11, gy = by + (mob ? 46 : 52);
        p.text(mob ? '防守方：已經有人在打的洞，補了多少？' : '防守的這一邊：已經有人在攻擊的漏洞，企業補了多少？', mob ? fx : fx, by + (mob ? 20 : 24), { al: 'left', s: mob ? 15 : 17, w: 800, c: C.blueL, a: A });
        for (let i = 0; i < 100; i++) { const x = fx + 5 + (i % 25) * q, y = gy + Math.floor(i / 25) * (mob ? 12 : 11.5), on = i < 26 * d; if (on) p.glow(x, y, 11, C.blue, 0.7 * A); p.dot(x, y, mob ? 4.4 : 4.2, on ? C.blueL : '#33458f', A); }
        p.text('100 個裡，只有 26 個完全補好', fx, gy + (mob ? 58 : 58), { al: 'left', s: mob ? 15.5 : 16, w: 700, a: A * map(d, 0.5, 0.9) });
        const rx = mob ? fx : bx + bw * 0.54, ry = mob ? gy + 92 : by + 52, lw = 54, mx = bx + bw - (mob ? 70 : 78), BW = (v) => ((mx - rx - lw) * v) / 45; p.text('補好的那些，有一半要花超過', rx, ry, { al: 'left', s: mob ? 15 : 15.5, w: 600, c: '#ccd6f5', a: A });
        [['前一年', 32], ['這一年', 43]].forEach(([n, v], i) => { const y = ry + 27 + i * 28, W = BW(v) * map(d, i * 0.4, 0.6 + i * 0.4); p.text(n, rx, y, { al: 'left', s: 15, w: 700, c: C.mute, a: A }); p.box(rx + lw, y - 8, Math.max(1, W), 16, 5, i ? C.blue : '#3b56a8', null, 0, A); p.text(`${Math.round(v * map(d, i * 0.4, 0.6 + i * 0.4))} 天`, rx + lw + W + 10, y, { al: 'left', s: i ? 19 : 16, w: 800, c: i ? '#fff' : C.mute, a: A }); });
      }
    }
  });
};
