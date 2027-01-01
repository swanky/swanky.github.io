/* 全貌圖：192 年的攻與守纏成雙螺旋，像細胞讀 DNA 那樣，讀到哪一根就在哪一根打開。
   STAR＝八條規則各挑一根來看（第二到第九步）；SHOW＝第一步先放大、靜態圖也圈起來的那一根；其他的要自己拖過去看 */
const PAIR = [
  /* 針, 攻的年份, 攻, 守的年份, 守 */
  [1, '1834', '買通電報員，夾一個錯字', '1883', '加密的方法可以公開，鑰匙要保密'],
  [1, '1903', '無線電示範，當眾被嗆聲', '1949', '一開始就假設敵人知道系統'],
  [1, '1940', '猜一個字，找到第一條線索', '二戰', 'Enigma 有 1.6 × 10²⁰ 種設定'],
  [2, '1971', 'Creeper 在網路上到處爬', '1971', 'Reaper 沿路把它刪掉'],
  [2, '1972', '空軍報告記下資料蓋掉程式的問題', '1976', '公開金鑰：不用先約好祕密的鑰匙'],
  [2, '1983', '五次實驗，平均不到三十分鐘就拿下整台電腦', '1984', '證明完美的判官不存在'],
  [2, '1984', '做出程式的工具藏了後門', '2009', '換一套工具重做，再比對成品'],
  [3, '1986', 'Brain 病毒跟著磁片旅行', '1986', '75 美分的差額，追到駭客'],
  [3, '1988', 'Morris 蠕蟲拖垮網路', '1988', '成立電腦急診室 CERT'],
  [3, '1989', '標著「愛滋病資訊」的磁碟片，裝了要你付租金', '1990', '有人免費發還原程式'],
  [3, '1990 年代', '病毒學會換衣服', '1990 年代', '先在假電腦裡跑一次'],
  [3, '1999', 'CIH 讓電腦開不了機', '1999', '開始替漏洞編共用的號碼'],
  [4, '1996', '教人把資料寫過頭的文章', '1998', '放一個記號，被蓋到就停'],
  [4, '2001', '紅色警戒打下 35.9 萬台', '2002', '蓋茲：選資安，不選功能'],
  [4, '2003', 'Slammer 十分鐘打遍全球', '2003', '修補星期二，固定補洞'],
  [4, '2007', '拿現成碎片，拼出攻擊', '2025', 'Android 的漏洞裡，記憶體問題占不到兩成'],
  [5, '2005', '不到一天，一百萬個好友邀請', '2011', '把入侵拆成七步，擋住一步就斷'],
  [5, '2010', '震網讓螢幕說謊', '2020', '零信任：每道門都查'],
  [5, '2016', '62 組密碼，拿下 60 萬台', '2016', '機器自己找洞、自己補洞'],
  [6, '2017', 'WannaCry 打進英國的公立醫院', '2017', '有人註冊了它要連的網址，新中招的就不發作'],
  [6, '2017', 'NotPetya 抹掉馬士基連線中的主機', '2017', '迦納一台因停電離線，幸運保住'],
  [6, '2020', '更新檔裡藏著後門', '2020', '多出來的一支手機露了餡'],
  [6, '2021', 'Log4j：不知道自己有用到', '2022', '檢討報告：先列清楚零件'],
  [6, '2024', 'xz 後門埋進壓縮工具', '2024', '慢了半秒，被工程師發現'],
  [7, '2023', '信裡藏一句話，你的 AI 可能就照做', '2025', '限制權限：就算被騙，也寄不出信'],
  [7, '2025', '據研判，八到九成的步驟由 AI 執行', '2025', '機器在比賽中修好 43 個漏洞'],
  [7, '2026', 'AI 比對新舊兩版，推出洞在哪裡', '2024', 'AI 搶先找到真的漏洞'],
  [7, '2026', 'AI 逃出考場，打進別人家', '2026', '用 AI 讀完一萬多個動作'],
  [7, '還沒來', '先存下加密的訊息，等量子電腦夠強再解', '2024', '公布三個新的加密標準'],
  [8, '2016', 'The DAO 被搬走 360 萬枚以太幣', '2016', '加一條特例，讓大家把錢領回去'],
  [8, '2023', '有人攻擊借貸平台，連續失敗三次', '2023', '資安公司搶先照做，把錢搬到安全處'],
  [8, '2026', '從假面試開始，一路走到簽名系統', '2026', '28.5 億美元被凍住，轉不走']
];

export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  const N = PAIR.length, STAR = ['買通電報員', '做出程式的工具', '病毒學會換衣服', 'Slammer', '震網', 'NotPetya', '信裡藏一句話', '從假面試開始'].map((t, k) => PAIR.findIndex((e) => e[0] === k + 1 && e[2].startsWith(t))), SHOW = STAR[2];
  const soft = (x, w) => (x <= 0 ? 0 : x < w ? (x * x) / (2 * w) : x - w / 2);

  scene('helix', {
    stillStep: 1,
    init(s) {
      Object.assign(s.d, { c: (N - 1) / 2, sp: 30, hw: 0, ph: 0, open: 0, fo: 0, hand: 0, drag: null });
      const r = seeded(7); s.d.dust = Array.from({ length: 90 }, () => [r(), r(), r()]);
      s.box.classList.add('is-hand');
      const chips = s.el.querySelectorAll('[data-go]'); s.d.chips = chips;
      chips.forEach((b) => b.addEventListener('click', () => { s.d.hand = 0; s.el.fx && s.el.fx.userGo(Number(b.dataset.go)); }));
    },
    layout(s) { s.d.set = false; },
    step(s, step) { s.d.hand = 0; s.d.chips.forEach((b) => { const on = Number(b.dataset.go) === step; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); },
    pointer(s, type, x) {
      const d = s.d;
      if (type === 'down') { d.drag = { x, c: d.c, moved: false }; return 'grab'; }
      if (type === 'drag' && d.drag) { const dx = x - d.drag.x; if (Math.abs(dx) > 4) { d.drag.moved = true; if (s.el.fx && s.el.fx.playing) s.el.fx.pause(true); d.hand = 1; } if (d.drag.moved) { d.c = clamp(d.drag.c - dx / d.sp, 0, N - 1); d.goal = d.c; } s.poke(4); }
      if (type === 'up') { if (d.drag && !d.drag.moved) { d.goal = clamp(Math.round(d.c + (x - s.w / 2) / d.sp), 0, N - 1); d.hand = 1; if (s.el.fx) s.el.fx.pause(true); } d.drag = null; s.poke(4); }
    },
    draw(s, p, g) {
      const { w, h, mob } = s, d = s.d, cy = h * 0.5, dose = s.step - 1, first = s.step === 1 && !d.hand && !s.still && s.t > 0.9 && s.t < 7.8, over = dose < 1 && !d.hand && !first;
      /* 鏡頭要去的地方 */
      let gc, gsp, ghw;
      if (d.hand) { gc = d.goal; gsp = mob ? 128 : 168; ghw = mob ? 1 : 2; }
      else if (first) { gc = SHOW; gsp = mob ? 100 : 188; ghw = 0.28; } // 先只看最好懂的那一根，再拉遠看全部
      else if (over) { gc = (N - 1) / 2; gsp = (w - (mob ? 30 : 90)) / N; ghw = 0; }
      else {
        gc = STAR[dose - 1]; gsp = mob ? 100 : 188; ghw = 0.28;
      }
      const f = s.still ? 1 : 1 - Math.exp(-s.dt * 4.2), q = (k, v) => { d[k] += (v - d[k]) * f; };
      if (!s.still || !d.set) { q('c', gc); q('sp', gsp); q('hw', ghw); q('open', over ? 0 : 1); q('fo', over || d.hand ? 0 : 1); d.set = true; }
      if (s.still) d.ph = ((N - 1) / 2 - SHOW - 0.01) * 0.62; // 靜態圖：讓圈起來的那一根紅端在上面
      else if (over) d.ph += s.dt * 0.55; else { const tgt = Math.round(d.ph / TAU) * TAU; d.ph += (tgt - d.ph) * f; }
      const R = Math.min(h * (mob ? 0.2 : 0.24), 118), Ro = lerp(R, h * (mob ? 0.175 : 0.2), d.open), rate = lerp(0.62, lerp(1.15, 2.3, d.fo), d.open);
      const X = (i) => w / 2 + (i - d.c) * d.sp, Y = (i) => (w / 2 - i) / d.sp;
      /* 角度：打開的地方不扭（紅在上、藍在下），離開窗口才開始轉 */
      const th = (i) => { const u = i - d.c, m = soft(Math.abs(u) - d.hw, 0.02 + d.open * 0.55); return d.ph + Math.sign(u) * m * rate + Math.sin(s.T * 0.6 + u) * 0.09 * d.open; };
      const lit = (i) => 1 - map(Math.abs(i - d.c) - d.hw, -0.15, 0.55) * d.open;

      for (const [a, b, c] of d.dust) p.dot(((a * w * 1.2 + s.T * (4 + c * 10)) % (w * 1.1)) - w * 0.05, b * h, 0.6 + c, C.blueL, 0.1 + c * 0.22);
      p.glow(w / 2, cy, w * 0.42, C.blueD, 0.35);

      const i0 = d.c - w / 2 / d.sp - 0.6, i1 = d.c + w / 2 / d.sp + 0.6, st = 5 / d.sp;
      const strand = (off, col, hi, front) => {
        let prev = null, run = []; const runs = []; g.lineCap = 'round';
        for (let i = i0; i <= i1; i += st) {
          const t = th(i) + off, z = Math.sin(t) + d.open * lit(i) * 0.7, y = cy - Math.cos(t) * Ro, x = X(i), fade = i < -0.7 ? 1 - (-0.7 - i) * 1.3 : i > N - 0.3 ? 1 - (i - N + 0.3) * 1.3 : 1;
          if (prev && z >= 0 === front && fade > 0) {
            const dep = clamp((z + 1) / 2), br = clamp(fade) * (0.34 + 0.66 * dep) * lerp(lerp(0.36, 0.6, d.fo), 1, lit(i)), W = 3 + 4.4 * dep;
            g.strokeStyle = mix('#0a1230', col, br); g.lineWidth = W; g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(x, y); g.stroke();
            if (dep > 0.45) { g.strokeStyle = mix(col, hi, br * 0.8); g.lineWidth = W * 0.3; g.globalAlpha = br * (dep - 0.45) * 1.6; g.beginPath(); g.moveTo(prev[0], prev[1] - W * 0.22); g.lineTo(x, y - W * 0.22); g.stroke(); g.globalAlpha = 1; }
            if (!run.length) run.push(prev); run.push([x, y]);
          } else if (run.length) { runs.push(run); run = []; }
          prev = [x, y];
        }
        if (run.length) runs.push(run);
        if (front) { g.globalCompositeOperation = 'lighter'; for (const r of runs) { p.poly(r, col, 26, 0.07); p.poly(r, col, 14, 0.1); } g.globalCompositeOperation = 'source-over'; }
      };
      strand(0, C.red, '#ffd9d5', false); strand(Math.PI, C.blue, '#dfe8ff', false);
      /* 連線：細的只是結構，亮的才是事件；還沒發生的那一根畫虛線、空心點 */
      const sub = d.sp > 90 ? 6 : d.sp > 45 ? 4 : 2;
      for (let j = Math.max(0, Math.floor(i0)) * sub; j <= Math.min(N - 1, Math.ceil(i1)) * sub; j++) {
        const i = j / sub, ev = j % sub === 0, t = th(i), x = X(i), y = Math.cos(t) * Ro, l = lit(i), z = Math.abs(Math.sin(t)); if (x < -20 || x > w + 20) continue;
        if (!ev) { p.line(x, cy - y * 0.95, x, cy + y * 0.95, C.dim, 1, 0.24 * lerp(0.5, 1, l)); continue; }
        const soon = PAIR[i][1] === '還沒來', gr = g.createLinearGradient(0, cy - y, 0, cy + y); gr.addColorStop(0, C.red); gr.addColorStop(0.42, C.goldL); gr.addColorStop(0.58, C.goldL); gr.addColorStop(1, C.blue);
        g.globalAlpha = lerp(0.34, 1, l) * (0.55 + 0.45 * (1 - z)); g.strokeStyle = gr; g.lineWidth = lerp(2, 3.4, l * d.open); if (soon) g.setLineDash([5, 8]); g.beginPath(); g.moveTo(x, cy - y); g.lineTo(x, cy + y + 0.01); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
        p.glow(x, cy - y, 20 + 8 * d.open, C.red, 0.5 * l); p.glow(x, cy + y, 20 + 8 * d.open, C.blue, 0.6 * l);
        /* 光點從攻擊走到防守，半路變成金色：挨打、記住、學會擋 */
        const sk = (s.T * 0.42 + i * 0.37) % 1.6; if (sk < 1 && l > 0.2 && !s.still && !soon) { const yy = lerp(cy - y, cy + y, E.sin(sk)), cc = sk < 0.34 ? C.red : sk < 0.68 ? C.gold : C.blue; p.glow(x, yy, 15, cc, 0.9 * l); p.dot(x, yy, 2.6, '#fff', l); }
        if (soon) { p.dot(x, cy - y, 5 + 2 * d.open * l, '#0a1230', lerp(0.45, 1, l)); p.ring(x, cy - y, 5 + 2 * d.open * l, C.redL, 2, lerp(0.45, 1, l)); } else p.dot(x, cy - y, 4 + 2 * d.open * l, C.redL, lerp(0.45, 1, l)); p.dot(x, cy + y, 4 + 2 * d.open * l, C.blueL, lerp(0.45, 1, l));
      }
      strand(0, C.red, '#ffd9d5', true); strand(Math.PI, C.blue, '#dfe8ff', true);

      /* 字：只寫打開的那一段 */
      if (d.open > 0.4) {
        const far = d.hand ? 0 : map(Math.abs(gc - d.c), 0.3, 1.2), big = lerp(map(d.sp, mob ? 150 : 200, mob ? 230 : 290), 1, d.fo), A = map(d.open, 0.75, 1) * (1 - far), mw = lerp(d.sp - (mob ? 14 : 18), mob ? 228 : 290, d.fo), fs = lerp(mob ? 14.5 : 16, mob ? 18 : 21, big), ys = lerp(mob ? 16 : 18, mob ? 21 : 25, big); // 飛過去的路上先不寫字，到了才寫
        for (let i = Math.max(0, Math.floor(i0)); i <= Math.min(N - 1, Math.ceil(i1)); i++) {
          const a = A * (1 - map(Math.abs(i - d.c) - d.hw, lerp(-0.42, -0.2, d.fo), 0.02)); if (a <= 0.02) continue; const [, ya, ta, yb, tb] = PAIR[i], x = clamp(X(i), Math.min(mw / 2 + 4, w / 2), Math.max(w - mw / 2 - 4, w / 2)), top = cy - Ro - 18, bot = cy + Ro + 18;
          const H = p.text(ta, x, top, { s: fs, w: 600, b: 'bottom', max: mw, a, c: C.ink }); p.text(ya, x, top - H - 3, { s: ys, w: 800, b: 'bottom', a, c: C.redL });
          p.text(yb, x, bot, { s: ys, w: 800, b: 'top', a, c: C.blueL }); p.text(tb, x, bot + ys * 1.5, { s: fs, w: 600, b: 'top', max: mw, a, c: C.ink });
        }
      }
      const o = 1 - map(d.open, 0, 0.5);
      if (s.still) { const x = X(SHOW), y1 = cy - R - (mob ? 30 : 34), y2 = cy + R + (mob ? 62 : 34), q = { s: mob ? 14.5 : 18, w: 700 }, [, ya, ta, yb, tb] = PAIR[SHOW]; p.ring(x, cy - Ro, 11, C.goldL, 2.4); p.ring(x, cy + Ro, 11, C.goldL, 2.4); p.text(`${ya}：${ta}`, x, y1, { ...q, c: C.redL }); p.text(`${yb}：${tb}`, x, y2, { ...q, c: C.blueL }); }
      if (o > 0) { p.text('1834', Math.max(X(0), mob ? 24 : 30), cy + R + 34, { s: mob ? 15 : 17, w: 800, a: o, c: C.mute }); p.text('2026', Math.min(X(N - 1), w - (mob ? 24 : 30)), cy + R + 34, { s: mob ? 15 : 17, w: 800, a: o, c: C.mute }); const ty = cy - R - (s.still ? 64 : 34); p.text('攻擊', w / 2 - (mob ? 50 : 70), ty, { s: mob ? 16 : 19, w: 800, a: o, c: C.redL }); p.text('防守', w / 2 + (mob ? 50 : 70), ty, { s: mob ? 16 : 19, w: 800, a: o, c: C.blueL }); p.text('⇄', w / 2, ty, { s: 17, w: 700, a: o, c: C.goldL }); }
    }
  });
};
