/* 第二針：Cohen 的反證（完美判官不存在）與 Thompson 的編譯器後門 */
export default ({ scene, C, E, clamp, lerp, map, TAU }) => {
  /* ---------------- 完美判官的悖論：一條走不出去的 ∞ ---------------- */
  scene('cohen', {
    layout(s) {
      const { w, h, mob } = s, a = mob ? w * 0.44 : 262, cx = w / 2, cy = mob ? h * 0.63 : h * 0.66, f = (t) => { const q = 1 + Math.sin(t) ** 2; return [cx + a * Math.cos(t) / q, cy + (mob ? 1.35 : 1.18) * a * Math.sin(t) * Math.cos(t) / q]; };
      const arc = (t0) => Array.from({ length: 61 }, (_, i) => f(t0 + (i / 60) * Math.PI)); Object.assign(s.d, { a, cx, cy, L: arc(Math.PI / 2), R: arc(Math.PI * 1.5) });
    },
    draw(s, p, g) {
      const { w, h, mob } = s, { a, cx, cy, L, R } = s.d, fs = mob ? 15 : 17, end = s.step >= 5, spin = end ? (s.still ? 0.3 : (s.t * 0.42) % 2) : 0;
      const kL = s.k(3, 1.1, 3.6), kR = s.k(4, 0.6, 3.1), show = s.k(2, 0.2, 1);
      p.poly(L, C.line, 9, 0.55 * show); p.poly(R, C.line, 9, 0.55 * show);
      const lane = (pts, k, col) => { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; p.poly(pts, col, 15, 0.13, k); g.restore(); p.poly(pts, col, 4, 1, k); if (k < 1) { const q = p.at(pts, k); p.glow(q[0], q[1], 34, '#fff', 0.9); p.dot(q[0], q[1], 6, '#fff'); } };
      lane(L, kL, C.red); lane(R, kR, C.red);
      if (end) for (let i = 0; i < 26; i++) { const u = (spin - i * 0.011 + 2) % 2, q = p.at(u < 1 ? L : R, u % 1); p.glow(q[0], q[1], 30 - i, i ? C.redL : '#ffffff', 0.55 * (1 - i / 26)); if (!i) p.dot(q[0], q[1], 6.5, '#fff'); }

      /* 判官：一隻眼睛 */
      const jk = s.k(1, 0, 0.7), jy = lerp(h * 0.46, cy, s.k(2, 0, 0.9)), jr = mob ? 34 : 40, ask = s.step === 2 ? 1 : 0, look = end ? Math.cos(spin * Math.PI) * -1 : s.step === 3 ? -1 : s.step === 4 ? 1 : 0; s.d.lk = s.still ? 0 : (s.d.lk || 0) + (look - (s.d.lk || 0)) * Math.min(1, s.dt * 6);
      p.glow(cx, jy, 110, C.blue, 0.6 * jk); p.dot(cx, jy, jr, '#1a2c6e', jk); p.ring(cx, jy, jr, C.blue, 3, jk); g.save(); g.globalAlpha = jk; g.fillStyle = '#eef2ff'; g.beginPath(); g.ellipse(cx, jy, jr * 0.68, jr * 0.4, 0, 0, TAU); g.fill(); p.dot(cx + s.d.lk * jr * 0.26, jy, jr * 0.27, end && !s.still ? C.red : C.blue); p.dot(cx + s.d.lk * jr * 0.26, jy, jr * 0.12, '#0a1130'); g.restore();
      p.text('判官', cx, jy + jr + 15, { s: fs, w: 800, a: jk, halo: '#0a1130' });

      /* 第 1 步：每個程式都判得對 */
      const s1 = s.on(1, 1, 0.5); if (s1 > 0) { const n = mob ? 4 : 6, gap = mob ? 80 : 98; for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * gap, y = h * 0.8, k = s.k(1, 0.7 + i * 0.4, 1.1 + i * 0.4, E.back), bad = i % 3 === 1; p.box(x - 27, y - 24, 54, 42, 8, bad ? '#5a1c36' : '#1f3377', bad ? C.red : '#4a67c0', 2, s1); p.text(bad ? '病毒' : '程式', x, y - 3, { s: 15, a: s1 }); g.save(); g.translate(x + 26, y - 26); g.scale(k, k); p.mark(0, 0, 12, true, s1 * clamp(k)); g.restore(); } p.text('假設：不管拿什麼來，他都判得對', cx, h * 0.17, { s: mob ? 17 : 21, w: 800, a: s1, max: w - 30 }); }

      /* 唱反調的程式 */
      const c2 = s.k(2, 0.5, 1.1); if (c2 > 0) {
        const bw = mob ? 268 : 330, bh = mob ? 116 : 122, x = cx - bw / 2, y = lerp(-bh, mob ? 14 : 18, c2); p.box(x, y, bw, bh, 12, '#2a1030', C.red, 2, 0.97); p.text(end ? '兩個答案都錯，和「每次都對」矛盾' : '一支唱反調的程式', cx, y + 20, { s: mob ? 15 : 16, w: 800, c: end ? C.goldL : C.redL });
        const ln = [['先問判官：「我是病毒嗎？」', 2, 1.2], ['答「是」　→ 什麼都不做', 3, 0.2], ['答「不是」→ 開始感染', 4, 0.2]]; ln.forEach(([t, st, at], i) => { const yy = y + 47 + i * 25, hot = s.step === st || (end && i > 0 && (spin < 1) === (i === 1)); if (hot) p.box(x + 10, yy - 12.5, bw - 20, 25, 6, C.red, null, 1, 0.42); p.text(t, x + 22, yy, { s: mob ? 15 : 16, al: 'left', w: 700, a: s.k(2, 1 + i * 0.5, 1.5 + i * 0.5) }); });
        const q = s.k(2, 2.8, 3.5) * (1 - s.k(3, 0, 0.4)); p.arrow(cx, y + bh + 4, cx, jy - jr - 8, C.redL, 3, q, q);
      }
      /* 兩個圈各自的說法 */
      const lx = cx - a * 0.56, rx = cx + a * 0.56, tag = (x, said, did, a1, a2, a3, st) => { p.text(`假如他說\n「${said}」`, x, cy, { s: fs, w: 800, a: a1, c: C.blueL, lh: 1.35 }); p.text(did, x, cy + a * (mob ? 0.62 : 0.52), { s: mob ? 14.5 : 16, w: 700, a: a2 }); if (a3 > 0) { const z = lerp(2.2, 1, E.out(a3)); g.save(); g.translate(x, cy - a * (mob ? 0.6 : 0.5)); g.rotate(-0.14); g.scale(z, z); g.globalAlpha = a3; p.box(-46, -17, 92, 34, 6, '#0a1130', C.red, 3); p.text(st, 0, 1, { s: 18, w: 800, c: C.redL }); g.restore(); } };
      tag(lx, '是', '什麼都不做，沒有感染誰', s.k(3, 0.2, 0.7), s.k(3, 1.9, 2.4), s.k(3, 3.6, 3.9, E.id), '判錯了'); tag(rx, '不是', '開始感染，其實是病毒', s.k(4, 0, 0.5), s.k(4, 1.5, 2), s.k(4, 3.1, 3.4, E.id), '又判錯');
    }
  });

  /* ---------------- 編譯器後門：X 光照過去才看得到 ---------------- */
  scene('trust', {
    draw(s, p, g) {
      const { w, h, mob } = s, z = mob ? 0.72 : 1, X = mob ? [w * 0.15, w * 0.5, Math.min(w * 0.85, w - 53)] : [w * 0.17, w * 0.5, w * 0.83], Y = mob ? [h * 0.235, h * 0.7] : [h * 0.245, h * 0.715], fs = mob ? 14.5 : 16;
      const band = s.step < 4 ? -60 : s.step > 4 || s.still ? w + 80 : lerp(-60, w + 80, E.sin(map(s.t, 0.4, 3.6))), xr = (x) => clamp((band - x + 20) / 50);
      const paper = (x, y, t, a, ok, dx = 0) => {
        if (a <= 0) return; const W = 84 * z, H = 104 * z, q = xr(x); g.save(); g.globalAlpha = a; g.translate(x + dx, y); p.box(-W / 2 + 4, -H / 2 + 5, W, H, 5, 'rgba(0,0,0,.4)'); p.box(-W / 2, -H / 2, W, H, 5, '#f3f5fc'); for (let i = 0; i < 8; i++) p.box(-W / 2 + 9 * z + (i % 3) * 6 * z, -H / 2 + (12 + i * 11) * z, (30 + ((i * 17) % 28)) * z, 4.4 * z, 2, i % 4 === 1 ? '#5b8cff' : '#9aa6cc');
        if (q > 0) p.box(-W / 2 - 3, -H / 2 - 3, W + 6, H + 6, 7, null, '#8fe3ff', 2, q * 0.9); g.restore(); p.text(t, x, y + H / 2 + 7, { s: fs, w: 700, b: 'top', a: a * (1 - Math.abs(dx) / 200), lh: 1.3 }); if (ok > 0) { g.save(); g.translate(x + W / 2 - 2, y - H / 2 + 2); g.scale(E.back(ok), E.back(ok)); p.mark(0, 0, mob ? 12 : 15, true); g.restore(); }
      };
      const core = (x, y, r, a) => { if (a <= 0) return; p.glow(x, y, r * 4.2, C.red, 0.95 * a); p.dot(x, y, r, C.red, a); for (let i = 0; i < 8; i++) { const t = (i / 8) * TAU + s.T * 0.6; p.line(x + Math.cos(t) * r, y + Math.sin(t) * r, x + Math.cos(t) * r * 1.55, y + Math.sin(t) * r * 1.55, C.red, 2.4, a); } p.dot(x - r * 0.3, y - r * 0.3, r * 0.28, '#ffd9d5', a); };
      const gear = (x, y, r, t, col, a) => { g.save(); g.translate(x, y); g.rotate(t); g.globalAlpha *= a; g.fillStyle = col; for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); g.fillRect(-r * 0.18, -r * 1.28, r * 0.36, r * 0.5); } g.beginPath(); g.arc(0, 0, r, 0, TAU); g.arc(0, 0, r * 0.42, 0, TAU, true); g.fill(); g.restore(); };
      const mach = (x, y, t, a, o = {}) => { if (a <= 0) return; const W = 104 * z, H = 100 * z, q = xr(x), run = o.run ? s.T * 3 : 0, c = o.good ? '#2b57d9' : '#2a3c86'; g.save(); g.globalAlpha = a; g.beginPath(); g.fillStyle = c; g.moveTo(x - 24 * z, y - H / 2 - 14 * z); g.lineTo(x + 24 * z, y - H / 2 - 14 * z); g.lineTo(x + 13 * z, y - H / 2 + 2); g.lineTo(x - 13 * z, y - H / 2 + 2); g.fill(); p.box(x - W / 2, y - H / 2, W, H, 12 * z, c, q > 0.5 ? '#8fe3ff' : o.good ? C.blueL : '#5470cf', 2.4); gear(x, y, 21 * z, run, '#a9c1ff', 1 - 0.75 * q * (o.core ? 1 : 0)); g.restore(); if (o.core) core(x, y, 12 * z, a * q); if (o.good && q > 0) p.mark(x, y, 13, true, q * a); p.text(t, x, y + H / 2 + 7, { s: fs, w: 700, b: 'top', a, lh: 1.3 }); };
      const prod = (x, y, t, a, o = {}) => { if (a <= 0) return; const W = 88 * z, H = 74 * z, q = xr(x); g.save(); g.globalAlpha = a; p.box(x - W / 2, y - H / 2, W, H, 9, '#17285f', q > 0.5 ? '#8fe3ff' : '#5470cf', 2.4); p.box(x - W / 2, y - H / 2, W, 17 * z, 9, '#3b56b0'); p.font(13 * z + 1, 700, true); g.fillStyle = 'rgba(169,193,255,.5)'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) g.fillText(['0110100', '1011001', '0101110'][i], x, y - H / 2 + (32 + i * 14) * z); g.restore(); if (o.core) core(x, y + 5 * z, 11 * z, a * q); p.text(t, x, y + H / 2 + 7, { s: fs, w: 700, b: 'top', a, lh: 1.3 }); };
      const hop = (x0, x1, y, k, a) => p.arrow(x0, y, x1, y, C.mute, 3, a * 0.9, k), hw = 58 * z, five = s.k(5, 0, 0.6), two = s.k(5, 3, 3.5), dim = 1 - 0.42 * two; // 第 5 步最後只亮要比的那兩個

      /* 上排：登入程式；第 5 步換成第二套編譯器 */
      const r1 = 1 - five, in1 = s.k(2, 0.2, 1.2), out1 = s.k(2, 1.9, 2.7);
      if (r1 > 0) { g.save(); g.globalAlpha = r1; paper(X[0], Y[0], '登入程式\n的原始碼', s.k(1, 0, 0.6), s.k(1, 2.8, 3.2, E.id)); mach(X[1], Y[0], '原來的編譯器', s.k(2, 0, 0.6), { run: s.step === 2 && s.t < 2.6, core: 1 }); hop(X[0] + hw, X[1] - hw - 4, Y[0], in1, 1); hop(X[1] + hw + 4, X[2] - hw + 4, Y[0], out1, 1); prod(X[2], Y[0], '登入程式', out1, { core: 1 }); g.restore(); }
      if (s.step === 1) { const m = s.t * 1.7, x = X[0] + Math.sin(m) * 24 * z, y = Y[0] - 40 * z + map(s.t, 0.4, 2.8) * 60 * z; p.ring(x, y, 20 * z, C.blue, 4, s.on(1, 1)); p.line(x + 14 * z, y + 14 * z, x + 30 * z, y + 30 * z, C.blue, 5, s.on(1, 1)); p.text('從頭讀到尾，\n沒有任何問題', X[1] + (mob ? 40 : 60), Y[0], { s: mob ? 17 : 21, w: 800, a: s.k(1, 1.8, 2.4) * (1 - s.k(2, 0, 0.3)) }); }
      const key = s.k(2, 3.2, 3.8) * (1 - s.k(4, 0, 0.4)) * r1; if (key > 0) p.chip('萬用密碼也進得去', X[2] - (mob ? 24 : 0), Y[0] - 56 * z - 12, { s: mob ? 14 : 15, bg: C.red, fg: '#fff', a: key });

      /* 下排：重做一個編譯器 */
      const a3 = s.k(3, 0, 0.6), out3 = s.k(3, 2.4, 3.2); paper(X[0], Y[1], '編譯器\n的原始碼', a3 * dim, s.k(3, 1, 1.4, E.id) * dim); mach(X[1], Y[1], '原來的編譯器', a3 * dim, { run: s.step === 3 && s.t < 3.1, core: 1 }); hop(X[0] + hw, X[1] - hw - 4, Y[1], s.k(3, 1.4, 2.2), 1); hop(X[1] + hw + 4, X[2] - hw + 2, Y[1], out3, 1); mach(X[2], Y[1], '重做的編譯器', out3, { core: 1 });

      if (five > 0) { g.save(); g.globalAlpha = five; paper(X[0], Y[0], '同一份\n原始碼', dim, dim); mach(X[1], Y[0], '另一套編譯器', dim, { run: s.t < 3, good: 1 }); hop(X[0] + hw, X[1] - hw - 4, Y[0], s.k(5, 0.6, 1.3), 1); const o5 = s.k(5, 1.8, 2.6); hop(X[1] + hw + 4, X[2] - hw + 2, Y[0], o5, 1); p.text('×2', (X[1] + X[2]) / 2 - (mob ? 7 : 0), Y[0] - 16, { s: mob ? 15.5 : 20, w: 800, c: C.goldL, a: o5 }); mach(X[2], Y[0], '對照版', o5, { good: 1 }); g.restore(); const q = s.k(5, 3, 3.5, E.id), my = (Y[0] + Y[1]) / 2 + 10; if (q > 0) { for (const y of Y) p.box(X[2] - 52 * z - (mob ? 12 : 7), y - 64 * z - 6, 104 * z + (mob ? 24 : 14), 114 * z + 42, 12, null, C.gold, 2.4, q); p.line(X[2], Y[0] + (mob ? 88 : 90 * z), X[2], Y[1] - 72 * z, C.gold, 3, q, [3, 7]); p.chip(mob ? '有差，就往下查' : '一個 0、一個 1 慢慢比：有差，就往下查', w - (mob ? 10 : 18), my, { s: mob ? 15 : 17, bg: C.gold, fg: '#1a1430', a: q, al: 'right' }); } }
      /* X 光 */
      if (s.step === 4 && band > -50 && band < w + 60) { const l = g.createLinearGradient(band - 46, 0, band + 8, 0); l.addColorStop(0, 'rgba(120,220,255,0)'); l.addColorStop(0.8, 'rgba(120,220,255,.35)'); l.addColorStop(1, 'rgba(225,250,255,.95)'); g.fillStyle = l; g.fillRect(band - 46, 0, 54, h); }
      const lab = s.k(4, 3.4, 4) * (1 - five); if (lab > 0) { p.chip('原始碼：沒有', X[0] + (mob ? 6 : 0), h * 0.505, { s: mob ? 14 : 16, bg: '#eef2ff', fg: '#14204e', a: lab }); p.chip('成品：每一代都有', (X[1] + X[2]) / 2, h * 0.505, { s: mob ? 14.5 : 16, bg: C.red, fg: '#fff', a: lab }); }
    }
  });
};
