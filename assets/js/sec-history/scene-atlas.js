/* 第八針：八個戰場，會生的病都不一樣。一個玻璃罩一個戰場；最後一步，病從一個罩子跳到下一個 */
const W8 = [
  { n: '電報與電話', as: '一條神經', ill: '半路被偷聽、被改字', cure: '內容加密，收到的再核對一次', undo: '話傳出去，收不回來', cap: '一則訊息，只寫對方需要知道的', ok: 0 },
  { n: '共用大電腦', as: '住滿動物的大樹', ill: '翻得到別的住戶的東西', cure: '一戶一戶隔開，只給看該看的', undo: '密碼能換，被看過的收不回來', cap: '一個帳號，一次最多翻幾份檔案', ok: 0.5 },
  { n: '個人電腦', as: '種滿同一個品種的田', ill: '打得穿一台，就打得穿一大批', cure: '先裝好更新，再留一份離線備份', undo: '有備份，電腦就裝得回來', cap: '每天備份，最多丟一天的檔案', ok: 1 },
  { n: '網站', as: '張著嘴的海葵', ill: '有人把命令混在資料裡餵進來', cure: '資料和命令分開放', undo: '網頁放得回去，個資收不回來', cap: '一個帳號，一次最多查幾筆資料', ok: 0.5 },
  { n: '手機', as: '一格一格的蜂巢', ill: '有人把隔板打穿', cure: '廠商推出更新，就趕快裝', undo: '手機能重設，被偷看的收不回來', cap: '照片只讓它看你挑的那幾張', ok: 0.5 },
  { n: '雲端', as: '少一隻補一隻的螞蟻窩', ill: '一把鑰匙，開得了太多門', cure: '收回鑰匙，權限給到剛好夠用', undo: '系統退得回去，資料收不回來', cap: '一把鑰匙，只開一扇門', ok: 0.5 },
  { n: '區塊鏈', as: '蛀了不會再長的牙齒', ill: '程式寫錯，或簽名被騙走', cure: '事前檢查、設上限、大筆的先等', undo: '轉出去的錢，多半救不回來', cap: '一次最多轉多少，大筆的先等一天', ok: 0 },
  { n: 'AI', as: '誰叫就跟誰走的小鴨', ill: '資料裡夾著別人的命令', cure: '限制它碰得到什麼', undo: '看它已經動了什麼', cap: '一次最多寄幾封信、花多少錢', ok: 0.5 }
];
/* 幣安 2026 年 11 月 3 日的說明：假面試 → 工程師的電腦 → 公司內部的 AI 工具 → 拿偷來的權限放一個程式上去 → 轉帳 */
const HOP = [3, 2, 7, 5, 6], HOPN = ['假的求職面試', '工程師的電腦', '公司的 AI 工具', '跑程式的平台', '簽名系統蓋章，錢被轉走'];

export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  const SKIN = '#cfdcff';
  /* 每一種生物：(x,y)＝罩子中心、r＝罩子半徑、T＝秒、k＝病得多重（0～1） */
  const DRAW = [
    (p, g, x, y, r, T, k) => { /* 電線杆長得像神經元，訊號走到一半變紅 */
      const X = [-0.56, 0, 0.56].map((v) => x + v * r), top = y - 0.34 * r, W = Math.max(1.4, r * 0.03), wire = (a, t) => [lerp(X[a], X[a + 1], t), top + Math.sin(t * Math.PI) * r * 0.17];
      X.forEach((px, i) => { p.line(px, top - r * 0.05, px, y + 0.42 * r, SKIN, W * 1.5, 0.85); p.line(px - r * 0.13, top, px + r * 0.13, top, SKIN, W * 1.2, 0.85); for (const s of [-1, 0, 1]) { const sw = Math.sin(T * 1.3 + i + s) * r * 0.02; p.poly([[px, y + 0.4 * r], [px + s * r * 0.1 + sw, y + 0.5 * r], [px + s * r * 0.17 + sw * 2, y + 0.6 * r]], SKIN, W, 0.6); } });
      for (const a of [0, 1]) p.poly(Array.from({ length: 15 }, (_, i) => wire(a, i / 14)), mix(C.blueL, C.red, a ? k : 0), W, 0.8);
      for (let i = 0; i < 3; i++) { const q = (T * 0.34 + i / 3) % 1, a = q < 0.5 ? 0 : 1, [u, v] = wire(a, (q * 2) % 1), c = a && k > 0.3 ? C.red : C.blueL; p.glow(u, v, r * 0.2, c, 0.9); p.dot(u, v, r * 0.038, a && k > 0.3 ? C.redL : '#fff'); }
    },
    (p, g, x, y, r, T, k) => { /* 大樹：每個亮點是一個住戶 */
      const N = [[-0.42, -0.02], [-0.3, -0.36], [0, -0.5], [0.3, -0.36], [0.42, -0.02], [-0.12, -0.14], [0.14, -0.14]], W = Math.max(1.6, r * 0.05);
      p.line(x, y + 0.58 * r, x, y + 0.02 * r, '#7f93cf', W * 2.2, 0.95); N.forEach(([a, b]) => p.line(x, y + (0.14 + b * 0.16) * r, x + a * r, y + b * r, '#7f93cf', W * 0.8, 0.85)); for (const s of [-1, 1]) p.line(x, y + 0.54 * r, x + s * r * 0.24, y + 0.62 * r, '#7f93cf', W * 0.9, 0.9);
      N.forEach(([a, b], i) => { const hit = map(k, i * 0.11, i * 0.11 + 0.2), px = x + a * r, py = y + b * r + Math.sin(T * 1.1 + i * 2) * r * 0.012; p.dot(px, py, r * 0.15, mix('#1c2e6e', '#5b1a33', hit), 0.95); p.ring(px, py, r * 0.15, mix(C.blueL, C.red, hit), Math.max(1.2, r * 0.018), 0.8); p.glow(px, py, r * 0.22, hit > 0.4 ? C.red : C.blue, 0.6); p.dot(px, py, r * 0.045, hit > 0.4 ? C.redL : '#fff'); });
    },
    (p, g, x, y, r, T, k) => { /* 田：每一株都一模一樣，所以一起倒 */
      for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const s = 0.7 + j * 0.2, px = x + (i - 2) * r * (0.18 + j * 0.045), py = y + (0.12 + j * 0.23) * r, hit = map(k, i * 0.13 + j * 0.05, i * 0.13 + j * 0.05 + 0.22), c = mix(C.blueL, C.red, hit), h = r * 0.34 * s, sw = (Math.sin(T * 1.6 + i * 0.5) * 0.05 + hit * (i > 2 ? -0.75 : 0.75)) * h, W = Math.max(1.3, r * 0.026 * s); p.poly([[px, py], [px + sw * 0.35, py - h * 0.55 * (1 - hit * 0.1)], [px + sw, py - h * (1 - hit * 0.45)]], c, W, 0.9); for (const q of [-1, 1]) { g.save(); g.translate(px + sw * 0.5, py - h * 0.6 * (1 - hit * 0.2)); g.rotate(q * (0.75 + hit * 0.7)); g.fillStyle = c; g.globalAlpha *= 0.85; g.beginPath(); g.ellipse(0, -h * 0.2, h * 0.09, h * 0.24, 0, 0, TAU); g.fill(); g.restore(); } p.dot(px + sw, py - h * (1 - hit * 0.45), W * 1.5, hit > 0.5 ? C.redL : '#fff'); }
    },
    (p, g, x, y, r, T, k) => { /* 海葵：誰塞東西進來都收，紅的那一顆是命令 */
      const by = y + 0.5 * r, W = Math.max(2, r * 0.055); p.glow(x, by, r * 0.55, k > 0.5 ? C.red : C.blue, 0.6);
      for (let i = 0; i < 11; i++) { const a = lerp(-1.15, 1.15, i / 10), L = r * (0.72 - Math.abs(a) * 0.14), sw = Math.sin(T * 1.5 + i * 0.9) * 0.12, pts = Array.from({ length: 8 }, (_, j) => { const t = j / 7; return [x + Math.sin(a * 0.75 + sw * t + a * t * 0.25) * L * t + a * r * 0.13, by - Math.cos(a * 0.75) * L * t]; }), c = mix(i % 2 ? '#7fa2ff' : C.blueL, C.red, map(k, 0.5 + Math.abs(a) * 0.12, 0.8 + Math.abs(a) * 0.12)); p.poly(pts, c, W, 0.85); p.dot(pts[7][0], pts[7][1], W * 0.85, mix('#ffffff', C.redL, k)); }
      g.fillStyle = mix('#33509f', '#7c2630', k); g.beginPath(); g.ellipse(x, by + r * 0.05, r * 0.36, r * 0.13, 0, 0, TAU); g.fill();
      for (let i = 0; i < 5; i++) { const q = (T * 0.22 + i / 5) % 1, bad = i === 2, px = x + Math.sin(i * 2.3 + q * 2) * r * 0.3 * (1 - q), py = lerp(y - 0.66 * r, by - r * 0.06, q), c = bad ? C.red : C.blueL; p.glow(px, py, r * 0.13, c, 0.8 * (1 - map(q, 0.9, 1))); if (bad) p.box(px - r * 0.045, py - r * 0.045, r * 0.09, r * 0.09, 1, C.redL); else p.dot(px, py, r * 0.035, '#fff', 1 - map(q, 0.9, 1)); }
    },
    (p, g, x, y, r, T, k) => { /* 蜂巢：一格一個 App，隔板被打穿 */
      const R = r * 0.235, H = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos(i * TAU / 6 + TAU / 12), Math.sin(i * TAU / 6 + TAU / 12)].map((v) => v * Math.sqrt(3) * 1.06))], ord = [1, 3, 0, 4, 2, 5, 6];
      H.forEach(([a, b], i) => { const hit = map(k, ord[i] * 0.14, ord[i] * 0.14 + 0.2), px = x + a * R, py = y + 0.03 * r + b * R; g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(px + Math.cos(j * TAU / 6) * R, py + Math.sin(j * TAU / 6) * R); g.closePath(); g.fillStyle = mix('#16245c', '#5b1a33', hit); g.fill(); g.strokeStyle = mix(C.blueL, C.red, hit); g.lineWidth = Math.max(1.5, r * 0.03); g.stroke(); const q = R * 0.36; p.box(px - q, py - q, q * 2, q * 2, q * 0.5, mix(['#5b8cff', '#7fa2ff', '#a9c1ff', '#4f7cf0', '#8fb0ff', '#6f96ff', '#b9ccff'][i], C.red, hit), null, 0, 0.9); });
      if (k > 0.05) { const a = -TAU / 12; p.poly([[x + r * 0.74, y - r * 0.42], [x + r * 0.52, y - r * 0.24], [x + r * 0.42, y - r * 0.27], [x + r * 0.2, y - r * 0.06], [x + r * 0.08, y - r * 0.08], [x - r * 0.06, y + r * 0.1]], C.redL, Math.max(1.6, r * 0.035), 0.95, map(k, 0, 0.55)); }
    },
    (p, g, x, y, r, T, k) => { /* 螞蟻窩：少一隻就補一隻；怕的是一把鑰匙開太多門 */
      const R = [[-0.34, -0.2], [0.3, -0.26], [-0.02, 0.08], [-0.4, 0.36], [0.36, 0.34]], L = [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1]], W = Math.max(3, r * 0.1);
      L.forEach(([a, b]) => p.line(x + R[a][0] * r, y + R[a][1] * r, x + R[b][0] * r, y + R[b][1] * r, '#22357a', W, 0.95)); R.forEach(([a, b], i) => { const hit = map(k, 0.15 + i * 0.13, 0.35 + i * 0.13); g.fillStyle = mix('#22357a', '#6a1f35', hit); g.beginPath(); g.ellipse(x + a * r, y + b * r, r * 0.2, r * 0.135, 0, 0, TAU); g.fill(); g.strokeStyle = mix('#5b8cff', C.red, hit); g.lineWidth = Math.max(1.2, r * 0.018); g.stroke(); });
      for (let i = 0; i < 14; i++) { const [a, b] = L[i % 5], q = (T * (0.16 + (i % 3) * 0.04) + i * 0.37) % 1, f = i % 2 ? q : 1 - q, px = x + lerp(R[a][0], R[b][0], f) * r, py = y + lerp(R[a][1], R[b][1], f) * r + Math.sin(T * 9 + i) * r * 0.008, life = Math.min(1, map(q, 0, 0.12), 1 - map(q, 0.88, 1)), an = Math.atan2(R[b][1] - R[a][1], R[b][0] - R[a][0]); for (const o of [-1, 0, 1]) p.dot(px + Math.cos(an) * o * r * 0.03, py + Math.sin(an) * o * r * 0.03, r * (o ? 0.02 : 0.016), '#eef2ff', life); }
      if (k > 0.02) { const kx = x + R[2][0] * r, ky = y - r * 0.56 + map(k, 0, 0.2) * r * 0.3; p.glow(kx, ky, r * 0.34, C.red, 0.9); p.ring(kx, ky, r * 0.075, C.redL, Math.max(2, r * 0.04)); p.line(kx, ky + r * 0.08, kx, ky + r * 0.27, C.redL, Math.max(2, r * 0.04)); p.line(kx, ky + r * 0.26, kx + r * 0.08, ky + r * 0.26, C.redL, Math.max(2, r * 0.04)); p.line(kx, ky + r * 0.19, kx + r * 0.06, ky + r * 0.19, C.redL, Math.max(2, r * 0.04)); }
    },
    (p, g, x, y, r, T, k) => { /* 牙齒：洞蛀出來，就不會自己長回去 */
      g.save(); g.translate(x, y - 0.02 * r); g.scale(r, r); const gr = g.createLinearGradient(0, -0.55, 0, 0.6); gr.addColorStop(0, '#f4f8ff'); gr.addColorStop(1, '#8ea6e6'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(-0.4, -0.3); g.bezierCurveTo(-0.4, -0.62, -0.12, -0.56, 0, -0.47); g.bezierCurveTo(0.12, -0.56, 0.4, -0.62, 0.4, -0.3); g.bezierCurveTo(0.42, -0.02, 0.3, 0.1, 0.27, 0.3); g.bezierCurveTo(0.25, 0.5, 0.2, 0.6, 0.13, 0.56); g.bezierCurveTo(0.06, 0.5, 0.08, 0.2, 0, 0.18); g.bezierCurveTo(-0.08, 0.2, -0.06, 0.5, -0.13, 0.56); g.bezierCurveTo(-0.2, 0.6, -0.25, 0.5, -0.27, 0.3); g.bezierCurveTo(-0.3, 0.1, -0.42, -0.02, -0.4, -0.3); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-0.24, -0.3, 0.05, 0.13, 0.2, 0, TAU); g.fill(); const h = 0.05 + 0.1 * k; g.fillStyle = '#31070f'; g.beginPath(); g.ellipse(0.17, -0.3, h * 1.15, h, -0.3, 0, TAU); g.fill(); g.strokeStyle = C.red; g.lineWidth = 0.022; g.stroke(); g.restore(); p.glow(x + 0.17 * r, y - 0.32 * r, r * (0.16 + 0.24 * k), C.red, 0.9);
      if (k > 0.3) for (let i = 0; i < 5; i++) { const q = (T * 0.5 + i / 5) % 1, px = x + (0.2 + q * (0.34 + i * 0.05)) * r, py = y + (-0.3 - q * 0.2 + q * q * 0.95) * r, a = (1 - map(q, 0.75, 1)) * map(k, 0.3, 0.5); p.dot(px, py, r * 0.045, C.gold, a); p.ring(px, py, r * 0.03, C.goldD, Math.max(1, r * 0.01), a); }
    },
    (p, g, x, y, r, T, k) => { /* 小鴨：右邊有人叫，牠就轉頭跟過去 */
      const f = k > 0.45 ? 1 : -1, bx = x + lerp(-0.06, 0.1, map(k, 0.45, 1)) * r, by = y + 0.2 * r + Math.abs(Math.sin(T * 4)) * -0.018 * r; const say = (sx, c, a, n) => { const px = x + sx * 0.56 * r, py = y - 0.36 * r; for (let i = 0; i < 3; i++) p.ring(px, py, r * (0.07 + 0.09 * ((T * 0.7 + i / 3) % 1)), c, Math.max(1.4, r * 0.024), a * (1 - ((T * 0.7 + i / 3) % 1))); p.dot(px, py, r * 0.06, c, a); };
      say(-1, C.blueL, lerp(1, 0.3, k)); say(1, C.red, map(k, 0.1, 0.4));
      g.save(); g.translate(bx, by); g.scale(f * r, r); g.fillStyle = '#ffb35c'; for (const q of [-0.06, 0.1]) { g.beginPath(); g.ellipse(q, 0.36 + (q > 0 ? 1 : -1) * Math.sin(T * 8) * 0.012, 0.085, 0.032, 0, 0, TAU); g.fill(); } g.fillStyle = '#fff0c4'; g.beginPath(); g.ellipse(-0.04, 0.12, 0.34, 0.25, -0.12, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-0.32, 0.04); g.lineTo(-0.47, -0.07); g.lineTo(-0.28, -0.05); g.closePath(); g.fill(); g.beginPath(); g.arc(0.14, -0.24, 0.215, 0, TAU); g.fill();
      g.fillStyle = '#e9d193'; g.beginPath(); g.ellipse(-0.08, 0.1, 0.18, 0.11, 0.25, 0, TAU); g.fill(); g.fillStyle = '#ff9a3c'; g.beginPath(); g.moveTo(0.32, -0.29); g.quadraticCurveTo(0.5, -0.24, 0.5, -0.2); g.quadraticCurveTo(0.42, -0.16, 0.31, -0.18); g.closePath(); g.fill(); g.fillStyle = k > 0.45 ? '#c4281e' : '#1a2450'; g.beginPath(); g.arc(0.2, -0.28, 0.036, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0.212, -0.292, 0.012, 0, TAU); g.fill(); g.restore();
    }
  ];

  scene('atlas', {
    stillStep: 1,
    init(s) {
      const d = s.d; d.o = 0; d.z = 0; d.f = W8.map(() => 0); const go = (i) => { s.el.fx && s.el.fx.userGo(i + 2); };
      d.chips = s.el.querySelectorAll('[data-go]'); d.chips.forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go) - 2))); d.go = go; s.box.classList.add('is-hand');
    },
    step(s, step) { s.d.chips.forEach((b) => { const on = Number(b.dataset.go) === step; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); },
    pointer(s, type, x, y) { if (type !== 'down') return; const h = (s.d.pos || []).findIndex(([a, b, r]) => Math.hypot(x - a, y - b) < Math.max(r * 1.05, 22)); if (h >= 0) s.d.go(h); },
    draw(s, p, g) {
      const { w, h, mob, T } = s, d = s.d, st = s.step || 1, foc = st >= 2 && st <= 9 ? st - 2 : -1, last = st >= 10, ease = s.still ? 1 : 1 - Math.exp(-(s.dt || 0.016) * 5.2);
      d.o += ((foc >= 0 ? 1 : 0) - d.o) * ease; d.z += ((last ? 1 : 0) - d.z) * ease; const z = E.io(clamp(d.z)); d.f = d.f.map((v, i) => v + ((i === foc ? 1 : 0) - v) * ease);
      const cols = mob ? 2 : 4, cw = (w - (mob ? 8 : 40)) / cols, rh = (h - (mob ? 12 : 26)) * cols / 8, R0 = Math.min(cw * 0.42, (rh - (mob ? 44 : 58)) / 1.98), fl = Math.floor;
      const P0 = (i) => [(mob ? 4 : 20) + (i % cols + 0.5) * cw, (mob ? 12 : 22) + rh * fl(i / cols) + R0, R0];
      const P1 = (i) => [w / 2 + (i - 3.5) * Math.min(mob ? 38 : 62, w / 9), h - (mob ? 24 : 34), mob ? 13 : 20], P2 = mob ? [w / 2, h * 0.215, Math.min(h * 0.17, w * 0.27)] : [w * 0.235, h * 0.43, Math.min(h * 0.33, w * 0.19)];
      /* 最後一步：得病的五個照先後排好（桌機一列、手機由上到下），沒碰到的退到旁邊 */
      const P3 = (i) => { const j = HOP.indexOf(i), rest = [0, 1, 4].indexOf(i), c5 = (w - 40) / 5, r5 = (h - 16) / 5; return j < 0 ? (mob ? [w - 24, h * (0.3 + 0.2 * rest), 13] : [w / 2 + (rest - 1) * 74, h - 34, 20]) : mob ? [64, 10 + r5 * j + r5 * 0.5 + 4, r5 * 0.345] : [20 + c5 * (j + 0.5), h * 0.48, c5 * 0.465]; };
      const pos = W8.map((_, i) => { const a = P0(i), b = P1(i), e = P3(i), f = E.io(clamp(d.f[i])), o = d.o; return a.map((v, j) => lerp(lerp(lerp(v, b[j], o), P2[j], f), e[j], z)); }); d.pos = pos;
      const on = (i) => (st === 1 ? map(s.t, 0.25 + i * 0.5, 0.75 + i * 0.5) : 1), hop = last ? (s.still ? 9 : Math.min(HOP.length, (s.t - 0.7) / 1.05)) : -1;
      /* 同一排的罩子用虛線串起來：戰場一路搬家 */
      for (let i = 0; i < 7; i++) { const a = pos[i], b = pos[i + 1], al = 0.4 * on(i + 1) * (1 - Math.max(d.f[i], d.f[i + 1])) * (1 - z); if (Math.abs(a[1] - b[1]) < 3) p.line(a[0] + a[2], a[1] + a[2] * 0.86, b[0] - b[2], b[1] + b[2] * 0.86, C.blue, 2, al, [3, 7]); }
      /* 病從一個罩子跳到下一個：線先畫，罩子蓋在上面 */
      const way = []; if (last) for (let j = 0; j < HOP.length; j++) {
        const b = pos[HOP[j]], a = j ? pos[HOP[j - 1]] : null, B = [b[0], b[1] - b[2]], A = mob ? (a ? [a[0], a[1] + a[2] * 0.96] : [b[0], -20]) : a ? [a[0], a[1] - a[2]] : [18, B[1] - b[2] * 0.55], M = mob ? [b[0], (A[1] + B[1]) / 2] : [(A[0] + B[0]) / 2, B[1] - b[2] * 0.95];
        const pts = Array.from({ length: 25 }, (_, i) => { const t = i / 24, u = 1 - t; return [u * u * A[0] + 2 * u * t * M[0] + t * t * B[0], u * u * A[1] + 2 * u * t * M[1] + t * t * B[1]]; }), q = clamp(hop - j + 0.35); way.push([pts, q]); if (!j && !mob) { p.glow(A[0], A[1], 22, C.red, 0.8 * clamp(q * 4)); p.dot(A[0], A[1], 5.5, C.redL, clamp(q * 4)); } p.poly(pts, C.red, 12, 0.16, q); p.poly(pts, C.red, 3, 0.85, q);
      }
      const order = W8.map((_, i) => i).sort((a, b) => d.f[a] - d.f[b]);
      for (const i of order) {
        const [x, y, r] = pos[i], a = lerp(0.16, 1, on(i)), f = d.f[i], hi = HOP.indexOf(i), caught = last && hi >= 0 ? map(hop, hi + 0.55, hi + 1) : 0, dim = hi < 0 ? 1 - z : 1;
        const k = f > 0.02 && !last ? f * (s.still ? 1 : map(s.t, 1.6, 4.4)) : caught, warm = k > 0.5 ? C.red : C.blue; g.save(); g.globalAlpha = a * dim;
        p.glow(x, y, r * 1.75, warm, lerp(0.34, 0.5, f)); const dome = () => { g.beginPath(); g.moveTo(x - r * 0.86, y + r * 0.78); g.lineTo(x - r * 0.86, y - r * 0.1); g.bezierCurveTo(x - r * 0.86, y - r * 1.3, x + r * 0.86, y - r * 1.3, x + r * 0.86, y - r * 0.1); g.lineTo(x + r * 0.86, y + r * 0.78); g.closePath(); };
        dome(); g.fillStyle = '#0a1230'; g.fill(); const gl = g.createLinearGradient(x - r, y - r, x + r, y + r); gl.addColorStop(0, 'rgba(70,104,210,.34)'); gl.addColorStop(0.5, 'rgba(16,28,76,.50)'); gl.addColorStop(1, 'rgba(50,80,180,.30)'); g.fillStyle = gl; g.fill(); g.save(); dome(); g.clip(); DRAW[i](p, g, x, y + r * 0.02, r * 0.98, T + i * 1.7, k); g.restore();
        dome(); g.strokeStyle = mix('#8fb0ff', C.red, k); g.lineWidth = Math.max(1.2, r * 0.016); g.stroke(); g.save(); g.globalAlpha *= 0.3; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = Math.max(1.2, r * 0.02); g.beginPath(); g.moveTo(x - r * 0.74, y + r * 0.34); g.lineTo(x - r * 0.74, y - r * 0.1); g.quadraticCurveTo(x - r * 0.72, y - r * 0.5, x - r * 0.46, y - r * 0.72); g.stroke(); g.restore();
        p.box(x - r * 0.98, y + r * 0.76, r * 1.96, r * 0.2, r * 0.07, mix('#2a3f8c', '#7c2630', k), mix('#6f8fe6', C.redL, k), 1.2); g.restore();
        const lab = (1 - d.o) * on(i) * (1 - z), ly = y + r * 0.97 + (mob ? 12 : 17); p.text(W8[i].n, x, ly, { s: mob ? 15 : 18.5, w: 800, a: lab });
        if (last && hi >= 0) {
          const q = map(hop, hi + 0.5, hi + 0.95), c = caught > 0.5 ? C.redL : C.ink, br = mob ? 12 : 15; p.dot(x, y - r, br, C.red, q); p.text(String(hi + 1), x, y - r + 0.5, { s: mob ? 14 : 17, w: 800, c: '#fff', a: q });
          if (mob) { p.text(W8[i].n, x + r + 20, y - 11, { s: 17, w: 800, al: 'left', a: z, c }); p.text(HOPN[hi], x + r + 20, y + 14, { s: 15.5, w: 600, al: 'left', a: q }); } else { p.text(W8[i].n, x, ly + 2, { s: 20, w: 800, a: z, c }); p.text(HOPN[hi], x, ly + 29, { s: 17, w: 600, a: q }); }
        }
      }
      way.forEach(([pts, q]) => { if (q > 0 && q < 1) { const [u, v] = p.at(pts, q); p.glow(u, v, 34, C.red, 1); p.dot(u, v, 5, '#fff'); } });
      /* 專看一個戰場：五行字，「還救得回什麼」前面放一顆「復原」鍵 */
      if (foc >= 0) {
        const it = W8[foc], A = s.still ? 1 : map(d.f[foc], 0.55, 0.95), x0 = mob ? 18 : w * 0.475, mw = w - x0 - (mob ? 14 : 36), rows = [['像什麼', it.as, C.blueL], ['最怕', it.ill, C.redL], ['怎麼救', it.cure, C.blueL], ['出了事，還救得回什麼', it.undo, C.goldL], ['所以先設什麼上限', it.cap, C.goldL]]; let y = mob ? h * 0.4 : h * 0.07; const fs = mob ? 16.5 : 21, cs = mob ? 14 : 15.5;
        p.text(it.n, x0, y, { s: mob ? 21 : 30, w: 800, al: 'left', b: 'top', a: A }); y += mob ? 36 : 56;
        rows.forEach(([a, b, c], i) => {
          const q = A * (s.still ? 1 : map(s.t, 0.5 + i * 0.55, 1.0 + i * 0.55)), u = i === 3, br = mob ? 13 : 17, sh = u ? br * 2 + (mob ? 8 : 12) : 0; p.text(a, x0, y, { s: cs, w: 700, al: 'left', b: 'top', c, a: q }); y += mob ? 20 : 25;
          const H = p.text(b, x0 + sh, y, { s: fs, w: 700, al: 'left', b: 'top', max: mw - sh, lh: 1.32, a: q }) || fs * 1.32;
          if (u) { const bx = x0 + br, by = y + fs * 0.66, cc = it.ok === 1 ? C.blue : it.ok ? C.gold : C.dim, rr = br * 0.48; p.dot(bx, by, br, cc, q * 0.22); p.ring(bx, by, br, cc, 2, q); p.ring(bx, by, rr, it.ok ? '#fff' : C.mute, 2.2, q, -2.5, 2.1); g.save(); g.globalAlpha = q; g.fillStyle = it.ok ? '#fff' : C.mute; g.translate(bx + Math.cos(-2.5) * rr, by + Math.sin(-2.5) * rr); g.rotate(0.62); g.beginPath(); g.moveTo(-rr * 0.75, rr * 0.28); g.lineTo(rr * 0.6, rr * 0.5); g.lineTo(rr * 0.02, -rr * 0.82); g.closePath(); g.fill(); g.restore(); if (!it.ok) p.line(bx - br * 0.72, by - br * 0.72, bx + br * 0.72, by + br * 0.72, C.red, 3, q); }
          y += H + (mob ? 8 : 14);
        });
      }
    }
  });
};
