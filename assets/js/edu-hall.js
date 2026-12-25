/* 教育訓練區的大廳：
   1) 發光的線：從首屏插畫裡流出來的那條線接著往下走，依序經過每個 [data-ln] 節點，捲到哪裡亮到哪裡。
      兩個節點之間一小段 <svg>，只有正在畫的那一段會重畫；線和內容一起捲動，不會晃。
      data-c 從這個節點起換顏色；data-ln="end" 是終點。主元素有 data-pen 時，線改成手畫的筆觸（模特兒課兩頁）。
   2) 站點：指到哪一幕，大圖就換成那一幕的開場插畫。
   3) 數字進場時跑一次、段落淡入、對話泡泡在畫面外時停下來。
   使用者要求減少動態時：線直接全亮，其他原樣顯示。沒有 JavaScript 時內容都在，只是少了線。 */
(() => {
  const main = document.querySelector('[data-hall]'); if (!main) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg', zone = getComputedStyle(main).getPropertyValue('--z').trim() || '#3f8cff';

  /* ---- 線 ---- */
  const nodes = $$('[data-ln]'), hero = main.querySelector('.hh, [data-hero]'), art = hero && hero.querySelector('[data-la]'), pen = main.hasAttribute('data-pen');
  const root = document.createElement('div'); root.className = pen ? 'ln ln--pen' : 'ln'; root.setAttribute('aria-hidden', 'true'); document.body.append(root);
  const head = document.createElement('i'); head.className = 'ln__h'; if (!still) root.append(head);
  let segs = [], lastY = -1;
  /* 插畫裡的線從圖的哪裡流出去：和 living-art.js 同一套裁切 */
  const exitX = () => {
    const r = art.getBoundingClientRect(), small = matchMedia('(max-width: 900px)').matches; if (small) return null;
    const img = art.querySelector('img'), asp = img.width && img.height ? img.getAttribute('width') / img.getAttribute('height') : 1.777, box = r.width / r.height, z = 0.955;
    const fit = box > asp ? z : (z * box) / asp, f = Number(art.dataset.focus.split(' ')[0]), pos = Math.min(1 - fit / 2 - 0.018, Math.max(fit / 2 + 0.018, f));
    return r.left + ((Number(art.dataset.exit) - pos) / fit + 0.5) * r.width;
  };
  /* 直的往下、橫的在空白處轉彎，轉角是圓的 */
  const route = (a, b) => {
    const dx = b.x - a.x, dy = b.y - a.y; if (Math.abs(dx) < 2) return `M${a.x} ${a.y}V${b.y}`;
    const turn = b.turn ? b.turn - a.y : dy / 2, r = Math.min(44, Math.abs(dx) / 2, turn, dy - turn), s = Math.sign(dx), y = a.y + turn;
    return `M${a.x} ${a.y}V${y - r}Q${a.x} ${y} ${a.x + s * r} ${y}H${b.x - s * r}Q${b.x} ${y} ${b.x} ${y + r}V${b.y}`;
  };
  /* 手畫的線：沿著同一條路，每隔一小段偏一點點；亂數固定，重畫時形狀不會跳 */
  const hand = (d, seed) => {
    const q = document.createElementNS(NS, 'path'); q.setAttribute('d', d); const len = q.getTotalLength(), n = Math.max(2, Math.round(len / 44)); let s = seed * 7919 + 17; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
    const p = Array.from({ length: n + 1 }, (_, i) => { const t = q.getPointAtLength((len * i) / n), k = i && i < n ? 4.2 : 0; return [t.x + rnd() * k, t.y + rnd() * k]; }); let o = `M${p[0]}`;
    for (let i = 1; i < n; i++) o += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return `${o}L${p[n]}`;
  };
  const build = () => {
    segs.forEach((s) => s.el.remove()); segs = []; const oy = scrollY; let color = zone;
    const pts = nodes.filter((n) => n.offsetParent !== null || n.getClientRects().length).map((n) => { const r = n.getBoundingClientRect(), box = n.closest('.st, .h-in, .ez-wide, section') || n, t = box.getBoundingClientRect(); return { n, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + oy + r.height / 2), half: r.height / 2, turn: Math.round(t.top + oy - Math.min(60, innerWidth * 0.045)) }; });
    if (!pts.length) return;
    if (art) { const r = hero.getBoundingClientRect(), x = exitX(); pts.unshift({ x: Math.round(x ?? pts[0].x), y: Math.round(r.bottom + oy) - 34, half: 0, first: true }); }
    pts.forEach((p, i) => {
      if (p.n && p.n.dataset.c) color = p.n.dataset.c; p.c = color; if (p.n) p.n.style.setProperty('--c', color); if (!i) return;
      const a = pts[i - 1], A = { x: a.x, y: a.y + a.half }, B = { x: p.x, y: p.y - p.half, turn: p.turn }; if (B.turn < A.y + 50 || B.turn > B.y - 6) B.turn = 0;
      const el = document.createElementNS(NS, 'svg'); el.setAttribute('width', '1'); el.setAttribute('height', '1'); el.style.left = el.style.top = '0'; const d = pen ? hand(route(A, B), i) : route(A, B);
      const mk = (c, col) => { const q = document.createElementNS(NS, 'path'); q.setAttribute('d', d); q.setAttribute('class', c); if (col) q.style.stroke = col; el.append(q); return q; };
      mk('b'); const g = mk('g', a.c), l = mk('l', a.c), len = l.getTotalLength(); root.append(el);
      if (!still) [g, l].forEach((q) => { q.style.strokeDasharray = `${len} ${len}`; q.style.strokeDashoffset = len; });
      segs.push({ el, g, l, len, y0: A.y, y1: Math.max(B.y, A.y + 1), n: p.n, c: a.c, t: still ? 1 : 0 });
    });
    root.append(head); lastY = -1; if (still) nodes.forEach((n) => light(n, true)); else draw();
  };
  const light = (n, on) => { if (!n || n.classList.contains('is-on') === on) return; n.classList.toggle('is-on', on); const s = n.closest('[data-st]'); if (s) s.classList.toggle('is-on', on); };
  const draw = () => {
    const end = document.documentElement.scrollHeight - innerHeight, k = Math.min(1, scrollY / Math.max(1, end)), y = scrollY + innerHeight * (0.6 + 0.32 * Math.pow(k, 6)); if (Math.abs(y - lastY) < 0.5) return; lastY = y; let cur = null;
    segs.forEach((s) => {
      const t = Math.min(1, Math.max(0, (y - s.y0) / (s.y1 - s.y0))); if (t !== s.t) { s.t = t; const o = s.len * (1 - t); s.g.style.strokeDashoffset = o; s.l.style.strokeDashoffset = o; }
      light(s.n, t >= 1); if (t > 0 && t < 1) cur = s;
    });
    head.style.opacity = cur ? 1 : 0; if (cur) { const p = cur.l.getPointAtLength(cur.len * cur.t); head.style.setProperty('--c', cur.c); head.style.transform = `translate(${p.x}px,${p.y}px)`; }
  };
  if (nodes.length) {
    let raf = 0, w = 0, h = 0, tm = 0; const tick = () => { raf = 0; draw(); };
    build(); if (!still) addEventListener('scroll', () => { raf = raf || requestAnimationFrame(tick); }, { passive: true });
    new ResizeObserver(() => { if (w === innerWidth && h === main.offsetHeight) return; w = innerWidth; h = main.offsetHeight; clearTimeout(tm); tm = setTimeout(build, 120); }).observe(main);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build); addEventListener('load', build);
  }

  /* ---- 站點換圖 ---- */
  $$('[data-st]').forEach((st) => {
    const box = st.querySelector('.st__p'), links = $$('.st__c a[data-img]', st); let cur = links[0], want = null; if (!box) return; if (cur) cur.classList.add('is-cur'); links.forEach((a, i) => a.parentElement.style.setProperty('--i', i));
    const show = (a) => {
      if (a === cur || !a.dataset.img) return; if (cur) cur.classList.remove('is-cur'); cur = want = a; a.classList.add('is-cur'); const im = new Image(); im.alt = ''; im.src = a.dataset.img;
      im.decode().then(() => { if (want !== a) return; im.className = 'is-new'; box.append(im); im.getBoundingClientRect(); im.className = ''; setTimeout(() => { while (box.children.length > 1 && box.firstElementChild !== im) box.firstElementChild.remove(); }, still ? 0 : 520); }).catch(() => {});
    };
    links.forEach((a) => { a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') show(a); }); a.addEventListener('focus', () => show(a)); });
  });

  /* ---- 照片列：左右鈕；沒動過之前跟著頁面捲動慢慢往旁邊走 ---- */
  $$('[data-rail]', main).forEach((rail) => {
    const box = rail.parentNode.querySelector('.rl__b'), bs = box ? $$('button', box) : [], max = () => rail.scrollWidth - rail.clientWidth; let mine = still, raf = 0;
    const mark = () => { if (!box) return; box.hidden = max() < 8; bs[0].disabled = rail.scrollLeft < 4; bs[1].disabled = rail.scrollLeft > max() - 4; }, own = () => { mine = true; };
    bs.forEach((b) => b.addEventListener('click', () => { own(); rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * 0.8, behavior: still ? 'auto' : 'smooth' }); }));
    ['pointerdown', 'touchstart', 'keydown', 'focusin'].forEach((k) => rail.addEventListener(k, own, { passive: true })); rail.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) own(); }, { passive: true });
    rail.addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();
    const drift = () => { raf = 0; if (mine) return; const r = rail.getBoundingClientRect(), k = (innerHeight - r.top) / (innerHeight + r.height); if (k > 0 && k < 1) rail.scrollLeft = max() * 0.55 * k; };
    if (!still) addEventListener('scroll', () => { if (!mine) raf = raf || requestAnimationFrame(drift); }, { passive: true });
  });

  /* ---- 演講影片：點了才載入播放器；按 Esc 或關閉就停 ---- */
  if (window.HTMLDialogElement) $$('[data-tv]', main).forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const d = document.createElement('dialog'), f = document.createElement('iframe'), x = document.createElement('button');
    d.className = 'tvd'; x.type = 'button'; x.textContent = '關閉'; f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.tv}?autoplay=1`; f.title = a.querySelector('b').textContent; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    d.append(f, x); document.body.append(d); x.addEventListener('click', () => d.close()); d.addEventListener('click', (ev) => { if (ev.target === d) d.close(); }); d.addEventListener('close', () => { d.remove(); a.focus(); }); d.showModal();
  }));

  /* ---- 手機底部的洽詢鈕：離開首屏才出現；畫面上已經有洽詢列、或到了頁尾的洽詢段，就收起來 ---- */
  const bar = main.querySelector('[data-ask]');
  if (bar && 'IntersectionObserver' in window) {
    const seen = new Map(), flip = () => { const on = ![...seen.values()].some(Boolean); bar.classList.toggle('is-on', on); document.body.classList.toggle('has-ask', on); };
    const o = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting || (e.target.matches('.ez-end') && e.boundingClientRect.top < 0))); flip(); }, { rootMargin: '-90px 0px -40px 0px' }); [hero, ...$$('.ask', main), main.querySelector('.ez-end')].forEach((el) => { if (el) { seen.set(el, el === hero); o.observe(el); } });
  }

  if (still || !('IntersectionObserver' in window)) return;
  /* ---- 淡入：只處理一開始不在畫面裡的 ---- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-rv]', main).forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); } });
  /* ---- 數字 ---- */
  $$('[data-up]', main).forEach((el) => {
    const to = parseInt(el.textContent, 10); if (!(to > 9)) return; el.style.minWidth = `${String(to).length}ch`;   // 用 ch：字型比這支程式晚到，先量好的 px 會太窄
    const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(), run = (t) => { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }); o.observe(el);
  });
  $$('.bb', main).forEach((el) => new IntersectionObserver(([e]) => el.classList.toggle('is-off', !e.isIntersecting)).observe(el));
})();
