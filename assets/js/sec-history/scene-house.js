/*
 * 同一棟房子，七種人各看哪一塊
 * 弱點掃描、滲透測試、紅隊、藍隊、紫隊、稽核、白隊，走的是同一份平面圖。
 * 天窗是這張圖的線索：掃描的清單上沒有它，紅隊就從那裡進來，紫隊才把感應器補上。
 */
export default ({ scene, Pen, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  const CELL = { trent: 2, red: 3, bob: 4, guard: 6 }, VIO = '#b48cff', SKY = '#8fd0ff', PALE = '#d7e2ff';
  const ROOM = [['閣樓', '監控室', '檔案室'], ['辦公室', '走廊', '會議室'], ['大廳', '機房', '金庫']];
  const INFO = [
    ['弱點掃描', SKY, '機器做，天天都行', '清單上沒有的毛病'],
    ['滲透測試', C.gold, '請人動手，先講好範圍和日子', '範圍外面的地方'],
    ['紅隊', C.red, '請人扮壞人，目標是金庫', '他這次沒走的路'],
    ['藍隊', C.blueL, '自家的守衛，盯著警報', '沒裝感應器的房間'],
    ['紫隊', VIO, '紅隊和藍隊坐下來重播', '還沒演過的招'],
    ['稽核', PALE, '這次不開門，先看證據', '規定裡沒寫的事'],
    ['白隊', '#ffffff', '少數先知道的人，負責喊停', '']
  ];
  const AUDIT = [['大門每天上鎖', '有紀錄', 1], ['鑰匙有人保管', '有簽名', 1], ['備份救得回來', '拿不出證據', 0]];

  /* 圓框人物 */
  const who = (s, p, g, key, x, y, r, col, a, tag) => {
    if (a <= 0.01) return; const im = s.d.im, o = g.globalAlpha; p.glow(x, y, r * 2, col, 0.5 * a); g.save(); g.globalAlpha = o * clamp(a); g.beginPath(); g.arc(x, y, r, 0, TAU); g.closePath(); g.fillStyle = '#0d1638'; g.fill(); g.save(); g.clip(); if (im && im.complete && im.naturalWidth) g.drawImage(im, CELL[key] * 176 + 4, 0, 168, 172, x - r, y - r, r * 2, r * 2); g.restore(); g.restore(); p.ring(x, y, r, col, 2.6, a); if (tag) p.chip(tag, x, y + r + 11, { s: s.mob ? 14 : 15, px: 8, h: s.mob ? 23 : 25, bg: '#0b1230', bd: col, fg: '#fff', a });
  };
  const bang = (p, x, y, r, a) => { if (a <= 0.01) return; p.dot(x, y, r, C.gold, a); p.text('！', x + r * 0.02, y + 0.5, { s: r * 1.5, c: '#2a1c02', w: 800, a }); };
  const sensor = (p, x, y, k, T, hot = 0) => { if (k <= 0.01) return; const r = 5.5 * k; p.glow(x, y, 20, hot ? C.red : C.blue, 0.8 * k); p.dot(x, y, r, hot ? C.redL : C.blueL); for (let i = 0; i < 2; i++) { const q = (T * 0.7 + i * 0.5) % 1; p.ring(x, y, r + q * 15, hot ? C.red : C.blue, 1.5, (1 - q) * 0.7 * k); } };

  scene('house', {
    bg: 'plain',
    init(s) {
      const chips = s.d.chips = s.el.querySelectorAll('[data-go]'); chips.forEach((b) => b.addEventListener('click', () => s.el.fx && s.el.fx.userGo(Number(b.dataset.go))));
      const im = s.d.im = new Image(); im.onload = () => s.draw(); im.src = new URL('../../img/technical/cybersecurity-history/acts/cast.webp?v=2', import.meta.url).href;
    },
    step(s, step) { s.d.chips.forEach((b) => { const on = Number(b.dataset.go) === step; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); },
    layout(s) {
      const { w, h, mob } = s, d = s.d; d.L = mob ? 14 : 388; d.R = w - (mob ? 14 : 40); d.top = mob ? 190 : 126; d.bot = h - (mob ? 16 : 26); d.cw = (d.R - d.L) / 3; d.rh = (d.bot - d.top) / 3; d.r = mob ? (w < 300 ? 17 : 19) : 25; d.ry = d.top - (mob ? 26 : 36);
      const c = (i, j, ox = 0, oy = 0) => [d.L + d.cw * (i + 0.5 + ox), d.top + d.rh * (j + 0.5 + oy)], lo = mob ? 0.06 : 0.1; d.c = c; d.sky = [d.L + d.cw * 0.52, d.ry + (mob ? 15 : 20)];
      d.out = mob ? d.L + 18 : d.L - 40; d.path = [[d.sky[0], d.sky[1] - (mob ? 24 : 34)], [d.sky[0], c(0, 0)[1] + 4], c(0, 1, 0.02, lo), c(1, 1, 0, lo), c(1, 2, 0, lo), c(2, 2, mob ? -0.24 : -0.27, lo)];
      d.sen = [[c(0, 0)[0] + d.cw * 0.26, d.top + 15], [c(0, 1)[0] + d.cw * 0.26, d.top + d.rh + 15], [c(1, 1)[0] + d.cw * 0.26, d.top + d.rh + 15], [c(1, 2)[0] + d.cw * 0.26, d.top + d.rh * 2 + 15]];
      d.open = [[d.L, d.bot - (mob ? 30 : 32), 1], [d.L, c(0, 1)[1], 0], [d.R, c(2, 0)[1], 0], [d.R, c(2, 1)[1], 1], [c(2, 2, 0.16, 0.03)[0], c(2, 2, 0.16, 0.03)[1], 0]];
      const r = seeded(9); d.star = Array.from({ length: mob ? 34 : 90 }, () => [r() * w, r() * (mob ? 170 : h * 0.55), 0.5 + r() * 1.1, r() * 6]);
    },
    /* 房子本身不會動，先畫好存起來 */
    backdrop(s, g) {
      const { w, h, mob, d } = s, p = new Pen(g), { L, R, top, bot, cw, rh, ry } = d; const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#070b1e'); sky.addColorStop(0.7, '#14204f'); sky.addColorStop(1, '#1d2c63'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      if (!mob) { p.glow(w - 74, 54, 90, '#cfdcff', 0.5); p.dot(w - 74, 54, 17, '#eef3ff'); p.dot(w - 67, 49, 14, '#0c1330'); }
      g.fillStyle = '#0a1029'; g.fillRect(0, bot, w, h - bot); p.line(0, bot, w, bot, '#3c50a0', 2, 0.8);
      /* 屋頂和天窗 */
      g.fillStyle = '#26366f'; g.strokeStyle = '#6f88d8'; g.lineWidth = 2; g.beginPath(); g.moveTo(L - 12, top); g.lineTo(L + cw * 0.3, ry); g.lineTo(R - cw * 0.3, ry); g.lineTo(R + 12, top); g.closePath(); g.fill(); g.stroke();
      for (let i = 1; i < 4; i++) p.line(L + cw * 0.3 - i * (cw * 0.3 + 12) / 4, lerp(ry, top, i / 4), R - cw * 0.3 + i * (cw * 0.3 + 12) / 4, lerp(ry, top, i / 4), '#3a4c90', 1, 0.8);
      const [sx, sy] = d.sky; g.fillStyle = '#bcd6ff'; g.strokeStyle = '#e8f1ff'; g.beginPath(); g.moveTo(sx - 15, sy + 7); g.lineTo(sx - 9, sy - 8); g.lineTo(sx + 17, sy - 8); g.lineTo(sx + 15, sy + 7); g.closePath(); g.fill(); g.stroke(); p.line(sx + 3, sy - 8, sx, sy + 7, '#6f88d8', 1.6);
      /* 房間 */
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = L + i * cw, y = top + j * rh, l = g.createLinearGradient(0, y, 0, y + rh); l.addColorStop(0, '#1e2f68'); l.addColorStop(1, '#142050'); g.fillStyle = l; g.fillRect(x, y, cw, rh); p.glow(x + cw / 2, y + 8, cw * 0.5, '#6f8fe8', 0.22); g.fillStyle = '#31437f'; g.fillRect(x, y + rh - 5, cw, 5); p.text(ROOM[j][i], x + 9, y + 15, { s: mob ? 14 : 15, c: '#93a6dc', w: 700, al: 'left' }); }
      for (let i = 1; i < 3; i++) p.line(L + i * cw, top, L + i * cw, bot, '#5068b4', 2.4); for (let j = 0; j <= 3; j++) p.line(L, top + j * rh, R, top + j * rh, '#5068b4', 2.4); p.line(L, top, L, bot, '#8098e0', 4); p.line(R, top, R, bot, '#8098e0', 4);
      const u = mob ? 0.8 : 1, fl = (j) => top + (j + 1) * rh - 5;
      /* 大廳的門、三扇窗 */
      p.box(L - 4, fl(2) - 52 * u, 9, 52 * u, 2, '#c98a4a', '#ffd9a0', 1.5); for (const [x, j] of [[L, 1], [R, 0], [R, 1]]) p.box(x - 4, top + j * rh + rh / 2 - 18 * u, 8, 36 * u, 2, '#9cc4ff', '#e8f1ff', 1.4);
      p.box(L + cw * 0.5, fl(2) - 7, cw * 0.38, 7, 3, '#7c3f5a', null); p.box(L + cw * 0.58, fl(2) - 38 * u, 4, 31 * u, 1, '#8798cf', null); p.glow(L + cw * 0.58 + 2, fl(2) - 40 * u, 26 * u, '#ffd9a0', 0.8); p.box(L + cw * 0.58 - 9 * u, fl(2) - 47 * u, 22 * u, 11 * u, 3, '#ffe3b0', null);
      /* 閣樓的箱子和梯子 */
      p.box(L + 12, fl(0) - 24 * u, 28 * u, 24 * u, 2, '#8a6a4a', '#c9a070', 1.2); p.box(L + 20, fl(0) - 42 * u, 22 * u, 18 * u, 2, '#775a3e', '#b89062', 1.2);
      /* 辦公室的桌子 */
      p.box(L + cw * 0.58, fl(1) - 26 * u, cw * 0.34, 4, 1, '#a98258', null); p.box(L + cw * 0.61, fl(1) - 22 * u, 3, 22 * u, 1, '#8a6a4a', null); p.box(L + cw * 0.87, fl(1) - 22 * u, 3, 22 * u, 1, '#8a6a4a', null); p.box(L + cw * 0.67, fl(1) - 45 * u, 25 * u, 17 * u, 2, '#0c1330', '#7f9be8', 1.4);
      /* 走廊的樓梯 */
      const st = (x0, y0, x1, y1, n) => { g.strokeStyle = '#8ca3e6'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, y0); for (let i = 0; i < n; i++) { const X = lerp(x0, x1, (i + 1) / n), Y = lerp(y0, y1, (i + 1) / n); g.lineTo(lerp(x0, x1, i / n), Y); g.lineTo(X, Y); } g.stroke(); };
      st(L + cw * 1.08, fl(1), L + cw * 1.42, fl(0) + 7, mob ? 7 : 8); st(L + cw * 1.58, fl(2), L + cw * 1.92, fl(1) + 7, mob ? 7 : 8);
      /* 監控室的螢幕牆 */
      for (let i = 0; i < 3; i++) p.box(L + cw * (1.5 + i * 0.155), top + 26 * u, cw * 0.14, 19 * u, 2, '#0c1330', '#7f9be8', 1.4); p.box(L + cw * 1.5, top + 52 * u, cw * 0.44, 5, 2, '#5068b4', null);
      /* 機房的機櫃 */
      for (let i = 0; i < 2; i++) { const x = L + cw * (1.08 + i * 0.17); p.box(x, fl(2) - 56 * u, cw * 0.15, 56 * u, 2, '#0c1330', '#7f9be8', 1.4); for (let k = 0; k < 5; k++) { p.line(x + 4, fl(2) - 49 * u + k * 10 * u, x + cw * 0.15 - 9, fl(2) - 49 * u + k * 10 * u, '#46589a', 1.6); p.dot(x + cw * 0.15 - 5, fl(2) - 49 * u + k * 10 * u, 1.5, k % 2 ? '#8fe3c0' : '#8fb4ff'); } }
      /* 檔案室的書架 */
      const cols = ['#c9a25a', '#7f9be8', '#a86b7a', '#8fb4d8', '#d8c8a0']; for (let k = 0; k < 2; k++) { const y = top + rh * (0.5 + k * 0.3); p.line(L + cw * 2.5, y, L + cw * 2.93, y, '#a98258', 3); for (let i = 0; i < (mob ? 7 : 11); i++) p.box(L + cw * 2.51 + i * (mob ? 6 : 7), y - (13 + (i * 7 + k * 3) % 6) * u, mob ? 4.5 : 5.5, (12 + (i * 7 + k * 3) % 6) * u, 0.5, cols[(i + k) % 5], null); }
      /* 會議室的桌子 */
      p.box(L + cw * 2.2, fl(1) - 22 * u, cw * 0.6, 6, 3, '#a98258', null); p.box(L + cw * 2.47, fl(1) - 16 * u, 8, 16 * u, 1, '#8a6a4a', null);
      /* 金庫的圓門 */
      const [vx, vy] = d.c(2, 2, 0.16, 0.03), vr = (mob ? 27 : 36); p.glow(vx, vy, vr * 2.1, C.gold, 0.55); p.dot(vx, vy, vr, '#6b5220'); p.ring(vx, vy, vr, C.gold, 3.5); p.ring(vx, vy, vr * 0.66, C.goldL, 2); for (let i = 0; i < 3; i++) { const t = i * Math.PI / 3; p.line(vx - Math.cos(t) * vr * 0.5, vy - Math.sin(t) * vr * 0.5, vx + Math.cos(t) * vr * 0.5, vy + Math.sin(t) * vr * 0.5, C.goldL, 3); } p.dot(vx, vy, 6, C.gold); d.v = [vx, vy, vr];
    },
    draw(s, p, g) {
      const { w, h, mob, d } = s, st = s.still ? 7 : Math.max(1, s.step), T = s.still ? 1 : s.T, { L, R, top, bot, cw, rh } = d, B = mob ? d.r + 2 : d.r, one = (i) => s.still ? (i === 7 ? 1 : 0) : s.on(i, i, 0.35), v = d.v || d.c(2, 2);
      d.star.forEach(([x, y, r, f]) => p.dot(x, y, r, '#cfdcff', 0.35 + 0.35 * Math.sin(T * 1.2 + f)));

      /* 左上角的說明牌 */
      INFO.forEach(([n, col, a1, a2], i) => {
        const a = one(i + 1); if (a <= 0.01) return; const x = mob ? 18 : 40, al = 'left'; p.text(n, x, mob ? 32 : 92, { s: mob ? 26 : 38, c: col, w: 800, al, a }); p.text(`${i + 1}／7`, mob ? w - 18 : 322, mob ? 32 : 92, { s: mob ? 15 : 16, c: C.mute, w: 700, al: 'right', a });
        p.text(a1, x, mob ? 60 : 132, { s: mob ? 16 : 19, c: '#fff', w: 600, al, b: 'top', a, max: mob ? w - 36 : 292, lh: 1.45 }); const y2 = mob ? 92 : 200; p.text(a2 ? '它看不到' : '它看得到', x, y2, { s: mob ? 14.5 : 16, c: C.mute, al, b: 'top', a }); p.text(a2 || '全部的人在做什麼', mob ? x + 68 : x, mob ? y2 - 1 : y2 + 26, { s: mob ? 16 : 19, c: a2 ? C.goldL : C.blueL, w: 700, al, b: 'top', a, max: mob ? w - 104 : 292 });
      });

      /* 桌機左下角：這一步是誰、手上拿什麼 */
      if (!mob) {
        const a = one(1); if (a > 0.01) { const x0 = 40, y0 = 306, W = 250, k = s.k(1, 0.6, 4, E.sin), X = lerp(L - 24, R + 24, k), hit = [map(X, L, L + 26), 0, map(X, R, R + 24)]; p.box(x0, y0, W, 176, 12, '#f2ead6', '#c9b98a', 1.5, a * s.k(1, 0.1, 0.6)); p.text('機器手上的清單', x0 + 16, y0 + 24, { s: 16, c: '#6b5a30', w: 800, al: 'left', a: a * s.k(1, 0.2, 0.7) }); ['生鏽的鎖', '破掉的玻璃', '關不緊的窗'].forEach((t, i) => { const y = y0 + 66 + i * 42, q = clamp(hit[i]); p.line(x0 + 12, y - 21, x0 + W - 12, y - 21, '#cbbd94', 1, a); if (q > 0) p.box(x0 + 8, y - 17, W - 16, 34, 7, '#ffd76a', null, 0, a * q); p.text(t, x0 + 18, y, { s: 17.5, c: '#232020', w: 700, al: 'left', a: a * s.k(1, 0.3, 0.8) }); p.text('找到了', x0 + W - 18, y, { s: 16, c: '#7a4a00', w: 800, al: 'right', a: a * q }); }); }
        const big = (i, list) => { const q = one(i); if (q > 0.01) list.forEach(([k, col, x, r]) => who(s, p, g, k, x, 398 + (1 - q) * 16, r, col, q)); };
        big(2, [['red', C.gold, 112, 70]]); big(3, [['red', C.red, 112, 70]]); big(4, [['guard', C.blue, 112, 70]]); big(5, [['red', C.red, 100, 58], ['guard', C.blue, 224, 58]]); big(7, [['trent', '#ffffff', 112, 70]]);
      }

      const P = (k) => p.at(d.path, k), guardHome = d.c(1, 0, -0.22, 0.12), R1 = d.r;

      /* 1 弱點掃描：一道光掃過全部門窗 */
      const a1 = one(1); if (a1 > 0.01) {
        const k = s.k(1, 0.6, 4, E.sin), X = lerp(L - 24, R + 24, k); if (k > 0 && k < 1) { const l = g.createLinearGradient(X - 74, 0, X + 6, 0); l.addColorStop(0, 'rgba(143,208,255,0)'); l.addColorStop(1, 'rgba(143,208,255,.42)'); g.save(); g.globalAlpha *= a1; g.fillStyle = l; g.fillRect(X - 74, d.ry - 6, 80, bot - d.ry + 6); g.restore(); p.line(X + 6, d.ry - 6, X + 6, bot, '#e0f2ff', 2.4, a1); }
        d.open.forEach(([x, y, bad]) => { const q = E.back(map(X, x, x + 26)); if (q <= 0) return; p.ring(x, y, (mob ? 12.5 : 20) + 10 * (1 - clamp(q)), bad ? C.gold : SKY, 2, a1 * clamp(q)); if (bad) bang(p, x, y, (mob ? 9.5 : 11) * clamp(q), a1); else p.mark(x, y, (mob ? 8.5 : 10) * clamp(q), true, a1); });
        const q = s.k(1, 4.1, 4.7); p.ring(d.sky[0], d.sky[1], 24, C.redL, 2, a1 * q * (0.6 + 0.4 * Math.sin(T * 5))); p.text('天窗不在清單上', d.sky[0] + 34, d.ry - 13, { s: mob ? 15 : 17, c: C.redL, w: 800, al: 'left', a: a1 * q, halo: '#0b1230' });
        p.text('舊毛病', L + (mob ? 22 : -24), d.open[0][1] - (mob ? 30 : 0), { s: mob ? 14 : 15.5, c: C.goldL, w: 700, al: mob ? 'left' : 'right', a: a1 * s.k(1, 1.2, 1.7), halo: '#0b1230' });
      }

      /* 2 滲透測試：只打講好的那兩間 */
      const a2 = one(2); if (a2 > 0.01) {
        const f = s.k(2, 0.2, 1), o = mob ? 5 : 9; g.save(); g.globalAlpha *= a2 * f; g.strokeStyle = C.gold; g.lineWidth = 2.6; g.setLineDash([9, 7]); g.lineDashOffset = -T * 9; g.strokeRect(L - o, top + rh - o, cw + o + (mob ? 1 : 3), rh * 2 + o * 2); g.restore(); p.chip('講好的範圍', L + cw / 2, top + rh - o - (mob ? 12 : 5), { s: mob ? 14 : 15.5, bg: '#3a2b08', bd: C.gold, fg: C.goldL, a: a2 * f });
        const yD = d.open[0][1] - 8, yW = d.open[1][1], go = s.k(2, 0.8, 1.7), op = s.k(2, 2, 2.5), up = s.k(2, 3, 3.8), sh = st === 2 && s.t > 3.9 && s.t < 4.5 ? Math.sin(s.t * 46) * 2 : 0, x = lerp(mob ? -24 : L - 108, d.out, go) + sh, y = lerp(yD, yW, up);
        if (op > 0) { p.glow(L + 12, yD, 60, C.red, 0.7 * op * a2); g.save(); g.globalAlpha *= a2 * op; g.fillStyle = '#ffd9a0'; g.beginPath(); g.moveTo(L - 4, bot - 6); g.lineTo(L - 4, bot - 50); g.lineTo(L + 24 * op, bot - 44); g.lineTo(L + 24 * op, bot - 12); g.closePath(); g.fill(); g.restore(); p.chip('打得開', L + (mob ? 64 : 76), yD - 2, { s: mob ? 14 : 15.5, bg: '#4a1820', bd: C.red, fg: '#fff', a: a2 * s.k(2, 2.3, 2.7) }); }
        const no = s.k(2, 4.5, 4.9); p.chip('打不開', L + (mob ? 74 : 76), yW - (mob ? 0 : 2), { s: mob ? 14 : 15.5, bg: '#152a66', bd: C.blue, fg: '#fff', a: a2 * no }); who(s, p, g, 'red', x, y, R1, C.gold, a2);
      }

      /* 紅隊走的那條路：第三、四、五步都用它 */
      const trail = (k, col, a, wd = 3) => { if (k <= 0 || a <= 0.01) return; g.save(); g.lineDashOffset = -T * 14; p.poly(d.path, col, wd, a, k, [3, 9]); g.restore(); };

      /* 3 紅隊：從天窗進來，一路走到金庫，守衛不知道 */
      const a3 = one(3); if (a3 > 0.01) {
        const k = s.k(3, 0.6, 5, E.sin), [x, y] = P(k), got = s.k(3, 5, 5.5, E.back); trail(k, C.redL, a3); who(s, p, g, 'guard', guardHome[0], guardHome[1], R1 * 0.92, C.blue, a3 * 0.9); const z = (T * 0.6) % 1; p.text('沒聽到警報', guardHome[0], mob && d.rh < 128 ? guardHome[1] + R1 + 13 : Math.max(guardHome[1] - R1 - (mob ? 14 : 15), top + 31), { s: mob ? 14 : 15.5, c: '#dfe8ff', w: 700, a: a3 * s.k(3, 1.6, 2.1) * (0.92 + z * 0.08), halo: '#0b1230' });
        if (got > 0) { p.glow(v[0], v[1], 110 * clamp(got), C.gold, 0.8 * a3); p.chip('走到了', v[0], v[1] - (mob ? 42 : 56), { s: mob ? 14 : 16, bg: '#4a1820', bd: C.red, fg: '#fff', a: a3 * clamp(got) }); } who(s, p, g, 'red', x, y, R1, C.red, a3);
      }

      /* 4 藍隊：只有機房裝了感應器，響的時候已經是第四間 */
      const a4 = one(4); if (a4 > 0.01) {
        const k = s.k(4, 0.3, 3, E.sin) * 0.8, [x, y] = P(k), hot = s.k(4, 3, 3.3), run = s.k(4, 3.5, 4.7), stop = s.k(4, 4.7, 5.1, E.back); trail(k, C.redL, a4 * 0.8);
        for (let i = 0; i < 3; i++) { const q = map(k, 0.14 + i * 0.2, 0.2 + i * 0.2), [cx, cy] = d.sen[i]; p.ring(cx, cy, 7, C.dim, 1.8, a4, 0, TAU); p.text('沒裝', cx - (mob ? 0 : 12), cy + (mob ? 18 : 0.5), { s: 14, c: C.goldL, w: 700, al: mob ? 'center' : 'right', a: a4 * q, halo: '#16214d' }); }
        sensor(p, ...d.sen[3], a4, T, hot > 0); if (hot > 0) { for (let i = 0; i < 3; i++) p.box(L + cw * (1.5 + i * 0.155), top + 26 * (mob ? 0.8 : 1), cw * 0.14, 19 * (mob ? 0.8 : 1), 2, Math.sin(T * 12) > 0 ? C.red : '#5a1c26', C.redL, 1.4, a4 * hot); p.glow(L + cw * 1.72, top + 34, 70, C.red, 0.6 * a4 * hot); }
        const way = [guardHome, d.c(1, 0, 0.1, 0.16), d.c(1, 1, 0.3, 0.06), d.c(1, 2, 0.33, 0.12)], [gx, gy] = p.at(way, run); who(s, p, g, 'red', x - (mob ? 12 : 14) * run, y, R1, C.red, a4); who(s, p, g, 'guard', gx, gy, R1, C.blue, a4); if (stop > 0) p.ring(gx, gy, R1 + 9 * clamp(stop), C.blueL, 3, a4 * clamp(stop));
        p.chip('走到第四間，警報才響', d.L + cw * 1.5, d.ry - (mob ? 0 : 2), { s: mob ? 15 : 17, bg: '#152a66', bd: C.blue, fg: '#fff', a: a4 * s.k(4, 4, 4.5) });
      }

      /* 5 紫隊：同一條路慢慢重播，缺的感應器當場補上 */
      const a5 = one(5); if (a5 > 0.01) {
        const k = s.k(5, 0.9, 5, E.sin) * 0.8, [x, y] = P(k), m = d.c(2, 1, 0, 0.02); p.glow(m[0], m[1] + 10, cw * 0.55, VIO, 0.5 * a5); trail(1, VIO, a5 * 0.34, 2); trail(k, VIO, a5, 3.4); p.glow(x, y, 30, VIO, a5); p.dot(x, y, 7, '#fff', a5); p.ring(x, y, 12, VIO, 2.4, a5);
        for (let i = 0; i < 4; i++) { const q = i === 3 ? 1 : E.back(map(k, 0.16 + i * 0.2, 0.24 + i * 0.2)); sensor(p, ...d.sen[i], clamp(q) * a5, T + i); if (i < 3) p.text('補上', d.sen[i][0] - (mob ? 0 : 14), d.sen[i][1] + (mob ? 19 : 0.5), { s: 14, c: C.blueL, w: 800, al: mob ? 'center' : 'right', a: a5 * clamp(q), halo: '#16214d' }); }
        const o = mob ? 24 : 42; who(s, p, g, 'red', m[0] - o, m[1], R1 * 0.95, C.red, a5); who(s, p, g, 'guard', m[0] + o, m[1], R1 * 0.95, C.blue, a5);
      }

      /* 6 稽核：拿著規定一條一條對 */
      const a6 = one(6); if (a6 > 0.01) {
        const b = d.c(2, 0, -0.24, 0.1); p.glow(b[0], b[1], cw * 0.7, PALE, 0.34 * a6); who(s, p, g, 'bob', b[0], b[1], R1, PALE, a6); const x0 = mob ? L + 8 : 36, y0 = mob ? top + rh + 5 : 280, W = mob ? R - L - 16 : 302, rr = mob ? 52 : 58; p.box(x0, y0, W, rr * 3 + 40, 12, '#f2ead6', '#c9b98a', 1.5, a6 * s.k(6, 0.3, 0.9)); p.text('說好要做的', x0 + 16, y0 + 22, { s: mob ? 15 : 16, c: '#6b5a30', w: 800, al: 'left', a: a6 * s.k(6, 0.5, 1) }); p.text('證據', x0 + W - 16, y0 + 22, { s: mob ? 15 : 16, c: '#6b5a30', w: 800, al: 'right', a: a6 * s.k(6, 0.5, 1) });
        AUDIT.forEach(([t, e, ok], i) => { const q = s.k(6, 1 + i * 1.3, 1.5 + i * 1.3), e2 = s.k(6, 1.6 + i * 1.3, 2 + i * 1.3, E.back), y = y0 + 40 + rr * (i + 0.5); p.line(x0 + 12, y0 + 40 + rr * i, x0 + W - 12, y0 + 40 + rr * i, '#cbbd94', 1, a6); p.text(t, x0 + 16, y, { s: mob ? 16 : 17.5, c: '#232020', w: 700, al: 'left', a: a6 * q }); p.mark(x0 + W - 24, y, 11 * clamp(e2), !!ok, a6); p.text(e, x0 + W - 42, y, { s: mob ? 15 : 16, c: ok ? '#2452b8' : '#b3261e', w: 800, al: 'right', a: a6 * clamp(e2) }); });
      }

      /* 7 白隊：在屋頂上，看得到全部，手上有一顆停止鈕 */
      const a7 = one(7); if (a7 > 0.01) {
        const t = [L + cw * 1.5, d.ry - (mob ? 2 : 6)], hit = s.still ? 1 : s.k(7, 3.4, 4.6, E.out), froze = hit > 0.25, U = froze ? 2.2 : T, M = [['red', P(0.8 + Math.sin(U * 0.5) * 0.04), C.red, '紅隊'], ['guard', [guardHome[0] + Math.sin(U * 0.9) * 8, guardHome[1]], C.blue, '藍隊'], ['bob', d.c(2, 0, -0.24, 0.02), PALE, '稽核']];
        M.forEach(([, [x, y], col], i) => p.line(t[0], t[1] + 6, x, y, '#fff', 1.4, a7 * 0.5 * s.k(7, 0.6 + i * 0.25, 1.2 + i * 0.25), [5, 6])); M.forEach(([k, [x, y], col, tag], i) => who(s, p, g, k, x, y, R1, col, a7 * s.k(7, 0.3 + i * 0.25, 0.8 + i * 0.25), tag));
        if (hit > 0 && hit < 1) p.ring(t[0], t[1], lerp(20, w * 0.62, hit), '#fff', 5 * (1 - hit) + 1, a7 * (1 - hit)); who(s, p, g, 'trent', t[0], t[1], R1 * 1.12, '#fff', a7); const bx = t[0] + (mob ? 46 : 62), press = froze ? 2 : 0; p.dot(bx, t[1] + 9, mob ? 16 : 19, '#5a141c', a7); p.dot(bx, t[1] + 4 + press, mob ? 16 : 19, froze ? '#c92f28' : C.red, a7); p.text('停', bx, t[1] + 4.5 + press, { s: mob ? 16 : 19, c: '#fff', w: 800, a: a7 }); if (froze) p.glow(bx, t[1] + 4, 60, C.red, 0.7 * a7 * (1 - hit * 0.5));
        p.chip('白隊', t[0] - (mob ? 50 : 66), t[1] + 4, { s: mob ? 14 : 15, px: 8, h: mob ? 23 : 25, bg: '#0b1230', bd: '#fff', fg: '#fff', a: a7 });
      }
    }
  });
};
