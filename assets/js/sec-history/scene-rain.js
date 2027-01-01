/*
 * 通報像下雨：同樣大的雨，差別在有沒有撐傘
 * 畫面上 1 秒＝真實 1 小時。每天幾張：2016 年 6,457 ÷ 366、2025 年 48,244 ÷ 365、2026 年第四季 55,735 ÷ 92。
 * 掉下來的紙是裝飾（跟著時間一直下），桌上那一堆是「第幾步、第幾秒」的函式，所以往回按、重播都對得上。
 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  const RATE = [0.74, 0.74, 5.5, 25.2, 25.2, 25.2, 25.2], NP = 300, RED = 17;
  const TONE = { plain: ['#eef2ff', '#9aa8d8', '#c3cdf0'], red: ['#ff5a4e', '#ffe1de', '#ffffff'], dim: ['#33447f', '#5a6cae', '#46589a'], blue: ['#3f6bee', '#d5e0ff', '#a9c1ff'], gold: ['#ffc43d', '#8a6216', '#fff3cf'] };
  /* 一張通報：先畫好存起來，之後直接貼 */
  const paper = (d, kind) => {
    if (d.pap[kind]) return d.pap[kind]; const [W, H] = d.sz, k = 3, c = document.createElement('canvas'), [bg, ln, bd] = TONE[kind]; c.width = (W + 4) * k; c.height = (H + 4) * k; const g = c.getContext('2d'); g.scale(k, k); g.translate(2, 2);
    const r = 2.6; g.beginPath(); g.moveTo(r, 0); g.arcTo(W, 0, W, H, r); g.arcTo(W, H, 0, H, r); g.arcTo(0, H, 0, 0, r); g.arcTo(0, 0, W, 0, r); g.closePath(); g.fillStyle = bg; g.fill(); g.strokeStyle = bd; g.lineWidth = 0.9; g.stroke(); g.fillStyle = ln; g.fillRect(W * 0.16, H * 0.26, W * 0.5, H * 0.13); g.fillRect(W * 0.16, H * 0.56, W * 0.68, H * 0.13); return (d.pap[kind] = c);
  };
  const slip = (g, d, x, y, rot, kind, a = 1, z = 1) => { if (a <= 0.01) return; const c = paper(d, kind), W = (d.sz[0] + 4) * z, H = (d.sz[1] + 4) * z, o = g.globalAlpha; g.save(); g.globalAlpha = o * clamp(a); g.translate(x, y); g.rotate(rot); g.drawImage(c, -W / 2, -H / 2, W, H); g.restore(); };

  const HEAD = [null, ['2016 年，全世界公布的新漏洞', '一天約 18 個'], ['2025 年', '一天約 132 個'], ['2026 年最後三個月', '一天約 600 個'], ['每一張都靠人追', '最危險的那張，壓在底下'], ['撐開一把傘', '照規則能做完的，機器先接'], ['雨和 2026 年底一樣大，一天約 600 個', '要人決定的，只剩四種']];
  const LEFT4 = ['AI 沒把握', '超出核准範圍', '還沒有新版', '試三次都沒過'];   /* 順序和圖 20、正文的四個出口一樣 */

  scene('rain', {
    init(s) { s.d.air = []; s.d.flow = 0; s.d.rnd = seeded(77); },
    layout(s) {
      const { w, h, mob } = s, d = s.d, r = seeded(606); d.sz = mob ? [21, 14] : [27, 18]; d.pap = {}; d.air = []; d.cx = w / 2;
      d.desk = mob ? h - 144 : h - 132; d.dh = mob ? w * 0.47 : w * 0.38; d.u = mob ? 0.92 : 1.08; d.R = mob ? w * 0.37 : w * 0.285; d.uy = mob ? h * 0.255 : h * 0.265; d.H = d.R * (mob ? 0.46 : 0.42);
      /* 先算好每一張落在哪：每次挑兩個位置，掉到比較低的那一個 */
      const col = 7, n = Math.ceil(w / col) + 2, H = new Float32Array(n), th = mob ? 6.6 : 7.6, half = Math.ceil(d.sz[0] / col / 2); d.pile = [];
      for (let i = 0; i < NP; i++) { let best = null; for (let q = 0; q < 2; q++) { const u = r() + r() + r() - 1.5, x = clamp(d.cx + u * d.dh * 0.74, d.sz[0], w - d.sz[0]), c = Math.round(x / col); let y = 0; for (let k = -half; k <= half; k++) y = Math.max(y, H[clamp(c + k, 0, n - 1)] * 0.86); if (!best || y < best.y) best = { x, y, c }; } for (let k = -half; k <= half; k++) H[clamp(best.c + k, 0, n - 1)] = best.y + th; d.pile.push({ x: best.x, y: d.desk - d.sz[1] * 0.4 - best.y, r: (r() - 0.5) * 0.7, a: r(), side: r() < 0.5 ? -1 : 1 }); }
      d.pile[RED].x = d.cx + (mob ? 26 : 34); d.prof = H;  d.col = col;
      if (s.still) for (let i = 0; i < 26; i++) d.air.push(this.make(s, r() * (d.uy - 10)));
    },
    make(s, y) { const { d, w } = s, r = d.rnd; return { x: lerp(12, w - 12, r()), y: y == null ? -14 : y, v: (s.mob ? 250 : 270) * (0.85 + r() * 0.3), r: (r() - 0.5) * 1.2, w: (r() - 0.5) * 2.4, side: 0, k: 0, kind: 'plain', q: r() }; },
    draw(s, p, g) {
      const { w, h, mob, d } = s, st = s.still ? 6 : Math.max(1, s.step), T = s.still ? 1 : s.T, open = s.still ? 1 : s.k(5, 0.3, 1.2, E.back), drain = s.still ? 1 : s.k(5, 1.3, 4.6, E.id), deskW = d.dh * 2;
      /* 桌上累積了幾張 */
      const cnt = s.still ? 0 : st === 1 ? 0 : st === 2 ? 25 * map(s.t, 0.2, s.durs[1]) : st === 3 ? 25 + 125 * map(s.t, 0, s.durs[2]) : st === 4 ? 150 + 150 * map(s.t, 0, s.durs[3] - 1.4) : NP, top = (x) => d.desk - (d.prof[clamp(Math.round(x / d.col), 0, d.prof.length - 1)] || 0) * Math.min(1, cnt / NP) * (1 - drain) - 6;
      const canopy = (x) => d.uy + d.H * (1 - Math.sqrt(Math.max(0, 1 - ((x - d.cx) / d.R) ** 2)));

      /* 傘柄、傘面 */
      if (open > 0.02) { p.line(d.cx, d.uy, d.cx, d.desk, '#a9c1ff', 5, clamp(open)); }
      const mood = st === 1 ? 0 : st === 2 ? 1 : st < 5 ? 2 : drain > 0.85 ? 3 : 2; p.doctor(d.cx, d.desk - 58 * d.u, d.u, mood, T, st >= 6 ? Math.sin(T * 0.7) * 0.4 : Math.sin(T * 2) * (st === 1 ? 0.4 : 1));

      /* 空中的紙 */
      if (!s.still) { d.flow += RATE[st] * s.dt * (w / (mob ? 350 : 666)) ; while (d.flow >= 1) { d.flow -= 1; if (d.air.length < 90) d.air.push(this.make(s)); } if (st === 1 && !d.air.length && s.t < 0.1) d.air.push(this.make(s, 30)); }
      const bin = mob ? h * 0.565 : h * 0.6;
      d.air = d.air.filter((q) => {
        const dt = s.still ? 0 : s.dt; q.r += q.w * dt;
        if (!q.side) {
          q.y += q.v * dt; const under = Math.abs(q.x - d.cx) < d.R && open > 0.6;
          if (under && q.y >= canopy(q.x) - 7) { q.side = q.x < d.cx ? -1 : 1; q.y = canopy(q.x) - 7; }
          else if (!under && open > 0.6 && q.y > d.uy + d.H * 0.6) q.side = q.x < d.cx ? -2 : 2;
          else if (open <= 0.6 && q.y >= top(q.x)) return false;
        } else if (Math.abs(q.side) === 1) { q.x += q.side * (mob ? 190 : 260) * dt; if (Math.abs(q.x - d.cx) >= d.R - 2) q.side *= 2; else q.y = canopy(q.x) - 7; q.k = Math.min(1, q.k + dt * 2.6); }
        else { const tx = q.side < 0 ? w * (mob ? 0.115 : 0.105) : w * (mob ? 0.885 : 0.895); q.y += q.v * 0.62 * dt; q.x += (tx + (q.q - 0.5) * (mob ? 34 : 60) - q.x) * Math.min(1, dt * 4); q.k = Math.min(1, q.k + dt * 2.6); if (q.y > bin) return false; }
        const kind = !q.side || q.k < 0.45 ? 'plain' : q.side < 0 ? 'dim' : q.y > bin - (mob ? 40 : 54) ? 'gold' : 'blue'; slip(g, d, q.x, q.y, q.r, kind, Math.abs(q.side) === 2 ? map(bin - q.y, 0, 22) : 1); return true;
      });
      if (open > 0.02) {
        const k = clamp(open, 0, 1.08), R = d.R * k, H = d.H * k, y0 = d.uy, yb = y0 + H; g.save(); const gr = g.createLinearGradient(0, y0, 0, yb + 8); gr.addColorStop(0, '#6f9bff'); gr.addColorStop(1, '#2f63e8'); p.glow(d.cx, y0 + H * 0.6, R * 1.1, C.blue, 0.5 * clamp(open));
        g.beginPath(); g.ellipse(d.cx, yb, R, H, 0, Math.PI, TAU); const n = 5, sw = (R * 2) / n; for (let i = 0; i < n; i++) { const xb = d.cx + R - i * sw; g.quadraticCurveTo(xb - sw / 2, yb - sw * 0.2, xb - sw, yb); } g.closePath(); g.fillStyle = gr; g.fill(); g.strokeStyle = '#cfdcff'; g.lineWidth = 2; g.stroke(); g.globalAlpha = 0.45; for (let i = 1; i < n; i++) { g.beginPath(); g.moveTo(d.cx, y0); g.quadraticCurveTo(lerp(d.cx, d.cx - R + i * sw, 0.72), lerp(y0, yb, 0.3), d.cx - R + i * sw, yb); g.stroke(); } g.restore(); p.dot(d.cx, y0 - 4, 5, '#cfdcff', clamp(open));
        p.text('機器先接', d.cx, y0 + H * 0.56, { s: mob ? 18 : 22, w: 800, a: map(open, 0.7, 1), halo: '#2a56cf' });
      }

      /* 桌子 */
      p.box(d.cx - d.dh, d.desk, deskW, 10, 4, '#7d9cf0'); p.box(d.cx - d.dh + 8, d.desk + 10, deskW - 16, h - d.desk - (mob ? 34 : 36), 8, '#14235a', '#2b3a70', 1.5);

      /* 第一步：來一張、處理一張 */
      if (st === 1) { const k = (T * 0.37) % 1, x = lerp(d.cx - d.dh * 0.45, d.cx + d.dh * 0.6, E.io(map(k, 0.45, 0.85))); slip(g, d, x, d.desk - 9, 0, k > 0.62 ? 'gold' : 'plain', map(k, 0, 0.1) * (1 - map(k, 0.92, 1)), 1.25); }
      /* 桌上那一堆；撐傘以後，一張一張被接走 */
      if (cnt > 0) for (let i = 0; i < Math.min(NP, cnt); i++) {
        const q = d.pile[i], red = i === RED, k = red ? 0 : map(drain, q.a * 0.72, q.a * 0.72 + 0.28); if (k >= 1) continue; const e = E.io(k), tx = q.side < 0 ? w * (mob ? 0.115 : 0.105) : w * (mob ? 0.885 : 0.895); let x = lerp(q.x, tx, e), y = lerp(q.y, bin - 20, e) - Math.sin(k * Math.PI) * 40;
        if (red) { const f = s.k(5, 3.6, 4.6); y = lerp(q.y, d.desk - 13, f); if (st >= 6) continue; p.glow(x, y, 34, C.red, 0.55 + 0.2 * Math.sin(T * 5)); }
        slip(g, d, x, y, q.r * (1 - e), red ? 'red' : k > 0.4 ? (q.side < 0 ? 'dim' : 'blue') : 'plain', 1 - map(k, 0.86, 1), red ? 1.15 : 1);
      }
      if (st === 4) { const q = d.pile[RED], a = s.k(4, 2.6, 3.4), y = q.y; p.glow(q.x, y, 58, C.red, a * (0.75 + 0.25 * Math.sin(T * 5))); p.ring(q.x, y, (mob ? 20 : 25) + 2 * Math.sin(T * 5), '#fff', 2.4, a); slip(g, d, q.x, y, q.r, 'red', a * 0.95, 1.15); }

      /* 兩邊的去處 */
      const la = s.still ? 1 : s.k(5, 1.6, 2.3); if (la > 0) for (const [q, a, b, c] of [[-1, '沒裝到的', '記下理由，結案', C.mute], [1, '有新版的', '換好、測過、分批上線', C.goldL]]) { const x = q < 0 ? (mob ? 8 : 14) : w - (mob ? 8 : 14), al = q < 0 ? 'left' : 'right'; p.text(a, x, bin + (mob ? 14 : 16), { s: mob ? 15 : 17, w: 800, c, al, a: la, halo: '#0a1130' }); p.text(b, x, bin + (mob ? 34 : 39), { s: mob ? 14 : 15.5, w: 600, c: C.ink, al, a: la, halo: '#0a1130', max: mob ? 84 : 0, b: mob ? 'top' : 'middle' }); }

      /* 桌面剩下的四種 */
      const cols = mob ? 2 : 4, gap = 7, cw = (deskW - 24 - gap * (cols - 1)) / cols, ch = mob ? 38 : 44, y0 = d.desk + (mob ? 17 : 22); LEFT4.forEach((t, i) => { const k = s.still ? 1 : s.k(6, 0.4 + i * 0.35, 0.9 + i * 0.35, E.back); if (k <= 0) return; const x = d.cx - d.dh + 12 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap), hot = i === 2; if (hot) p.glow(x + cw / 2, y + ch / 2, cw * 0.62, C.red, 0.5 * clamp(k)); p.box(x, y + (1 - clamp(k)) * 14, cw, ch, 8, hot ? '#7c2630' : '#22388a', hot ? '#ff8a80' : '#7ea2ff', 1.8, clamp(k)); p.text(t, x + cw / 2, y + ch / 2 + (1 - clamp(k)) * 14, { s: mob ? 15.5 : 16, w: 700, a: clamp(k) }); });

      /* 標題 */
      const [a, b] = HEAD[st], hot = st === 3 || st === 4, ty = mob ? 84 : 94, tg = g.createLinearGradient(0, 0, 0, ty + 24); tg.addColorStop(0, 'rgba(6,10,24,.97)'); tg.addColorStop(ty / (ty + 24), 'rgba(7,12,29,.94)'); tg.addColorStop(1, 'rgba(7,12,29,0)'); g.fillStyle = tg; g.fillRect(0, 0, w, ty + 24);   /* 紙從標題下面才看得到，不會從字中間穿過去 */
      p.text(a, w / 2, mob ? 28 : 30, { s: mob ? 17 : 19, w: 700, c: st > 4 ? C.blueL : C.mute, halo: '#0a1130' }); p.text(b, w / 2, mob ? 62 : 66, { s: mob ? (st === 4 || st === 5 ? 20 : 27) : st === 4 || st === 5 ? 26 : 34, w: 800, c: hot ? C.redL : st > 4 ? C.goldL : C.ink, halo: '#0a1130' });
      p.text('畫面上 1 秒，是真實的 1 小時', w / 2, h - (mob ? 14 : 15), { s: 14, w: 600, c: C.mute });
    }
  });
};
