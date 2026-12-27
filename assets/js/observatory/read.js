// read.js — 讀盤段（.hm）：一張圖停在旁邊，讀到哪一列就亮哪裡。順序是滑鼠指著的 → 點過的 → 目前讀到的那一列。
// 圖上每個零件用 data-k 寫它屬於哪些名詞（空白分隔）；目前的名詞沒有對應零件時，整張圖都亮著。
//   draw(state, small) 回圖的 HTML；say(key, state, small) 圖下的一句話；answer(key, state) 名詞後面「這張盤：」的答案。
//   mark(box, key, state, u) 自己畫要亮的地方（不給就照 data-k），回傳亮著的範圍；u 是畫面上 1px 等於圖上幾個單位。
//   zoom 手機最多放大幾倍；snap 圖是一格一格的表，移動時貼齊圖邊，不把邊上的字切一半。
// 手機的圖是一扇窗：一開始看整張；讀到哪裡，窗就縮矮、移過去放大那一塊，畫面留給文字。
const clamp = (lo, v, hi) => Math.min(Math.max(v, lo), hi);
const join = (a, b) => { const x = Math.min(a.x, b.x); const y = Math.min(a.y, b.y); return { x, y, width: Math.max(a.x + a.width, b.x + b.width) - x, height: Math.max(a.y + a.height, b.y + b.height) - y }; };

function light(box, key) {
  const on = [...box.querySelectorAll(`[data-k~="${key}"]`)];
  box.querySelectorAll('.on').forEach((el) => el.classList.remove('on')); on.forEach((el) => el.classList.add('on'));
  return on.length ? on.map((el) => el.getBBox()).reduce(join) : null;
}

// 一個方向上，窗要從圖的哪裡開始：a、b 是要看的範圍，all 是整張圖，span 是窗看得到多少（都是圖的單位）
export function start(a, b, all, span, snap) {
  const lo = Math.min(0, a); const hi = Math.max(all, b);
  if (span >= hi - lo) return (lo + hi - span) / 2;
  if (snap && b <= lo + span) return lo;
  if (snap && a >= hi - span) return hi - span;
  return clamp(lo, (a + b - span) / 2, hi - span);
}

export function mountRead(root, { draw, say, answer, mark = light, lead = '這張盤：', zoom = 1, snap = true }) {
  const box = root.querySelector('[data-map]'); const fig = box.closest('figure'); const cap = root.querySelector('[data-map-say]');
  const small = window.matchMedia('(max-width: 991px)'); const windowed = window.matchMedia('(max-width: 991px) and (min-height: 501px)'); // 橫拿的手機太矮，圖不停住，也不開窗
  const rows = [...root.querySelectorAll('button[data-lit]')].map((b) => ({ b, key: b.dataset.lit, row: b.closest('div') }));
  const stops = [...root.querySelectorAll('[data-lit]')].map((el) => { const row = el.matches('button'); return { key: el.dataset.lit, at: row ? el.closest('div') : el, part: row ? el.closest('[data-lit]:not(button)') : el }; });
  const more = Object.assign(document.createElement('button'), { type: 'button', className: 'hm__more', hidden: true }); fig.append(more);
  let state = null; let dirty = true; let near = false; let now = stops[0]; let pin = null; let hover = null; let open = false;

  const size = () => { const v = box.firstElementChild.viewBox.baseVal; const w = box.clientWidth; return { v, w, k: w / v.width, h: (w * v.height) / v.width, wide: fig.clientWidth - 16 }; };
  // 窗縮掉的高度補在圖的下緣外面，整段的總高度不變，正在讀的文字就不會跳
  const aim = (r, z, H) => {
    const { v, w, k, h, wide } = size(); const s = k * z;
    const x = start(r.x - v.x, r.x + r.width - v.x, v.width, wide / s, snap); const y = start(r.y - v.y, r.y + r.height - v.y, v.height, H / s, snap);
    box.style.setProperty('--z', z); box.style.setProperty('--tx', `${(w - wide) / 2 - x * s}px`); box.style.setProperty('--ty', `${-y * s}px`);
    box.style.height = `${H}px`; fig.style.marginBottom = `${h - H}px`;
  };
  const look = (key) => {
    const { v, k, h, wide } = size(); const whole = { x: v.x, y: v.y, width: v.width, height: v.height }; const vh = document.documentElement.clientHeight;
    const put = (z) => { const u = 1 / (k * z); box.style.setProperty('--u', u); return mark(box, key, state, u); };
    if (open || key === stops[0].key) { box.classList.remove('is-far'); const lit = put(1); aim(whole, 1, h); return lit; }
    let z = zoom; let H = h; let r = whole;
    for (let i = 0; i < 4; i++) { // 標籤的字級跟著縮放調，範圍也會跟著變，來回算到差不多為止
      const pad = 8 / (k * z); const lit = put(z) || whole; r = snap ? lit : { x: lit.x - pad, y: lit.y - pad, width: lit.width + 2 * pad, height: lit.height + 2 * pad };
      const far = r.height > v.height * 0.7; box.classList.toggle('is-far', far); // 要看的範圍幾乎是整張圖：窗高一點
      H = Math.min(h, far ? clamp(230, vh * 0.34, 420) : clamp(190, vh * 0.27, 320));
      const next = Math.min(zoom, wide / (r.width * k), H / (r.height * k)); if (Math.abs(next - z) < 0.02) break; z = next;
    }
    const lit = put(z); aim(r, z, H); return lit;
  };

  const paint = () => {
    if (!state || !near) { dirty = true; return; }
    const key = hover || pin || now.key;
    if (dirty) { box.innerHTML = draw(state, small.matches); dirty = false; void box.offsetWidth; }
    const plain = () => { // 電腦和橫拿的手機：圖不動，只換亮的地方
      box.removeAttribute('style'); box.classList.remove('is-far'); fig.style.marginBottom = ''; const u = small.matches ? 1 / size().k : null;
      if (u) box.style.setProperty('--u', u); return mark(box, key, state, u);
    };
    root.classList.toggle('is-lit', !!(windowed.matches ? look(key) : plain()));
    more.hidden = !windowed.matches || key === stops[0].key; const label = open ? '放大這一塊' : '看整張圖'; more.title = label; more.setAttribute('aria-label', label); more.innerHTML = `<i class="bi bi-arrows-${open ? 'angle-contract' : 'fullscreen'}" aria-hidden="true"></i>`;
    if (!cap.contains(document.activeElement)) cap.innerHTML = say(key, state, small.matches);
    for (const r of rows) { r.b.setAttribute('aria-pressed', String(r.key === pin)); r.row.classList.toggle('is-on', r.key === key); }
  };

  // 鍵盤焦點還在說明裡的連結上就先不重寫，不然連結會連同焦點一起不見；離開後再補寫
  cap.addEventListener('focusout', () => setTimeout(paint));
  const toggle = () => { if (more.hidden) return; open = !open; paint(); }; more.addEventListener('click', toggle); box.addEventListener('click', toggle); // 點圖也可以

  for (const r of rows) {
    r.b.addEventListener('click', () => { pin = pin === r.key ? null : r.key; open = false; paint(); });
    // 捲動時頁面從滑鼠底下滑過不算指著，真的移動滑鼠才算
    r.row.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && hover !== r.key) { hover = r.key; paint(); } });
    r.row.addEventListener('pointerleave', () => { if (hover === r.key) { hover = null; paint(); } });
  }

  let ticking = false;
  const follow = () => {
    ticking = false; if (!near) return;
    const line = window.innerHeight * (small.matches ? 0.56 : 0.5);
    // 第一步之前圖還是整張的：等標題離圖的下緣不遠就換，不然標題會先鑽到圖後面
    const first = windowed.matches && box.firstElementChild ? Math.max(line, parseFloat(getComputedStyle(fig).top) + size().h + fig.offsetHeight - box.offsetHeight + 28) : line;
    let next = stops[0]; stops.forEach((s, i) => { if (s.at.getBoundingClientRect().top <= (i === 1 ? first : line)) next = s; });
    if (next === now) return;
    if (next.part !== now.part) { pin = null; hover = null; }
    now = next; open = false; paint();
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(follow); } }, { passive: true });
  new IntersectionObserver((es) => { near = es[0].isIntersecting; if (near) { follow(); paint(); } }, { rootMargin: '300px' }).observe(root);
  const redraw = () => { dirty = true; paint(); }; small.addEventListener('change', redraw); windowed.addEventListener('change', redraw);
  let wide = 0; new ResizeObserver(() => { if (fig.clientWidth !== wide) { wide = fig.clientWidth; paint(); } }).observe(fig);

  return (next) => {
    state = next; dirty = true;
    root.querySelectorAll('[data-ans]').forEach((el) => { const a = answer(el.dataset.ans, state); el.hidden = !a; el.innerHTML = a ? `<span>${lead}</span>${a}` : ''; });
    paint();
  };
}

// 讀到大運、大限才發現還沒選性別：在那一列直接選，和表單是同一份
export function mountSex(root, name) {
  const radios = [...document.querySelectorAll(`input[name="${name}"]`)]; const btns = [...root.querySelectorAll('[data-sex] button')];
  const sync = () => btns.forEach((b) => b.setAttribute('aria-pressed', String(radios.some((r) => r.checked && r.value === b.value))));
  btns.forEach((b) => b.addEventListener('click', () => { const r = radios.find((x) => x.value === b.value); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }));
  radios.forEach((r) => r.addEventListener('change', sync)); sync();
}
