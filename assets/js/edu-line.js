/* 企業培訓頁：1) 可以玩的交付線 2) 翻開四份真檔案 3) 從某一種深度去洽詢時，先把那一種寫進訊息欄 4) 舊網址帶著 #ai-research 進來時，把那一列打開。
   交付線：機器人一直把方塊放上輸送帶，外表都是藍的。有問題的方塊走到對應的門會變紅、掉到下層送回去改；門關著就一路走到客戶手上才變紅。
   座標和 assets/img/edu/line.webp 的 1672×700 同一套。桌機同時走好幾個；手機一次走一個，鏡頭跟著它。
   看得到時才動；使用者要求減少動態時只畫一張靜止的圖，按門照樣會換。 */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 交付線 ---- */
  const box = document.querySelector('[data-dl]');
  if (box) {
    const $ = (s) => box.querySelector(s), W = 1672, H = 700, CX = [476, 655.5, 835, 1014, 1192], BELT = 498, LOW = 640, HAND = [1345, 470], CASE = [1568, 462], V = 230;
    const world = $('.dl__w'), img = $('.dl__w img'), cv = $('canvas'), c = cv.getContext('2d'), say = $('.dl__say'), msg = $('.dl__m'), link = $('.dl__a a'), reset = $('.dl__r'), small = matchMedia('(max-width: 900px)');
    const G = [...box.querySelectorAll('.dl__g button')].map((b, i) => ({ b, i, x: CX[i], on: true, ok: 0, no: 0, name: b.querySelector('b').textContent, miss: b.querySelector(':scope > span').textContent, say: b.dataset.say, l: b.dataset.l, does: b.dataset.do }));
    const sprite = new Image(), lit = document.createElement('canvas'), dim = document.createElement('canvas'); let ready = false;
    const BLUE = 0, GOLD = 1, RED = 2, ORDER = [2, 0, 3, 1, 4], home = [msg.innerHTML, link.textContent, link.getAttribute('href')], num = (l) => Number(l);
    let k = 1, list = [], dust = [], n = 0, wait = 0.2, next = [], cam = 0, robot = 0, chest = 0, last = 0, on = false, thanks = 0, hush = 0, latest = null;
    const ease = (p) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3), closed = () => G.filter((g) => !g.on);

    const arch = (q, x, r, top, bottom) => { q.beginPath(); q.moveTo(x - r, bottom); q.lineTo(x - r, top + r); q.arc(x, top + r, r, Math.PI, 0); q.lineTo(x + r, bottom); q.closePath(); };
    /* 先把底圖畫成兩份：亮的、和門熄掉的。門柱要蓋在方塊前面，就從這兩份剪下來貼 */
    const bake = () => {
      [lit, dim].forEach((q) => { q.width = W; q.height = H; q.getContext('2d').drawImage(img, 0, 0, W, H); }); const d = dim.getContext('2d'); d.globalCompositeOperation = 'multiply'; d.fillStyle = '#2b3157';
      CX.forEach((x) => { arch(d, x, 80, 266, 538); d.fill(); d.beginPath(); d.arc(x, 226, 32, 0, 6.3); d.fill(); d.fillRect(x - 20, 252, 40, 16); }); ready = true;
    };
    const fit = () => { const w = world.clientWidth, h = world.clientHeight, d = Math.min(devicePixelRatio || 1, 2, 2400 / Math.max(1, w)); if (!w) return; cv.width = Math.round(w * d); cv.height = Math.round(h * d); k = (w / W) * d; if (!on) draw(performance.now()); };

    const add = (bug) => list.push({ x: 345, y: 492, s: 0, bug, st: 'born', t: 0, gate: 0, a: BLUE, b: BLUE, m: 0, o: 1 });
    /* 下一個要出什麼問題：有門關著就多出那一種，看得到後果；全開的時候五種輪流 */
    const pick = () => { if (next.length) return next.shift(); n += 1; const off = closed(); if (off.length) return n % 2 ? off[(n >> 1) % off.length].i : (n % 4 ? -1 : ORDER[(n >> 2) % 5]); return small.matches || n % 2 ? ORDER[(small.matches ? n - 1 : n >> 1) % 5] : -1; };
    const puff = (x, y, col, many) => { for (let i = 0; i < many; i += 1) { const a = Math.random() * 6.28, v = 60 + Math.random() * 190; dust.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70, t: 0, d: 0.45 + Math.random() * 0.5, col, r: 2 + Math.random() * 3.4 }); } };
    const speak = (text, bad, long) => { say.textContent = text; say.className = `dl__say is-on${bad ? ' is-bad' : ''}`; hush = long; };

    const step = (dt) => {
      wait -= dt; robot = Math.max(0, robot - dt * 2.4); chest = Math.max(0, chest - dt * 1.8); if (hush > 0) { hush -= dt; if (hush <= 0) say.classList.remove('is-on'); }
      if (wait <= 0 && (!small.matches || !list.length)) { add(pick()); robot = 1; wait = small.matches ? 0.7 : 1.42; }
      G.forEach((g) => { g.ok = Math.max(0, g.ok - dt * 2); g.no = Math.max(0, g.no - dt * 1.3); });
      for (const q of list) {
        q.t += dt; const p = q.t;
        if (q.st === 'born') { q.s = ease(p / 0.32); q.y = 492 + (BELT - 492) * ease(p / 0.32); if (p > 0.32) { q.st = 'run'; q.s = 1; } } else if (q.st === 'run') {
          q.x += V * (G.some((g) => g.on && Math.abs(q.x - g.x) < 34) ? 0.52 : 1) * dt;
          for (const g of G) if (q.gate <= g.i && q.x >= g.x) { q.gate = g.i + 1; if (!g.on) continue; if (q.bug === g.i) { q.st = 'stop'; q.t = 0; q.x = g.x; q.b = RED; g.no = 1; puff(q.x, q.y, '#ff5a3c', 14); break; } g.ok = 1; }
          if (q.x > 1262) { q.st = 'hand'; q.t = 0; q.x0 = q.x; }
        } else if (q.st === 'stop') { q.m = Math.min(1, p / 0.12); q.dx = Math.sin(p * 60) * 5 * Math.max(0, 1 - p / 0.4); if (p > 0.5) { q.st = 'fall'; q.t = 0; } } else if (q.st === 'fall') { const f = Math.min(1, p / 0.34); q.y = BELT + (LOW - BELT) * f * f; q.s = 1 - 0.14 * f; if (f === 1) { q.st = 'back'; q.t = 0; } } else if (q.st === 'back') { q.x -= 560 * Math.min(1, 0.25 + p * 2) * dt; if (q.x < 330) { q.st = 'out'; q.t = 0; } } else if (q.st === 'out') { q.o = 1 - p / 0.2; if (p > 0.2) { q.st = 'end'; next.push(-1); robot = 1; } } else if (q.st === 'hand') {
          const f = ease(p / 0.34); q.x = q.x0 + (HAND[0] - q.x0) * f; q.y = BELT + (HAND[1] - BELT) * f;
          if (p > 0.34) { q.t = 0; if (q.bug < 0) { q.st = 'good'; q.b = GOLD; puff(q.x, q.y, '#ffd257', 16); if (!closed().length && thanks % 3 === 0) speak('收到，和說好的一樣。', false, 1.7); thanks += 1; } else { q.st = 'bad'; q.b = RED; puff(q.x, q.y, '#ff5a3c', 22); speak(G[q.bug].say, true, 2.3); } }
        } else if (q.st === 'good') { q.m = Math.min(1, p / 0.18); if (p > 0.5) { q.st = 'case'; q.t = 0; } } else if (q.st === 'case') { const f = Math.min(1, p / 0.52); q.x = HAND[0] + (CASE[0] - HAND[0]) * f; q.y = HAND[1] + (CASE[1] - HAND[1]) * f - Math.sin(f * Math.PI) * 120; q.s = 1 - 0.62 * f; q.o = f > 0.8 ? (1 - f) * 5 : 1; if (f === 1) { q.st = 'end'; chest = 1; } } else if (q.st === 'bad') { q.m = Math.min(1, p / 0.12); q.dx = Math.sin(p * 55) * 6 * Math.max(0, 1 - p / 0.5); if (p > (small.matches ? 2 : 1.05)) { q.st = 'drop'; q.t = 0; } } else if (q.st === 'drop') { q.y += 620 * dt; q.o = 1 - p / 0.24; if (p > 0.24) q.st = 'end'; }
      }
      list = list.filter((q) => q.st !== 'end'); dust.forEach((d) => { d.t += dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 420 * dt; }); dust = dust.filter((d) => d.t < d.d);
      if (small.matches) { const lead = list[0], view = (world.parentNode.clientWidth / world.clientWidth) * W, to = Math.max(0, Math.min(W - view, (lead ? lead.x : 345) - view * 0.5)); cam += (to - cam) * (1 - Math.exp(-dt * 4.5)); world.style.transform = `translate3d(${(-cam * world.clientWidth) / W}px,0,0)`; }
    };

    const glow = (x, y, r, rgb, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
    const cube = (q) => { const s = 114 * q.s * (small.matches ? 1.16 : 1), x = q.x + (q.dx || 0) - s / 2, y = q.y - s / 2 - (small.matches ? 8 : 0); if (s < 2) return; c.globalAlpha = Math.max(0, q.o) * (1 - q.m); if (q.m < 1) c.drawImage(sprite, q.a * 240, 0, 240, 240, x, y, s, s); c.globalAlpha = Math.max(0, q.o) * q.m; if (q.m > 0) c.drawImage(sprite, q.b * 240, 0, 240, 240, x, y, s, s); c.globalAlpha = 1; };
    const draw = (t) => {
      if (!ready || !sprite.complete || !sprite.naturalWidth) return; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
      G.forEach((g) => {
        if (!g.on) return c.drawImage(dim, g.x - 84, 190, 168, 350, g.x - 84, 190, 168, 350);
        c.save(); arch(c, g.x, 52, 297, 536); c.clip(); const v = c.createLinearGradient(0, 300, 0, 536), rgb = g.no > 0.05 ? '255,70,50' : '255,194,58', a = 0.24 + 0.3 * Math.max(g.ok, g.no); v.addColorStop(0, `rgba(${rgb},.03)`); v.addColorStop(0.5, `rgba(${rgb},${a * 0.3})`); v.addColorStop(1, `rgba(${rgb},${a})`); c.fillStyle = v; c.fillRect(g.x - 52, 297, 104, 240);
        const y = still ? 480 : 473 + 27 * Math.sin(t / 620 + g.i * 1.1); c.fillStyle = `rgba(${rgb},.75)`; c.fillRect(g.x - 52, y, 104, 2.5); c.restore();
      });
      const front = [];
      list.forEach((q) => { if (/born|run|stop/.test(q.st)) { c.globalCompositeOperation = 'lighter'; glow(q.x, 548, 62, q.m > 0.5 ? '255,60,40' : '40,120,255', 0.26 * q.s); c.globalCompositeOperation = 'source-over'; cube(q); } else front.push(q); });
      G.forEach((g) => { const src = g.on ? lit : dim; c.drawImage(src, g.x - 82, 320, 30, 216, g.x - 82, 320, 30, 216); c.drawImage(src, g.x + 52, 320, 30, 216, g.x + 52, 320, 30, 216); });
      c.globalCompositeOperation = 'lighter';
      G.forEach((g) => { if (!g.on) return; const rgb = g.no > 0.02 ? '255,60,44' : '31,224,164'; glow(g.x, 226, 74, rgb, 0.5 + 0.5 * Math.max(g.ok, g.no)); glow(g.x, 226, 24, g.no > 0.02 ? '255,170,150' : '200,255,235', 0.85); });
      if (robot > 0) glow(345, 500, 90, '70,150,255', robot * 0.7); if (chest > 0) glow(1568, 470, 130, '255,205,90', chest * 0.8); c.globalCompositeOperation = 'source-over';
      front.forEach(cube); dust.forEach((d) => { c.globalAlpha = 1 - d.t / d.d; c.fillStyle = d.col; c.beginPath(); c.arc(d.x, d.y, d.r, 0, 6.3); c.fill(); }); c.globalAlpha = 1;
    };
    /* 不動的版本：門全開是一張正常運作的圖；關掉哪一道，紅方塊就在客戶手上 */
    const poster = () => { const p = (x, y, a, s = 1) => ({ x, y, s, a, b: a, m: 0, o: 1, st: y > 600 || x > 1300 ? 'x' : 'run' }), off = closed(); list = [p(566, BELT, BLUE), p(1103, BELT, BLUE), p(HAND[0], HAND[1], off.length ? RED : GOLD)]; const red = G.find((g) => g.on); if (red) list.push(p(red.x, LOW, RED, 0.86)); say.textContent = off.length ? (latest && !latest.on ? latest : off[0]).say : '收到，和說好的一樣。'; say.className = `dl__say is-on${off.length ? ' is-bad' : ''}`; draw(0); };

    const tell = (g) => {
      const off = closed(); reset.hidden = !off.length; if (!off.length) { [msg.innerHTML, link.textContent] = home; link.href = home[2]; return; }
      const h = g.on ? off[off.length - 1] : g, all = off.length === G.length, b = document.createElement('b'), s = document.createElement('span');
      b.textContent = all ? '五道檢查全關：AI 做多快，問題就多快送到客戶手上。' : `少了「${h.name}」`; s.textContent = all ? '這就是只求快的樣子。' : `${h.miss}。`; msg.replaceChildren(b, s);
      link.textContent = all ? '每一道檢查，都有一堂課在教' : `第 ${num(h.l)} 堂教這一道：${h.does}`; link.href = all ? home[2] : `#lesson-${h.l}`;
    };
    const turn = (g, to) => {
      g.on = to; latest = g; g.b.setAttribute('aria-pressed', String(to)); box.classList.remove('is-hint'); if (still) return poster(); if (to) return;
      /* 不用等下一輪：把還沒走到這道門的那一個，變成有這種問題的 */
      const up = list.filter((q) => (q.st === 'run' || q.st === 'born') && q.x < g.x - 24).sort((a, b) => b.x - a.x)[0]; if (up) up.bug = g.i; else next.unshift(g.i);
    };
    G.forEach((g) => g.b.addEventListener('click', () => { turn(g, !g.on); tell(g); })); reset.addEventListener('click', () => { G.forEach((g) => { if (!g.on) turn(g, true); }); tell(G[0]); G[0].b.focus({ preventScroll: true }); });

    box.classList.add(still ? 'is-still' : 'is-live', 'is-hint');
    const loop = (t) => { if (!on) return; step(Math.min(0.05, (t - (last || t)) / 1000)); last = t; draw(t); requestAnimationFrame(loop); };
    const go = () => { bake(); fit(); if (still) return poster(); new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = 0; requestAnimationFrame(loop); } else if (!e.isIntersecting) on = false; }, { rootMargin: '80px' }).observe(world); };
    const got = (x) => (x.complete && x.naturalWidth ? Promise.resolve() : new Promise((r) => { x.addEventListener('load', r, { once: true }); }));
    got(img).then(() => { sprite.src = cv.dataset.cubes; return got(sprite); }).then(go); new ResizeObserver(() => { if (ready) { fit(); if (still) poster(); } }).observe(world);
    small.addEventListener('change', () => { list = []; world.style.transform = ''; cam = 0; });
  }

  /* ---- 四份檔案 ---- */
  const tf = document.querySelector('[data-tf]');
  if (tf) {
    const tabs = [...tf.querySelectorAll('[role=tab]')], pages = [...tf.querySelectorAll('[role=tabpanel]')], dots = [...tf.querySelectorAll('.tf__h')]; tf.classList.add('is-js');
    const open = (i, focus) => { tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; }); pages.forEach((p, j) => p.classList.toggle('is-on', i === j)); dots.forEach((d, j) => d.classList.toggle('is-on', i === j)); if (focus) tabs[i].focus(); };
    tabs.forEach((t, i) => { t.addEventListener('click', () => open(i)); t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); open((i + d + tabs.length) % tabs.length, true); } }); }); dots.forEach((d, i) => d.addEventListener('click', () => open(i))); open(0);
  }

  document.querySelectorAll('[data-brief]').forEach((a) => a.addEventListener('click', () => { try { sessionStorage.setItem('edu_brief', `${a.dataset.brief}\n\n團隊角色與人數：\n希望日期：\n目前卡住的事：\n`); } catch (e) { /* 存不了就算了，洽詢頁照樣能填 */ } }));

  const ap = document.getElementById('ai-research'), show = () => { if (ap && location.hash === '#ai-research') { ap.open = true; ap.scrollIntoView(); } }; show(); addEventListener('hashchange', show);
})();
