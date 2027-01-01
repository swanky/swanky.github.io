/* 第六針：三座冰山、免疫系統打自己 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  /* ---------------- 三座冰山 ---------------- */
  const ICE = [
    { y: '1986', big: '75 美分', sub: '電腦使用費的帳對不起來', deep: '有人潛進\n美國軍方的電腦，\n把資料賣給 KGB', tag: 'KGB 間諜案' },
    { y: '2020', big: '1 支手機', sub: '員工名下多登記了一支', deep: '蓋了正式簽章的\n更新檔裡，\n藏著後門', tag: 'SolarWinds 後門' },
    { y: '2024', big: '0.5 秒', sub: '遠端登入慢了一點點', deep: '很多 Linux 都會\n用到的壓縮工具，\n被埋了後門', tag: 'xz 後門' }
  ];
  scene('clues', {
    init(s) { const r = seeded(86); s.d.bub = Array.from({ length: 46 }, () => [r(), r(), r()]); s.d.jit = ICE.map(() => Array.from({ length: 13 }, () => r())); },
    draw(s, p, g) {
      const { w, h, mob } = s, st = s.step, all = s.still ? 1 : s.k(4, 0, 0.9), sea = h * (mob ? 0.4 : 0.4), colW = mob ? w : w / 3, cam = mob ? (s.still ? 1 : [0, 0, s.k(2, 0, 0.9), 1 + s.k(3, 0, 0.9), 2][st]) : 0, fs = mob ? 16 : 15.5;
      const G = g.createLinearGradient(0, sea, 0, h); G.addColorStop(0, '#173a8e'); G.addColorStop(0.35, '#0e2262'); G.addColorStop(1, '#060a1c'); g.fillStyle = G; g.fillRect(0, sea, w, h - sea);
      for (const [a, b, c] of s.d.bub) { const y = h - ((b * h + s.T * (9 + c * 16)) % (h - sea)); p.dot(a * w + Math.sin(s.T * 0.8 + c * 9) * 5, y, 1 + c * 1.8, '#a9c1ff', 0.22); }
      const wave = (off, col, a) => { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 2.4; g.beginPath(); for (let x = 0; x <= w; x += 6) { const y = sea + Math.sin(x * 0.028 + s.T * 1.3 + off) * 2.6 + off; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); };
      ICE.forEach((o, i) => {
        const mini = mob ? all : 0, cx = mob ? lerp(w / 2 + (i - cam) * w, w * (i * 2 + 1) / 6, mini) : colW * (i + 0.5), z = mob ? lerp(1, 0.4, mini) : 1; if (cx < -w * 0.6 || cx > w * 1.6) return; const seen = s.still ? 1 : i === 0 && st < 1 ? 0.35 : s.k(i + 1, 0, 0.6), rev = s.still ? 1 : s.k(i + 1, 1.5, 3.2, E.sin), now = all > 0.5 || st === i + 1, W = (mob ? 128 : 96) * z, dep = (h - sea - (mob ? lerp(24, 112, mini) : 54)) * (mob ? lerp(1, 1, mini) : 1), J = s.d.jit[i], top = (mob ? 46 : 36) * z; g.save(); g.globalAlpha = seen * (now ? 1 : 0.6);
        /* 水面下：被光從上往下照出來 */
        const under = [[-0.62, 0], [-0.98, 0.16 + J[0] * 0.05], [-0.86, 0.42 + J[1] * 0.06], [-1, 0.6], [-0.56, 0.82 + J[2] * 0.05], [-0.1, 1], [0.38, 0.9 + J[3] * 0.05], [0.92, 0.62 + J[4] * 0.06], [0.84, 0.36], [1, 0.15 + J[5] * 0.05], [0.62, 0]].map(([a, b]) => [cx + a * W, sea + b * dep]), path = (q) => { g.beginPath(); q.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
        g.save(); g.beginPath(); g.rect(0, sea, w, dep * rev + 2); g.clip(); const u = g.createLinearGradient(0, sea, 0, sea + dep); u.addColorStop(0, '#8c2f45'); u.addColorStop(0.5, '#5a1c3a'); u.addColorStop(1, '#2a1233'); path(under); g.fillStyle = u; g.fill(); g.strokeStyle = C.red; g.lineWidth = 2; g.stroke(); const cN = [cx + (J[6] - 0.5) * W * 0.5, sea + dep * 0.46]; for (const k of [1, 3, 5, 7, 9]) p.line(under[k][0], under[k][1], cN[0], cN[1], '#ff9a90', 1, 0.22); g.restore();
        if (rev > 0 && rev < 1) { const yy = sea + dep * rev; g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createLinearGradient(0, sea, 0, yy); lg.addColorStop(0, 'rgba(255,240,200,.34)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(cx - 14, sea); g.lineTo(cx + 14, sea); g.lineTo(cx + W, yy); g.lineTo(cx - W, yy); g.fill(); g.restore(); }
        /* 水面上那一小角 */
        const tip = [[-0.62, 0], [-0.4, -0.5], [-0.14, -0.72], [0.06, -1], [0.3, -0.62], [0.62, 0]].map(([a, b]) => [cx + a * W, sea + b * top]); path(tip); g.fillStyle = '#e9f0ff'; g.fill(); g.fillStyle = 'rgba(91,140,255,.4)'; g.beginPath(); g.moveTo(...tip[3]); g.lineTo(...tip[4]); g.lineTo(...tip[5]); g.lineTo(cx + 0.1 * W, sea); g.fill();
        if (mini < 0.5) { const a = 1 - mini * 2, y0 = sea - top; p.text(o.y, cx, y0 - (mob ? 106 : 100), { s: fs, w: 700, c: C.mute, a }); p.text(o.big, cx, y0 - (mob ? 70 : 68), { s: mob ? 42 : 34, w: 800, c: all > 0.5 ? C.gold : '#fff', a }); p.text(o.sub, cx, y0 - (mob ? 30 : 32), { s: fs, w: 600, c: C.ink, a, max: colW - 18 }); if (rev > 0.55) p.text(o.deep, cx, sea + dep * 0.44, { s: mob ? 20 : 17.5, w: 800, c: '#ffe9e6', a: a * map(rev, 0.55, 0.95), max: W * 1.62, lh: 1.5 }); }
        else { const a = (mini - 0.5) * 2; p.text(o.big, cx, sea - top - 22, { s: 19, w: 800, c: C.gold, a }); p.text(o.tag, cx, sea + dep + 20, { s: 14, w: 700, c: '#ffd9d5', a, max: w / 3 - 8 }); } g.restore();
      });
      wave(0, '#dfe8ff', 0.85); wave(6, '#7ea2ff', 0.4);
      if (all > 0) p.text(mob ? '三次，都沒有人說\n「這點小事，算了」' : '三次，都沒有人說「這點小事，算了」', w / 2, mob ? h - 42 : h - 25, { s: mob ? 18 : 19, w: 800, c: C.goldL, a: all });
    }
  });

  /* ---------------- 免疫系統打自己 ---------------- */
  const AI = [null,
    { y: '1971 年', t: '收割者 Reaper', d: '沿著網路跑，\n把爬行者一隻隻刪掉。', r: '這次成功了', c: C.blue },
    { y: '2003 年', t: '好蠕蟲 Welchia', d: '趕走壞蠕蟲，順手補洞，\n然後到處找下一台。', r: '10 萬人用的內部網路，塞了三天', c: C.red },
    { y: '某一天，在 Google', t: '清空磁碟的自動程式', d: '名單上一台都沒有，\n它卻讀成「全部」。', r: '幾分鐘內，那批磁碟全抹光', c: C.red },
    { y: '2024 年', t: 'CrowdStrike 的更新', d: '一份有問題的更新，一次送給\n它所有連著線的 Windows 客戶。', r: '大約 850 萬台當機', c: C.red },
    { y: '換個做法', t: '先打一小劑', d: '先給一小撮電腦試。\n它們倒了，就停在這裡。', r: '其他電腦還沒收到，就沒事', c: C.gold }
  ];
  scene('autoimmune', {
    init(s) { const r = seeded(850); s.d.rnd = Array.from({ length: 400 }, () => r()); },
    layout(s) {
      const { w, h, mob } = s, d = s.d; d.R = mob ? Math.min(w * 0.43, h * 0.29) : Math.min(h * 0.41, 172); d.x = mob ? w / 2 : d.R + 26; d.y = mob ? d.R + 14 : h / 2; const pack = (cr) => { const o = [], H = cr * Math.sqrt(3); for (let a = -30; a <= 30; a++) for (let b = -30; b <= 30; b++) { const x = (a + (b & 1 ? 0.5 : 0)) * cr * 2, y = b * H; if (Math.hypot(x, y) < d.R - cr - 5) o.push([x, y]); } return o; };
      d.big = pack(d.R / 6.4); d.small = pack(d.R / 16); d.bigR = d.R / 6.4; d.smR = d.R / 16; const seed = d.small[Math.floor(d.small.length * 0.37)]; d.ord = d.small.map((q, i) => ({ i, k: Math.hypot(q[0] - seed[0], q[1] - seed[1]) + s.d.rnd[i % 400] * d.R * 0.34 })).sort((a, b) => a.k - b.k).map((q) => q.i); d.rank = []; d.ord.forEach((i, n) => (d.rank[i] = n)); d.sick = new Set(d.small.map((_, i) => i).filter((i) => s.d.rnd[(i * 7) % 400] < 0.16)); d.path = [30, 22, 23, 14, 15, 24, 33].map((k) => d.big[k % d.big.length]);
    },
    draw(s, p, g) {
      const { w, h, mob } = s, st = s.still ? 5 : Math.max(1, s.step), t = s.still ? 99 : s.step < 1 ? 0 : s.t, d = s.d, { x: X, y: Y, R } = d, o = AI[st], cell = (q, r, fill, bd, a = 1) => { p.dot(X + q[0], Y + q[1], r, fill, a); p.ring(X + q[0], Y + q[1], r, bd, 1.4, a); };
      /* 培養皿 */
      p.glow(X, Y, R * 1.55, o.c, 0.28); p.dot(X, Y, R + 7, '#0b1434'); p.ring(X, Y, R + 7, '#dfe8ff', 3, 0.75); p.ring(X, Y, R + 1, '#5b8cff', 1.2, 0.4); g.save(); g.beginPath(); g.arc(X, Y, R + 1, 0, TAU); g.clip();
      if (st === 1) {
        for (const q of d.big) cell(q, d.bigR - 2.5, '#1c2f70', '#4a67c0'); const hop = (k) => { const n = d.path.length - 1, u = clamp(k) * n, i = Math.min(n - 1, Math.floor(u)), f = E.io(u - i), A = d.path[i], B = d.path[i + 1]; return [X + lerp(A[0], B[0], f), Y + lerp(A[1], B[1], f) - Math.sin(f * Math.PI) * 12]; }, a = map(t, 0.2, 4), b = map(t, 1.3, 4.35), gone = map(t, 4.3, 4.7); d.path.forEach((q, i) => { const v = 1 - (i ? map(b * 6, i - 0.6, i - 0.2) : map(t, 0.8, 1.1)); const left = map(a * 6, i + 0.4, i + 0.7); if (i < 6 && v > 0 && left > 0) { p.dot(X + q[0], Y + q[1], d.bigR - 4, '#5a1c36', v * left); p.text('來抓我', X + q[0], Y + q[1], { s: mob ? 14 : 15, w: 800, c: '#ffd9d5', a: v * left }); } });
        const [rx, ry] = hop(b), [cx, cy] = hop(a); p.glow(cx, cy, 30, C.red, 1 - gone); p.dot(cx, cy, 9 * (1 - gone), C.red); p.dot(cx - 3, cy - 1, 1.8, '#fff', 1 - gone); p.dot(cx + 3, cy - 1, 1.8, '#fff', 1 - gone); const on = map(t, 1, 1.3); p.glow(rx, ry, 34, C.blue, on); p.dot(rx, ry, 10.5, C.blue, on); p.ring(rx, ry, 15, C.blueL, 3, on, 0.4, 4.4);
      } else {
        const N = d.small.length, r = d.smR - 1.4; let k = 0; if (st === 2) k = Math.min(1, Math.pow(2, map(t, 0.3, 4) * Math.log2(N)) / N); const jam = st === 2 ? map(t, 2.6, 4.6) : 0, wipe = st === 3 ? map(t, 1.9, 3.8) : 0, boom = st === 4 ? map(t, 1.5, 1.75) : 0, dose = st === 5 ? map(t, 1.2, 1.5) : 0;
        if (jam > 0) { const n = Math.round(150 * jam); for (let i = 0; i < n; i++) { const a = d.small[Math.floor(d.rnd[i % 400] * N)], b = d.small[Math.floor(d.rnd[(i * 3 + Math.floor(s.T * 5 + i)) % 400] * N)]; p.line(X + a[0], Y + a[1], X + b[0], Y + b[1], '#8fb0ff', 1.3, 0.3 + 0.3 * jam); } }
        d.small.forEach((q, i) => {
          const rk = d.rank[i] / N; let f = '#1c2f70', bd = '#4a67c0', face = 0; if (st === 2) { if (rk < k) { f = '#3f74f0'; bd = '#dfe8ff'; } else if (d.sick.has(i)) { f = '#a8323a'; bd = C.redL; } } else if (st === 3) { const e = clamp((wipe * 1.25 - rk) * 6); f = mix('#1c2f70', '#0a0f26', e); bd = mix('#4a67c0', '#c25a6e', e); if (e > 0.05 && e < 0.95) p.glow(X + q[0], Y + q[1], r * 2.6, C.red, 0.9); } else if (st === 4) { if (boom >= 1 || rk < boom) { f = '#0b67c9'; bd = '#a9d4ff'; face = 1; } } else if (st === 5) { if (rk < 0.022) { f = dose >= 1 ? '#a8323a' : mix('#1c2f70', '#a8323a', dose); bd = C.redL; } else { f = mix('#1c2f70', '#2c55c4', map(t, 2.4, 3.2)); bd = '#7ea2ff'; } }
          cell(q, r, f, bd); if (face) { const x = X + q[0], y = Y + q[1], e = Math.max(1, r * 0.13); p.dot(x - r * 0.34, y - r * 0.22, e, '#fff'); p.dot(x + r * 0.34, y - r * 0.22, e, '#fff'); p.ring(x, y + r * 0.62, r * 0.4, '#fff', Math.max(1, r * 0.13), 1, Math.PI * 1.15, Math.PI * 1.85); }
        });
        if (jam > 0.6) p.text('塞住了', X, Y, { s: mob ? 34 : 42, w: 800, a: map(jam, 0.6, 1), halo: '#0a1130' });
        if (st === 5) { const q = d.small[d.ord[0]], k2 = E.back(map(t, 1.7, 2.3)); p.ring(X + q[0], Y + q[1], R * 0.27 * k2, C.gold, 5, 1); p.glow(X + q[0], Y + q[1], R * 0.4 * k2, C.gold, 0.5); }
        if (st >= 4) { const k3 = map(t, 0.2, 1.4), q = st === 5 ? d.small[d.ord[0]] : [0, 0]; if (k3 < 1) { const x = X + q[0], y = lerp(Y - R - 20, Y + q[1], E.in(k3)); p.glow(x, y, 30, st === 5 ? C.gold : '#fff', 0.9); p.box(x - 13, y - 13, 26, 26, 5, '#f3e9c9'); p.line(x, y - 13, x, y + 13, '#b8321f', 3); p.line(x - 13, y, x + 13, y, '#b8321f', 3); } else if (st === 4 && t < 2.1) p.ring(X, Y, R * map(t, 1.4, 2), '#fff', 4, 1 - map(t, 1.4, 2.1)); }
      }
      g.restore(); g.save(); g.globalAlpha = 0.5; g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(X, Y, R - 6, Math.PI * 1.08, Math.PI * 1.34); g.stroke(); g.restore();

      /* 病歷 */
      const x = mob ? w / 2 : X + R + 40, al = mob ? 'center' : 'left', W = mob ? w - 36 : w - x - 18; let y = mob ? Y + R + 32 : h * 0.17; p.text(o.y, x, y, { al, s: mob ? 15 : 17, w: 700, c: C.mute }); y += mob ? 27 : 36; p.text(o.t, x, y, { al, s: mob ? 21 : 27, w: 800 }); y += mob ? 18 : 28; y += p.text(o.d, x, y, { al, s: mob ? 15.5 : 17.5, w: 500, max: W, b: 'top', lh: 1.6, c: '#ccd6f5' }) + (mob ? 10 : 18);
      if (st === 3) { const a = map(t, 0.3, 0.8), b = map(t, 1.2, 1.6), bw = mob ? 252 : 262, bx = mob ? w / 2 - bw / 2 : x; p.box(bx, y, bw, mob ? 38 : 44, 8, '#071022', '#33468a', 1.5, a); p.text(b > 0.5 ? '要清空的機器：全部' : '要清空的機器：（空白）', bx + 14, y + (mob ? 19 : 22), { al: 'left', s: 16, w: 700, a, c: b > 0.5 ? C.redL : C.ink }); y += mob ? 50 : 60; }
      const rk = s.still ? 1 : map(t, [0, 4.4, 4.2, 3.6, 2, 2.6][st], [0, 4.9, 4.7, 4.1, 2.5, 3.1][st]); p.box(mob ? w / 2 - W / 2 : x, y, W, mob ? 44 : 54, 10, st === 1 ? '#1b3a94' : st === 5 ? '#5c430b' : '#5a1c36', o.c, 2, rk); p.text(o.r, mob ? w / 2 : x + W / 2, y + (mob ? 22 : 27), { s: mob ? 16 : 17.5, w: 800, a: rk, c: '#fff', max: W - 14, lh: 1.25 }); if (st === 3) p.text(mob ? '使用者只覺得慢了一點，別的機房撐住了' : '使用者只覺得稍微慢一點，\n因為別的機房撐住了。', mob ? w / 2 : x, y + (mob ? 60 : 66), { al, b: 'top', s: mob ? 14.5 : 15.5, w: 600, c: C.mute, a: map(t, 4.3, 4.8) });
    }
  });
};
